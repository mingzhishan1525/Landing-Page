import type { Metadata } from "next";
import Link from "next/link";
import styles from "../blog/calculate-reorder-window/article.module.css";

export const metadata: Metadata = {
  title: "2027 Chinese New Year factory shutdown calendar for Shopify brands",
  description:
    "Official 2027 Spring Festival dates (5–13 February, festival day 6 February, make-up workdays 31 January and 14 February), a phase-by-phase shutdown calendar, and the latest order date for each total lead time.",
  alternates: {
    canonical: "/chinese-new-year-2027-factory-shutdown-calendar/",
  },
  openGraph: {
    type: "article",
    title: "2027 Chinese New Year factory shutdown calendar",
    description:
      "Official holiday dates plus a planning calendar: which lead times can still land sellable stock before 6 February 2027, and which are already late.",
    url: "/chinese-new-year-2027-factory-shutdown-calendar/",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "2027 Chinese New Year factory shutdown calendar",
      },
    ],
  },
};

const OFFICIAL_SOURCE = "https://www.gov.cn/zhengce/content/202611/content_7085101.htm";
const OFFICIAL_SOURCE_2 =
  "http://www.xinhuanet.com.cn/politics/20261105/69adf4f2f2db490c9fc518874a24d602/c.html";

const phases = [
  {
    window: "Until 10 January 2027",
    phase: "Normal production",
    what: "Factories run normal schedules and most ocean bookings still exist, though space tightens as the holiday approaches.",
    confidence: "Planning range, not a supplier commitment",
  },
  {
    window: "11–31 January 2027",
    phase: "Booking pressure",
    what: "Sailings fill, some bookings roll to the next vessel, and factories start quoting later completion dates. 31 January is a make-up workday, so some factories run that Sunday.",
    confidence: "Planning range, not a supplier commitment",
  },
  {
    window: "1–4 February 2027",
    phase: "Pre-holiday wind-down",
    what: "Staff leave for their home provinces, output drops, and a share of factories stop accepting new orders entirely.",
    confidence: "Planning range, not a supplier commitment",
  },
  {
    window: "5–13 February 2027",
    phase: "Official holiday, 9 days",
    what: "State Council holiday. No production. 14 February is a make-up workday, so some factories restart that Sunday.",
    confidence: "Official: State Council notice, 5 November 2026",
  },
  {
    window: "14–20 February 2027",
    phase: "Reopen ramp",
    what: "Factories reopen but often run below full staffing and wait on components, so output in the first days is unreliable.",
    confidence: "Planning range, not a supplier commitment",
  },
  {
    window: "From 21 February 2027",
    phase: "Normal production",
    what: "Schedules are broadly back to normal, subject to each supplier's own backlog.",
    confidence: "Planning range, not a supplier commitment",
  },
];

const leadTimes = [
  { total: 30, order: "7 January 2027", status: "Open" },
  { total: 35, order: "2 January 2027", status: "Open" },
  { total: 40, order: "28 December 2026", status: "Open, 1 day left" },
  { total: 45, order: "23 December 2026", status: "Passed" },
  { total: 50, order: "18 December 2026", status: "Passed" },
  { total: 55, order: "13 December 2026", status: "Passed" },
  { total: 60, order: "8 December 2026", status: "Passed" },
  { total: 70, order: "28 November 2026", status: "Passed" },
  { total: 80, order: "18 November 2026", status: "Passed" },
  { total: 90, order: "8 November 2026", status: "Passed" },
];

export default function Cny2027ShutdownCalendar() {
  return (
    <main className={styles.page}>
      <article className={styles.article}>
        <p className={styles.eyebrow}>DATA PAGE · LAST REVIEWED 27 DECEMBER 2026</p>
        <h1>{"2027 Chinese New Year factory shutdown calendar"}</h1>
        <p>
          {"This page keeps two things separate on purpose. The first is the official 2027 Spring Festival holiday, which is a published government decision. The second is how factories and freight actually behave around it, which no calendar can promise for your supplier. Mixing the two is how reorder plans fail."}
        </p>
        <p>
          {"Use the official dates as fixed points, then confirm your own supplier's last order date and restart date in writing. Where this page uses a range, it is a planning assumption, not a verified factory calendar."}
        </p>

        <h2>{"Official dates for 2027"}</h2>
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th scope="col">{"Item"}</th>
                <th scope="col">{"2027 value"}</th>
                <th scope="col">{"Source"}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{"Spring Festival holiday"}</td>
                <td>{"5–13 February 2027, 9 days"}</td>
                <td>
                  <a href={OFFICIAL_SOURCE} rel="nofollow noopener" target="_blank">
                    {"State Council notice, 5 November 2026"}
                  </a>
                </td>
              </tr>
              <tr>
                <td>{"Festival day (lunar new year)"}</td>
                <td>{"6 February 2027, Saturday"}</td>
                <td>{"Same notice"}</td>
              </tr>
              <tr>
                <td>{"Make-up workdays"}</td>
                <td>{"31 January 2027 and 14 February 2027, both Sundays"}</td>
                <td>{"Same notice"}</td>
              </tr>
              <tr>
                <td>{"Holiday eve"}</td>
                <td>{"5 February 2027, Friday"}</td>
                <td>
                  <a href={OFFICIAL_SOURCE_2} rel="nofollow noopener" target="_blank">
                    {"Xinhua release of the same notice"}
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          {"The notice covers state holidays. It says nothing about when an individual factory stops accepting orders, and that date is earlier and varies by supplier, product and capacity."}
        </p>

        <h2>{"Phase-by-phase planning calendar"}</h2>
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th scope="col">{"Window"}</th>
                <th scope="col">{"Phase"}</th>
                <th scope="col">{"What to expect"}</th>
                <th scope="col">{"Confidence"}</th>
              </tr>
            </thead>
            <tbody>
              {phases.map((row) => (
                <tr key={row.window}>
                  <td>{row.window}</td>
                  <td>{row.phase}</td>
                  <td>{row.what}</td>
                  <td>{row.confidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          {"Every row except the official holiday is a planning range built from how the closure period normally behaves. Treat it as the shape of the risk, not as a schedule you can hold a supplier to."}
        </p>

        <h2>{"Latest order date for each total lead time"}</h2>
        <p>
          {'Target: sellable stock on 6 February 2027. "Total lead time" means production days plus freight transit to sellable stock plus your buffer, measured from the day you place the order. Status is calculated as of 27 December 2026.'}
        </p>
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th scope="col">{"Total lead time (days)"}</th>
                <th scope="col">{"Latest order date"}</th>
                <th scope="col">{"Status on 27 Dec 2026"}</th>
              </tr>
            </thead>
            <tbody>
              {leadTimes.map((row) => (
                <tr key={row.total}>
                  <td>{row.total}</td>
                  <td>{row.order}</td>
                  <td>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          {"The table is the whole argument for acting early: at a 45-day total lead time, the order date for sellable stock on 6 February had already passed five days before this page was last reviewed. At 50 days it passed in mid-December. Only short lead times are still open."}
        </p>
        <p>
          {"If your target is sellable stock on 20 February instead, add 14 days to every date above: a 45-day lead time then has a latest order date of 6 January 2027, and a 50-day lead time 1 January 2027."}
        </p>

        <h2>{"How to fill your own row"}</h2>
        <ol>
          <li>{"Write down the date you must not be out of stock, per SKU. For Spring Festival stock that is usually the first day after the closure when you still need to sell."}</li>
          <li>{"Ask the supplier for days from deposit to goods ready, and whether that changes in January."}</li>
          <li>{"Ask the forwarder for transit to sellable stock, door to shelf, for the mode you would actually use."}</li>
          <li>{"Add your own buffer, written down rather than felt."}</li>
          <li>{"Subtract the total from the date in step 1. Compare the result with the supplier's written last order date. If your date is later, the plan needs a different mode, a partial shipment, or an earlier order."}</li>
        </ol>
        <p>
          {"The "}
          <Link href="/tools/holiday-calculator/">{"holiday calculator"}</Link>
          {" does steps 1 to 5 with your own numbers and needs no signup. The "}
          <Link href="/blog/supplier-lead-time-checklist/">{"supplier lead time checklist"}</Link>
          {" has the message template for step 2."}
        </p>

        <h2>{"Cite this page"}</h2>
        <p>
          {"If you are writing about the 2027 Spring Festival supply window, you can cite this page. Suggested citation:"}
        </p>
        <blockquote>
          {"China Supply Radar, \"2027 Chinese New Year factory shutdown calendar\", last reviewed 27 December 2026, https://chinasupplyradar.com/chinese-new-year-2027-factory-shutdown-calendar/"}
        </blockquote>
        <p>
          {"Two conditions keep the citation honest: attribute the official holiday dates to the State Council notice rather than to us, and describe the phase table as a planning range rather than a factory schedule. The calendar is also available as a CSV for your own spreadsheet: "}
          <a href="/downloads/cny-2027-shutdown-calendar.csv">
            {"cny-2027-shutdown-calendar.csv"}
          </a>
          {"."}
        </p>

        <h2>{"Update log"}</h2>
        <ul>
          <li>{"27 December 2026: page created. Official dates checked against the State Council notice of 5 November 2026; latest-order-date table calculated from a 6 February 2027 target."}</li>
        </ul>
        <p>
          {"We will re-check the official dates against the same notice before the holiday and add a dated entry here whenever anything changes. If you spot an error, write to hello@chinasupplyradar.com and we will correct it with a dated note rather than a silent edit."}
        </p>
        <p>
          {"If the confirmed lead times and buffers already live in Shopify, "}
          <Link href="/shopify/">{"China Supply Radar for Shopify"}</Link>
          {" uses a supplier lead time and buffer saved for a Shopify variant to estimate when to reorder. It does not set your freight mode or book anything."}
        </p>
      </article>
    </main>
  );
}
