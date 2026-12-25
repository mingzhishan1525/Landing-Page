import Link from "next/link";
import ArticleStructuredData from "../../components/ArticleStructuredData";
import GuideNextStep from "../../components/GuideNextStep";
import { createEditorialGuideMetadata } from "../../../lib/data/editorial-guides";
import styles from "../calculate-reorder-window/article.module.css";
export const metadata = createEditorialGuideMetadata("shopify-days-of-cover");
export default function ShopifyDaysOfCoverGuide() { return (
<main className={styles.page}><article className={styles.article}>
<ArticleStructuredData slug="shopify-days-of-cover" />
<p className={styles.eyebrow}>INVENTORY COVERAGE GUIDE</p>
<h1>{"Days of cover on Shopify: how to calculate it and when to reorder"}</h1>
<p>{"Days of cover answers one question: if nothing else arrived and sales continued at the recent rate, how long would the stock you can sell today last? It is the first half of a reorder decision. The second half is asking when a replacement order would actually be sellable, which is why days of cover alone never tells you the order date."}</p>
<p>{"A common mistake is treating coverage as a target to hit rather than a clock. Thirty days of cover sounds comfortable until the supplier needs 45 days from deposit to sellable stock."}</p>
<h2>{"Pick the stock number you are measuring"}</h2>
<p>{"Shopify exposes several inventory figures, and each answers a different question. Before dividing anything, decide which one belongs in your calculation and keep that choice consistent between reviews."}</p>
<div className={styles.tableWrap}><table><thead><tr><th scope="col">{"Figure"}</th><th scope="col">{"What it tells you"}</th><th scope="col">{"Fits coverage?"}</th></tr></thead><tbody><tr><td>{"Available"}</td><td>{"Units you can commit to new orders right now"}</td><td>{"Usually yes for a sell-through view"}</td></tr><tr><td>{"On hand"}</td><td>{"Physical units at the location, including units already promised"}</td><td>{"Overstates sellable stock if commitments exist"}</td></tr><tr><td>{"Committed"}</td><td>{"Units already allocated to orders"}</td><td>{"Subtract from on hand, do not count as cover"}</td></tr><tr><td>{"Incoming"}</td><td>{"Units on a purchase order, not yet sellable"}</td><td>{"No, unless you model the arrival date separately"}</td></tr></tbody></table></div>
<p>{"Mixing these is the most common way a coverage number becomes wrong. If you are unsure which figure you are reading, work through "}<Link href="/blog/shopify-available-stock-reorder/">{"which Shopify inventory number belongs in your reorder calculation"}</Link>{" first."}</p>
<h2>{"The calculation, and what it deliberately ignores"}</h2>
<p>{""}<strong>{"Days of cover = sellable units ÷ recent daily sales."}</strong>{""}</p>
<p>{"A worked example with invented inputs: 240 sellable units and 8 units a day gives 30 days of cover. Nothing about that number is a forecast, a trend or a seasonal adjustment. It is the current rate extended forward, which is exactly why it is useful as a starting point and dangerous as a promise."}</p>
<p>{"Two inputs need a decision, and both change the answer:"}</p>
<ul>
<li>{"Which days count as sales. A promotion week inflates the divisor and shrinks coverage; a stockout week deflates it and inflates coverage. "}<Link href="/blog/choose-daily-sales-reorder/">{"Choosing a daily sales assumption"}</Link>{" walks through the trade-offs."}</li>
<li>{"Whether the divisor should be units or revenue. Units are the safer choice when a SKU has variants at different prices."}</li>
</ul>
<p>{"Leave incoming purchase orders out of the numerator for this step. Put them on their own arrival timeline instead, as described in the "}<Link href="/blog/inbound-inventory-reorder-timeline/">{"inbound inventory timeline"}</Link>{"."}</p>
<h2>{"Turn coverage into a reorder date"}</h2>
<p>{"Coverage becomes actionable only when you subtract the time it takes to replace the stock. That replacement time is the supplier lead time you agree with the factory, plus whatever buffer you choose to hold back for inspection, freight variability or a holiday closure."}</p>
<p>{""}<strong>{"Reorder window = days of cover − full lead time − buffer."}</strong>{""}</p>
<p>{"Same example: 30 days of cover, 21 days from deposit to sellable stock, 7 days of buffer. The planned reorder point is 2 days from now. If the real lead time turns out to be 24 days, the identical stock position produces a −1 day window, which means the plan needs review today. The full arithmetic, including how overlapping stages should not be added twice, is on the "}<Link href="/blog/calculate-reorder-window/">{"reorder window calculation"}</Link>{" page."}</p>
<p>{"Two rules keep this honest. First, a negative window is a timing signal, not an instruction to buy more units; quantity is a separate decision covered in "}<Link href="/blog/choose-reorder-quantity/">{"how to choose a reorder quantity"}</Link>{". Second, a buffer is a policy choice you set and can defend, not a number copied from someone else's store."}</p>
<h2>{"Where the 2027 Spring Festival fits"}</h2>
<p>{"China's 2027 public holiday for Spring Festival runs 5–13 February, with the holiday itself on 6 February. Factory closures are decided supplier by supplier, and many close earlier and restart later than the public dates. If a SKU's reorder date lands inside a closure, the coverage number is unchanged while the date it points at moves."}</p>
<p>{"So do not subtract a holiday from your coverage number. Ask each supplier for its own order cutoff, closure dates and expected restart capacity, then check whether the resulting sellable date still falls before you need the units. The "}<Link href="/chinese-new-year-2027-shopify-inventory-checklist/">{"2027 Chinese New Year inventory checklist"}</Link>{" is built for that per-SKU check."}</p>
<h2>{"A review you can repeat"}</h2>
<ol>
<li>{"Pick the stock figure once and use the same one every time."}</li>
<li>{"Record the daily sales number and the window it came from, for example the last 30 days."}</li>
<li>{"Divide to get days of cover, and write the date you calculated it."}</li>
<li>{"Subtract the confirmed lead time and your chosen buffer to get the reorder window."}</li>
<li>{"Check the supplier's own cutoff before a holiday, and re-check when a milestone changes."}</li>
</ol>
<p>{"If you keep your confirmed inputs in Shopify, "}<Link href="/shopify/">{"China Supply Radar for Shopify"}</Link>{" saves a supplier lead time and buffer for a variant and estimates when to reorder, using your own order history rather than a shared benchmark."}</p>
<p>{"Comparing tools that were built around Shopify's older Stocky app? The "}<Link href="/stocky-alternative/">{"Stocky alternative comparison"}</Link>{" sets out what each option actually calculates."}</p>
<h2>{"Common questions"}</h2>
<p>{""}<strong>{"Is days of cover the same as safety stock?"}</strong>{""}</p>
<p>{"No. Days of cover extends your recent sales rate forward. Safety stock is a statistical buffer derived from demand and lead-time variability. This guide does not compute a statistically derived safety stock."}</p>
<p>{""}<strong>{"Should I include incoming stock in my coverage number?"}</strong>{""}</p>
<p>{"Not in this calculation. Incoming units are not sellable yet; model them on their expected sellable date instead. Adding them early is the fastest way to believe you have more cover than you do."}</p>
<p>{""}<strong>{"What if a SKU has no sales history?"}</strong>{""}</p>
<p>{"There is no honest coverage number without a sales rate. Use a deliberate planning assumption, label it as an assumption, and revisit it as soon as real sales exist."}</p>
<p>{"All figures in this guide are invented planning inputs used to show the arithmetic. They are not customer results, industry averages or promises about how your stock will behave."}</p>
<GuideNextStep source="shopify-days-of-cover" />
</article></main>); }
