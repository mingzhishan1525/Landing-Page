import Link from "next/link";
import type { Metadata } from "next";
import TrackedLink from "../components/TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

import { PlanningFacts } from "../components/PlanningFacts";
import PlanAnchor from "../components/PlanAnchor";
import { defaultOgImages } from "@/lib/og";

const title = "What are the best Fabrikator alternatives for Shopify?";
const description = "Four honest options for a Shopify brand sourcing inventory: Fabrikator from $79/month, Prediko from $49/month, Cin7 Core from $349/month, and a narrow reorder-date app. Prices read 27 December 2026.";
const path = "/fabrikator-alternative/";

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

const shortlist = [
  {
    name: "Fabrikatör",
    price: "from $79/month in the $0–500k revenue band, 14-day free trial, $950 if billed yearly",
    what: "Demand forecasting, bundle planning, purchase orders and a freight planner inside Shopify.",
    href: "https://www.fabrikator.io/pricing",
    note: "Worth keeping if forecasting and bundle or preorder planning are the workflows you use daily.",
  },
  {
    name: "Prediko",
    price: "from $49/month in the under-$100k GMV band, 14-day free trial",
    what: "AI demand planning, a 12-month purchase order calendar, a replenishment buying table, transfers, 150+ integrations. Raw materials forecasting and BOMs is a $20 add-on.",
    href: "https://prediko.io/pricing",
    note: "The closest like-for-like swap on scope; compare your GMV band against Fabrikatör's revenue band.",
  },
  {
    name: "Cin7 Core",
    price: "from $349/month, 14-day free trial; forecasting is a paid add-on on every plan",
    what: "An inventory and order management system: products, purchases, stock, accounting links and channel connections, with warehouse management on higher tiers.",
    href: "https://www.cin7.com/pricing/",
    note: "Only the right answer if you are also missing a system of record for orders and purchasing.",
  },
  {
    name: "China Supply Radar",
    price: "free tier, then $9.99 or $29.99 a month",
    what: "One job: days of cover per variant from a Shopify snapshot and 30 days of orders, minus the lead time and buffer saved for that variant's supplier.",
    href: "/pricing/",
    note: "The narrow option when forecasting is not the bottleneck and the question is only when to reorder.",
  },
];

export default function FabrikatorAlternativePage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <header className="border-b border-slate-200 dark:border-slate-800">
        <nav className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-4 text-sm font-semibold">
          <Link href="/">China Supply Radar</Link>
          <Link className="hidden sm:inline" href="/pricing/">Pricing</Link>
          <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "fabrikator_alt_nav")}
              buttonName="shopify_install"
              eventSource="fabrikator_alternative"
              className="whitespace-nowrap rounded-md bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
            >
              Get Started for Free
            </TrackedLink>
        </nav>
      </header>
      <article className="mx-auto max-w-5xl px-5 py-12 leading-7">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-700 dark:text-teal-300">Shopify inventory planning</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">What are the best Fabrikatör alternatives for a Shopify brand?</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8">Four options, and the one question that decides between them: are you replacing forecasting, or replacing a number? The prices below were read from each vendor&apos;s own page on 27 December 2026. We did not test their products.</p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <TrackedLink
            href={withUtm(growthLinks.shopifyInstallUrl, "fabrikator_alt_hero")}
            buttonName="shopify_install"
            eventSource="fabrikator_alternative"
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-600 px-6 py-3 text-base font-semibold text-white hover:bg-teal-700"
          >
              Get Started for Free
            </TrackedLink>
          <Link className="underline" href="/pricing/">Review pricing</Link>
        </div>
        <section className="mt-12">
          <h2 className="text-2xl font-bold">The four alternatives, with published prices</h2>
          <p className="mt-3 max-w-3xl">Every line is what the vendor&apos;s own pricing page said on 27 December 2026. Plan limits and prices change, so confirm before you commit.</p>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {shortlist.map((item) => (
              <div key={item.name} className="rounded-lg border border-slate-200 p-5 dark:border-slate-800">
                <h3 className="font-bold">{item.name}</h3>
                <p className="mt-2 text-sm"><strong>Price:</strong> {item.price}</p>
                <p className="mt-2 text-sm">{item.what}</p>
                <p className="mt-2 text-sm">{item.note}</p>
                {item.href.startsWith("http") ? (
                  <a className="mt-3 inline-block text-sm underline" href={item.href}>Vendor pricing page</a>
                ) : (
                  <Link className="mt-3 inline-block text-sm underline" href={item.href}>Our pricing</Link>
                )}
              </div>
            ))}
          </div>
        </section>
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
        <p className="mt-6">If you need the 2027 Spring Festival dates alongside your reorder deadlines, open the <Link className="underline" href="/chinese-new-year-2027-shopify-reorder-dates/">reorder planning guide</Link> for a manual comparison. Check your provider’s current listing for features and pricing.</p>
        <section className="mt-12 rounded-xl bg-slate-950 p-7 text-center text-white dark:bg-teal-950">
          <h2 className="text-2xl font-bold">Try it on your real Shopify SKUs</h2>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-6">
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "fabrikator_alt_footer")}
              buttonName="shopify_install"
              eventSource="fabrikator_alternative"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-500 px-6 py-3 text-base font-semibold text-slate-950 hover:bg-teal-400"
            >
              Get Started for Free
            </TrackedLink>
            <Link className="underline" href="/tools/holiday-calculator/">Try the holiday calculator</Link>
          </div>
        </section>
        <PlanAnchor source="fabrikator_alternative" />
        <div className="mt-6 flex flex-wrap gap-5 text-sm underline">
          <Link href="/inventory-planner-alternative/">Inventory Planner alternative</Link>
          <Link href="/chinese-new-year-2027-shopify-inventory-checklist/">2027 CNY checklist</Link>
          <Link href="/chinese-new-year-2027-shopify-reorder-dates/">Calculate reorder dates</Link>
          <Link href="/stocky-alternative/">Replacing Shopify Stocky</Link>
          <Link href="/prediko-vs-inventory-planner/">Prediko vs Inventory Planner</Link>
          <Link href="/prediko-vs-cin7/">Prediko vs Cin7</Link>
        </div>
      </article>
    </main>
  );
}
