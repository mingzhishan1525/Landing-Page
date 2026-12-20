import Link from "next/link";
import type { Metadata } from "next";
import TrackedLink from "../components/TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

import { PlanningFacts, stockyGuide } from "../components/PlanningFacts";

const title = "Shopify Stocky alternative for Shopify reorder planning";
const description = "Estimate inventory coverage and reorder dates for Shopify variants. Check supplier lead times, compare holiday dates and review the limits before installing.";
const path = "/stocky-alternative/";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path },
  twitter: { title, description, card: "summary_large_image" },
};

const rows = [
  ["Stock coverage", "Deterministic math from a Shopify inventory snapshot and the last 30 days of orders", "Check the snapshot date and compare the sales window with recent promotions."],
  ["Supplier lead time", "Saved lead time and buffer for the supplier linked to a variant", "Verify production and shipping times against recent receipts."],
  ["2027 Spring Festival reference", "5–13 February 2027 public holiday (国办发明电〔2026〕10号)", "Confirm closures per supplier. The app does not deduct shutdown days automatically."],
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
              Install on Shopify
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
              Try the Shopify app
            </TrackedLink>
          <Link className="underline" href="/pricing/">Review pricing</Link>
        </div>
        <section className="mt-12">
          <h2 className="text-2xl font-bold">What to check before switching</h2>
          <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[610px] text-left text-sm leading-6">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr>{["Planning step", "China Supply Radar", "Your checks"].map(label => <th key={label} className="p-4">{label}</th>)}</tr>
              </thead>
              <tbody>
                {rows.map(([step, ...values]) => (
                  <tr key={step} className="border-t border-slate-200 align-top dark:border-slate-800">
                    <th scope="row" className="p-4">{step}</th>
                    {values.map(value => <td className="p-4" key={value}>{value}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <PlanningFacts />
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
