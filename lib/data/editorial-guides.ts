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
    metaTitle: "Reorder quantity for China-sourced SKUs: MOQ and cash",
    metaDescription:
      "Size a reorder from the stock you will hold at arrival, not today's balance, then adjust for MOQ, price breaks, container fill and shelf life.",
    datePublished: "2026-12-18",
    dateModified: "2026-12-27",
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
      {
        question: "Why subtract the stock you will hold at arrival instead of today's available stock?",
        answer:
          "Because a full lead time of sales happens between placing the order and receiving it. Subtracting today's balance counts stock you will already have sold and produces a quantity that is systematically too small.",
      },
    ],
  },
  {
    slug: "cny-2027-freight-cutoff",
    title: "Sea freight or air freight: how each moves your Chinese New Year 2027 order cut-off",
    metaTitle: "CNY 2027 order cut-off: sea vs air freight",
    metaDescription:
      "Sea and air freight order cut-offs before Chinese New Year 2027: a 30/35/40/45-day table from 6 February, buffer shifts, and the air break-even.",
    datePublished: "2026-12-26",
    dateModified: "2026-12-28",
    faqs: [
      {
        question: "Is air freight always the safer option before Spring Festival?",
        answer:
          "No. It shortens the transit term, but the factory still has to be open, and freight costs rise when capacity tightens. It is safer only when the arithmetic produces a date you can meet.",
      },
      {
        question: "Should I use the public holiday dates as the cutoff?",
        answer:
          "Only as a starting point. The 2027 Spring Festival public holiday runs 5-13 February, but each factory sets its own last order date and restart date, and those are what your order depends on.",
      },
      {
        question: "Does this table already include my safety buffer?",
        answer:
          "No. It is calculated with no buffer. Adding buffer moves the date rather than adding to the lead time: 7 days of buffer makes every row one week earlier.",
      },
      {
        question: "Can I just order earlier for everything?",
        answer:
          "That ties up cash and storage in SKUs that did not need it. Compare the latest order date per SKU against the supplier's written cutoff, and spend the early-order premium only where the date demands it.",
      },
          {
        question: "Why use 6 February 2027 as the sellable-by date?",
        answer:
          "It is the statutory holiday date for 2027, so it is a defensible anchor for a planning table. It is a choice, not a rule: some merchants want stock before 5 February, and each supplier's own last order date still overrides it.",
      },
],
  },
  {
    slug: "stockout-cost-calculation",
    title: "What a stockout costs: a margin-based calculation you can defend",
    metaTitle: "Stockout cost calculation: margin, not revenue",
    metaDescription:
      "Estimate stockout cost from units at risk and contribution per unit, adjust for substitution and backorders, then compare it with the cost of avoiding the gap.",
    datePublished: "2026-12-26",
    dateModified: "2026-12-30",
    faqs: [
      {
        question: "What is a stockout cost?",
        answer:
          "The contribution you do not earn on units you could have sold while out of stock. Start from units at risk multiplied by contribution per unit, then subtract the share you recover through substitution or backorders.",
      },
      {
        question: "Why is revenue the wrong figure?",
        answer:
          "A $60 unit with $24 of landed product cost costs you $36 when it does not sell, not $60. Using revenue overstates the case for expedited freight by about the gross margin percentage.",
      },
      {
        question: "How do you calculate it in three steps?",
        answer:
          "Multiply the daily units you would defend by the days out of stock, multiply that by contribution per unit, then adjust for substitution and backorders. Measure the gap from the replacement order's sellable date, not from the order date.",
      },
      {
        question: "Is the cost of avoiding the stockout part of this number?",
        answer:
          "No. Price avoidance separately, counting only the increment over your normal plan, then compare it with the adjusted stockout estimate. Whichever is smaller is the arithmetic answer.",
      },
      {
        question: "Should I include lost lifetime value?",
        answer:
          "Not in the first pass. Repeat-purchase effects are real but hard to attribute to a single stockout, and including them tends to justify any freight premium. Start with contribution on the units at risk.",
      },
      {
        question: "What if I do not know how many days I will be out of stock?",
        answer:
          "Then the stockout cannot be costed yet. Get the replacement order's sellable date from the reorder window calculation first; the gap becomes a subtraction.",
      },
      {
        question: "Does this replace a demand forecast?",
        answer:
          "No. It prices a decision you are already facing with the sales rate you already have. It is not a forecast and it does not model seasonality.",
      },
    ],
  },
  {
    slug: "supplier-closure-notice-response",
    title: "Your supplier just announced a Spring Festival closure: a five-step response",
    metaTitle: "Supplier Spring Festival closure notice: 5-step response",
    metaDescription:
      "Turn a supplier's closure notice into three dates, a sellable date and a per-SKU decision. Includes a five-step process and three reply questions.",
    datePublished: "2026-12-27",
    dateModified: "2026-12-27",
    faqs: [
      {
        question: "Should I treat the public holiday dates as the closure?",
        answer:
          "No. The public holiday is the floor, not the plan. Use 5-13 February 2027 as context and the supplier's own written dates as the input.",
      },
      {
        question: "The supplier says it will not be a problem. Do I still calculate?",
        answer:
          "Yes, once per SKU. A verbal reassurance is not a date, and the calculation takes minutes when the inputs already exist.",
      },
      {
        question: "Do I need to reorder everything earlier to be safe?",
        answer:
          "No. Ordering early across the catalogue is the most expensive way to be safe. Move only the SKUs whose sellable date lands after their stockout date.",
      },
    ],
  },
];

export function getEditorialGuide(slug: string) {
  return editorialGuides.find((guide) => guide.slug === slug);
}

export function createEditorialGuideMetadata(
  slug: string,
  options: { languages?: Record<string, string> } = {},
): Metadata {
  const guide = getEditorialGuide(slug);

  if (!guide) {
    throw new Error(`Unknown editorial guide: ${slug}`);
  }

  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    alternates: {
      canonical: `/blog/${guide.slug}/`,
      ...(options.languages ? { languages: options.languages } : {}),
    },
    openGraph: {
      type: "article",
      title: guide.metaTitle,
      description: guide.metaDescription,
      url: `/blog/${guide.slug}/`,
      images: [
        {
          url: "/og-image.png",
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
      images: ["/og-image.png"],
    },
  };
}
