import HolidayCalculator from "./HolidayCalculator";
import { defaultOgImages } from "@/lib/og";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How is China holiday risk calculated?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Risk is based on how close the order date is to a major China holiday and the supplier lead time buffer needed before shutdowns.",
      },
    },
  ],
};

export const metadata = {
  title: "Free 2027 Chinese New Year Holiday Risk Calculator",
  description:
    "Free calculator for Shopify & ecommerce sellers sourcing from China. Compare your order date with public holiday dates.",
  alternates: {
    canonical: "/tools/holiday-calculator/",
  },
  openGraph: {
    images: defaultOgImages,
    title: "Free 2027 Chinese New Year Holiday Risk Calculator",
    description:
      "Free calculator for Shopify & ecommerce sellers sourcing from China. Compare your order date with public holiday dates.",
    url: "/tools/holiday-calculator/",
  },
};

export default function HolidayCalculatorPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-14 text-slate-950 dark:bg-slate-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section className="mx-auto max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
          Free Tool
        </p>
        <h1 className="mt-4 text-4xl font-bold">China Holiday Risk Calculator</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          Compare an order date with public holidays. The 2027 Spring Festival holiday runs 5–13 February (国办发明电〔2026〕10号). This standalone estimate uses planning buffers. Confirm the actual closure with your supplier in writing.
        </p>
        <div className="mt-8">
          <HolidayCalculator />
        </div>
        <section className="mt-12 max-w-3xl space-y-5 leading-8">
          <h2 className="text-2xl font-bold">The 2027 dates this tool works from</h2>
          <p>
            Chinese New Year falls on 6 February 2027. The State Council notice
            国办发明电〔2026〕10号 sets the public holiday from 5 February (New
            Year&rsquo;s Eve) to 13 February, with 31 January and 14 February as
            make-up workdays. The original notice is published on{" "}
            <a
              className="text-teal-700 underline dark:text-teal-300"
              href="https://www.gov.cn/zhengce/content/202611/content_7085101.htm"
              rel="noopener"
            >
              gov.cn
            </a>
            .
          </p>
          <p>
            A public holiday is not the same as a factory shutdown. Many suppliers
            stop production a few days before the holiday and restart several days
            after it, and some keep a small crew running for export orders.
            Suppliers in different provinces also resume at different speeds,
            which is why the calculator asks for the province instead of assuming
            one national calendar.
          </p>

          <h2 className="text-2xl font-bold">How the risk level is decided</h2>
          <p>
            The tool finds the nearest public holiday to the order date you enter
            and measures how many days away it is. Inside 30 days it returns
            <strong> High</strong> and applies a 21-day buffer; inside 60 days it
            returns <strong> Medium</strong> with a 14-day buffer; beyond that it
            returns <strong> Low</strong> with a 7-day buffer.
          </p>
          <p>
            It then subtracts your supplier lead time and that buffer from the
            holiday start date to produce the latest safe order date. A negative
            gap between today and that date means the window is already tight,
            not that the order is impossible — that is the point to ask the
            supplier for a written shutdown and resume date.
          </p>

          <h2 className="text-2xl font-bold">What to do with the answer</h2>
          <p>
            Treat the safe order date as the earliest date worth committing to.
            Before you place the order, confirm three things in writing: the last
            production day before the holiday, the first day production resumes,
            and whether inspection or dispatch can still happen during the
            holiday. The{" "}
            <a
              className="text-teal-700 underline dark:text-teal-300"
              href="/blog/supplier-lead-time-checklist/"
            >
              supplier lead time checklist
            </a>{" "}
            lists the questions, and the{" "}
            <a
              className="text-teal-700 underline dark:text-teal-300"
              href="/blog/chinese-new-year-2027/"
            >
              2027 Chinese New Year supply chain guide
            </a>{" "}
            covers which parts of the chain stop and which keep moving.
          </p>
          <p>
            One holiday date does not produce one order-by date. If your SKUs carry
            different lead times, the free{" "}
            <a
              className="text-teal-700 underline dark:text-teal-300"
              href="/tools/reorder-deadline-calculator/"
            >
              per-SKU reorder deadline calculator
            </a>{" "}
            returns a separate order-by date, urgency tier and days-left count for
            each SKU, so a single store-wide cutoff cannot hide the rows that are
            already late.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Related tools and guides</h2>
          <ul className="mt-4 space-y-2">
            <li>
              <a className="text-teal-700 underline dark:text-teal-300" href="/tools/">
                All free inventory tools
              </a>
            </li>
            <li>
              <a
                className="text-teal-700 underline dark:text-teal-300"
                href="/tools/reorder-deadline-calculator/"
              >
                Per-SKU reorder deadline calculator
              </a>
            </li>
            <li>
              <a
                className="text-teal-700 underline dark:text-teal-300"
                href="/tools/reorder-calculator/"
              >
                Reorder calculator (stock ÷ sales)
              </a>
            </li>
            <li>
              <a
                className="text-teal-700 underline dark:text-teal-300"
                href="/tools/stockout-risk-calculator/"
              >
                Stockout risk calculator
              </a>
            </li>
            <li>
              <a
                className="text-teal-700 underline dark:text-teal-300"
                href="/chinese-new-year-2027-shopify-reorder-dates/"
              >
                Chinese New Year 2027 reorder dates
              </a>
            </li>
          </ul>
        </section>
      </section>
    </main>
  );
}
