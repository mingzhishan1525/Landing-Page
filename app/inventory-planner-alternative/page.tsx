import Link from "next/link";
import type { Metadata } from "next";
import TrackedLink from "../components/TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

import { PlanningFacts } from "../components/PlanningFacts";
import PlanAnchor from "../components/PlanAnchor";
import { defaultOgImages } from "@/lib/og";

const title = "Inventory Planner alternative for Shopify reorder planning";
const description = "Estimate inventory coverage and reorder dates for Shopify variants. Check supplier lead times, compare holiday dates and review the limits before installing.";
const path = "/inventory-planner-alternative/";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    images: defaultOgImages, title, description, url: path },
  twitter: { title, description, card: "summary_large_image" },
};

const rows = [
  ["Stock coverage", "Deterministic math from a Shopify inventory snapshot and the last 30 days of orders", "Check the snapshot date and compare the sales window with recent promotions."],
  ["Supplier lead time", "Saved lead time and buffer for the supplier linked to a variant", "Verify production and shipping times against recent receipts."],
  ["2027 Spring Festival reference", "5–13 February 2027 public holiday (国办发明电〔2026〕10号)", "Confirm closures per supplier. The app does not deduct shutdown days automatically."],
];

export default function InventoryPlannerAlternativePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <header className="border-b border-slate-200 dark:border-slate-800">
        <nav className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-4 text-sm font-semibold">
          <Link href="/">China Supply Radar</Link>
          <Link className="hidden sm:inline" href="/pricing/">Pricing</Link>
          <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "inventory_planner_alt_nav")}
              buttonName="shopify_install"
              eventSource="inventory_planner_alternative"
              className="whitespace-nowrap rounded-md bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
            >
              Get Started for Free
            </TrackedLink>
        </nav>
      </header>
      <article className="mx-auto max-w-5xl px-5 py-12 leading-7">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-700 dark:text-teal-300">Shopify inventory planning</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">Inventory Planner alternative for brands sourcing from China</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8">Considering a switch from Inventory Planner? Try one variant with a known supplier lead time. Compare the estimated reorder date with your own purchase records and check which workflows you still need.</p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <TrackedLink
            href={withUtm(growthLinks.shopifyInstallUrl, "inventory_planner_alt_hero")}
            buttonName="shopify_install"
            eventSource="inventory_planner_alternative"
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-600 px-6 py-3 text-base font-semibold text-white hover:bg-teal-700"
          >
              Get Started for Free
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
        <section className="mt-12 space-y-5">
          <h2 className="text-2xl font-bold">Where Inventory Planner is genuinely strong</h2>
          <p className="max-w-3xl">Inventory Planner is built around demand forecasting and long-range purchase planning, and that is a different job from answering &ldquo;when does this order have to leave&rdquo;. If your problem is &ldquo;which of 400 variants runs out in eight weeks&rdquo;, a forecasting product is the right shape and a reorder-date tool will feel thin. Check their current listing for features and pricing before you decide, because both change.</p>
          <p className="max-w-3xl">The honest case for switching is narrow: your bottleneck is supplier dates rather than forecast accuracy, you already trust your own lead times, and you want the date in front of a supplier rather than a demand curve. If none of those three is true, keep the tool you have.</p>

          <h2 className="text-2xl font-bold">Four things to export before you switch</h2>
          <p className="max-w-3xl">Every planner is only as good as the inputs it inherits. Pull these out first, whichever product you land on:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>The variant-to-supplier mapping, including the SKUs that share a factory but not a lead time.</li>
            <li>The lead times and buffers you already trust, with the date you last verified each one against a real receipt.</li>
            <li>Open purchase orders with their promised ship dates, so nothing in transit disappears from the picture.</li>
            <li>Ninety days of order history per variant, which is the shortest window that survives a promotion month.</li>
          </ul>

          <h2 className="text-2xl font-bold">A 30-day switching test that costs nothing</h2>
          <ol className="list-decimal space-y-2 pl-6">
            <li>Pick five variants whose suppliers you can reach this week. Not your bestsellers — the ones where you already know the real dates.</li>
            <li>Run both products on the same five SKUs in the same week, so the sales history behind the numbers is identical.</li>
            <li>Compare each suggested reorder date with the date you actually placed the last purchase order.</li>
            <li>Count how often the tool&rsquo;s implied lead time was wrong and by how many days. That gap, not the interface, is what you are buying.</li>
            <li>Decide on that count. If the two products land within a few days of each other on SKUs you already understand, the switching cost buys you nothing.</li>
          </ol>

          <h2 className="text-2xl font-bold">Where the two approaches disagree most</h2>
          <p className="max-w-3xl">Holidays. Coverage-based tools treat February as ordinary days, then the factory stops for nine of them. This app shows the public holiday dates next to your reorder deadlines but does not deduct shutdown days from the number automatically, because supplier closures start before and end after the statutory holiday. Use the <Link className="underline" href="/tools/holiday-calculator/">holiday calculator</Link> for a first-pass date, then get the closure in writing from the supplier.</p>
        </section>
        <PlanningFacts />
        <p className="mt-6">If you need the 2027 Spring Festival dates alongside your reorder deadlines, open the <Link className="underline" href="/chinese-new-year-2027-shopify-reorder-dates/">reorder planning guide</Link> for a manual comparison. Check your provider’s current listing for features and pricing.</p>
        <section className="mt-12 rounded-xl bg-slate-950 p-7 text-center text-white dark:bg-teal-950">
          <h2 className="text-2xl font-bold">Try it on your real Shopify SKUs</h2>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-6">
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "inventory_planner_alt_footer")}
              buttonName="shopify_install"
              eventSource="inventory_planner_alternative"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-500 px-6 py-3 text-base font-semibold text-slate-950 hover:bg-teal-400"
            >
              Get Started for Free
            </TrackedLink>
            <Link className="underline" href="/tools/holiday-calculator/">Try the holiday calculator</Link>
          </div>
        </section>
        <PlanAnchor source="inventory_planner_alternative" />
        <div className="mt-6 flex flex-wrap gap-5 text-sm underline">
          <Link href="/fabrikator-alternative/">Fabrikatör alternative</Link>
          <Link href="/chinese-new-year-2027-shopify-inventory-checklist/">2027 CNY checklist</Link>
          <Link href="/chinese-new-year-2027-shopify-reorder-dates/">Calculate reorder dates</Link>
          <Link href="/stocky-alternative/">Replacing Shopify Stocky</Link>
          <Link href="/prediko-vs-inventory-planner/">Prediko vs Inventory Planner</Link>
        </div>
      </article>
    </main>
  );
}
