import Link from "next/link";
import ArticleStructuredData from "../../components/ArticleStructuredData";
import GuideNextStep from "../../components/GuideNextStep";
import { createEditorialGuideMetadata } from "../../../lib/data/editorial-guides";
import styles from "../calculate-reorder-window/article.module.css";

export const metadata = createEditorialGuideMetadata("choose-reorder-quantity");

const options = [
  ["100 units — MOQ floor", "100", "600", "150 units", "15 days", "Clears the supplier minimum, but you will reorder again inside one lead time."],
  ["230 units — target at arrival", "230", "1,380", "280 units", "28 days", "Covers lead time plus buffer once the shipment lands. This is the quantity the formula supports."],
  ["300 units — next price break", "300", "1,692", "350 units", "35 days", "6% lower unit price, but 7 extra days of cover you did not ask for."],
];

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
          much to include in that action. Most guides stop at one multiplication.
          The number that actually ships is decided by five constraints around
          that multiplication, and by which stock figure you subtract from.
        </p>
        <p>
          This is a manual planning heuristic for review. It is not a purchasing
          instruction, a statistical safety-stock formula, or a guarantee against
          stockouts.
        </p>

        <h2>The mistake that makes quantity guides useless</h2>
        <p>
          Subtract today&apos;s available stock and you will under-order. By the
          time a new purchase order arrives, you have been selling for a full lead
          time. The quantity has to cover the stock position at arrival, not the
          position you are looking at today.
        </p>
        <p>
          With d as the daily demand, L the full new-order lead time in days and B
          your chosen buffer, the stock you are protecting is what remains at
          arrival: available minus d × L. The order-up-to target is d × (L + B). So
          a defensible first-pass quantity is:
        </p>
        <p>
          <strong>Candidate quantity = d × (L + B) − (available − d × L)</strong>
        </p>
        <p>
          If available − d × L is already negative, you are short before the
          shipment lands and quantity is not your first problem: the date is. That
          case belongs in{" "}
          <Link href="/blog/calculate-reorder-window/">
            the reorder-window calculation
          </Link>
          , not here.
        </p>

        <h2>The inputs, before you multiply anything</h2>
        <ul>
          <li>
            Sellable units for the SKU and location, from a dated snapshot —{" "}
            <Link href="/blog/shopify-available-stock-reorder/">
              Shopify&apos;s Available quantity, not On hand
            </Link>
            .
          </li>
          <li>
            A representative daily demand, with period, channels, promotions and
            stockout gaps recorded —{" "}
            <Link href="/blog/choose-daily-sales-reorder/">
              check whether your daily sales figure is defensible
            </Link>
            .
          </li>
          <li>Full new-order replenishment time, order placement to sellable stock.</li>
          <li>A separately chosen buffer in days.</li>
          <li>
            Supplier MOQ and price breaks, unit cost, cash you can tie up, and
            receiving capacity.
          </li>
          <li>
            Incoming purchase orders with expected sellable dates, held off
            today&apos;s available balance.
          </li>
        </ul>

        <h2>Worked example: three candidate quantities, one SKU</h2>
        <p>
          Synthetic planning inputs, not a customer result. One SKU, steady demand
          of 10 units a day, 260 available units, 21 days from order to sellable
          stock, a 7-day buffer, unit cost $6 FOB, MOQ 100 units, and a 6% price
          break at 300 units.
        </p>
        <p>
          At arrival you will hold 260 − 210 = 50 units. The target is 10 × 28 =
          280. Candidate quantity is 280 − 50 = 230.
        </p>
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th scope="col">Option</th>
                <th scope="col">Units</th>
                <th scope="col">Cash at $6</th>
                <th scope="col">Stock at arrival</th>
                <th scope="col">Cover after arrival</th>
                <th scope="col">What it buys you</th>
              </tr>
            </thead>
            <tbody>
              {options.map(([label, units, cash, stock, cover, note]) => (
                <tr key={label}>
                  <td>{label}</td>
                  <td>{units}</td>
                  <td>${cash}</td>
                  <td>{stock}</td>
                  <td>{cover}</td>
                  <td>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          All three are defensible; they answer different questions. The decision
          rule that keeps this honest: take the smallest quantity that still
          covers L + B days at arrival, then move up a step only if cash, storage
          and shelf life all allow it. Buying past the buffer is a separate
          decision that needs its own reason — a price break is a reason,
          &ldquo;it feels safer&rdquo; is not.
        </p>

        <h2>Five constraints that decide the shipped number</h2>
        <div className={styles.tableWrap}>
          <table>
            <thead>
              <tr>
                <th scope="col">Constraint</th>
                <th scope="col">What it changes</th>
                <th scope="col">What to write down</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>MOQ</td>
                <td>Raises a small candidate to the minimum the factory will run.</td>
                <td>MOQ per SKU and per colour or size, and whether it applies per order or per season.</td>
              </tr>
              <tr>
                <td>Price break</td>
                <td>Pushes you above the target quantity for a lower unit cost.</td>
                <td>The break quantity, the discount, and the extra days of cover it creates.</td>
              </tr>
              <tr>
                <td>Carton or container fill</td>
                <td>Changes the number that is economic to ship, not the number you need.</td>
                <td>Units per carton, cartons per pallet, and the freight step you are pricing against.</td>
              </tr>
              <tr>
                <td>Cash and payment terms</td>
                <td>Caps the quantity regardless of the formula.</td>
                <td>Deposit percentage, balance date, and the cash tied up until the stock sells.</td>
              </tr>
              <tr>
                <td>Receiving and shelf life</td>
                <td>Limits how much stock is usable, not only what is affordable.</td>
                <td>Receiving capacity per week, storage limits, and any expiry or seasonality on the SKU.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>When the answer is &ldquo;no order yet&rdquo;</h2>
        <p>
          Same SKU, but 420 available units. Stock at arrival is 420 − 210 = 210,
          so the target of 280 is already exceeded and the candidate quantity is
          negative. That means this snapshot needs no order — not that the SKU is
          safe. Check the demand assumption, any scheduled price change, and
          whether a promotion would move the daily rate before deciding to wait.
        </p>

        <h2>Run the holiday check before the number becomes final</h2>
        <p>
          Around Chinese New Year a larger quantity does not fix a missed cutoff.
          Confirm the supplier&apos;s last production-start or order cutoff, the
          goods-ready date, and the sellable arrival date with the warehouse. Keep
          any extended holiday buffer as a dated assumption and revisit it once the
          supplier confirms its closure window.{" "}
          <Link href="/blog/chinese-new-year-2027/">
            Review the 2027 Chinese New Year supply chain guide
          </Link>{" "}
          and, if a closure notice has already arrived,{" "}
          <Link href="/blog/supplier-closure-notice-response/">
            work through the five-step response
          </Link>
          .
        </p>
        <p>
          If an order is already in transit, keep its units off today&apos;s
          available stock and put them on the{" "}
          <Link href="/blog/inbound-inventory-reorder-timeline/">
            inbound inventory timeline
          </Link>{" "}
          with delay scenarios.
        </p>

        <h2>Questions</h2>
        <p>
          <strong>Is this the same as statistical safety stock?</strong> No. This
          is a manual order-up-to target under stated assumptions. Statistical
          safety stock separately models demand and lead-time variability; this
          guide does not compute that.
        </p>
        <p>
          <strong>Why subtract stock at arrival instead of today&apos;s stock?</strong>{" "}
          Because a full lead time of sales happens between placing the order and
          receiving it. Using today&apos;s balance counts stock you will have sold,
          and systematically produces a quantity that is too small.
        </p>
        <p>
          <strong>Does a larger order protect me during Chinese New Year?</strong>{" "}
          Not automatically. If the supplier cutoff or receipt date cannot be met,
          extra units do not help. Confirm the cutoff, the expected sellable date,
          and any inspection or receiving delay.
        </p>
        <p>
          <strong>Should incoming purchase orders count as available stock?</strong>{" "}
          Not for this target. Keep them on their expected sellable-date timeline
          and model delay scenarios separately before treating them as usable.
        </p>
        <p>Sources checked December 27, 2026. All examples are synthetic.</p>
        <GuideNextStep source="choose-reorder-quantity" />
      </article>
    </main>
  );
}
