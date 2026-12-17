import Link from "next/link";
import type { Metadata } from "next";
import TrackedLink from "../components/TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

export const metadata: Metadata = {
  title:
    "Affordable Inventory Planner & Prediko Alternative for Shopify (Zero GMV Tax) | China Supply Radar",
  description:
    "Looking for a flat-rate Shopify alternative to Inventory Planner, Prediko, or Fabrikatör? China Supply Radar tracks stock coverage, reorder dates, and 2027 CNY buffers free up to 50 SKUs or $9.99/mo flat.",
  alternates: {
    canonical: "/inventory-planner-alternative/",
  },
  openGraph: {
    title:
      "Affordable Inventory Planner & Prediko Alternative for Shopify (Zero GMV Tax)",
    description:
      "Stop paying $49–$249+/month GMV-tiered inventory forecasting fees. Free forever for 50 Shopify SKUs; AI Pro $9.99/mo flat.",
    url: "/inventory-planner-alternative/",
  },
};

const comparisonRows = [
  {
    dimension: "Starting Price",
    csr: "Free forever (up to 50 active SKUs & 5 suppliers)",
    prediko: "Starts around $49–$119/mo depending on GMV tier",
    inventoryPlanner: "Enterprise quote / $249+/mo typical entry",
  },
  {
    dimension: "GMV / Revenue Tax",
    csr: "None — flat $9.99/mo (300 SKUs) or $29.99/mo (Unlimited)",
    prediko: "Scales upward as store revenue grows",
    inventoryPlanner: "Scales with revenue and catalog complexity",
  },
  {
    dimension: "China Factory & 2027 CNY Buffers",
    csr: "Built-in Feb 6–20, 2027 CNY & China holiday windows",
    prediko: "General seasonality & manual lead-time edits",
    inventoryPlanner: "Configurable manual lead-time rules",
  },
  {
    dimension: "AI Reorder Briefs",
    csr: "Built-in PII-free AI Copilot (2 free/mo; 30/mo on AI Pro)",
    prediko: "AI forecasting included at higher monthly cost",
    inventoryPlanner: "Statistical forecasting focus",
  },
  {
    dimension: "Best Fit Store Size",
    csr: "Lean Shopify brands (10–500 SKUs) sourcing from China",
    prediko: "Funded DTC brands needing full multi-SKU ERP workflows",
    inventoryPlanner: "High-GMV multi-warehouse omnichannel teams",
  },
];

const faqs = [
  {
    question: "Why switch from Inventory Planner or Prediko to China Supply Radar?",
    answer:
      "Enterprise forecasting tools like Inventory Planner and GMV-tiered tools like Prediko are built for large omnichannel teams and often cost $49 to $249+/month as revenue grows. If you run a lean Shopify store sourcing from China and primarily need exact days of cover, latest reorder dates, and 2027 Chinese New Year cutoff alerts, China Supply Radar covers up to 50 SKUs free forever and caps AI Pro at $9.99/month flat.",
  },
  {
    question: "What do enterprise tools offer that China Supply Radar intentionally leaves out?",
    answer:
      "To stay fast and affordable, China Supply Radar does not attempt to replace multi-warehouse ERP accounting, physical barcode stocktakes, or manufacturing Bills of Materials (BOMs). If you only need basic PO tracking alongside forecasting, Shopify's native Purchase Orders/Transfers ($0) pair cleanly with China Supply Radar.",
  },
  {
    question: "Is China Supply Radar safe to test alongside my current inventory tool?",
    answer:
      "Yes. China Supply Radar uses read-only Shopify product, inventory, and order scopes. It never modifies store inventory counts, purchase orders, or checkout, and optional AI diagnoses strip all customer PII and supplier contacts server-side.",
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

export default function InventoryPlannerAlternativePage() {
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
              href="/stocky-alternative/"
              className="hidden text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white sm:inline"
            >
              Stocky Alternative
            </Link>
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "inventory_planner_alt_nav")}
              buttonName="shopify_install"
              eventSource="inventory_planner_alternative"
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
          An affordable Inventory Planner &amp; Prediko alternative for Shopify — with zero GMV tax.
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          <strong>Short answer:</strong> If your Shopify store sources from China and you do not need a $100–$249+/month multi-warehouse ERP, <strong>China Supply Radar</strong> gives you deterministic stock coverage days, 2027 Chinese New Year cutoff warnings, and a PII-free AI Reorder Copilot — free forever up to 50 SKUs, or <strong>$9.99/month flat</strong> for 300 SKUs regardless of GMV.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <TrackedLink
            href={withUtm(growthLinks.shopifyInstallUrl, "inventory_planner_alt_hero")}
            buttonName="shopify_install"
            eventSource="inventory_planner_alternative"
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-600 px-6 py-3 text-base font-semibold text-white hover:bg-teal-700"
          >
            Install Free on Shopify (50 SKUs)
          </TrackedLink>
          <Link
            href="/pricing/"
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-900 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          >
            View All 3 Flat Plans
          </Link>
        </div>

        <section className="mt-14">
          <h2 className="text-2xl font-bold">
            Side-by-side comparison: China Supply Radar vs. Prediko vs. Inventory Planner
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Pricing ranges reflect publicly discussed 2026 Shopify App Store tiers; verify current quotes on each vendor&apos;s listing.
          </p>
          <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60">
                  <th className="p-4 font-bold">Criteria</th>
                  <th className="p-4 font-bold text-teal-700 dark:text-teal-300">China Supply Radar</th>
                  <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Prediko</th>
                  <th className="p-4 font-bold text-slate-600 dark:text-slate-300">Inventory Planner</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {comparisonRows.map((row) => (
                  <tr key={row.dimension}>
                    <td className="p-4 font-semibold">{row.dimension}</td>
                    <td className="p-4 text-slate-900 dark:text-slate-100">{row.csr}</td>
                    <td className="p-4 text-slate-600 dark:text-slate-400">{row.prediko}</td>
                    <td className="p-4 text-slate-600 dark:text-slate-400">{row.inventoryPlanner}</td>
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
              <li>You run a lean Shopify store (10–500 SKUs) sourcing from Chinese factories.</li>
              <li>You want exact stock coverage days and 2027 Chinese New Year (Feb 6) cutoff dates without paying a GMV growth tax.</li>
              <li>You are tired of exporting CSVs into ChatGPT every Sunday and want a built-in PII-free Weekly AI Reorder Brief for $9.99/mo flat.</li>
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="text-xl font-bold">
              Choose an enterprise ERP if...
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 dark:text-slate-300">
              <li>You manage 10+ multi-channel warehouses (Amazon FBA, wholesale EDI, retail POS) under one accounting ledger.</li>
              <li>You require physical warehouse barcode receiving, assembly BOMs, or custom ERP API syncs.</li>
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
          <h2 className="text-2xl font-bold">Test on your real Shopify SKUs in 60 seconds — $0</h2>
          <p className="mt-3 text-slate-300">
            Read-only sync. Free forever up to 50 SKUs. Flat $9.99/mo AI Pro with zero GMV tax.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "inventory_planner_alt_footer")}
              buttonName="shopify_install"
              eventSource="inventory_planner_alternative"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-500 px-6 py-3 text-base font-semibold text-slate-950 hover:bg-teal-400"
            >
              Install China Supply Radar Free
            </TrackedLink>
            <Link
              href="/fabrikator-alternative/"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md border border-slate-600 px-6 py-3 text-base font-semibold text-white hover:border-slate-400"
            >
              Compare Fabrikatör Alternative
            </Link>
            <Link
              href="/chinese-new-year-2027-shopify-inventory-checklist/"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md border border-slate-600 px-6 py-3 text-base font-semibold text-white hover:border-slate-400"
            >
              Read 2027 CNY Cutoff Checklist
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
