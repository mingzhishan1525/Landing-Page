import type { MetadataRoute } from "next";
import { siteConfig } from "./config";
import { seoArticles } from "../lib/data/blog-posts";
import { editorialGuides } from "../lib/data/editorial-guides";


export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const highPriority = new Set([
    "",
    "/pricing",
    "/shopify",
    "/stocky-alternative",
    "/supplier-migration-kit",
    "/inventory-planner-alternative",
    "/fabrikator-alternative",
    "/prediko-vs-inventory-planner",
    "/prediko-vs-cin7",
    "/chinese-new-year-2027-shopify-inventory-checklist",
    "/chinese-new-year-2027-shopify-reorder-dates",
    "/chinese-new-year-2027-factory-shutdown-calendar",
    "/shopify-supplier-lead-time-tracking",
    "/shopify-inventory-app-pricing",
    "/tools/holiday-calculator",
    "/tools/reorder-deadline-calculator",
    "/de/lieferzeiten-checkliste",
  ]);
  const lastModifiedByPath: Record<string, string> = {
    "/supplier-migration-kit": "2026-12-20T00:00:00.000Z",
    "/blog/choose-reorder-quantity": "2026-12-27T00:00:00.000Z",
    "/blog/shopify-days-of-cover": "2026-12-25T00:00:00.000Z",
    "/prediko-vs-inventory-planner": "2026-12-25T00:00:00.000Z",
    "/prediko-vs-cin7": "2026-12-27T00:00:00.000Z",
    "/inventory-planner-alternative": "2026-12-25T00:00:00.000Z",
    "/fabrikator-alternative": "2026-12-27T00:00:00.000Z",
    "/blog/supplier-lead-time-checklist": "2027-01-02T00:00:00.000Z",
    "/blog/inbound-inventory-reorder-timeline": "2026-12-25T00:00:00.000Z",
    "/chinese-new-year-2027-shopify-reorder-dates": "2027-01-02T00:00:00.000Z",
    "/chinese-new-year-2027-shopify-inventory-checklist": "2026-12-25T00:00:00.000Z",
    "/blog/cny-2027-freight-cutoff": "2027-01-02T00:00:00.000Z",
    "/blog/stockout-cost-calculation": "2026-12-26T00:00:00.000Z",
    "/blog/supplier-closure-notice-response": "2026-12-27T00:00:00.000Z",
    "/pricing": "2026-12-25T00:00:00.000Z",
    "/blog": "2026-12-27T00:00:00.000Z",
    "/de/chinesisches-neujahr-2027-lieferkette": "2026-12-28T00:00:00.000Z",
    "/de/lieferzeiten-checkliste": "2026-12-28T00:00:00.000Z",
    "/chinese-new-year-2027-factory-shutdown-calendar": "2026-12-27T00:00:00.000Z",
    "/tools/reorder-deadline-calculator": "2027-01-02T00:00:00.000Z",
    "": "2027-01-02T00:00:00.000Z",
    "/tools": "2027-01-02T00:00:00.000Z",
    "/tools/holiday-calculator": "2027-01-02T00:00:00.000Z",
    "/tools/reorder-calculator": "2027-01-02T00:00:00.000Z",
    "/tools/stockout-risk-calculator": "2027-01-02T00:00:00.000Z",
    "/blog/calculate-reorder-window": "2027-01-02T00:00:00.000Z",
    "/blog/prioritize-sku-reorders": "2027-01-02T00:00:00.000Z",
  };

  return [
    "",
    "/pricing",
    "/shopify",
    "/stocky-alternative",
    "/supplier-migration-kit",
    "/inventory-planner-alternative",
    "/fabrikator-alternative",
    "/prediko-vs-inventory-planner",
    "/prediko-vs-cin7",
    "/chinese-new-year-2027-shopify-inventory-checklist",
    "/chinese-new-year-2027-shopify-reorder-dates",
    "/shopify-supplier-lead-time-tracking",
    "/shopify-inventory-app-pricing",
    "/reorder-review",
    "/privacy",
    "/terms",
    "/support",
    "/start",
    "/newsletter",
    "/tools",
    "/tools/holiday-calculator",
    "/tools/reorder-calculator",
    "/tools/reorder-deadline-calculator",
    "/tools/stockout-risk-calculator",
    "/blog",
    "/de/chinesisches-neujahr-2027-lieferkette",
    "/de/lieferzeiten-checkliste",
    "/chinese-new-year-2027-factory-shutdown-calendar",
    ...editorialGuides.map((guide) => `/blog/${guide.slug}`),
    "/contact",
    ...seoArticles.map((article) => `/blog/${article.slug}`),
  ].map((path) => ({
    url: `${siteConfig.url}${path}/`,
    lastModified: new Date(
      lastModifiedByPath[path] ?? "2026-12-17T00:00:00.000Z",
    ),
    changeFrequency: highPriority.has(path) ? "weekly" : "monthly",
    priority: path === "" ? 1 : highPriority.has(path) ? 0.9 : 0.7,
  }));
}
