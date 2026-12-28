import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "out");
const errors: string[] = [];
const warnings: string[] = [];

const exemptPages = [
  "/google-site-verification",
  "/chinese-new-year-2027/",
  "/amazon-chinese-new-year-guide/",
  "/china-factory-shutdown-guide/",
  "/china-holiday-calendar-2027/",
  "/china-national-day-2026/",
  "/shopify-chinese-new-year-guide/",
  "/tiktok-shop-chinese-new-year-guide/",
];

function htmlFiles(dir: string): string[] {
  const found: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "_next" || entry.name.startsWith("_")) continue;
      found.push(...htmlFiles(full));
    } else if (entry.name.endsWith(".html")) {
      found.push(full);
    }
  }
  return found;
}

const files = htmlFiles(outDir).filter(
  (file) => !file.endsWith("404.html") && !/google-site-verification/.test(file),
);
const pages = files.map((file) => {
  const rel = "/" + path.relative(outDir, file).split(path.sep).join("/");
  const url = rel.replace(/index\.html$/, "").replace(/\.html$/, "");
  return { file, url };
});

const sitemapXml = fs.readFileSync(path.join(outDir, "sitemap.xml"), "utf8");
const locs = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) =>
  match[1].replace("https://chinasupplyradar.com", ""),
);

for (const loc of locs) {
  const target = loc.endsWith("/")
    ? path.join(outDir, loc, "index.html")
    : path.join(outDir, loc);
  if (!fs.existsSync(target)) errors.push(`sitemap URL has no built file: ${loc}`);
}

const hreflangs = new Map<string, Map<string, string>>();
for (const page of pages) {
  const html = fs.readFileSync(page.file, "utf8");
  const head = html.split("</head>")[0];
  const robots = (head.match(/<meta name="robots" content="([^"]*)"/) ?? [])[1] ?? "";
  const noindex = /noindex/i.test(robots);
  const isLegacy = exemptPages.includes(page.url);

  if (!noindex && !isLegacy && !locs.includes(page.url)) {
    errors.push(`indexable page missing from sitemap: ${page.url}`);
  }

  const lang = (html.match(/<html[^>]*lang="([^"]*)"/) ?? [])[1] ?? "";
  const expectedLang = page.url.startsWith("/de/") ? "de" : "en";
  if (lang !== expectedLang) errors.push(`html lang is "${lang}", expected "${expectedLang}": ${page.url}`);

  const title = (html.match(/<title>(.*?)<\/title>/) ?? [])[1] ?? "";
  if (title.length > 60) errors.push(`title longer than 60 chars (${title.length}): ${page.url}`);
  if (!title) errors.push(`missing title: ${page.url}`);

  const desc = (head.match(/<meta name="description" content="([^"]*)"/) ?? [])[1] ?? "";
  if (!desc && !isLegacy) errors.push(`missing meta description: ${page.url}`);
  if (desc.length > 165) warnings.push(`description longer than 165 chars (${desc.length}): ${page.url}`);

  const canonical = (head.match(/<link rel="canonical" href="([^"]*)"/) ?? [])[1] ?? "";
  if (!canonical && !isLegacy) errors.push(`missing canonical: ${page.url}`);

  const map = new Map<string, string>();
  for (const match of head.matchAll(/<link rel="alternate" hrefLang="([^"]*)" href="([^"]*)"/gi)) {
    map.set(match[1].toLowerCase(), match[2].replace("https://chinasupplyradar.com", "").replace(/[?#].*$/, ""));
  }
  if (map.size > 0) hreflangs.set(page.url, map);
}

for (const [url, map] of hreflangs) {
  for (const [lang, target] of map) {
    if (lang === "x-default") continue;
    const counterpart = hreflangs.get(target);
    if (!counterpart) errors.push(`hreflang target ${target} (from ${url}) has no hreflang tags`);
    else if (counterpart.get(url.split("/").pop() === "" ? "" : lang) === undefined) {
      const back = [...counterpart.entries()].find(([, v]) => v === url);
      if (!back) errors.push(`hreflang not reciprocal: ${url} -> ${target} (${lang})`);
    }
  }
}

// structured data + Open Graph checks
for (const page of pages) {
  const html = fs.readFileSync(page.file, "utf8");
  const head = html.split("</head>")[0];
  const isLegacy = exemptPages.includes(page.url);

  const schemaTypes: string[] = [];
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const parsed = JSON.parse(match[1]);
      const nodes = Array.isArray(parsed) ? parsed : (parsed["@graph"] ?? [parsed]);
      for (const node of nodes) {
        if (typeof node !== "object" || node === null) continue;
        if (!node["@context"]) errors.push(`JSON-LD missing @context: ${page.url}`);
        if (!node["@type"]) errors.push(`JSON-LD missing @type: ${page.url}`);
        const t = node["@type"];
        schemaTypes.push(...(Array.isArray(t) ? t : [t]));
      }
    } catch (err) {
      errors.push(`JSON-LD is not valid JSON: ${page.url} (${(err as Error).message})`);
    }
  }

  // German pages must carry Article + BreadcrumbList, and a FAQPage whenever the
  // page renders a visible FAQ block (Google requires visible parity for FAQ markup).
  if (page.url.startsWith("/de/")) {
    if (!schemaTypes.includes("Article")) errors.push(`German page missing Article schema: ${page.url}`);
    if (!schemaTypes.includes("BreadcrumbList")) errors.push(`German page missing BreadcrumbList: ${page.url}`);
    if (/Häufige Fragen/.test(html) && !schemaTypes.includes("FAQPage")) {
      errors.push(`German page renders a FAQ block but has no FAQPage schema: ${page.url}`);
    }
  }

  // accessibility guards: a link with no accessible name is unusable for screen
  // readers, and a heading that skips a level breaks the document outline.
  if (!isLegacy) {
    const emptyAnchors = [...html.matchAll(/<a\b[^>]*>\s*<\/a>/g)];
    if (emptyAnchors.length > 0) {
      errors.push(`anchor with no text (${emptyAnchors.length}): ${page.url}`);
    }
    const levels = [...html.matchAll(/<h([1-6])[\s>]/g)].map((m) => Number(m[1]));
    let prevLevel = 0;
    for (const level of levels) {
      if (level > prevLevel + 1) {
        warnings.push(`heading level jumps h${prevLevel} -> h${level}: ${page.url}`);
        break;
      }
      prevLevel = level;
    }
  }

  if (!isLegacy) {
    const ogTitle = (head.match(/<meta property="og:title" content="([^"]*)"/) ?? [])[1] ?? "";
    const ogDesc = (head.match(/<meta property="og:description" content="([^"]*)"/) ?? [])[1] ?? "";
    const ogImage = (head.match(/<meta property="og:image" content="([^"]*)"/) ?? [])[1] ?? "";
    if (!ogTitle) errors.push(`missing og:title: ${page.url}`);
    if (!ogDesc) errors.push(`missing og:description: ${page.url}`);
    if (!ogImage) errors.push(`missing og:image: ${page.url}`);
  }
}

// duplicate metadata check: identical titles or descriptions across indexable
// pages compete with each other in the SERP.
const titleByPage = new Map<string, string[]>();
const descByPage = new Map<string, string[]>();
for (const page of pages) {
  if (exemptPages.includes(page.url)) continue;
  const html = fs.readFileSync(page.file, "utf8");
  if (/noindex/i.test(html)) continue;
  const title = (html.match(/<title>([^<]*)<\/title>/) ?? [])[1];
  const description = (html.match(/<meta name="description" content="([^"]*)"/) ?? [])[1];
  if (title) {
    const key = title.trim();
    titleByPage.set(key, [...(titleByPage.get(key) ?? []), page.url]);
  }
  if (description) {
    const key = description.trim();
    descByPage.set(key, [...(descByPage.get(key) ?? []), page.url]);
  }
}
for (const [title, urls] of titleByPage) {
  if (urls.length > 1) errors.push(`duplicate title "${title.slice(0, 60)}": ${urls.join(", ")}`);
}
for (const [description, urls] of descByPage) {
  if (urls.length > 1) errors.push(`duplicate description "${description.slice(0, 60)}": ${urls.join(", ")}`);
}

// thin-content and near-duplicate audit (warnings only)
const bodyWords = new Map<string, string[]>();
for (const page of pages) {
  if (exemptPages.includes(page.url) || page.url.includes("404")) continue;
  const html = fs.readFileSync(page.file, "utf8")
    .replace(/<script[\s\S]*?<\/script>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[^;]+;/g, " ");
  const words = html.toLowerCase().match(/[a-z0-9\u00c0-\u024f]+/g) ?? [];
  bodyWords.set(page.url, words);
  if (words.length < 150) warnings.push(`thin body text (${words.length} words): ${page.url}`);
}

const shingleSets = new Map<string, Set<string>>();
for (const [url, words] of bodyWords) {
  const set = new Set<string>();
  for (let i = 0; i + 5 <= words.length; i += 1) set.add(words.slice(i, i + 5).join(" "));
  shingleSets.set(url, set);
}
const urls = [...shingleSets.keys()];
for (let i = 0; i < urls.length; i += 1) {
  for (let j = i + 1; j < urls.length; j += 1) {
    const a = shingleSets.get(urls[i])!;
    const b = shingleSets.get(urls[j])!;
    let shared = 0;
    for (const entry of a) if (b.has(entry)) shared += 1;
    const union = a.size + b.size - shared;
    if (union > 0 && shared / union > 0.45) {
      warnings.push(`near-duplicate content (${(shared / union).toFixed(2)} 5-gram Jaccard): ${urls[i]} vs ${urls[j]}`);
    }
  }
}

const feed = fs.readFileSync(path.join(outDir, "feed.xml"), "utf8");
const feedItems = (feed.match(/<item>/g) ?? []).length;
if (feedItems < 1) errors.push("feed.xml has no items");
if (!feed.startsWith("<?xml")) errors.push("feed.xml missing XML declaration");

const deFeedPath = path.join(outDir, "de/feed.xml");
if (fs.existsSync(deFeedPath)) {
  const deFeed = fs.readFileSync(deFeedPath, "utf8");
  if (!deFeed.startsWith("<?xml")) errors.push("de/feed.xml missing XML declaration");
} else {
  errors.push("de/feed.xml is missing");
}

if (warnings.length > 0) {
  console.warn(`${warnings.length} warning(s):`);
  for (const warning of warnings) console.warn(`  - ${warning}`);
}

if (errors.length > 0) {
  console.error(`${errors.length} error(s):`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log(
  `site check passed: ${pages.length} pages, ${locs.length} sitemap URLs, ${hreflangs.size} pages with hreflang, ${feedItems} feed items`,
);
