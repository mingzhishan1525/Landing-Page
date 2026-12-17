import Link from "next/link";
import type { Metadata } from "next";
import TrackedLink from "../components/TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

export const metadata: Metadata = {
  title: "Shopify Supplier Lead Times: Track Per SKU, Not Per Order",
  description:
    "How to track Chinese supplier lead time in Shopify: production, transit and receiving split per SKU, plus a reorder trigger built on worst-case lead time.",
  alternates: {
    canonical: "/shopify-supplier-lead-time-tracking/",
  },
  openGraph: {
    title: "Shopify Supplier Lead Times: Track Per SKU, Not Per Order",
    description:
      "How to track Chinese supplier lead time in Shopify: production, transit and receiving split per SKU, plus a reorder trigger built on worst-case lead time.",
    url: "/shopify-supplier-lead-time-tracking/",
    type: "article",
  },
};

const comparisonRows = [
  {
    method: "Shopify PO notes and tags",
    cost: "$0, built in",
    captures: "The order itself, receiving, per-location transfers",
    breaks:
      "Free-text only; no per-supplier record, no trigger, no history to compare against",
  },
  {
    method: "Spreadsheet",
    cost: "$0 plus upkeep",
    captures: "Any formula you want, fully auditable",
    breaks: "Stale within two weeks; no link to live inventory or order flow",
  },
  {
    method: "China Supply Radar",
    cost: "Flat monthly USD via Shopify App Billing — Free ($0, up to 50 SKUs / 5 suppliers), AI Pro ($9.99, 300 SKUs, unlimited suppliers), AI Business ($29.99, unlimited)",
    captures:
      "Per-supplier lead times carried into deterministic latest reorder dates and coverage days; 30-day order and inventory sync; 2027 CNY and China holiday risk calendar included on all tiers, plus batch purchase plans & 150 AI analyses/mo on AI Business",
    breaks:
      "Not a warehouse or manufacturing system: no barcode scanning, no physical stocktake, no multi-warehouse accounting, no Bills of Materials",
  },
  {
    method: "Enterprise ERP / MRP",
    cost: "Publicly discussed 2026 tiers vary widely; verify current pricing on the vendor's listing",
    captures: "Multi-warehouse accounting, BOMs, production scheduling",
    breaks:
      "Implementation effort usually exceeds the value for a catalog of a few hundred SKUs",
  },
];

const faqs = [
  {
    question: "What exactly counts as supplier lead time?",
    answer:
      "Everything between PO confirmation and sellable stock: production, quality check, consolidation, transit, customs clearance and inbound receiving. Deposit and payment delays are usually tracked separately, but they still consume calendar days before production starts.",
  },
  {
    question: "Does Shopify track supplier lead times natively?",
    answer:
      "No. Shopify's Purchase Orders and Transfers record what you ordered and what arrived, but there is no per-supplier lead-time field and no reorder trigger. Merchants either store the number in PO notes or a spreadsheet, or add an app that carries it.",
  },
  {
    question: "Should I plan with average or worst-case lead time?",
    answer:
      "Worst realistic case, with a buffer sized from the spread between your fastest and slowest shipments. An average hides exactly the shipments that cause stockouts, and stockouts are the expensive error because the lost sales never appear in your reporting.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "Supplier Lead Time on Shopify: How to Track It and What to Do With It",
  description:
    "How to track Chinese supplier lead time in Shopify: production, transit and receiving split per SKU, plus a reorder trigger built on worst-case lead time.",
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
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
    "https://chinasupplyradar.com/shopify-supplier-lead-time-tracking/",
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

export default function ShopifySupplierLeadTimeTrackingPage() {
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
          <Link
            href="/"
            className="text-base font-bold text-slate-950 dark:text-white"
          >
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
              href={withUtm(
                growthLinks.shopifyInstallUrl,
                "supplier_lead_time_nav",
              )}
              buttonName="shopify_install"
              eventSource="shopify_supplier_lead_time_tracking"
              className="whitespace-nowrap rounded-md bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
            >
              Install Free (50 SKUs)
            </TrackedLink>
          </div>
        </nav>
      </header>

      <article className="mx-auto max-w-4xl px-5 py-14">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
          Shopify Supply Chain Operations
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
          Supplier Lead Time on Shopify: How to Track It and What to Do With It
        </h1>

        <section className="mt-6 rounded-xl border border-teal-200 bg-teal-50/70 p-6 dark:border-teal-800 dark:bg-teal-950/40">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800 dark:text-teal-300">
            Quick Summary
          </p>
          <p className="mt-2 text-base leading-7 text-slate-900 dark:text-slate-100">
            Supplier lead time is the total elapsed days from purchase order
            confirmation to sellable stock: production, quality check,
            consolidation, transit, customs and inbound receiving. Track it{" "}
            <strong>per SKU and per supplier</strong> rather than as one blended
            average, then size your reorder point against your{" "}
            <strong>worst realistic shipment</strong>, not the typical one.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold">
            The number most merchants are planning with is wrong
          </h2>
          <p className="text-base leading-7 text-slate-700 dark:text-slate-300">
            Ask an operator for their lead time and you usually get one figure —
            &ldquo;about six weeks.&rdquo; Ask where it came from and you get a
            memory, or a factory&apos;s estimate given before the first order
            was ever produced. Neither survives contact with a real shipment.
          </p>
          <p className="text-base leading-7 text-slate-700 dark:text-slate-300">
            Order-to-receipt is what actually constrains reordering, and it has
            six components: production, quality check, consolidation at the
            forwarder, ocean or air transit, customs clearance, and inbound
            receiving before units are sellable. Only the first one belongs to
            your supplier. If you use one blended number, you cannot tell
            whether a slip came from capacity or from the port, and therefore
            cannot fix it.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold">
            Why the average is the dangerous choice
          </h2>
          <p className="text-base leading-7 text-slate-700 dark:text-slate-300">
            Lead times are skewed, not symmetrical. A supplier that usually
            delivers in 40 days will occasionally deliver in 58 because of a
            material shortage, a holiday cluster, or a booking rolled by the
            carrier. The mean of those shipments sits near 44 and describes
            almost none of them.
          </p>
          <p className="text-base leading-7 text-slate-700 dark:text-slate-300">
            Coverage math is asymmetric in the same way: over-ordering costs you
            cash and storage, under-ordering costs you sales you never see in
            the data. Since the two errors are not equally recoverable, plan on
            the slow tail and fund it with a deliberate buffer rather than a
            hopeful average.
          </p>
          <div className="rounded-lg border border-slate-200 bg-white p-5 font-mono text-sm leading-7 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100">
            <div>
              Reorder trigger: place PO when Coverage days &lt; Lead time (worst
              realistic) + Buffer
            </div>
            <div>
              Common buffer range: 7 to 21 days (wider when your supplier&apos;s
              min–max spread is wider)
            </div>
          </div>
        </section>

        <section className="mt-10 rounded-xl border border-amber-200 bg-amber-50/70 p-6 dark:border-amber-800 dark:bg-amber-950/30">
          <h2 className="text-2xl font-bold text-amber-950 dark:text-amber-100">
            Worked Math / Operational Example
          </h2>
          <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-300">
            Illustrative example only — figures are constructed to show the
            method, not results from any store.
          </p>
          <div className="mt-4 space-y-4 text-sm leading-6 text-amber-950 dark:text-amber-100 sm:text-base sm:leading-7">
            <p>
              A supplier&apos;s last three shipments:{" "}
              <strong>34 days, 41 days, 58 days</strong>. Mean{" "}
              <strong>~44 days</strong>. Max <strong>58 days</strong>.
            </p>
            <p>
              A SKU from that supplier has <strong>900 units available</strong>{" "}
              and <strong>20 units/day</strong> velocity, so coverage is{" "}
              <strong>45 days</strong>.
            </p>
            <p>
              Against the average (44 days), that looks borderline but
              survivable — it triggers almost exactly today. Against the worst
              realistic shipment (58 days) plus a 10-day buffer, the requirement
              is <strong>68 days of cover</strong>. At 900 units against a
              68-day need at 20/day (1,360 units), you are short by roughly{" "}
              <strong>460 units</strong> and should have ordered weeks ago.
            </p>
            <p>
              Same inventory, same sales, opposite conclusion. The only input
              that changed was which lead time you trusted.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">
            Comparison: How Shopify Merchants Track Supplier Lead Times
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
            If you are also migrating off Shopify&apos;s retired Stocky, this{" "}
            <Link
              href="/stocky-alternative/"
              className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
            >
              Stocky alternative breakdown
            </Link>{" "}
            covers exports and what native PO workflows already handle.
          </p>
          <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60">
                  <th className="p-4 font-bold">Method</th>
                  <th className="p-4 font-bold">Cost</th>
                  <th className="p-4 font-bold">Captures Well</th>
                  <th className="p-4 font-bold">Where It Breaks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {comparisonRows.map((row) => (
                  <tr key={row.method}>
                    <td className="p-4 font-semibold">{row.method}</td>
                    <td className="p-4 text-slate-700 dark:text-slate-300">
                      {row.cost}
                    </td>
                    <td className="p-4 text-slate-700 dark:text-slate-300">
                      {row.captures}
                    </td>
                    <td className="p-4 text-slate-600 dark:text-slate-400">
                      {row.breaks}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
            How China Supply Radar handles this: stock coverage days, daily
            velocity and latest reorder dates are computed deterministically
            from your synced inventory and 30-day non-cancelled sales — the
            model writes the diagnosis, never the numbers. Shopify access is
            read-only, and customer PII, store domains and supplier contact
            details are stripped server-side before any inference.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">
            3 Practical Steps Merchants Can Run Today
          </h2>
          <ol className="mt-5 list-decimal space-y-4 pl-5 text-base leading-7 text-slate-700 dark:text-slate-200">
            <li>
              <strong>Measure from receipt, not from ship date.</strong> Pull
              the last five POs per supplier and record two dates: PO placed,
              and goods received into sellable stock. The ship date is what the
              factory told you; the receipt date is what happened.
            </li>
            <li>
              <strong>
                Keep two numbers per supplier, fastest and slowest.
              </strong>{" "}
              Set the reorder trigger on the slowest, and set the buffer from
              the gap between the two. If the gap is 24 days, a 7-day buffer is
              not a buffer. The{" "}
              <Link
                href="/chinese-new-year-2027-shopify-inventory-checklist/"
                className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
              >
                Chinese New Year 2027 Shopify inventory checklist
              </Link>{" "}
              turns the lead-time audit into a per-SKU worksheet.
            </li>
            <li>
              <strong>
                Re-baseline after every receipt, and add holidays explicitly.
              </strong>{" "}
              Lead times drift with capacity, port congestion and material
              availability. Any Chinese holiday inside your lead-time window
              adds days that will never appear in an average — the{" "}
              <Link
                href="/tools/holiday-calculator/"
                className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
              >
                China holiday calculator
              </Link>{" "}
              maps 2027 factory and shipping cutoffs.
            </li>
          </ol>
          <p className="mt-5 text-base leading-7 text-slate-700 dark:text-slate-300">
            Once your lead times are trustworthy, the next decision is
            calendar-driven — see{" "}
            <Link
              href="/chinese-new-year-2027-shopify-reorder-dates/"
              className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
            >
              how to set reorder dates before the January cutoff
            </Link>
            .
          </p>
          <p className="mt-4 text-base leading-7 text-slate-700 dark:text-slate-300">
            To see the trigger computed for you, the free tier covers 50 active
            SKUs and 5 suppliers with per-supplier lead times and the 2027
            calendar; paid tiers raise the ceilings instead of taking a
            percentage of revenue. Compare the plans on the{" "}
            <Link
              href="/pricing/"
              className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
            >
              pricing page
            </Link>
            , or install from the{" "}
            <TrackedLink
              href={withUtm(
                growthLinks.shopifyInstallUrl,
                "supplier_lead_time_body",
              )}
              buttonName="shopify_install"
              eventSource="shopify_supplier_lead_time_tracking"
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
            Track per-supplier lead times and reorder triggers — Free for 50 SKUs
          </h2>
          <p className="mt-3 text-slate-300">
            Read-only Shopify sync · Deterministic coverage-day math + PII-free
            AI Copilot · Zero GMV tax.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <TrackedLink
              href={withUtm(
                growthLinks.shopifyInstallUrl,
                "supplier_lead_time_footer",
              )}
              buttonName="shopify_install"
              eventSource="shopify_supplier_lead_time_tracking"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-500 px-6 py-3 text-base font-semibold text-slate-950 hover:bg-teal-400"
            >
              Install China Supply Radar Free
            </TrackedLink>
            <Link
              href="/chinese-new-year-2027-shopify-reorder-dates/"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md border border-slate-600 px-6 py-3 text-base font-semibold text-white hover:border-slate-400"
            >
              Read CNY 2027 Reorder Guide
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
