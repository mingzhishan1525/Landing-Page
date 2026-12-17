import type { Metadata } from "next";
import Link from "next/link";

import { seoArticles } from "../../lib/data/blog-posts";
import { editorialGuides } from "../../lib/data/editorial-guides";

const blogTitle = "Inventory & Sourcing Guides | China Supply Radar";
const blogDescription =
  "Practical guides to Shopify inventory planning, supplier lead times, reorder timing, and China holiday risk.";

export const metadata: Metadata = {
  alternates: { canonical: "/blog/" },
  title: blogTitle,
  description: blogDescription,
  openGraph: {
    type: "website",
    title: blogTitle,
    description: blogDescription,
    url: "/blog/",
    siteName: "China Supply Radar",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "China Supply Radar inventory and sourcing guides preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: blogTitle,
    description: blogDescription,
    images: ["/og-image.svg"],
  },
};

const blogPageUrl = "https://chinasupplyradar.com/blog/";
const guideEntries = [
  ...seoArticles.map((article) => ({
    slug: article.slug,
    title: article.title,
  })),
  ...editorialGuides.map((guide) => ({
    slug: guide.slug,
    title: guide.title,
  })),
];
const blogSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${blogPageUrl}#page`,
  url: blogPageUrl,
  name: blogTitle,
  description: blogDescription,
  inLanguage: "en",
  isPartOf: {
    "@type": "WebSite",
    name: "China Supply Radar",
    url: "https://chinasupplyradar.com/",
  },
  mainEntity: {
    "@type": "ItemList",
    name: "China Holiday & Sourcing Guides",
    numberOfItems: guideEntries.length,
    itemListElement: guideEntries.map((guide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: guide.title,
      url: `https://chinasupplyradar.com/blog/${guide.slug}/`,
    })),
  },
};

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-base font-bold text-slate-950 dark:text-white">
            China Supply Radar
          </Link>
          <Link
            href="/"
            className="rounded-md border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:text-slate-200 dark:hover:border-slate-500"
          >
            Back home
          </Link>
        </nav>
      </header>

      <article className="mx-auto max-w-4xl px-5 py-14">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
          Blog
        </p>
        <h1 className="mt-4 text-4xl font-bold text-slate-950 dark:text-white">
          Inventory and sourcing planning guides
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
          Practical examples for understanding stock coverage, reorder timing, and supplier lead times.
        </p>

        <section className="mt-10">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">
            Featured 2027 Guides &amp; Shopify Comparisons
          </h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-5 dark:border-teal-800 dark:bg-teal-950/30">
              <h3 className="text-lg font-bold">
                <Link href="/chinese-new-year-2027-shopify-reorder-dates/" className="text-teal-800 underline underline-offset-4 dark:text-teal-300">
                  Shopify CNY 2027 Reorder Dates: Beat the Factory Cutoff
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                Why January factory cutoffs bind before Feb 6, plus worked coverage-day math and 30-day velocity rules.
              </p>
            </div>
            <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-5 dark:border-teal-800 dark:bg-teal-950/30">
              <h3 className="text-lg font-bold">
                <Link href="/shopify-supplier-lead-time-tracking/" className="text-teal-800 underline underline-offset-4 dark:text-teal-300">
                  Shopify Supplier Lead Times: Track Per SKU, Not Per Order
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                Measure order-to-receipt lead time per supplier and size reorder triggers on worst realistic shipments.
              </p>
            </div>
            <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-5 dark:border-teal-800 dark:bg-teal-950/30">
              <h3 className="text-lg font-bold">
                <Link href="/shopify-inventory-app-pricing/" className="text-teal-800 underline underline-offset-4 dark:text-teal-300">
                  Shopify Inventory App Pricing: Flat Fee vs Revenue Share
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                How Shopify inventory apps bill across GMV, order, SKU, and flat tiers — and how to model peak-month cost.
              </p>
            </div>
            <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-5 dark:border-teal-800 dark:bg-teal-950/30">
              <h3 className="text-lg font-bold">
                <Link href="/chinese-new-year-2027-shopify-inventory-checklist/" className="text-teal-800 underline underline-offset-4 dark:text-teal-300">
                  2027 Chinese New Year (Feb 6) Shopify Inventory Checklist
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
                Per-SKU pre-CNY worksheet covering factory shutdown dates, 80-day stockout traps, and port buffers.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
              <h3 className="text-lg font-bold">
                <Link href="/stocky-alternative/" className="text-teal-700 underline underline-offset-4 dark:text-teal-300">
                  Best Free Shopify Stocky Alternative (Post-Aug 2026)
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Data export steps, what native Shopify Purchase Orders handle free, and flat-rate forecasting for 50–300+ SKUs.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
              <h3 className="text-lg font-bold">
                <Link href="/inventory-planner-alternative/" className="text-teal-700 underline underline-offset-4 dark:text-teal-300">
                  Affordable Inventory Planner &amp; Prediko Alternative
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Compare deterministic coverage-day math and flat $0–$29.99/mo pricing against GMV-tiered enterprise suites.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 sm:col-span-2">
              <h3 className="text-lg font-bold">
                <Link href="/fabrikator-alternative/" className="text-teal-700 underline underline-offset-4 dark:text-teal-300">
                  Affordable Fabrikatör Alternative for Shopify (Zero GMV Tax)
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                When to choose a lightweight flat-rate China reorder planner instead of a $99+/mo backorder and PO suite.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">
            China Holiday &amp; Sourcing Guides
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            Holiday calendars, factory shutdowns, and marketplace-specific reorder planning.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {seoArticles.map((article) => (
              <div
                key={article.slug}
                className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900"
              >
                <h3 className="text-lg font-bold">
                  <Link
                    href={`/blog/${article.slug}/`}
                    className="text-teal-700 underline underline-offset-4 dark:text-teal-300"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {article.metaDescription}
                </p>
              </div>
            ))}
          </div>
        </section>

        <h2 className="mt-14 text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
          Worked Reorder Math &amp; Operational Articles
        </h2>
        <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"><h2 className="text-2xl font-bold"><Link href="/blog/prioritize-sku-reorders/" className="text-teal-700 underline dark:text-teal-300">Which SKU should you review for reorder first?</Link></h2><p className="mt-4 leading-7">Compare three SKUs by timing, then check incoming orders and assumptions before deciding what to buy.</p></section>
        <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"><h2 className="text-2xl font-bold"><Link href="/blog/recalculate-reorder-after-delay/" className="text-teal-700 underline dark:text-teal-300">Supplier delayed your order? Recalculate from today’s stock</Link></h2><p className="mt-4 leading-7">Update the stock snapshot and distinguish a new order from a purchase order already in progress.</p></section>
        <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"><h2 className="text-2xl font-bold"><Link href="/blog/choose-daily-sales-reorder/" className="text-teal-700 underline dark:text-teal-300">Which daily sales number should you use for a reorder calculation?</Link></h2><p className="mt-4 leading-7">Compare ordinary sales, promotions and stockout periods before choosing a demand assumption.</p></section>
        <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"><h2 className="text-2xl font-bold"><Link href="/blog/shopify-available-stock-reorder/" className="text-teal-700 underline dark:text-teal-300">Which Shopify inventory number belongs in your reorder calculation?</Link></h2><p className="mt-4 leading-7">Choose the stock input, avoid subtracting commitments twice, and keep incoming receipts on their own timeline.</p></section>
        <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"><h2 className="text-2xl font-bold"><Link href="/blog/inbound-inventory-reorder-timeline/" className="text-teal-700 underline dark:text-teal-300">Does an inbound order change your reorder timing?</Link></h2><p className="mt-4 leading-7">Daily stock tables for on-time and delayed receipts, with a downloadable CSV and separate lost-sales and back-order examples.</p></section>
        <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
          <h2 className="text-2xl font-bold"><Link href="/blog/supplier-lead-time-checklist/" className="text-teal-700 underline dark:text-teal-300">Supplier lead time checklist: what to confirm before reordering</Link></h2>
          <p className="mt-4 leading-7">Eight questions to ask, a message you can adapt, and an example of how missing delivery days change your reorder window.</p>
        </section>
        <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
          <h2 className="text-2xl font-bold"><Link href="/blog/calculate-reorder-window/" className="text-teal-700 underline dark:text-teal-300">How to calculate your reorder window from stock and lead time</Link></h2>
          <p className="mt-4 leading-7">A worked example using 300 units, daily sales, production, shipping and a planning buffer.</p>
        </section>
      </article>
    </main>
  );
}
