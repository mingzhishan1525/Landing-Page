import type { MetadataRoute } from "next";
import { siteConfig } from "./config";
import { seoArticles } from "../lib/data/blog-posts";


export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const highPriority = new Set([
    "",
    "/pricing",
    "/shopify",
    "/stocky-alternative",
    "/inventory-planner-alternative",
    "/fabrikator-alternative",
    "/chinese-new-year-2027-shopify-inventory-checklist",
    "/chinese-new-year-2027-shopify-reorder-dates",
    "/shopify-supplier-lead-time-tracking",
    "/shopify-inventory-app-pricing",
    "/tools/holiday-calculator",
  ]);
  const lastModified = new Date("2026-12-17T00:00:00.000Z");

  return [
    "",
    "/pricing",
    "/shopify",
    "/stocky-alternative",
    "/inventory-planner-alternative",
    "/fabrikator-alternative",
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
    "/tools/stockout-risk-calculator",
    "/blog",
    "/blog/prioritize-sku-reorders",
    "/blog/recalculate-reorder-after-delay",
    "/blog/choose-daily-sales-reorder",
    "/blog/calculate-reorder-window",
    "/blog/shopify-available-stock-reorder",
    "/blog/supplier-lead-time-checklist",
    "/blog/inbound-inventory-reorder-timeline",
    "/contact",
    ...seoArticles.map((article) => `/blog/${article.slug}`),
  ].map((path) => ({
    url: `${siteConfig.url}${path}/`,
    lastModified,
    changeFrequency: highPriority.has(path) ? "weekly" : "monthly",
    priority: path === "" ? 1 : highPriority.has(path) ? 0.9 : 0.7,
  }));
}
