import Link from "next/link";
import type { Metadata } from "next";
import TrackedLink from "../components/TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

import { PlanningFacts } from "../components/PlanningFacts";
import PlanAnchor from "../components/PlanAnchor";
import { defaultOgImages } from "@/lib/og";

const title = "Prediko vs Inventory Planner: check the lead time first";
const description =
  "Prediko and Inventory Planner both forecast demand. Neither knows your factory's confirmed lead time. Compare what each publishes, then test one China-sourced SKU.";
const path = "/prediko-vs-inventory-planner/";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    images: defaultOgImages, title, description, url: path },
  twitter: { title, description, card: "summary_large_image" },
};

const vendorRows = [
  [
    "What the vendor advertises",
    "AI demand planning, a 12-month purchase order calendar, a replenishment buying table with restocking recommendations, purchase orders, transfers and 150+ integrations.",
    "Demand forecasting SKU by SKU, replenishment and purchase orders, inventory reporting, and Sage AI features.",
  ],
  [
    "Published price",
    "GMV-banded plans on the pricing page. The first band (under $100k GMV) was advertised at $49/month with a 14-day free trial on 25 December 2026.",
    "No price on the pricing page on 25 December 2026. The page routes to a demo and quote.",
  ],
  [
    "Implementation",
    "Self-serve trial; onboarding and support are sold inside the plans.",
    "The vendor quotes implementation as live in 5–6 weeks, with a named customer success contact.",
  ],
  [
    "Supplier lead time",
    "Entered by you in the tool.",
    "Entered by you in the tool.",
  ],
  [
    "Factory holiday closure",
    "Not published as a per-supplier calendar.",
    "Not published as a per-supplier calendar.",
  ],
];

const checks = [
  [
    "Where does the lead time come from?",
    "Both tools can only plan against the lead time you type in. Check whether it is stored per variant, per supplier or as one global default, and whether the number came from a recent receipt or from the supplier's sales sheet.",
  ],
  [
    "Does the holiday calendar belong to your factory?",
    "A public holiday notice gives you the national dates, not your factory's closure and restart. Confirm both dates in writing, then apply them yourself to whatever reorder date the tool produces.",
  ],
  [
    "How fresh is the sales window?",
    "Forecasts need history; simple coverage math needs a recent window. Look at the sales window each tool uses and whether a promotion in that window inflates the daily rate.",
  ],
];

const faqs = [
  {
    q: "Is Prediko cheaper than Inventory Planner?",
    a: "Prediko publishes GMV-banded prices on its site, so you can read the number for your band. Inventory Planner did not publish a price on its pricing page on 25 December 2026 and routes to a demo. Compare the quoted annual cost against your own stockout cost, not against list price alone.",
  },
  {
    q: "Can either tool plan around Chinese New Year automatically?",
    a: "Neither vendor publishes a per-supplier factory calendar. Both plan against the lead time you enter. The 2027 public holiday runs 5–13 February, but each factory closes and restarts on its own dates, so confirm those in writing and adjust the deadline yourself.",
  },
  {
    q: "Do I need a forecasting suite to get a reorder date?",
    a: "No. If the decision you are stuck on is when to reorder one variant, days of cover from a recent inventory snapshot and a 30-day sales window, minus your supplier's lead time and a buffer, already produces a date. A suite earns its price when you need purchase order calendars, transfers and multi-warehouse planning.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function PredikoVsInventoryPlannerPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <header className="border-b border-slate-200 dark:border-slate-800">
        <nav className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-5 py-4 text-sm font-semibold">
          <Link href="/">China Supply Radar</Link>
          <Link className="hidden sm:inline" href="/pricing/">Pricing</Link>
          <TrackedLink
            href={withUtm(growthLinks.shopifyInstallUrl, "prediko_vs_ip_nav")}
            buttonName="shopify_install"
            eventSource="prediko_vs_inventory_planner"
            className="whitespace-nowrap rounded-md bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
          >
            Get Started for Free
          </TrackedLink>
        </nav>
      </header>
      <article className="mx-auto max-w-5xl px-5 py-12 leading-7">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-700 dark:text-teal-300">
          Shopify inventory planning
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
          Prediko vs Inventory Planner: what decides your reorder date
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8">
          Both are forecasting suites for Shopify brands. The difference that decides your next
          purchase order is smaller than the feature list suggests: whichever tool you pick, the
          reorder date it prints is only as good as the supplier lead time you typed into it.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <TrackedLink
            href={withUtm(growthLinks.shopifyInstallUrl, "prediko_vs_ip_hero")}
            buttonName="shopify_install"
            eventSource="prediko_vs_inventory_planner"
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-600 px-6 py-3 text-base font-semibold text-white hover:bg-teal-700"
          >
            Get Started for Free
          </TrackedLink>
          <Link className="underline" href="/pricing/">Review pricing</Link>
        </div>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">What each vendor publishes, as of 25 December 2026</h2>
          <p className="mt-3 max-w-3xl">
            Read from the vendors&apos; own pages on that date. Prices and packaging change; confirm
            on their listings before you commit.
          </p>
          <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[680px] text-left text-sm leading-6">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr>
                  {["What to compare", "Prediko", "Inventory Planner (Sage)"].map((label) => (
                    <th key={label} className="p-4">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {vendorRows.map(([row, prediko, planner]) => (
                  <tr key={row} className="border-t border-slate-200 align-top dark:border-slate-800">
                    <th scope="row" className="p-4">
                      {row}
                    </th>
                    <td className="p-4">{prediko}</td>
                    <td className="p-4">{planner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">The input neither tool can supply</h2>
          <p className="mt-3 max-w-3xl">
            Your factory&apos;s production and transit time, and the dates it actually closes for
            Spring Festival. Both are your data. A suite will hold that number and forecast demand
            around it; it cannot discover it. That is why two stores on the same plan can get
            different answers for the same SKU, and why a cheap tool with a correct lead time beats
            an expensive one with a default.
          </p>
          <p className="mt-3 max-w-3xl">
            If you have not written the lead time down yet, work through the{" "}
            <Link className="underline" href="/blog/supplier-lead-time-checklist/">
              supplier lead time checklist
            </Link>{" "}
            before you compare software at all.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">Three checks before you pick either</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {checks.map(([heading, body], index) => (
              <div key={heading}>
                <h3 className="mb-2 font-bold">
                  {index + 1}. {heading}
                </h3>
                {body}
              </div>
            ))}
          </div>
        </section>

        <PlanningFacts />

        <section className="mt-8 space-y-3">
          <h2 className="text-2xl font-bold">Where a narrow tool fits</h2>
          <p>
            China Supply Radar does one part of this job. It calculates days of cover per variant
            from a Shopify inventory snapshot and the last 30 days of orders, then subtracts the
            lead time and buffer saved for that variant&apos;s supplier to estimate a reorder date.
          </p>
          <p>
            It does not forecast demand, build a purchase order calendar, move stock between
            warehouses or plan raw materials. If those workflows are why you are comparing Prediko
            and Inventory Planner, one of them is probably the right purchase, and this page is
            only useful for the lead-time question.
          </p>
          <p>
            To see how the calculation works before installing anything, read{" "}
            <Link className="underline" href="/blog/shopify-days-of-cover/">
              days of cover on Shopify
            </Link>{" "}
            or open the{" "}
            <Link className="underline" href="/shopify/">Shopify app overview</Link>.
          </p>
        </section>

        <section className="mt-10 space-y-3">
          <h2 className="text-2xl font-bold">Questions we get about this comparison</h2>
          {faqs.map((item) => (
            <div key={item.q}>
              <h3 className="mt-4 font-bold">{item.q}</h3>
              <p className="mt-1">{item.a}</p>
            </div>
          ))}
        </section>

        <section id="sources" className="mt-8 space-y-2 text-sm leading-6">
          <h3 className="font-bold">Sources · 25 December 2026</h3>
          <p>
            Vendor claims and prices:{" "}
            <a className="underline" href="https://prediko.io/pricing">
              Prediko pricing
            </a>{" "}
            and{" "}
            <a className="underline" href="https://www.inventory-planner.com/pricing">
              Inventory Planner pricing
            </a>
            . Holiday dates:{" "}
            <a
              className="underline"
              href="https://www.gov.cn/gongbao/2026/issue_13106/202611/content_7086651.html"
            >
              State Council notice 国办发明电〔2026〕10号
            </a>
            . Feature availability for China Supply Radar is listed in the box above. Statements
            about the two vendors are limited to what their own pages said on the date shown; we did
            not test their products.
          </p>
        </section>

        <section className="mt-12 rounded-xl bg-slate-950 p-7 text-center text-white dark:bg-teal-950">
          <h2 className="text-2xl font-bold">Try it on one China-sourced SKU</h2>
          <p className="mx-auto mt-3 max-w-2xl">
            Install the app, save one supplier lead time, and compare the reorder date it prints
            with your own purchase records.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-6">
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "prediko_vs_ip_footer")}
              buttonName="shopify_install"
              eventSource="prediko_vs_inventory_planner"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-teal-500 px-6 py-3 text-base font-semibold text-slate-950 hover:bg-teal-400"
            >
              Get Started for Free
            </TrackedLink>
            <Link className="underline" href="/chinese-new-year-2027-shopify-reorder-dates/">
              Calculate 2027 reorder dates
            </Link>
          </div>
        </section>

        <PlanAnchor source="prediko_vs_inventory_planner" />
        <div className="mt-6 flex flex-wrap gap-5 text-sm underline">
          <Link href="/inventory-planner-alternative/">Inventory Planner alternative</Link>
          <Link href="/stocky-alternative/">Stocky alternative</Link>
          <Link href="/chinese-new-year-2027-shopify-inventory-checklist/">2027 CNY checklist</Link>
        </div>
      </article>
    </main>
  );
}
