import type { Metadata } from "next";

export type EditorialGuide = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  datePublished: string;
  dateModified: string;
  faqs?: { question: string; answer: string }[];
};

export const editorialGuides: EditorialGuide[] = [
  {
    slug: "shopify-days-of-cover",
    title: "Days of cover on Shopify: how to calculate it and when to reorder",
    metaTitle: "Days of cover on Shopify: calculate it, then reorder",
    metaDescription:
      "Calculate days of cover from sellable stock and recent daily sales, then convert it into a reorder date with supplier lead time. Worked example and limits.",
    datePublished: "2026-12-25",
    dateModified: "2026-12-25",
    faqs: [
      {
        question: "Is days of cover the same as safety stock?",
        answer:
          "No. Days of cover extends your recent sales rate forward. Safety stock is a statistical buffer derived from demand and lead-time variability, and this guide does not compute that.",
      },
      {
        question: "Should I include incoming stock in my coverage number?",
        answer:
          "Not in this calculation. Incoming units are not sellable yet; model them on their expected sellable date instead.",
      },
      {
        question: "What if a SKU has no sales history?",
        answer:
          "There is no honest coverage number without a sales rate. Use a deliberate planning assumption, label it as an assumption, and revisit it when real sales exist.",
      },
    ],
  },
  {
    slug: "calculate-reorder-window",
    title: "How to calculate your reorder window from stock and lead time",
    metaTitle: "How to calculate your reorder window | China Supply Radar",
    metaDescription:
      "A worked inventory example: 300 units, 10 daily sales, production, shipping and a buffer leave a two-day reorder window. Learn the formula and its limits.",
    datePublished: "2026-10-11",
    dateModified: "2026-12-17",
  },
  {
    slug: "shopify-available-stock-reorder",
    title: "Which Shopify inventory number belongs in your reorder calculation?",
    metaTitle: "Which Shopify inventory number should you reorder from?",
    metaDescription:
      "Compare Available, On hand, Committed and Incoming stock before calculating coverage. A worked example shows how double counting changes your reorder window.",
    datePublished: "2026-10-23",
    dateModified: "2026-12-17",
  },
  {
    slug: "supplier-lead-time-checklist",
    title: "Supplier lead time checklist: what to confirm before reordering",
    metaTitle: "Supplier Lead Time Checklist: 8 Questions Before Ordering",
    metaDescription:
      "Use this supplier lead-time checklist to confirm production start, goods-ready and delivery dates. Includes eight questions, a message template and a worked example.",
    datePublished: "2026-10-11",
    dateModified: "2026-12-17",
  },
  {
    slug: "inbound-inventory-reorder-timeline",
    title: "Does an inbound order change your reorder timing? A day-by-day timeline",
    metaTitle: "Inbound inventory and reorder timing | China Supply Radar",
    metaDescription:
      "Compare on-time and delayed inbound inventory with daily stock tables, lost sales and back orders. Download four synthetic worked examples as CSV.",
    datePublished: "2026-10-20",
    dateModified: "2026-12-17",
  },
  {
    slug: "choose-daily-sales-reorder",
    title: "Which daily sales number should you use for a reorder calculation?",
    metaTitle: "Which daily sales number should you use for reordering?",
    metaDescription:
      "Choose a daily sales assumption for reorder planning. Worked examples show how promotions and stockouts change inventory coverage and timing.",
    datePublished: "2026-10-31",
    dateModified: "2026-12-17",
  },
  {
    slug: "recalculate-reorder-after-delay",
    title: "Supplier delayed your order? Recalculate from today’s stock",
    metaTitle: "Supplier delay: recalculate your reorder timing",
    metaDescription:
      "Update your stock snapshot after a supplier delay. A worked example separates new orders from purchase orders already in progress.",
    datePublished: "2026-11-01",
    dateModified: "2026-12-17",
  },
  {
    slug: "prioritize-sku-reorders",
    title: "Which SKU should you review for reorder first?",
    metaTitle: "Which SKU should you reorder first? | China Supply Radar",
    metaDescription:
      "Compare stock cover, replenishment time and buffers across three SKUs. A worked example shows why the fewest units need not mean the earliest reorder.",
    datePublished: "2026-11-17",
    dateModified: "2026-12-17",
  },
  {
    slug: "choose-reorder-quantity",
    title: "How to choose a reorder quantity for a China-sourced SKU",
    metaTitle: "How to choose a reorder quantity for China-sourced SKUs",
    metaDescription:
      "Set a first-pass reorder quantity from daily demand, full lead time, available stock and MOQ, with dated checks for incoming orders and China holiday cutoffs.",
    datePublished: "2026-12-18",
    dateModified: "2026-12-18",
    faqs: [
      {
        question: "Is this the same as statistical safety stock?",
        answer:
          "No. The target here is a simple manual planning heuristic. Statistical safety stock separately models demand and lead-time variability; this guide does not compute that.",
      },
      {
        question: "Does a larger reorder quantity protect me during Chinese New Year?",
        answer:
          "Not automatically. If the supplier cutoff or receipt date cannot be met, extra units do not help. Confirm the order cutoff, expected sellable date, and any inspection or receiving delay.",
      },
      {
        question: "Should incoming purchase orders be added to today's available stock?",
        answer:
          "No for this simplified target. Keep incoming units on their expected sellable-date timeline and model delay scenarios separately before treating them as available.",
      },
    ],
  },
];

export function getEditorialGuide(slug: string) {
  return editorialGuides.find((guide) => guide.slug === slug);
}

export function createEditorialGuideMetadata(slug: string): Metadata {
  const guide = getEditorialGuide(slug);

  if (!guide) {
    throw new Error(`Unknown editorial guide: ${slug}`);
  }

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: `/blog/${guide.slug}/`,
    },
    openGraph: {
      type: "article",
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: `/blog/${guide.slug}/`,
      images: [
        {
          url: "/og-image.svg",
          width: 1200,
          height: 630,
          alt: guide.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.metaTitle,
      description: guide.metaDescription,
      images: ["/og-image.svg"],
    },
  };
}
