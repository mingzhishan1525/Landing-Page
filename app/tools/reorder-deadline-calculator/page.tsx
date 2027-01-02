import Link from "next/link";
import ReorderDeadlineCalculator from "./ReorderDeadlineCalculator";
import { defaultOgImages } from "@/lib/og";

const title = "Free Reorder Deadline Calculator for China Sourcing";
const description =
  "Enter supplier lead time, ocean transit and a target date to get a per-SKU order-by date before Chinese New Year 2027. Free, no signup.";
const path = "/tools/reorder-deadline-calculator/";

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { images: defaultOgImages, title, description, url: path },
  twitter: { title, description, card: "summary_large_image" },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How is the order-by date calculated?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Order-by date = target on-shelf date minus buffer days minus transit days minus supplier lead time days. Each SKU is calculated separately, so a 60-day supplier item and a 30-day supplier item get different deadlines for the same target date.",
      },
    },
    {
      "@type": "Question",
      name: "Does the Chinese New Year date equal my factory's shutdown date?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. 6 February 2027 is the festival day and the public holiday runs 5–13 February, but individual factories stop earlier and restart later. Use this calculator for the date arithmetic, then confirm your own supplier's last production and last loading dates in writing.",
      },
    },
    {
      "@type": "Question",
      name: "Does this calculator need my Shopify data?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Every number is typed by you and nothing is submitted or stored. It does not read inventory, sales, open purchase orders or freight quotes, so its output is a planning date rather than an inventory diagnosis.",
      },
    },
  ],
};

const related = [
  ["/tools/", "All free inventory tools"],
  ["/tools/reorder-calculator/", "Reorder calculator (stock ÷ sales)"],
  ["/tools/stockout-risk-calculator/", "Stockout risk calculator"],
  ["/tools/holiday-calculator/", "China holiday conflict calculator"],
  ["/chinese-new-year-2027-shopify-reorder-dates/", "Chinese New Year 2027 reorder dates"],
  ["/chinese-new-year-2027-factory-shutdown-calendar/", "2027 factory shutdown calendar"],
  ["/blog/cny-2027-freight-cutoff/", "CNY 2027 freight cut-off dates"],
];

export default function ReorderDeadlineCalculatorPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-14 text-slate-950 dark:bg-slate-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section className="mx-auto max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
          Free tool · no signup
        </p>
        <h1 className="mt-4 text-4xl font-bold">Reorder Deadline Calculator</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          One deadline per SKU, not one deadline per store. Give each item its own supplier
          lead time, transit time and buffer, pick the date the goods have to be sellable,
          and read off the last day you can place the order.
        </p>

        <div className="mt-8">
          <ReorderDeadlineCalculator />
        </div>

        <section className="mt-14 max-w-3xl space-y-5 leading-8">
          <h2 className="text-2xl font-bold">The whole calculation, in one line</h2>
          <p className="rounded-md bg-white p-4 font-mono text-sm dark:bg-slate-900">
            order-by date = target date − buffer days − transit days − supplier lead days
          </p>
          <p>
            It is not complicated. It is just done per SKU instead of once for the whole
            catalogue, which is where most missed Chinese New Year windows actually come
            from: a store-wide &ldquo;order in November&rdquo; reminder applied to a
            supplier whose production alone takes 60 days.
          </p>

          <h2 className="text-2xl font-bold">Why the same target date gives different deadlines</h2>
          <p>
            Three sample SKUs, all aimed at 6 February 2027. The 60-day item needs its
            order placed in October. The 30-day item has until early December. If you plan
            from one shared date, the first one is already lost before you notice.
          </p>
          <p>
            Sample numbers only — they are pre-filled to show the mechanic, not benchmarks
            you should adopt. Replace them with the lead time your supplier quoted and the
            transit time your forwarder actually delivered last time, not the brochure figure.
          </p>

          <h2 className="text-2xl font-bold">What the three inputs should be</h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Supplier lead time</strong> — production days from deposit to goods
              ready, at your supplier&rsquo;s stated capacity, not their best-case run.
            </li>
            <li>
              <strong>Transit</strong> — port-to-warehouse days for the mode you will actually
              book, including booking wait. Add receiving and put-away time if the goods are
              not sellable on arrival.
            </li>
            <li>
              <strong>Buffer</strong> — your own tolerance for a late container: customs
              hold, blank sailing, a weekend at the port. This is a choice, not a statistic.
            </li>
          </ul>
          <p>
            Do not enter overlapping stages twice, and do not treat the 5–13 February public
            holiday as the factory&rsquo;s shutdown window. Factories commonly stop before
            the holiday and run short-staffed for weeks after it; that is a conversation with
            your supplier, not an assumption this page can make for you.
          </p>

          <h2 className="text-2xl font-bold">What this tool does not tell you</h2>
          <p>
            It does not read your inventory, your sales rate, your open purchase orders or
            any freight quote, and it cannot tell you whether to air-freight a SKU —
            that decision needs your margin and a real quote. It gives one thing: the date
            by which an order must be placed to land on time. Everything downstream of that date
            is a commercial judgement, made by you, on numbers this page never sees.
          </p>
          <p>
            No account, no email, no calculation limit, and the CSV download is free. Values
            stay in your browser.
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">Related tools and guides</h2>
          <ul className="mt-4 space-y-2">
            {related.map(([url, label]) => (
              <li key={url}>
                <Link className="underline" href={url}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </section>
    </main>
  );
}
