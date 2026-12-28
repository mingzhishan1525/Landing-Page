import fs from "node:fs";
import path from "node:path";
import { editorialGuides } from "../lib/data/editorial-guides";
import { seoArticles } from "../lib/data/blog-posts";

const root = process.cwd();
const llms = fs.readFileSync(path.join(root, "public/llms.txt"), "utf8");
const llmsFull = fs.readFileSync(path.join(root, "public/llms-full.txt"), "utf8");
const missing: string[] = [];
const missingFull: string[] = [];

for (const guide of editorialGuides) {
  if (!llms.includes(`/blog/${guide.slug}/`)) missing.push(`/blog/${guide.slug}/`);
  if (!llmsFull.includes(`/blog/${guide.slug}/`)) missingFull.push(`/blog/${guide.slug}/`);
}
for (const article of seoArticles) {
  if (!llms.includes(`/blog/${article.slug}/`)) missing.push(`/blog/${article.slug}/`);
  if (!llmsFull.includes(`/blog/${article.slug}/`)) missingFull.push(`/blog/${article.slug}/`);
}

const deFiles = fs.existsSync(path.join(root, "app/de"))
  ? fs
      .readdirSync(path.join(root, "app/de"), { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => `/de/${entry.name}/`)
  : [];
for (const slug of deFiles) {
  if (!llms.includes(slug)) missing.push(slug);
  if (!llmsFull.includes(slug)) missingFull.push(slug);
}

if (missing.length > 0 || missingFull.length > 0) {
  if (missing.length > 0) {
    console.error(`llms.txt is missing ${missing.length} page(s):`);
    for (const slug of missing) console.error(`  - ${slug}`);
  }
  if (missingFull.length > 0) {
    console.error(`llms-full.txt is missing ${missingFull.length} page(s):`);
    for (const slug of missingFull) console.error(`  - ${slug}`);
  }
  process.exit(1);
}
console.log(`llms.txt and llms-full.txt cover all ${editorialGuides.length + seoArticles.length + deFiles.length} content pages.`);
