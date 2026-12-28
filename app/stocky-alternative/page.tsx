import Link from "next/link";
import type { Metadata } from "next";
import TrackedLink from "../components/TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

import { PlanningFacts, stockyGuide } from "../components/PlanningFacts";
import { defaultOgImages } from "@/lib/og";

const title = "Shopify Stocky Alternative for China Supplier Reorders";
const description = "Stocky closed in 2026. Compare Shopify inventory tools, rebuild your supplier list manually and estimate when to reorder from China.";
const path = "/stocky-alternative/";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    images: defaultOgImages, title, description, url: path },
  twitter: { title, description, card: "summary_large_image" },
};

const rows = [
  ["Availability", "Inventory management in Shopify admin", "Discontinued August 31, 2026", "Listed on the Shopify App Store"],
  ["Supplier records", "Historical Stocky supplier links cannot be imported", "Suppliers cannot be exported", "Rebuild from your own records and link variants manually"],
  ["Order history", "Historical Stocky PO status and received quantities cannot be imported", "APIs stopped August 31, 2026", "Deterministic math from a Shopify inventory snapshot and the last 30 days of orders"],
  ["Supplier lead time", "Unverified here", "Discontinued", "Saved lead time and buffer for the supplier linked to a variant"],
  ["2027 Spring Festival reference", "Unverified here", "Discontinued", "Check 5–13 February 2027 against supplier dates manually. The app does not deduct shutdown days automatically."],
];

export default function StockyAlternativePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <header className="border-b border-slate-200 dark:border-slate-800">
        <nav className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-4 text-sm font-semibold">
          <Link href="/">China Supply Radar</Link>
          <Link className="hidden sm:inline" href="/pricing/">Pricing</Link>
          <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "stocky_alternative_nav")}
              buttonName="shopify_install"
              eventSource="stocky_alternative"
              className="rounded-md bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
            >
              Get Started for Free
            </TrackedLink>
        </nav>
      </header>
      <article className="mx-auto max-w-5xl px-5 py-12 leading-7">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-700 dark:text-teal-300">Shopify inventory planning</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">Shopify Stocky alternative for brands sourcing from China</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8">Shopify discontinued Stocky on August 31, 2026. If you relied on Stocky for ordering, start by collecting supplier details from your invoices and purchase orders. <a className="underline" href={stockyGuide}>Read Shopify’s transition guide</a>.</p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <TrackedLink
            href={withUtm(growthLinks.shopifyInstallUrl, "stocky_alternative_hero")}
            buttonName="shopify_install"
            eventSource="stocky_alternative"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-teal-600 px-6 py-3 text-base font-semibold text-white hover:bg-teal-700"
          >
              Get Started for Free
            </TrackedLink>
          <Link className="underline" href="/pricing/">Review pricing</Link>
        </div>
        <section className="mt-12">
          <h2 className="text-2xl font-bold">What to check before switching</h2>
          <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[720px] text-left text-sm leading-6">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr>{["Capability", "Shopify native", "Stocky (discontinued)", "China Supply Radar"].map(label => <th key={label} className="p-4">{label}</th>)}</tr>
              </thead>
              <tbody>
                {rows.map(([step, ...values]) => (
                  <tr key={step} className="border-t border-slate-200 align-top dark:border-slate-800">
                    <th scope="row" className="p-4">
                      {step}
                      <a className="block text-xs font-normal underline" href="#sources">Sources</a>
                    </th>
                    {values.map(value => <td className="p-4" key={value}>{value}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section id="sources" className="mt-4 space-y-2 text-sm leading-6">
          <h3 className="font-bold">Sources · 20 December 2026</h3>
          <p>For native inventory, migration limits and Stocky dates, see <a className="underline" href={stockyGuide}>Shopify Help Center</a>. For China Supply Radar, see the Shopify App Store listing linked above, <a className="underline" href="#availability">feature availability notes</a> and <Link className="underline" href="/supplier-migration-kit/">manual migration guide</Link>. Unverified entries indicate gaps in this comparison.</p>
        </section>
        <PlanningFacts />
        <section className="mt-8 space-y-3">
          <h2 className="text-2xl font-bold">Is this a fit for your store?</h2>
          <p>If you source from China and need to decide when to reorder a SKU, use the estimated deadline to check your supplier’s production window before a holiday. To see which SKUs the app flags from your own store data, read the <Link className="underline" href="/shopify/">Shopify app overview</Link>.</p>
          <p>If you need warehouse transfers, purchase approvals, lot expiry tracking or full ERP and accounting integrations, choose a tool built for those workflows.</p>
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Which Stocky alternative fits which need</h2>
          <p className="mt-4 max-w-3xl">“Stocky alternative” is used for several different jobs. Start from what you actually relied on Stocky for.</p>
          <ul className="mt-5 max-w-3xl space-y-3">
            <li><strong>Reorder dates for each SKU, with a supplier lead time saved per variant.</strong> Use the <Link className="underline" href="/shopify/">Shopify inventory and reorder app overview</Link>: it estimates coverage and the reorder date from a dated inventory snapshot and the last 30 days of orders.</li>
            <li><strong>Forecasting and purchase planning from Shopify sales.</strong> Read the <Link className="underline" href="/inventory-planner-alternative/">Inventory Planner alternative comparison</Link> first, then check each vendor’s published price before you commit.</li>
            <li><strong>Order management, landed cost and accounting rather than planning.</strong> See <Link className="underline" href="/prediko-vs-cin7/">Prediko vs Cin7</Link>, which separates a planning app from an order-management system.</li>
            <li><strong>Warehouse transfers, purchase approvals or lot expiry tracking.</strong> Choose a tool built for those workflows. A reorder-date estimator does not replace them.</li>
          </ul>
        </section>
        <section className="mt-12">
          <h2 className="text-2xl font-bold">Stocky replacement: short answers</h2>
          <div className="mt-5 max-w-3xl space-y-6">
            <div>
              <h3 className="font-bold">When did Stocky stop working?</h3>
              <p className="mt-1">Shopify discontinued Stocky on August 31, 2026. The date, and what Shopify admin inventory does and does not cover, are in <a className="underline" href={stockyGuide}>Shopify’s transition guide</a>. Our table above marks the entries we could not verify.</p>
            </div>
            <div>
              <h3 className="font-bold">Can I import my Stocky suppliers and purchase orders?</h3>
              <p className="mt-1">No. Stocky does not export supplier records, and historical PO status and received quantities cannot be imported. Rebuild the supplier list from your own invoices and purchase orders, then link each supplier to its variants — the <Link className="underline" href="/supplier-migration-kit/">Supplier Migration Kit</Link> lists the fields to confirm.</p>
            </div>
            <div>
              <h3 className="font-bold">What does a reorder date actually depend on?</h3>
              <p className="mt-1">Two inputs decide it: a dated inventory snapshot and the sales window used for daily sales. The estimate is arithmetic, so the snapshot date and the 30-day window matter more than the tool you pick.</p>
            </div>
            <div>
              <h3 className="font-bold">Does it account for the 2027 Spring Festival?</h3>
              <p className="mt-1">Not automatically. You save a lead time and buffer per supplier and apply the factory’s own closure and restart dates yourself. The <Link className="underline" href="/chinese-new-year-2027-factory-shutdown-calendar/">2027 factory shutdown calendar</Link> lists the official 5–13 February dates and the last order date for each total lead time.</p>
            </div>
            <div>
              <h3 className="font-bold">What if I need purchase orders and approvals?</h3>
              <p className="mt-1">Then an estimator is the wrong category. Check whether the tool you shortlist raises, approves and receives purchase orders, and compare the <Link className="underline" href="/shopify-inventory-app-pricing/">pricing models</Link> before installing: flat fee and revenue share behave very differently at low order volume.</p>
            </div>
          </div>
        </section>
        <section className="mt-10 grid gap-5 md:grid-cols-3">
          <div><h3 className="mb-2 font-bold">1. Estimate stock coverage</h3>Coverage and reorder dates are calculated deterministically from a Shopify inventory snapshot and the last 30 days of orders. Check the snapshot date first.</div>
          <div><h3 className="mb-2 font-bold">2. Built for China lead times</h3>Set a lead time per supplier. Compare the latest reorder date with the factory’s confirmed closure. Apply any additional delay manually.</div>
          <div><h3 className="mb-2 font-bold">3. Rebuild supplier records</h3>Stocky does not export suppliers. Use your own purchase records and confirm details before linking variants. <Link className="underline" href="/supplier-migration-kit/">Download the Supplier Migration Kit</Link>.</div>
        </section>
        <section className="mt-12 rounded-xl bg-slate-950 p-7 text-center text-white dark:bg-teal-950">
          <h2 className="text-2xl font-bold">Install China Supply Radar and see your own reorder dates</h2>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-6">
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "stocky_alternative_footer")}
              buttonName="shopify_install"
              eventSource="stocky_alternative"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-teal-500 px-6 py-3 text-base font-semibold text-slate-950 hover:bg-teal-400"
            >
              Get Started for Free
            </TrackedLink>
            <Link className="underline" href="/tools/holiday-calculator/">Try the holiday calculator</Link>
          </div>
        </section>
        <div className="mt-6 flex flex-wrap gap-5 text-sm underline">
          <Link href="/inventory-planner-alternative/">Inventory Planner alternative</Link>
          <Link href="/chinese-new-year-2027-shopify-inventory-checklist/">2027 CNY checklist</Link>
          <Link href="/chinese-new-year-2027-shopify-reorder-dates/">Calculate reorder dates</Link>

        </div>
      </article>
    </main>
  );
}
