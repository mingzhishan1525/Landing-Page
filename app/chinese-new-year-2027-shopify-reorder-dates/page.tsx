import Link from "next/link";
import type { Metadata } from "next";
import TrackedLink from "../components/TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

import { holidayDates, holidayNotice } from "../components/PlanningFacts";
import PlanAnchor from "../components/PlanAnchor";
import { defaultOgImages } from "@/lib/og";

const title = "Chinese New Year 2027 Reorder Dates for Shopify";
const description = "Work back from your stockout date to the latest order date for Chinese New Year 2027 and compare it with the 5-13 February holidays.";
const path = "/chinese-new-year-2027-shopify-reorder-dates/";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    images: defaultOgImages, title, description, url: path },
  twitter: { title, description, card: "summary_large_image" },
};

const question = "When is Chinese New Year 2027 and when will my supplier close?";
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [{ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: holidayDates } }],
};

export default function Cny2027ReorderDatesPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <nav className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-4 text-sm font-bold">
        <Link href="/">China Supply Radar</Link>
        <Link className="hidden sm:inline" href="/pricing/">Pricing</Link>
        <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "cny_reorder_dates_nav")}
              buttonName="shopify_install"
              eventSource="cny_2027_reorder_dates"
              className="whitespace-nowrap rounded-md bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
            >
              Get Started for Free
            </TrackedLink>
      </nav>
      <article className="mx-auto max-w-4xl space-y-8 px-5 py-12 leading-7">
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">{title}</h1>
        <section className="space-y-3 rounded-xl bg-teal-50 p-6 text-teal-950 dark:bg-teal-950 dark:text-teal-50">
          <p>{holidayDates}</p>
          <a className="inline-block underline" href={holidayNotice}>State Council holiday notice</a>
        </section>
        <p>For background on holiday timing, <Link className="underline" href="/blog/chinese-new-year-2027/">review the 2027 Spring Festival timeline and supplier risks</Link>.</p>
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Work back from your stockout date</h2>
          <p>Divide available stock by average daily sales. Subtract production, transit, customs, receiving and your safety buffer from the resulting days of cover. If those stages are already included in a supplier lead time, count them only once.</p>
          <p>Example assumptions. With 600 units selling at ten per day, you have 60 days of cover. Allow 35 days for production, 12 for transport, three for customs and receiving and five for safety. That leaves five days to place the order before accounting for closures.</p>
          <h2 className="pt-4 text-2xl font-bold">Check the production calendar</h2>
          <p>Assume the supplier confirms a closure from 5 through 13 February inclusive. Count PO confirmation as day zero and use 35 calendar days of production. This example assumes immediate return to normal production.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead><tr><th className="p-3">PO confirmed</th><th>Without closure</th><th>With assumed closure</th></tr></thead>
              <tbody>
                {[["20 Dec 2026","24 Jan 2027","24 Jan 2027"],["5 Jan 2027","9 Feb 2027","18 Feb 2027"],["20 Jan 2027","24 Feb 2027","5 Mar 2027"],["8 Feb 2027","15 Mar 2027","20 Mar 2027"]].map(([po, base, adjusted]) => (
                  <tr className="border-t" key={po}><th className="p-3" scope="row">{po}</th><td>{base}</td><td>{adjusted}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>For an 8 February order, only 9–13 February still fall in the production count. Add five days. Allow separately for any restart delay, shipping and receiving.</p>
          <p>Before confirming a PO, use the <Link className="underline" href="/chinese-new-year-2027-shopify-inventory-checklist/">inventory checklist</Link> and <Link className="underline" href="/shopify-supplier-lead-time-tracking/">verify your supplier lead time</Link>.</p>
          <p>Use recent sales and inventory snapshots to estimate cover in Shopify. Confirm actual supplier dates separately.</p>
          <p>If you want those inputs saved per variant, the <Link className="underline" href="/shopify/">Shopify inventory and reorder app</Link> stores a supplier lead time and buffer and uses them to estimate when to reorder.</p>
          <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "cny_reorder_dates_body")}
              buttonName="shopify_install"
              eventSource="cny_2027_reorder_dates"
              className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
            >
              Get Started for Free
            </TrackedLink>
        </section>
        <section className="rounded-xl bg-slate-950 p-6 text-white dark:bg-teal-950">
          <h2 className="text-2xl font-bold">See your reorder dates and the 2027 holiday dates side by side</h2>
          <p className="mt-3">Free to install · basic inventory planning included</p>
          <p className="mt-2">Read-only access to your Shopify data · 30-day on-demand calculation</p>
          <p className="mt-2">Open the standalone calculator separately. Compare dates by hand and allow for closures yourself.</p>
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "cny_reorder_dates_footer")}
              buttonName="shopify_install"
              eventSource="cny_2027_reorder_dates"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-500 px-6 py-3 text-base font-semibold text-slate-950 hover:bg-teal-400"
            >
              Get Started for Free
            </TrackedLink>
            <Link className="underline" href="/tools/holiday-calculator/">Open 2027 CNY Calculator</Link>
            <Link className="underline" href="/tools/reorder-deadline-calculator/">Get your per-SKU order-by date</Link>
          </div>
        </section>
        <section>
          <h2 className="text-xl font-bold">{question}</h2>
          <p className="mt-3">{holidayDates}</p>
        </section>
        <PlanAnchor source="cny_2027_reorder_dates" />
        <div className="flex flex-wrap gap-5 underline">
          <Link href="/supplier-migration-kit/">Record supplier dates in a CSV worksheet</Link>
          <Link href="/stocky-alternative/">Planning after Stocky</Link>
        </div>
      </article>
    </main>
  );
}
