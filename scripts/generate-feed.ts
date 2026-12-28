import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { siteConfig } from "../app/config";
import { feedMeta, getFeedItems } from "../lib/data/feed-items";
import type { Locale } from "../lib/i18n";

const siteUrl = siteConfig.url;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function absolute(path: string): string {
  return `${siteUrl}${path}`;
}

function pubDate(date: string): string {
  // Fixed 08:00 UTC keeps the generated feed stable across builds.
  return new Date(`${date}T08:00:00.000Z`).toUTCString();
}

function buildFeed(locale: Locale): string {
  const meta = feedMeta[locale];
  const items = getFeedItems(locale);
  const lastBuild = items[0] ? pubDate(items[0].date) : new Date().toUTCString();
  const homeLink = locale === "de" ? `${siteUrl}/de/` : `${siteUrl}/`;
  const feedPath = locale === "de" ? "/de/feed.xml" : "/feed.xml";

  const itemXml = items
    .map(
      (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(absolute(item.path))}</link>
      <guid isPermaLink="true">${escapeXml(absolute(item.path))}</guid>
      <pubDate>${pubDate(item.date)}</pubDate>
      <description>${escapeXml(item.description)}</description>
    </item>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(meta.title)}</title>
    <link>${escapeXml(homeLink)}</link>
    <description>${escapeXml(meta.description)}</description>
    <language>${locale}</language>
    <lastBuildDate>${lastBuild}</lastBuildDate>
    <generator>china-supply-radar-feed</generator>
    <atom:link href="${escapeXml(absolute(feedPath))}" rel="self" type="application/rss+xml"/>
${itemXml}
  </channel>
</rss>
`;
}

function write(locale: Locale, target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, buildFeed(locale), "utf8");
  console.log(`feed: ${target} (${locale}, ${getFeedItems(locale).length} items)`);
}

const root = join(process.cwd(), "public");
write("en", join(root, "feed.xml"));
write("de", join(root, "de", "feed.xml"));
