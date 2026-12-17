import Link from "next/link";
import type { Metadata } from "next";
import TrackedLink from "../components/TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

export const metadata: Metadata = {
  title:
    "Affordable Fabrikatör Alternative for Shopify (Zero GMV Tax) | China Supply Radar",
  description:
    "Comparing Fabrikatör alternatives for lean Shopify brands sourcing from China? China Supply Radar tracks stock coverage, reorder dates, and 2027 CNY factory cutoffs free up to 50 SKUs or $9.99/mo flat.",
  alternates: {
    canonical: "/fabrikator-alternative/",
  },
  openGraph: {
    title:
      "Affordable Fabrikatör Alternative for Shopify (Zero GMV Tax)",
    description:
      "Free forever for up to 50 Shopify SKUs; flat $9.99/mo AI Pro with zero GMV revenue tiers and built-in 2027 Chinese New Year factory shutdown alerts.",
    url: "/fabrikator-alternative/",
    type: "article",
  },
};

const comparisonRows = [
  {
    dimension: "Starting Price",
    csr: "Free forever (up to 50 active SKUs & 5 suppliers)",
    fabrikator: "Publicly discussed 2026 tiers start around $99+/mo; verify current pricing on Fabrikatör's listing",
  },
  {
    dimension: "GMV / Order Volume Tiers",
    csr: "Zero GMV tax — flat $9.99/mo (AI Pro, 300 SKUs) or $29.99/mo (AI Business, Unlimited)",
    fabrikator: "Enterprise/growth tiers scale with store revenue and backorder features",
  },
  {
    dimension: "China Factory & 2027 CNY Cutoffs",
    csr: "Built-in Feb 6–20, 2027 CNY & China holiday windows mapped per supplier",
    fabrikator: "General lead-time settings; manual holiday buffer adjustments",
  },
  {
    dimension: "Deterministic Math + AI Copilot",
    csr: "Deterministic coverage days & reorder dates + PII-free AI prioritization & weekly briefs",
    fabrikator: "Demand forecasting paired with PO automation and backorders",
  },
  {
    dimension: "Backorders, Bundles & Full PO Suite",
    csr: "Not included — focused strictly on risk forecasting & reorder timing (pairs with $0 native Shopify POs)",
    fabrikator: "Strong native backorder/preorder selling, bundles, and full PO workflows",
  },
];

const faqs = [
  {
    question: "When should a Shopify store choose China Supply Radar instead of Fabrikatör?",
    answer:
      "If you run a lean Shopify catalog (10–300 SKUs) sourcing from China and primarily need exact days of stock cover, latest reorder dates, and 2027 Chinese New Year factory shutdown alerts without paying $99+/month, China Supply Radar covers 50 SKUs free forever and caps AI Pro at $9.99/month flat.",
  },
  {
    question: "What does Fabrikatör do that China Supply Radar intentionally leaves out?",
    answer:
      "Fabrikatör is built for brands that need integrated backorder/preorder capture, complex bundle forecasting, and automated PO workflows. China Supply Radar intentionally stays lightweight and read-only — it never modifies store inventory or checkout, and pairs cleanly with Shopify's $0 native Purchase Orders and Transfers.",
  },
  {
    question: "Does China Supply Radar charge more as my Shopify store revenue grows?",
    answer:
      "No. Every paid tier is billed at a flat 30-day USD rate through Shopify App Billing ($9.99/month AI Pro for up to 300 SKUs; $29.99/month AI Business for unlimited SKUs) with zero GMV tiers.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Affordable Fabrikatör Alternative for Shopify (Zero GMV Tax)",
  description:
    "Compare China Supply Radar and Fabrikatör for lean Shopify stores sourcing from China: flat $0/$9.99/$29.99 pricing vs. $99+/mo tiers, 2027 CNY cutoffs, and honest feature boundaries.",
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  author: {
    "@type": "Organization",
    name: "China Supply Radar",
    url: "https://chinasupplyradar.com/",
  },
  publisher: {
    "@type": "Organization",
    name: "China Supply Radar",
    url: "https://chinasupplyradar.com/",
  },
  mainEntityOfPage: "https://chinasupplyradar.com/fabrikator-alternative/",
};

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

export default function FabrikatorAlternativePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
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
            <Link
              href="/pricing/"
              className="text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
            >
              Pricing
            </Link>
            <Link
              href="/stocky-alternative/"
              className="hidden text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white sm:inline"
            >
              Stocky Alternative
            </Link>
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "fabrikator_alt_nav")}
              buttonName="shopify_install"
              eventSource="fabrikator_alternative"
              className="whitespace-nowrap rounded-md bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
            >
              Install Free (50 SKUs)
            </TrackedLink>
          </div>
        </nav>
      </header>

      <article className="mx-auto max-w-5xl px-5 py-14">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
          Flat-Rate Shopify Inventory Forecasting
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
          An affordable Fabrikatör alternative for lean Shopify brands sourcing from China.
        </h1>

        <section className="mt-6 rounded-xl border border-teal-200 bg-teal-50/70 p-6 dark:border-teal-800 dark:bg-teal-950/40">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800 dark:text-teal-300">
            Quick Summary
          </p>
          <p className="mt-2 text-base leading-7 text-slate-900 dark:text-slate-100">
            Fabrikatör is a strong choice if you need backorder selling and full
            PO automation at enterprise pricing. If you run a lean Shopify store
            sourcing from China and mainly need exact coverage days, latest
            reorder dates, and 2027 Chinese New Year (Feb 6) cutoff alerts,{" "}
            <strong>China Supply Radar</strong> is{" "}
            <strong>free forever up to 50 SKUs</strong> and{" "}
            <strong>$9.99/month flat</strong> for 300 SKUs + Weekly AI Reorder
            Briefs — with zero GMV tax.
          </p>
        </section>

        <div className="mt-7 flex flex-wrap gap-3">
          <TrackedLink
            href={withUtm(growthLinks.shopifyInstallUrl, "fabrikator_alt_hero")}
            buttonName="shopify_install"
            eventSource="fabrikator_alternative"
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-600 px-6 py-3 text-base font-semibold text-white hover:bg-teal-700"
          >
            Install Free on Shopify (50 SKUs)
          </TrackedLink>
          <Link
            href="/pricing/"
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-900 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            Compare All 3 Flat Plans
          </Link>
        </div>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">
            Side-by-side comparison: China Supply Radar vs. Fabrikatör
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Competitor pricing notes reflect publicly discussed 2026 tiers; always verify current plans on each vendor&apos;s Shopify App Store listing.
          </p>
          <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60">
                  <th className="p-4 font-bold">Criteria</th>
                  <th className="p-4 font-bold text-teal-700 dark:text-teal-300">China Supply Radar</th>
                  <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Fabrikatör</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {comparisonRows.map((row) => (
                  <tr key={row.dimension}>
                    <td className="p-4 font-semibold">{row.dimension}</td>
                    <td className="p-4 text-slate-900 dark:text-slate-100">{row.csr}</td>
                    <td className="p-4 text-slate-600 dark:text-slate-400">{row.fabrikator}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-teal-200 bg-white p-6 dark:border-teal-800 dark:bg-slate-900">
            <h2 className="text-xl font-bold text-teal-800 dark:text-teal-300">
              Choose China Supply Radar if...
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700 dark:text-slate-300">
              <li>You want a lightweight post-Stocky reorder tool without paying $99+/month.</li>
              <li>Your factories are in Guangdong, Zhejiang, or Yiwu and you need built-in 2027 Chinese New Year (Feb 6–20) cutoff warnings.</li>
              <li>You want deterministic stock coverage math plus PII-free Weekly AI Reorder Briefs at $9.99/mo flat (or $0/mo up to 50 SKUs).</li>
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-bold">Choose Fabrikatör if...</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 dark:text-slate-300">
              <li>Backorder and preorder revenue capture on your storefront is a primary revenue driver.</li>
              <li>You want multi-component bundle planning and end-to-end PO automation inside one paid operations platform.</li>
            </ul>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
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

        <section className="mt-14 rounded-xl bg-slate-950 p-8 text-center text-white dark:bg-teal-950/60">
          <h2 className="text-2xl font-bold">
            Try deterministic China reorder alerts on your store — $0 for 50 SKUs
          </h2>
          <p className="mt-3 text-slate-300">
            Read-only Shopify scopes · Zero customer PII in AI · Flat $9.99/mo AI Pro with zero GMV tax.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "fabrikator_alt_footer")}
              buttonName="shopify_install"
              eventSource="fabrikator_alternative"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-500 px-6 py-3 text-base font-semibold text-slate-950 hover:bg-teal-400"
            >
              Install China Supply Radar Free
            </TrackedLink>
            <Link
              href="/inventory-planner-alternative/"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md border border-slate-600 px-6 py-3 text-base font-semibold text-white hover:border-slate-400"
            >
              Compare Inventory Planner &amp; Prediko
            </Link>
            <Link
              href="/chinese-new-year-2027-shopify-reorder-dates/"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md border border-slate-600 px-6 py-3 text-base font-semibold text-white hover:border-slate-400"
            >
              2027 CNY Reorder Formula
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
