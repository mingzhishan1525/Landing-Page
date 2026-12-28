import Link from "next/link";
import type { Metadata } from "next";
import TrackedLink from "../components/TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

import { PlanningFacts } from "../components/PlanningFacts";
import PlanAnchor from "../components/PlanAnchor";
import { defaultOgImages } from "@/lib/og";

const title = "Prediko vs Cin7: which should a Shopify brand choose?";
const description =
  "They solve different problems. Prediko plans inventory inside Shopify from $49/month; Cin7 Core is an order-management system from $349/month with forecasting sold as an add-on. Prices read 27 December 2026.";
const path = "/prediko-vs-cin7/";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    images: defaultOgImages, title, description, url: path },
  twitter: { title, description, card: "summary_large_image" },
};

const rows = [
  [
    "What it actually is",
    "An inventory planning app that installs on Shopify: forecasting, a 12-month purchase order calendar, a replenishment buying table, transfers and POs.",
    "An inventory and order management system, sold as Cin7 Core: products, purchases, stock, accounting and channel connections, with warehouse management on higher tiers.",
  ],
  [
    "Published entry price",
    "GMV-banded. The band for stores under $100k GMV in the last 12 months was advertised from $49/month, with a 14-day free trial.",
    "Standard at $349/month, Pro at $599/month, Advanced at $1,199/month in USD excluding taxes, with a 14-day free trial. Pricing shown for new customers.",
  ],
  [
    "What the entry plan includes",
    "All plans list unlimited users, SKUs and purchase orders, 150+ integrations, and selling/replenishment planning. Raw materials forecasting and BOMs is a $20 add-on.",
    "Standard covers 5 users, 2 e-commerce or app integrations and 6,000 sale orders a year. Pro adds 10 users, 4 integrations and material requirements planning; Advanced adds 15 users, 6 integrations and advanced warehouse management.",
  ],
  [
    "Demand forecasting",
    "Included in the planning app.",
    "ForesightAI Forecasting is listed as an add-on on every plan, including Advanced.",
  ],
  [
    "Purchase orders",
    "Unlimited purchase orders on all plans.",
    "Purchase order management is listed as included on all plans.",
  ],
  [
    "Implementation",
    "Self-serve app install; onboarding sits inside the plan.",
    "Self-serve trial or a booked demo. Brands moving from another system usually treat this as a project, not a one-evening install.",
  ],
  [
    "Factory closure calendar",
    "Neither vendor page we read describes a per-supplier factory closure calendar. Ask both directly if you need that.",
    "Neither vendor page we read describes a per-supplier factory closure calendar. Ask both directly if you need that.",
  ],
];

const questions = [
  [
    "Do you need a system of record, or one number?",
    "Cin7 holds products, purchase orders, stock across locations, accounting links and channel orders. Prediko holds the planning layer on top of Shopify. If your team still runs purchasing out of email and a spreadsheet, the system of record is the bigger gap. If your team already has a working purchasing process and only needs a defensible reorder date per SKU, you are paying for a system to answer a question.",
  ],
  [
    "Who has to use it?",
    "Cin7 Standard starts at 5 users and prices extra users. Prediko lists unlimited users on all plans. Count the people who will actually log in — a warehouse lead, a buyer, an ops manager — before you compare headline prices.",
  ],
  [
    "What is the forecasting worth to you?",
    "At Cin7, forecasting is an add-on, so the real comparison is Cin7 plus ForesightAI against Prediko or a narrower tool. Forecast quality still depends on your own inputs: sales history, promotions in the window, and a supplier lead time someone confirmed rather than assumed.",
  ],
];

const faqs = [
  {
    q: "Is Cin7 replacing Shopify or working alongside it?",
    a: "Alongside it. Cin7 Core connects to Shopify as a sales channel; it does not replace your storefront. The consequence worth checking before you commit is which system becomes the source of truth for stock levels.",
  },
  {
    q: "Why is Cin7 more expensive than Prediko?",
    a: "They are priced for different scopes. The $349 Standard plan covers 5 users, 2 integrations and 6,000 sale orders a year, with an inventory and order management system behind it. Prediko's entry band, from $49 a month, buys a Shopify planning app. Compare each quote against the workflow you are missing, not against each other's list price.",
  },
  {
    q: "Can either tool plan around Chinese New Year 2027 automatically?",
    a: "Neither page we read describes a per-supplier factory calendar. The public holiday runs 5–13 February 2027, but factories close and restart on their own dates. Confirm both in writing and apply them yourself to whatever reorder date the tool produces.",
  },
  {
    q: "What if I only need to know when to reorder one variant?",
    a: "Then a forecasting or order-management suite is more tool than the question needs. Days of cover from a recent inventory snapshot and the last 30 days of orders, minus the lead time and buffer saved for that variant's supplier, already produces a date.",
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

export default function PredikoVsCin7Page() {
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
            href={withUtm(growthLinks.shopifyInstallUrl, "prediko_vs_cin7_nav")}
            buttonName="shopify_install"
            eventSource="prediko_vs_cin7"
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
          Prediko vs Cin7: which should a Shopify brand choose?
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8">
          They are not the same purchase. Cin7 Core is an inventory and order management system that
          starts at $349 a month; Prediko is a planning app that installs on Shopify and started at
          $49 a month in its lowest GMV band. The choice usually turns on whether you are missing a
          system of record or a single defensible reorder date.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <TrackedLink
            href={withUtm(growthLinks.shopifyInstallUrl, "prediko_vs_cin7_hero")}
            buttonName="shopify_install"
            eventSource="prediko_vs_cin7"
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-600 px-6 py-3 text-base font-semibold text-white hover:bg-teal-700"
          >
            Get Started for Free
          </TrackedLink>
          <Link className="underline" href="/pricing/">Review pricing</Link>
        </div>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">What each vendor publishes, as of 27 December 2026</h2>
          <p className="mt-3 max-w-3xl">
            Read from the vendors&apos; own pricing and feature pages on that date. Prices, plan
            limits and add-ons change; confirm on their pages before you commit. We did not test
            either product.
          </p>
          <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
            <table className="w-full min-w-[680px] text-left text-sm leading-6">
              <thead className="bg-slate-100 dark:bg-slate-800">
                <tr>
                  {["What to compare", "Prediko", "Cin7 Core"].map((label) => (
                    <th key={label} className="p-4">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map(([row, prediko, cin7]) => (
                  <tr key={row} className="border-t border-slate-200 align-top dark:border-slate-800">
                    <th scope="row" className="p-4">
                      {row}
                    </th>
                    <td className="p-4">{prediko}</td>
                    <td className="p-4">{cin7}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-sm">
            Prediko also states that annual plans are billed quarterly or annually with two months
            free, and that it serves 3,000+ Shopify merchants with 250+ five-star Shopify App Store
            reviews. Those are vendor claims, not our measurements.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">Three questions that settle it faster than a demo</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {questions.map(([heading, body], index) => (
              <div key={heading}>
                <h3 className="mb-2 font-bold">
                  {index + 1}. {heading}
                </h3>
                {body}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">The input both of them still need from you</h2>
          <p className="mt-3 max-w-3xl">
            A reorder date is only as good as the lead time behind it. Whether the number lives in a
            suite or in a narrow app, it came from a supplier who either confirmed dates in writing or
            left you guessing. Two stores on the same plan can get different answers for the same SKU
            for exactly this reason — and a cheap tool with a confirmed lead time beats an expensive
            one with a default.
          </p>
          <p className="mt-3 max-w-3xl">
            Before you compare software further, work through the{" "}
            <Link className="underline" href="/blog/supplier-lead-time-checklist/">
              supplier lead time checklist
            </Link>
            . If the deadline is Spring Festival, the{" "}
            <Link className="underline" href="/blog/supplier-closure-notice-response/">
              five-step response to a closure notice
            </Link>{" "}
            covers what to ask for.
          </p>
        </section>

        <PlanningFacts />

        <section className="mt-8 space-y-3">
          <h2 className="text-2xl font-bold">Where a narrow tool fits</h2>
          <p>
            China Supply Radar does one part of this job. It calculates days of cover per variant from
            a Shopify inventory snapshot and the last 30 days of orders, then subtracts the lead time
            and buffer saved for that variant&apos;s supplier to estimate a reorder date.
          </p>
          <p>
            It does not forecast demand, build a purchase order calendar, hold accounting links or
            manage warehouse operations. If those workflows are why you are comparing Prediko and Cin7,
            one of them is probably the right purchase and this page is only useful for the lead-time
            question.
          </p>
          <p>
            To see the arithmetic first, read{" "}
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
          <h3 className="font-bold">Sources · 27 December 2026</h3>
          <p>
            Vendor claims, plan limits and prices:{" "}
            <a className="underline" href="https://prediko.io/pricing">
              Prediko pricing
            </a>{" "}
            and{" "}
            <a className="underline" href="https://www.cin7.com/pricing/">
              Cin7 pricing
            </a>
            . Holiday dates:{" "}
            <a
              className="underline"
              href="https://www.gov.cn/gongbao/2026/issue_13106/202611/content_7086651.html"
            >
              State Council notice 国办发明电〔2026〕10号
            </a>
            . Statements about the two vendors are limited to what their own pages said on the date
            shown; neither product was tested by us.
          </p>
        </section>

        <section className="mt-12 rounded-xl bg-slate-950 p-7 text-center text-white dark:bg-teal-950">
          <h2 className="text-2xl font-bold">Start with one China-sourced SKU</h2>
          <p className="mx-auto mt-3 max-w-2xl">
            Install the app, save one supplier lead time, and compare the reorder date it prints with
            your own purchase records before you decide on a suite.
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-6">
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "prediko_vs_cin7_footer")}
              buttonName="shopify_install"
              eventSource="prediko_vs_cin7"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-teal-500 px-6 py-3 text-base font-semibold text-slate-950 hover:bg-teal-400"
            >
              Get Started for Free
            </TrackedLink>
            <Link className="underline" href="/chinese-new-year-2027-shopify-reorder-dates/">
              Calculate 2027 reorder dates
            </Link>
          </div>
        </section>

        <PlanAnchor source="prediko_vs_cin7" />
        <div className="mt-6 flex flex-wrap gap-5 text-sm underline">
          <Link href="/prediko-vs-inventory-planner/">Prediko vs Inventory Planner</Link>
          <Link href="/fabrikator-alternative/">Fabrikator alternative</Link>
          <Link href="/stocky-alternative/">Stocky alternative</Link>
          <Link href="/chinese-new-year-2027-shopify-inventory-checklist/">2027 CNY checklist</Link>
        </div>
      </article>
    </main>
  );
}
