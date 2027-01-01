import Link from "next/link";

export const metadata = {
  alternates: { canonical: "/tools/" },
  title: "Free Supply Chain Tools | China Supply Radar",
  description:
    "Free China holiday, reorder, and stockout risk calculators for ecommerce sellers.",
};

const tools = [
  {
    title: "Holiday Calculator",
    href: "/tools/holiday-calculator/",
    body: "Check China holiday conflict risk and safe supplier order dates.",
    inputs: "Order date, supplier province, and your supplier lead time in days.",
    outputs:
      "A High / Medium / Low holiday risk level, the buffer the tool applies (21, 14 or 7 days), and the latest safe order date for the nearest holiday.",
    when:
      "Use it when a purchase order is close to a public holiday and you need a first-pass date before you ask the supplier for their shutdown window.",
  },
  {
    title: "Reorder Calculator",
    href: "/tools/reorder-calculator/",
    body: "Estimate stockout timing, inventory cover, and reorder dates.",
    inputs:
      "Current inventory, daily sales, and the production plus freight days you expect.",
    outputs:
      "Days of cover, the date the stock runs out, and the date a reorder has to leave to arrive in time.",
    when:
      "Use it when you already trust your lead time estimate and want a single date to put in front of a supplier or a colleague.",
  },
  {
    title: "Reorder Deadline Calculator",
    href: "/tools/reorder-deadline-calculator/",
    body: "Turn a target on-shelf date into a last order-by date, per SKU.",
    inputs:
      "One row per SKU with supplier lead time, transit days and buffer days, plus the date the goods must be sellable.",
    outputs:
      "A per-SKU order-by date sorted by urgency (missed / P1 / P2 / P3), the days left on each, and a CSV you can hand to a supplier.",
    when:
      "Use it when the same target date has to land across SKUs with very different lead times — the case a single store-wide cutoff date gets wrong.",
  },
  {
    title: "Stockout Risk Calculator",
    href: "/tools/stockout-risk-calculator/",
    body: "Score inventory risk using sales velocity, lead time, region, and holidays.",
    inputs:
      "Inventory, daily sales, lead time, supplier region, and whether a holiday falls inside the window.",
    outputs:
      "A heuristic risk score, days of cover, a suggested reorder window, and an illustrative inventory value at an assumed $24 per unit.",
    when:
      "Use it when you have several SKUs and need a rough order of work before spending time on precise dates.",
  },
];

const datasets = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: "2027 Chinese New Year factory shutdown calendar (CSV)",
      description:
        "Six planning windows from early January to late February 2027. Each row carries what to expect in that window and a confidence column marking it as a planning range rather than a supplier commitment. Holiday dates follow the State Council notice 国办发明电〔2026〕10号: festival day 6 February 2027, holiday 5-13 February, make-up workdays 31 January and 14 February.",
      url: "https://chinasupplyradar.com/chinese-new-year-2027-factory-shutdown-calendar/",
      creator: {
        "@type": "Organization",
        name: "China Supply Radar",
        url: "https://chinasupplyradar.com/",
      },
      distribution: {
        "@type": "DataDownload",
        contentUrl:
          "https://chinasupplyradar.com/downloads/cny-2027-shutdown-calendar.csv",
        encodingFormat: "text/csv",
      },
      temporalCoverage: "2027-01-01/2027-02-28",
      spatialCoverage: "China",
      isAccessibleForFree: true,
      dateModified: "2026-12-27",
    },
    {
      "@context": "https://schema.org",
      "@type": "Dataset",
      name: "Inbound inventory reorder timeline worked examples (CSV)",
      description:
        "Four synthetic scenarios tracked day by day from day 1 to day 45, showing how a late inbound shipment turns into a stockout and where the reorder date should have moved. Every input is illustrative and none of the rows is a customer result.",
      url: "https://chinasupplyradar.com/blog/inbound-inventory-reorder-timeline/",
      creator: {
        "@type": "Organization",
        name: "China Supply Radar",
        url: "https://chinasupplyradar.com/",
      },
      distribution: {
        "@type": "DataDownload",
        contentUrl:
          "https://chinasupplyradar.com/downloads/inbound-inventory-worked-examples.csv",
        encodingFormat: "text/csv",
      },
      isAccessibleForFree: true,
      dateModified: "2026-10-20",
    },
  ],
};

const notes = [
  "All three calculators run in your browser. Nothing you type is stored, and no account is required.",
  "Every number they return is a planning estimate built from the values you enter. None of them knows your supplier's real capacity, freight schedule or price, so treat the output as an input to a conversation, not as a quotation.",
  "The holiday tool uses Chinese public holiday dates. Supplier shutdowns often start earlier than the statutory holiday and end later, so the date it gives you still needs written confirmation from the factory.",
];

export default function ToolsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-14 text-slate-950 dark:bg-slate-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(datasets) }}
      />
      <section className="mx-auto max-w-5xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
          Free Tools
        </p>
        <h1 className="mt-4 text-4xl font-bold">Supply chain risk calculators</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          Three calculators that answer three different questions: when a holiday
          puts an order at risk, when an order has to leave to arrive in time, and
          which SKUs deserve attention first. They share the same planning
          assumptions, so start with the one that matches the decision in front of
          you rather than running all three.
        </p>

        <div className="mt-10 space-y-5">
          {tools.map((tool) => (
            <article
              key={tool.href}
              className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"
            >
              <h2 className="text-xl font-bold">
                <Link href={tool.href} className="underline">
                  {tool.title}
                </Link>
              </h2>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                {tool.body}
              </p>
              <dl className="mt-5 grid gap-4 md:grid-cols-3">
                <div>
                  <dt className="text-sm font-semibold text-slate-950 dark:text-white">
                    What you enter
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {tool.inputs}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-slate-950 dark:text-white">
                    What you get
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {tool.outputs}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-slate-950 dark:text-white">
                    Use it when
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {tool.when}
                  </dd>
                </div>
              </dl>
              <p className="mt-5">
                <Link
                  href={tool.href}
                  className="inline-flex min-h-12 items-center rounded-md bg-teal-600 px-5 py-3 text-base font-semibold text-white hover:bg-teal-700"
                >
                  Open the {tool.title}
                </Link>
              </p>
            </article>
          ))}
        </div>

        <section className="mt-12 max-w-3xl space-y-5 leading-8">
          <h2 className="text-2xl font-bold">What these calculators do and do not do</h2>
          {notes.map((note) => (
            <p key={note} className="text-slate-600 dark:text-slate-300">
              {note}
            </p>
          ))}
          <p className="text-slate-600 dark:text-slate-300">
            If you want the arithmetic behind the dates rather than a single
            number, the worked examples live in{" "}
            <Link href="/blog/supplier-lead-time-checklist/" className="underline">
              the supplier lead time checklist
            </Link>
            ,{" "}
            <Link href="/blog/calculate-reorder-window/" className="underline">
              the reorder window walkthrough
            </Link>{" "}
            and{" "}
            <Link href="/blog/stockout-cost-calculation/" className="underline">
              the stockout cost calculation
            </Link>
            .
          </p>
        </section>

        <section className="mt-12 max-w-3xl space-y-5 leading-8">
          <h2 className="text-2xl font-bold">The data behind these tools, as a file</h2>
          <p className="text-slate-600 dark:text-slate-300">
            Two CSVs you can open in a spreadsheet, edit for your own suppliers, and
            paste into a message to a buying team. No sign-up, no email required.
          </p>
          <dl className="space-y-4">
            <div>
              <dt className="font-semibold">
                <a
                  href="/downloads/cny-2027-shutdown-calendar.csv"
                  download
                  className="underline"
                >
                  2027 shutdown calendar CSV
                </a>
              </dt>
              <dd className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Six windows from early January to late February, each with what to
                expect and a confidence column marking it as a planning range rather
                than a supplier commitment. Holiday dates follow the State Council
                notice for 2027.
              </dd>
            </div>
            <div>
              <dt className="font-semibold">
                <a
                  href="/downloads/inbound-inventory-worked-examples.csv"
                  download
                  className="underline"
                >
                  Worked inventory timeline CSV
                </a>
              </dt>
              <dd className="mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">
                Four scenarios tracked day by day from day 1 to day 45, so you can
                see how a late inbound shipment turns into a stockout and where the
                reorder date should have moved. All inputs are illustrative.
              </dd>
            </div>
          </dl>
          <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
            If you quote these numbers, attribute the holiday dates to{" "}
            <a
              className="underline"
              href="https://www.gov.cn/zhengce/content/202611/content_7085101.htm"
            >
              State Council notice 国办发明电〔2026〕10号
            </a>{" "}
            and keep the planning windows labelled as ranges rather than supplier
            commitments.
          </p>
        </section>
      </section>
    </main>
  );
}
