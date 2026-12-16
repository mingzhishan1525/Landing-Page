import Link from "next/link";
import type { Metadata } from "next";
import TrackedLink from "../components/TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

export const metadata: Metadata = {
  title:
    "Best Free Shopify Stocky Alternative (2026–2027) — Zero GMV Tax | China Supply Radar",
  description:
    "Replacing Shopify Stocky after its August 2026 sunset? China Supply Radar tracks stock coverage, reorder dates, and 2027 CNY factory delays free up to 50 SKUs, or $9.99/mo flat with zero GMV tax.",
  alternates: {
    canonical: "/stocky-alternative/",
  },
  openGraph: {
    title:
      "Best Free Shopify Stocky Alternative (2026–2027) — Zero GMV Tax | China Supply Radar",
    description:
      "Free forever up to 50 Shopify SKUs. Deterministic stockout forecasting, 2027 Chinese New Year buffers, and AI Pro at $9.99/mo flat.",
    url: "/stocky-alternative/",
  },
};

const comparisonRows = [
  {
    feature: "Starting Free Plan",
    csr: "Free forever (up to 50 active SKUs & 5 suppliers)",
    typical: "14-day trial cliff or $49–$99/mo minimum",
  },
  {
    feature: "GMV / Revenue Tax",
    csr: "Zero GMV tax — flat $9.99/mo (AI Pro) or $29.99/mo (AI Business)",
    typical: "Pricing jumps to $119–$299+/mo as store GMV grows",
  },
  {
    feature: "Stock Coverage & Reorder Dates",
    csr: "Deterministic math from synced Shopify inventory & 30-day orders",
    typical: "Often bundled inside heavy ERP setup",
  },
  {
    feature: "2027 Chinese New Year Buffers",
    csr: "Built-in Feb 6–20, 2027 CNY & China factory holiday windows",
    typical: "Manual calendar workarounds in spreadsheets",
  },
  {
    feature: "AI Reorder Prioritization",
    csr: "Optional PII-free AI Copilot (2 free/mo; 30/mo on AI Pro)",
    typical: "None, or merchants paste CSVs into ChatGPT manually",
  },
];

const faqs = [
  {
    question: "Why did Shopify merchants start looking for a Stocky alternative in late 2026?",
    answer:
      "Shopify sunsetted its native Stocky app on August 31, 2026. Small and mid-sized stores sourcing from China needed a simple way to calculate days of stock left and latest reorder dates without moving to $99–$199/month enterprise ERPs.",
  },
  {
    question: "Is China Supply Radar really free for up to 50 SKUs?",
    answer:
      "Yes. Up to 50 active Shopify SKUs, 5 Chinese suppliers, deterministic reorder date alerts, 2027 CNY risk checks, and 2 AI inventory diagnoses per month are included on the Free plan with no credit card and no trial cliff.",
  },
  {
    question: "Does pricing increase when my Shopify store revenue grows?",
    answer:
      "No. China Supply Radar uses flat monthly pricing through Shopify App Billing: $9.99/month for AI Pro (300 SKUs) and $29.99/month for AI Business (unlimited SKUs), regardless of store GMV.",
  },
  {
    question: "Does China Supply Radar modify my Shopify orders or checkout?",
    answer:
      "No. The app reads product, inventory, and order history solely to calculate stock coverage and reorder timing. Optional AI diagnoses use anonymized SKU metrics with zero customer PII.",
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

export default function StockyAlternativePage() {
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
            <Link href="/pricing/" className="text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white">
              Pricing
            </Link>
            <Link
              href="/chinese-new-year-2027-shopify-inventory-checklist/"
              className="hidden text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white sm:inline"
            >
              2027 CNY Guide
            </Link>
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "stocky_alternative_nav")}
              buttonName="shopify_install"
              eventSource="stocky_alternative"
              className="rounded-md bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
            >
              Install Free (50 SKUs)
            </TrackedLink>
          </div>
        </nav>
      </header>

      <article className="mx-auto max-w-5xl px-5 py-14">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
          Post-Stocky Shopify Inventory Planning
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
          A lightweight Shopify Stocky alternative built for China-sourced brands — with zero GMV tax.
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          After Shopify sunsetted Stocky in August 2026, lean stores with 10 to 300 SKUs got stuck between manual spreadsheets and $99–$199/month forecasting apps that tax your revenue growth. China Supply Radar gives you deterministic stock coverage, 2027 Chinese New Year cutoff alerts, and a PII-free AI Reorder Copilot — free forever up to 50 SKUs.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <TrackedLink
            href={withUtm(growthLinks.shopifyInstallUrl, "stocky_alternative_hero")}
            buttonName="shopify_install"
            eventSource="stocky_alternative"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-teal-600 px-6 py-3 text-base font-semibold text-white hover:bg-teal-700"
          >
            Install Free on Shopify (50 SKUs)
          </TrackedLink>
          <Link
            href="/pricing/"
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-900 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            Compare All 3 Flat Plans
          </Link>
        </div>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">
            How China Supply Radar compares to typical GMV-tiered Shopify forecasting apps
          </h2>
          <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60">
                  <th className="p-4 font-bold">Criteria</th>
                  <th className="p-4 font-bold text-teal-700 dark:text-teal-300">China Supply Radar</th>
                  <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Typical GMV-Tiered Apps</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {comparisonRows.map((row) => (
                  <tr key={row.feature}>
                    <td className="p-4 font-semibold">{row.feature}</td>
                    <td className="p-4 text-slate-800 dark:text-slate-100">{row.csr}</td>
                    <td className="p-4 text-slate-600 dark:text-slate-400">{row.typical}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-14 grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-bold">1. Deterministic math first</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              AI never invents your inventory counts. Stock coverage days, sales velocity, and latest reorder deadlines are calculated deterministically from live Shopify inventory and 30-day orders.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-bold">2. Built for China lead times</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Map each SKU to your Chinese supplier lead time and automatically catch reorders colliding with the Feb 6–20, 2027 Chinese New Year shutdown before factories close in mid-January.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-bold">3. Stop pasting CSVs into ChatGPT</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              Run a 1-click AI Inventory &amp; CNY Diagnosis inside Shopify Admin (2 free/mo, or 30/mo + Weekly AI Reorder Briefs on AI Pro for $9.99/mo flat) with zero customer PII sent.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
          <div className="mt-6 space-y-4">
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

        <section className="mt-14 rounded-lg bg-slate-950 p-8 text-center text-white dark:bg-teal-950/60">
          <h2 className="text-2xl font-bold">Ready to replace Stocky in under 60 seconds?</h2>
          <p className="mt-3 text-slate-300">
            Start free forever on up to 50 Shopify SKUs. No trial cliff and zero GMV growth tax.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "stocky_alternative_footer")}
              buttonName="shopify_install"
              eventSource="stocky_alternative"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-teal-500 px-6 py-3 text-base font-semibold text-slate-950 hover:bg-teal-400"
            >
              Install China Supply Radar Free
            </TrackedLink>
            <Link
              href="/tools/holiday-calculator/"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-600 px-6 py-3 text-base font-semibold text-white hover:border-slate-400"
            >
              Try Free 2027 CNY Calculator
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
