import Link from "next/link";
import ArticleStructuredData from "../../components/ArticleStructuredData";
import GuideNextStep from "../../components/GuideNextStep";
import { createEditorialGuideMetadata } from "../../../lib/data/editorial-guides";
import styles from "../calculate-reorder-window/article.module.css";

export const metadata = createEditorialGuideMetadata("choose-reorder-quantity");

export default function ReorderQuantityGuide() {
  return (
    <main className={styles.page}>
      <article className={styles.article}>
        <ArticleStructuredData slug="choose-reorder-quantity" />
        <p className={styles.eyebrow}>INVENTORY PLANNING GUIDE</p>
        <h1>
          How to choose a reorder quantity for a China-sourced SKU
        </h1>
        <p>
          A reorder date tells you when to act. A reorder quantity tells you how
          much to include in that action. This guide gives a first-pass quantity
          target, then the checks that keep it from becoming a blind rule.
        </p>
        <p>
          It is a manual planning heuristic for review, not a purchasing
          instruction, statistical safety-stock formula, or guarantee against
          stockouts.
        </p>

        <h2>The inputs you need before multiplying anything</h2>
        <ul>
          <li>
            Available, sellable units for the SKU and fulfillment location, from
            a dated snapshot.
          </li>
          <li>
            A representative daily demand assumption, with the period, channels,
            promotions, and stockout gaps recorded.
          </li>
          <li>
            Full new-order replenishment time from order placement to sellable
            stock.
          </li>
          <li>A separately chosen buffer in days for uncertainty.</li>
          <li>
            Supplier MOQ, price breaks, cash flow, and receiving capacity.
          </li>
          <li>
            Incoming purchase orders with expected sellable dates, kept off
            today&apos;s available balance.
          </li>
        </ul>
        <p>
          For the stock input, use Shopify&apos;s Available quantity, not On hand:{" "}
          <Link href="/blog/shopify-available-stock-reorder/">
            review which Shopify inventory number belongs in your reorder
            calculation
          </Link>
          . For the demand input,{" "}
          <Link href="/blog/choose-daily-sales-reorder/">
            check whether your daily sales assumption is representative
          </Link>
          .
        </p>

        <h2>A simple quantity target</h2>
        <p>
          Start with one SKU, no confirmed incoming order, steady demand, and no
          backorders. Let L be the full new-order replenishment time in days, B
          your chosen buffer, and d the assumed daily demand. A simple target for
          the units you want available across the next replenishment cycle is:
        </p>
        <p>
          <strong>Target units = d × (L + B)</strong>
        </p>
        <p>
          Candidate quantity = target units − available sellable units, rounded
          up to the supplier MOQ or price break. If the result is zero or
          negative, current stock already covers the simplified target; review
          the snapshot and demand assumptions instead of ordering a round number
          for its own sake.
        </p>
        <p>
          This is an order-up-to style planning target under stated assumptions.
          It does not calculate statistically derived safety stock, and it does
          not tell you whether the supplier can actually produce that quantity
          before a holiday cutoff.
        </p>

        <h2>Worked example with an MOQ</h2>
        <p>
          These are synthetic planning inputs, not a customer result or a
          shipping forecast. Assume one SKU, steady demand, no incoming stock,
          and no backorders.
        </p>
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th scope="col">Input</th>
                <th scope="col">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Assumed daily demand</td>
                <td>10 units/day</td>
              </tr>
              <tr>
                <td>Full new-order lead time</td>
                <td>21 days</td>
              </tr>
              <tr>
                <td>Chosen buffer</td>
                <td>7 days</td>
              </tr>
              <tr>
                <td>Target units</td>
                <td>10 × 28 = 280</td>
              </tr>
              <tr>
                <td>Available sellable units</td>
                <td>120</td>
              </tr>
              <tr>
                <td>Candidate quantity</td>
                <td>280 − 120 = 160</td>
              </tr>
              <tr>
                <td>MOQ rounding</td>
                <td>Rounded up to 200 at a 100-unit MOQ</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Under these assumptions, an order of 200 stays inside a simple target
          of 280 available units. The MOQ made the order larger than the raw
          candidate. That is a constraint, not proof that 200 is the optimal
          quantity.
        </p>

        <h2>When the answer is “no order yet”</h2>
        <p>
          Suppose the same SKU has 320 available units, demand of 10 units/day,
          a 21-day lead time, and a 7-day buffer. Target units are 280, and 280 −
          320 is negative. The simple target says there is no quantity to order
          from this snapshot alone. Check the sales assumption, stock status, and
          any scheduled price change before deciding to wait.
        </p>

        <h2>Add a China holiday check before the number becomes final</h2>
        <p>
          Around Chinese New Year or a major holiday, a larger quantity does not
          fix a missed cutoff. Confirm the supplier&apos;s last production-start or
          order cutoff, expected goods-ready date, and sellable arrival with the
          warehouse. Keep any 30-day holiday buffer as a dated assumption and
          revisit it when the supplier gives a confirmed closure window.{" "}
          <Link href="/blog/chinese-new-year-2027/">
            Review the 2027 Chinese New Year supply chain guide
          </Link>{" "}
          before finalizing a holiday order.
        </p>
        <p>
          If an order is already in transit, do not add its units to today&apos;s
          available stock. Put it on the{" "}
          <Link href="/blog/inbound-inventory-reorder-timeline/">
            inbound inventory timeline
          </Link>{" "}
          and compare delay scenarios before using the simplified target.
        </p>

        <h2>Questions</h2>
        <p>
          <strong>Is this the same as statistical safety stock?</strong> No. The
          target here is a simple manual planning heuristic. Statistical safety
          stock separately models demand and lead-time variability; this guide
          does not compute that.
        </p>
        <p>
          <strong>Does a larger order protect me during Chinese New Year?</strong>{" "}
          Not automatically. If the supplier cutoff or receipt date cannot be
          met, extra units do not help. Confirm the order cutoff, expected
          sellable date, and receiving delay.
        </p>
        <p>
          <strong>Should incoming purchase orders be added to today&apos;s available
          stock?</strong> No for this simplified target. Keep incoming units on
          their expected sellable-date timeline and model delay scenarios
          separately.
        </p>
        <p>Sources checked December 18, 2026. All examples are synthetic.</p>
        <GuideNextStep source="choose-reorder-quantity" />
      </article>
    </main>
  );
}
