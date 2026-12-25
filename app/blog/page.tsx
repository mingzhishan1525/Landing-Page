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
                <Link href="/shopify/" className="text-teal-700 underline underline-offset-4 dark:text-teal-300">
                  China Supply Radar for Shopify
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Days of cover and a reorder date per SKU, using the supplier lead time you save.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
              <h3 className="text-lg font-bold">
                <Link href="/stocky-alternative/" className="text-teal-700 underline underline-offset-4 dark:text-teal-300">
                  Planning after Shopify Stocky
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Check which records can be recovered and rebuild supplier details by hand.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
              <h3 className="text-lg font-bold">
                <Link href="/inventory-planner-alternative/" className="text-teal-700 underline underline-offset-4 dark:text-teal-300">
                  Inventory Planner alternative
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Check inventory coverage and supplier lead times before choosing a planning tool.
                Comparing the two big forecasting suites? Read{" "}
                <Link href="/prediko-vs-inventory-planner/" className="underline">
                  Prediko vs Inventory Planner
                </Link>
                .
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900 sm:col-span-2">
              <h3 className="text-lg font-bold">
                <Link href="/fabrikator-alternative/" className="text-teal-700 underline underline-offset-4 dark:text-teal-300">
                  Affordable Fabrikatör Alternative for Shopify
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Review how to estimate reorder dates for suppliers in China.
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
        {editorialGuides.map((guide) => (
          <section
            key={guide.slug}
            className="mt-10 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"
          >
            <h2 className="text-2xl font-bold">
              <Link
                href={`/blog/${guide.slug}/`}
                className="text-teal-700 underline dark:text-teal-300"
              >
                {guide.title}
              </Link>
            </h2>
            <p className="mt-4 leading-7">{guide.metaDescription}</p>
          </section>
        ))}
      </article>
    </main>
  );
}
