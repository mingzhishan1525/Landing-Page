import fs from "node:fs";
import path from "node:path";
import { editorialGuides } from "../lib/data/editorial-guides";
import { seoArticles } from "../lib/data/blog-posts";

const root = process.cwd();
const llms = fs.readFileSync(path.join(root, "public/llms.txt"), "utf8");
const missing: string[] = [];

for (const guide of editorialGuides) {
  if (!llms.includes(`/blog/${guide.slug}/`)) missing.push(`/blog/${guide.slug}/`);
}
for (const article of seoArticles) {
  if (!llms.includes(`/blog/${article.slug}/`)) missing.push(`/blog/${article.slug}/`);
}

const deFiles = fs.existsSync(path.join(root, "app/de"))
  ? fs
      .readdirSync(path.join(root, "app/de"), { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => `/de/${entry.name}/`)
  : [];
for (const slug of deFiles) {
  if (!llms.includes(slug)) missing.push(slug);
}

if (missing.length > 0) {
  console.error(`llms.txt is missing ${missing.length} page(s):`);
  for (const slug of missing) console.error(`  - ${slug}`);
  process.exit(1);
}
console.log(`llms.txt covers all ${editorialGuides.length + seoArticles.length + deFiles.length} content pages.`);
