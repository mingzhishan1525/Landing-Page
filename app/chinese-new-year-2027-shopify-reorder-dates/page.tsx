import Link from "next/link";
import type { Metadata } from "next";
import TrackedLink from "../components/TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

export const metadata: Metadata = {
  title: "Shopify CNY 2027 Reorder Dates: Beat the Factory Cutoff",
  description:
    "Calculate Shopify reorder dates for Chinese New Year 2027: coverage days, sales velocity, factory cutoff dates, and a flat-fee Stocky replacement.",
  alternates: {
    canonical: "/chinese-new-year-2027-shopify-reorder-dates/",
  },
  openGraph: {
    title: "Shopify CNY 2027 Reorder Dates: Beat the Factory Cutoff",
    description:
      "Calculate Shopify reorder dates for Chinese New Year 2027: coverage days, sales velocity, factory cutoff dates, and a flat-fee Stocky replacement.",
    url: "/chinese-new-year-2027-shopify-reorder-dates/",
    type: "article",
  },
};

const comparisonRows = [
  {
    option: "Shopify native Purchase Orders & Transfers",
    cost: "$0, built in",
    strong: "Creating POs, receiving, moving stock between locations",
    limits: "No coverage-day math, no velocity trending, no holiday risk calendar",
  },
  {
    option: "Stocky",
    cost: "Retired by Shopify on August 31, 2026",
    strong: "Was demand forecasting and PO suggestions",
    limits: "No longer available; historical data should be exported",
  },
  {
    option: "China Supply Radar",
    cost: "Flat monthly USD via Shopify App Billing: Free ($0, up to 50 SKUs / 5 suppliers), AI Pro ($9.99, 300 SKUs), AI Business ($29.99, unlimited SKUs)",
    strong:
      "Deterministic coverage days, latest reorder dates, 2027 CNY and China holiday risk calendar, supplier-level lead times",
    limits:
      "Not a warehouse system: no barcode scanning, no physical stocktake, no multi-warehouse accounting, no BOM",
  },
  {
    option: "Spreadsheet model",
    cost: "Time",
    strong: "Fully transparent, no subscription",
    limits: "Breaks on velocity changes and supplier-level lead times; no audit trail",
  },
  {
    option: "Enterprise ERP / WMS",
    cost: "Publicly discussed 2026 tiers vary widely; verify current pricing on the vendor's listing",
    strong: "Multi-warehouse accounting, BOMs, manufacturing",
    limits: "Heavy for a catalog of a few hundred SKUs; implementation cost dominates",
  },
];

const faqs = [
  {
    question:
      "When is Chinese New Year 2027, and when do Chinese factories actually close?",
    answer:
      "Chinese New Year 2027 begins February 6, 2027. Core factory shutdown runs roughly February 6–20, but many Guangdong and Zhejiang factories stop accepting new pre-CNY production runs in early-to-mid January, and output often ramps slowly through late February.",
  },
  {
    question: "What replaced Stocky in Shopify?",
    answer:
      "Shopify sunsetted its native Stocky app on August 31, 2026. Shopify's built-in Purchase Orders and Transfers handle ordering and stock movement at no cost, but they do not calculate coverage days, velocity trends or holiday risk, so merchants either build a spreadsheet model or add a third-party app.",
  },
  {
    question: "How do I calculate the latest reorder date for a Shopify SKU?",
    answer:
      "Divide available inventory by daily velocity (30-day non-cancelled sales divided by 30) to get coverage days, then subtract production lead time, transit time and your post-holiday buffer. The resulting date is your latest reorder date, but it must also fall before the supplier's last-ship date, or the cutoff becomes the real deadline.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Shopify Reorder Dates for Chinese New Year 2027: A Working Method",
  description:
    "Calculate Shopify reorder dates for Chinese New Year 2027: coverage days, sales velocity, factory cutoff dates, and a flat-fee Stocky replacement.",
  datePublished: "2026-12-16",
  dateModified: "2026-12-16",
  author: {
    "@type": "Organization",
    name: "China Supply Radar",
    url: "https://chinasupplyradar.com/",
  },
  publisher: {
    "@type": "Organization",
    name: "China Supply Radar",
    url: "https://chinasupplyradar.com/",
  },
  mainEntityOfPage:
    "https://chinasupplyradar.com/chinese-new-year-2027-shopify-reorder-dates/",
};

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

export default function Cny2027ReorderDatesPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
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
            <Link
              href="/tools/holiday-calculator/"
              className="hidden text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white sm:inline"
            >
              CNY Calculator
            </Link>
            <Link
              href="/pricing/"
              className="text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
            >
              Pricing
            </Link>
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "cny_reorder_dates_nav")}
              buttonName="shopify_install"
              eventSource="cny_2027_reorder_dates"
              className="whitespace-nowrap rounded-md bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
            >
              Install Free (50 SKUs)
            </TrackedLink>
          </div>
        </nav>
      </header>

      <article className="mx-auto max-w-4xl px-5 py-14">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
          2027 China Supply Chain Method
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
          Shopify Reorder Dates for Chinese New Year 2027: A Working Method
        </h1>

        <section className="mt-6 rounded-xl border border-teal-200 bg-teal-50/70 p-6 dark:border-teal-800 dark:bg-teal-950/40">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800 dark:text-teal-300">
            Quick Summary
          </p>
          <p className="mt-2 text-base leading-7 text-slate-900 dark:text-slate-100">
            Chinese New Year 2027 begins <strong>February 6</strong>, with core
            factory shutdown <strong>February 6–20</strong>; many Guangdong and
            Zhejiang factories stop accepting new pre-CNY production runs in
            early-to-mid January. Calculate each SKU&apos;s coverage days
            (available inventory divided by 30-day non-cancelled sales
            velocity), add production, transit and a 14–21 day buffer, and place
            purchase orders before that January cutoff.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold">
            Why the January cutoff matters more than the February holiday
          </h2>
          <p className="text-base leading-7 text-slate-700 dark:text-slate-300">
            As of mid-December 2026, there are 52 days until February 6. The
            holiday itself is not the constraint — the constraint is the date
            your factory stops accepting new pre-CNY production runs, which
            commonly lands in early-to-mid January for Guangdong and Zhejiang
            suppliers. Output then stops for roughly two weeks, and inbound
            freight, QC and consolidation back up for another two to three weeks
            after reopening.
          </p>
          <p className="text-base leading-7 text-slate-700 dark:text-slate-300">
            So the planning question is not &ldquo;how much stock do I need for
            February.&rdquo; It is &ldquo;which purchase orders must be placed
            in the next four weeks, and which SKUs are already late.&rdquo;
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold">The formula, and where it breaks</h2>
          <div className="rounded-lg border border-slate-200 bg-white p-5 font-mono text-sm leading-7 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
            <div>Coverage days = Available inventory ÷ Daily velocity</div>
            <div>Daily velocity = 30-day non-cancelled sales ÷ 30</div>
            <div>
              Required cover = Production lead time + Transit time + Post-holiday buffer
            </div>
          </div>
          <p className="text-base leading-7 text-slate-700 dark:text-slate-300">
            Cancelled orders must be excluded; including them inflates demand
            and causes over-ordering — a real cost when you are paying for a
            container in January.
          </p>
          <p className="text-base leading-7 text-slate-700 dark:text-slate-300">
            <strong>Your real deadline is the earlier of two dates:</strong> the
            date your coverage runs out minus lead time, and the supplier&apos;s
            written last-ship date. Whichever binds first is the date that
            matters. If you only need the date, the{" "}
            <Link
              href="/tools/holiday-calculator/"
              className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
            >
              China holiday calculator
            </Link>{" "}
            maps 2027 factory and shipping cutoffs.
          </p>
        </section>

        <section className="mt-10 rounded-xl border border-amber-200 bg-amber-50/70 p-6 dark:border-amber-800 dark:bg-amber-950/30">
          <h2 className="text-2xl font-bold text-amber-950 dark:text-amber-100">
            Worked Math / Operational Example
          </h2>
          <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-300">
            Illustrative example only — constructed to show the method, not results from any store.
          </p>
          <div className="mt-4 space-y-4 text-sm leading-6 text-amber-950 dark:text-amber-100 sm:text-base sm:leading-7">
            <p>
              <strong>SKU 1 (Linen Tote):</strong> 480 units available and 480
              units sold in the last 30 days, none cancelled. Velocity is{" "}
              <strong>16 units/day</strong>, so coverage is{" "}
              <strong>30 days</strong>. Lead time: 20 days production + 18 days
              transit + 14 days post-holiday buffer = <strong>52 days</strong>.
              30 days of coverage minus 52 days of lead time ={" "}
              <strong>shortfall of 22 days</strong>. The latest safe reorder
              date passed three weeks ago. The only remaining options are air
              freight on a partial quantity, a substitute SKU, or an accepted
              stockout — picked deliberately, not discovered in February.
            </p>
            <p>
              <strong>SKU 2 (Opposite Case):</strong> 1,200 units available, 360
              sold in 30 days. Velocity is <strong>12/day</strong>, coverage is{" "}
              <strong>100 days</strong>. Against 52 days of lead time there are
              48 days of slack — but the supplier&apos;s last-ship date may
              still be earlier than that, which is why the cutoff, not the math,
              often sets the deadline.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">
            Comparison: Ways Shopify Merchants Plan CNY Reorder Dates
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            For merchants migrating off Stocky, this{" "}
            <Link
              href="/stocky-alternative/"
              className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
            >
              Stocky alternative breakdown
            </Link>{" "}
            covers data export and what native PO workflows already handle.
          </p>
          <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60">
                  <th className="p-4 font-bold">Option</th>
                  <th className="p-4 font-bold">Cost Model</th>
                  <th className="p-4 font-bold">Strong At</th>
                  <th className="p-4 font-bold">Where It Stops for CNY</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {comparisonRows.map((row) => (
                  <tr key={row.option}>
                    <td className="p-4 font-semibold">{row.option}</td>
                    <td className="p-4 text-slate-700 dark:text-slate-300">{row.cost}</td>
                    <td className="p-4 text-slate-700 dark:text-slate-300">{row.strong}</td>
                    <td className="p-4 text-slate-600 dark:text-slate-400">{row.limits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
            On architecture: China Supply Radar keeps the math deterministic —
            coverage days, daily velocity and reorder dates are computed, never
            generated by a model — and uses AI only for diagnosis and planning
            narrative. Shopify scopes are read-only, and customer PII, store
            domains and supplier contact details are stripped server-side before
            any inference.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">3 Practical Steps Merchants Can Run Today</h2>
          <ol className="mt-5 list-decimal space-y-4 pl-5 text-base leading-7 text-slate-700 dark:text-slate-200">
            <li>
              <strong>Build the velocity table.</strong> Export 30-day sales per
              SKU with cancellations excluded, pair it with available inventory,
              and compute units/day and coverage days. Flag anything under 60
              days.
            </li>
            <li>
              <strong>Lock lead times in writing, per SKU.</strong> Ask each
              supplier for three dates: last day they accept a new pre-CNY
              order, last ship date, and expected restart date. Per-SKU, not
              per-order — factories prioritize differently across lines (see our{" "}
              <Link
                href="/shopify-supplier-lead-time-tracking/"
                className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
              >
                Shopify supplier lead-time tracking guide
              </Link>{" "}
              for how to measure order-to-receipt worst-case lead times).
            </li>
            <li>
              <strong>Rank by shortfall, then decide per item.</strong> Negative
              slack means act now (air freight, split shipment, substitute).
              Slack under 30 days means place the PO this week. Rerun weekly,
              because velocity moves faster than lead times. The{" "}
              <Link
                href="/chinese-new-year-2027-shopify-inventory-checklist/"
                className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
              >
                Chinese New Year 2027 Shopify inventory checklist
              </Link>{" "}
              turns these three steps into a per-SKU worksheet.
            </li>
          </ol>
          <p className="mt-5 text-base leading-7 text-slate-700 dark:text-slate-300">
            If you want the arithmetic done for you, the free tier covers up to
            50 active SKUs and 5 suppliers with the 2027 CNY calendar included;
            the paid tiers raise SKU and supplier limits rather than taking a
            share of revenue. Compare the plans on the{" "}
            <Link
              href="/pricing/"
              className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
            >
              pricing page
            </Link>
            , or start from the{" "}
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "cny_reorder_dates_body")}
              buttonName="shopify_install"
              eventSource="cny_2027_reorder_dates"
              className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
            >
              Shopify App Store listing
            </TrackedLink>
            .
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">FAQ</h2>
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

        <section className="mt-12 rounded-xl bg-slate-950 p-8 text-center text-white dark:bg-teal-950/60">
          <h2 className="text-2xl font-bold">
            Calculate your 2027 CNY reorder dates automatically — Free for 50 SKUs
          </h2>
          <p className="mt-3 text-slate-300">
            Read-only Shopify sync · Deterministic math + PII-free AI Copilot · Zero GMV tax.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "cny_reorder_dates_footer")}
              buttonName="shopify_install"
              eventSource="cny_2027_reorder_dates"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-500 px-6 py-3 text-base font-semibold text-slate-950 hover:bg-teal-400"
            >
              Install China Supply Radar Free
            </TrackedLink>
            <Link
              href="/tools/holiday-calculator/"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md border border-slate-600 px-6 py-3 text-base font-semibold text-white hover:border-slate-400"
            >
              Open 2027 CNY Calculator
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
