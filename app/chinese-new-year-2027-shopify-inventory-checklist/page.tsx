import Link from "next/link";
import type { Metadata } from "next";
import TrackedLink from "../components/TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

import { holidayDates, holidayNotice } from "../components/PlanningFacts";
import PlanAnchor from "../components/PlanAnchor";
import { defaultOgImages } from "@/lib/og";

const title = "Chinese New Year 2027 Shopify Inventory Checklist";
const description = "Check inventory coverage, confirm supplier dates in writing and plan for Chinese New Year 2027. See how a factory closure can affect your next order.";
const path = "/chinese-new-year-2027-shopify-inventory-checklist/";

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

export default function Cny2027ChecklistPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <nav className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-4 text-sm font-bold">
        <Link href="/">China Supply Radar</Link>
        <Link className="hidden sm:inline" href="/pricing/">Pricing</Link>
        <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "cny_2027_nav")}
              buttonName="shopify_install"
              eventSource="cny_2027_checklist"
              className="rounded-md bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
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
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Three checks before approving a purchase</h2>
          <ol className="list-decimal space-y-3 pl-6">
            <li>Review available inventory for each variant. Separate incoming stock from units you can sell today.</li>
            <li>Ask for a written order cutoff, last production day, restart date and return to full output. Confirm freight pickup and warehouse receiving dates separately.</li>
            <li>Recalculate coverage if sales have changed. A recent promotion can inflate sales and a stockout can hide demand.</li>
          </ol>
          <h2 className="pt-4 text-2xl font-bold">Why 80 days of cover might fall short</h2>
          <p>Example assumptions for 16 December 2026. With 320 units and four sales a day, stock lasts 80 days, until 6 March 2027. Subtract a 21-day lead time and a seven-day buffer to get 6 February as the latest order date. If your factory requires orders by 15 January, use that earlier deadline instead.</p>
          <Link className="block underline" href="/chinese-new-year-2027-shopify-reorder-dates/">Work out your Shopify reorder dates</Link>
        </section>
        <section className="rounded-xl bg-slate-950 p-6 text-white dark:bg-teal-950">
          <h2 className="text-2xl font-bold">See your reorder dates and the 2027 holiday dates side by side</h2>
          <p className="mt-3">Free to install · basic inventory planning included</p>
          <p className="mt-2">Read-only access to your Shopify data · 30-day on-demand calculation</p>
          <p className="mt-2">Open the standalone calculator separately. Compare dates by hand and allow for closures yourself.</p>
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "cny_2027_cta")}
              buttonName="shopify_install"
              eventSource="cny_2027_checklist"
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"
            >
              Get Started for Free
            </TrackedLink>
            <Link className="underline" href="/tools/holiday-calculator/">Open 2027 CNY Calculator</Link>
          </div>
        </section>
        <section>
          <h2 className="text-xl font-bold">{question}</h2>
          <p className="mt-3">{holidayDates}</p>
        </section>
        <PlanAnchor source="cny_2027_checklist" />
        <div className="flex flex-wrap gap-5 underline">
          <Link href="/supplier-migration-kit/">Record supplier dates in a CSV worksheet</Link>
          <Link href="/shopify/">See reorder dates in the Shopify app</Link>
          <Link href="/stocky-alternative/">Planning after Stocky</Link>
        </div>
      </article>
    </main>
  );
}
