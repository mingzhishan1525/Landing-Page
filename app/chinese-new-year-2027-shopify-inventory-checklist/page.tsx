import Link from "next/link";
import type { Metadata } from "next";
import TrackedLink from "../components/TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

export const metadata: Metadata = {
  title:
    "2027 Chinese New Year (Feb 6) Shopify Inventory & Reorder Cutoff Checklist | China Supply Radar",
  description:
    "Chinese New Year 2027 starts Feb 6, 2027. See why 80 days of stock cover can still cause a March stockout, calculate your China factory order cutoff date, and automate alerts free for 50 Shopify SKUs.",
  alternates: {
    canonical: "/chinese-new-year-2027-shopify-inventory-checklist/",
  },
  openGraph: {
    title:
      "2027 Chinese New Year (Feb 6) Shopify Inventory & Reorder Cutoff Checklist",
    description:
      "Exact 2027 CNY factory shutdown timeline, reorder buffer math, and free Shopify inventory alerts for up to 50 SKUs.",
    url: "/chinese-new-year-2027-shopify-inventory-checklist/",
  },
};

const timeline = [
  {
    window: "Mid-December 2026 – Jan 5, 2027",
    status: "Last safe standard PO window",
    detail:
      "Most Guangdong and Zhejiang factories lock pre-CNY production slots here. Any SKU with under 95 days of stock coverage should be audited now.",
  },
  {
    window: "Jan 10 – Jan 25, 2027",
    status: "Factory cutoffs & port congestion",
    detail:
      "Workers begin traveling home early, freight rates spike, and new production orders are routinely deferred until after the holiday.",
  },
  {
    window: "Feb 6 – Feb 20, 2027",
    status: "Official Chinese New Year shutdown",
    detail:
      "Chinese New Year 2027 begins Feb 6 (Year of the Goat). Most factories, domestic trucking, and customs brokers pause operations for 2+ weeks.",
  },
  {
    window: "Late Feb – Mid March 2027",
    status: "Post-holiday ramp & backlog queue",
    detail:
      "Lines restart gradually with worker turnover and backlogged POs. Real door-to-door replenishment frequently stretches to 60–75 days.",
  },
];

const faqs = [
  {
    question: "When is Chinese New Year 2027 and when do factories actually close?",
    answer:
      "Chinese New Year 2027 starts on February 6, 2027, with the core shutdown running roughly Feb 6–20, 2027. However, many China suppliers stop accepting new pre-holiday production orders 2 to 4 weeks earlier in early-to-mid January.",
  },
  {
    question: "Why can a SKU with 80 days of stock cover still stock out during CNY 2027?",
    answer:
      "Suppose you hold 320 units selling 4/day (80 days of cover, running out around early March) with a normal 28-day lead time. Static forecasting says your latest reorder date is Feb 6 — which is Day 1 of Chinese New Year. By then factories are closed and lead time doubles, causing a multi-week stockout.",
  },
  {
    question: "How much extra lead-time buffer should Shopify brands add for CNY 2027?",
    answer:
      "As a practical rule of thumb, add +30 to +45 days of temporary buffer to your normal China supplier lead time for any replenishment order whose window touches January 15 through March 1, 2027, and verify exact closure dates directly with your factory.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function Cny2027ChecklistPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-base font-bold text-slate-950 dark:text-white">
            China Supply Radar
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium">
            <Link href="/tools/holiday-calculator/" className="text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
              CNY Calculator
            </Link>
            <Link href="/pricing/" className="hidden text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white sm:inline">
              Pricing
            </Link>
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "cny_2027_nav")}
              buttonName="shopify_install"
              eventSource="cny_2027_checklist"
              className="rounded-md bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
            >
              Automate Free (50 SKUs)
            </TrackedLink>
          </div>
        </nav>
      </header>

      <article className="mx-auto max-w-4xl px-5 py-14">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-300">
          2027 China Supply Chain Cutoff Guide
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
          2027 Chinese New Year (Feb 6): Shopify Inventory &amp; Reorder Cutoff Checklist
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
          Chinese New Year 2027 starts on <strong>February 6, 2027</strong>. If your Shopify store sources from Guangdong, Zhejiang, or Jiangsu factories, standard reorder formulas will alert you weeks too late. Here is the exact math behind the Q1 CNY stockout trap and the 3 checks to run this week.
        </p>

        <section className="mt-10 rounded-lg border border-amber-300 bg-amber-50 p-6 dark:border-amber-800 dark:bg-amber-950/40">
          <h2 className="text-xl font-bold text-amber-950 dark:text-amber-100">
            Worked Example: Why &ldquo;80 Days of Stock Cover&rdquo; Still Stocks Out in March
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-amber-950 dark:text-amber-100">
            <li>
              <strong>Current Available stock:</strong> 320 units selling 4 units/day = <strong>80 days of cover</strong> (projected stockout ~March 6).
            </li>
            <li>
              <strong>Normal supplier lead time + safety buffer:</strong> 21 + 7 = 28 days.
            </li>
            <li>
              <strong>What static forecasting tells you:</strong> &ldquo;Relax, your latest reorder date isn&apos;t until <strong>February 6</strong>.&rdquo;
            </li>
            <li>
              <strong>What actually happens:</strong> February 6 is <strong>Day 1 of Chinese New Year</strong>. Your factory stopped taking new runs in mid-January, real lead time jumps to 60–75 days, and your hero SKU sits out of stock for a full month.
            </li>
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">2027 Chinese New Year Factory Shutdown Timeline</h2>
          <div className="mt-6 space-y-4">
            {timeline.map((item) => (
              <div
                key={item.window}
                className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-teal-700 dark:text-teal-300">
                    {item.window}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                    {item.status}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">3-Step CNY 2027 Audit to Run This Week</h2>
          <ol className="mt-5 list-decimal space-y-4 pl-5 text-base leading-7 text-slate-700 dark:text-slate-200">
            <li>
              <strong>Audit every China-sourced SKU under 95 days of Available cover</strong> (use Shopify <em>Available</em> inventory, never <em>On Hand</em>, so unshipped committed orders do not mask risk).
            </li>
            <li>
              <strong>Add +30 to +45 temporary buffer days</strong> to any SKU whose normal reorder date falls between January 15 and March 1, 2027.
            </li>
            <li>
              <strong>Lock a 30% deposit or split-shipment slot now</strong> if Q4 cash flow is tight, so your factory allocates raw materials before the January cutoff.
            </li>
          </ol>
        </section>

        <section className="mt-12 rounded-lg border border-teal-200 bg-white p-6 dark:border-teal-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold">
            Run this automatically across your Shopify store (Free up to 50 SKUs)
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            China Supply Radar syncs your live Shopify inventory and 30-day sales velocity, overlays the 2027 Chinese New Year shutdown window, and lets you run a 1-click PII-free AI Supply Chain Diagnosis (2 free/month on Free, or $9.99/mo flat on AI Pro for 300 SKUs &amp; Weekly AI Briefs — zero GMV tax).
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "cny_2027_cta")}
              buttonName="shopify_install"
              eventSource="cny_2027_checklist"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Install Free on Shopify (50 SKUs)
            </TrackedLink>
            <Link
              href="/tools/holiday-calculator/"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-900 hover:border-slate-400 dark:border-slate-700 dark:text-white"
            >
              Open Interactive CNY Calculator
            </Link>
            <Link
              href="/chinese-new-year-2027-shopify-reorder-dates/"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-900 hover:border-slate-400 dark:border-slate-700 dark:text-white"
            >
              Read Reorder Date Formula
            </Link>
            <Link
              href="/stocky-alternative/"
              className="inline-flex min-h-11 items-center justify-center rounded-md border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-900 hover:border-slate-400 dark:border-slate-700 dark:text-white"
            >
              Compare Stocky Alternatives
            </Link>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">FAQ</h2>
          <div className="mt-5 space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <h3 className="text-base font-bold">{faq.question}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}
