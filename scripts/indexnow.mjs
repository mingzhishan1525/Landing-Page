// Submit every sitemap URL to IndexNow (Bing / Yandex / Seznam / Naver).
// Usage: node scripts/indexnow.mjs            (submits all sitemap URLs)
//        node scripts/indexnow.mjs /page/ /x/  (submits only the given paths)
//
// The key must be hosted at https://chinasupplyradar.com/<key>.txt before running.

import { readdir } from "node:fs/promises";

const host = "chinasupplyradar.com";
const origin = `https://${host}`;

const keyFile = (await readdir(new URL("../public/", import.meta.url))).find(
  (name) => /^[a-f0-9]{32}\.txt$/.test(name),
);
if (!keyFile) throw new Error("IndexNow key file missing under public/");
const key = keyFile.replace(/\.txt$/, "");

async function sitemapUrls() {
  const xml = await fetch(`${origin}/sitemap.xml`).then((r) => r.text());
  return [...xml.matchAll(/<loc>([^<]+)</g)].map((m) => m[1]);
}

const args = process.argv.slice(2);
const urls = args.length
  ? args.map((path) => new URL(path, origin).href)
  : await sitemapUrls();

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host,
    key,
    keyLocation: `${origin}/${keyFile}`,
    urlList: urls,
  }),
});

console.log(`key ${key} | ${urls.length} urls | HTTP ${response.status}`);
if (!response.ok) console.log(await response.text());
process.exit(response.ok ? 0 : 1);
