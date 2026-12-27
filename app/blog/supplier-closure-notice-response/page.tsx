import Link from "next/link";
import ArticleStructuredData from "../../components/ArticleStructuredData";
import GuideNextStep from "../../components/GuideNextStep";
import { createEditorialGuideMetadata } from "../../../lib/data/editorial-guides";
import styles from "../calculate-reorder-window/article.module.css";
export const metadata = createEditorialGuideMetadata("supplier-closure-notice-response");
export default function SupplierClosureNoticeResponseGuide() { return (
<main className={styles.page}><article className={styles.article}>
<ArticleStructuredData slug="supplier-closure-notice-response" />
<p className={styles.eyebrow}>SUPPLIER COMMUNICATION</p>
<h1>{"Your supplier just announced a Spring Festival closure: a five-step response"}</h1>
<p>{"A message like “we will stop accepting orders on 20 January and resume on 24 February” reads like information. It is not a plan. It is a date that collides with your stock, and until you convert it into a sellable date for each SKU, you do not know whether it changes anything."}</p>
<p>{"China's 2027 Spring Festival public holiday runs 5–13 February, with the holiday itself on 6 February. Factories routinely close earlier and restart later than the public dates, which is why the notice matters more than the calendar."}</p>
<h2>{"Step 1: pull three dates out of the message"}</h2>
<p>{"Most closure notices contain one date and imply two others. Ask for all three explicitly, because they answer different questions."}</p>
<div className={styles.tableWrap}><table><thead><tr><th scope="col">{"Date"}</th><th scope="col">{"The question it answers"}</th><th scope="col">{"Why a single date is not enough"}</th></tr></thead><tbody><tr><td>{"Last date to place an order"}</td><td>{"Can I still get into this production run?"}</td><td>{"It says nothing about when the goods will be ready"}</td></tr><tr><td>{"Last date goods can be ready"}</td><td>{"When does my freight clock start?"}</td><td>{"The real constraint for a sea shipment"}</td></tr><tr><td>{"Restart date and ramp-up"}</td><td>{"When can the next order begin?"}</td><td>{"A reopened factory is not instantly at full capacity"}</td></tr></tbody></table></div>
<h2>{"Step 2: turn the closure into a sellable date"}</h2>
<p>{""}<strong>{"Earliest sellable date = goods-ready date + freight to sellable + receiving and inspection."}</strong>{""}</p>
<p>{"Use one invented example to keep the arithmetic visible: goods ready 28 January, 38 days door-to-sellable by sea, 3 days receiving. The earliest sellable date is mid-March, not “before the holiday”."}</p>
<p>{"This is the step where most plans quietly break. A closure notice is written in production time, while your risk lives in sellable time, and the gap between them is exactly the freight you were not thinking about. The mode comparison is on the "}<Link href="/blog/cny-2027-freight-cutoff/">{"sea freight versus air freight cut-off"}</Link>{" page."}</p>
<h2>{"Step 3: compare that date with each SKU's own coverage"}</h2>
<p>{"For every SKU the supplier makes, calculate days of cover and the date the stock runs out. Then compare it with the earliest sellable date from step 2."}</p>
<ul>
<li>{"Sellable date earlier than the stockout date: the closure is not a problem for this SKU."}</li>
<li>{"Sellable date later than the stockout date: you now have a number — the gap in days — instead of a feeling."}</li>
</ul>
<p>{"If any SKU has no sales history, say so and label whatever assumption you use. Coverage without a rate is a guess wearing a date. The method is in "}<Link href="/blog/shopify-days-of-cover/">{"days of cover on Shopify"}</Link>{"."}</p>
<h2>{"Step 4: choose one of five responses, on purpose"}</h2>
<ol>
<li>{"Move the order earlier, only for the SKUs whose gap is positive. Paying the early-order premium across the catalogue ties up cash you did not need to spend."}</li>
<li>{"Ask for a partial shipment before the closure, and get the extra cost in writing."}</li>
<li>{"Switch mode for the affected SKUs only. Air shortens the transit term; it does not reopen a closed factory."}</li>
<li>{"Use a second supplier for the gap, accepting a higher unit cost and a new lead time you have not verified."}</li>
<li>{"Accept the gap deliberately, with the cost written down, so the same debate does not reopen next month. The arithmetic is in "}<Link href="/blog/stockout-cost-calculation/">{"what a stockout costs"}</Link>{"."}</li>
</ol>
<p>{"Pick per SKU, not per supplier. One supplier's closure usually produces two or three different responses across its SKUs, and that is normal."}</p>
<h2>{"Step 5: reply with three questions, in writing"}</h2>
<p>{"A short reply that produces dates is worth more than a long one that produces sympathy:"}</p>
<ul>
<li>{"What is the latest date you can accept my order and still finish before the closure?"}</li>
<li>{"What is the latest date goods can be ready, and can part of the quantity ship earlier?"}</li>
<li>{"What is your restart date, and what capacity do you expect in the first week back?"}</li>
</ul>
<p>{"Keep the answer next to the SKU, not in an inbox. A date you cannot find again is a date you will re-litigate. If the answer stays vague, record it as unconfirmed rather than filling in last year's number; the question set is on the "}<Link href="/blog/supplier-lead-time-checklist/">{"supplier lead time checklist"}</Link>{"."}</p>
<h2>{"What changes after the closure"}</h2>
<p>{"Two things usually need re-running, and both are cheap if you do them the same week:"}</p>
<ul>
<li>{"The next order's lead time, because restart capacity is not the same as normal capacity. "}<Link href="/blog/recalculate-reorder-after-delay/">{"Recalculating after a supplier delay"}</Link>{" covers the arithmetic."}</li>
<li>{"Which SKUs now compete for the same production slot, if several share the supplier. That ordering problem is "}<Link href="/blog/prioritize-sku-reorders/">{"prioritising SKU reorders"}</Link>{"."}</li>
</ul>
<p>{"If your confirmed supplier dates and buffers live in Shopify, "}<Link href="/shopify/">{"China Supply Radar for Shopify"}</Link>{" uses a supplier lead time and buffer saved for a Shopify variant to estimate when to reorder, so a closure notice can be entered once per SKU instead of rebuilt in a spreadsheet."}</p>
<h2>{"Common questions"}</h2>
<p>{""}<strong>{"Should I treat the public holiday dates as the closure?"}</strong>{""}</p>
<p>{"No. The public holiday is the floor, not the plan. Use 5–13 February 2027 as context and the supplier's own written dates as the input."}</p>
<p>{""}<strong>{"The supplier says it will not be a problem. Do I still calculate?"}</strong>{""}</p>
<p>{"Yes, once per SKU. A verbal reassurance is not a date, and the calculation takes minutes when the inputs already exist."}</p>
<p>{""}<strong>{"Do I need to reorder everything earlier to be safe?"}</strong>{""}</p>
<p>{"No. Ordering early across the catalogue is the most expensive way to be safe. Move only the SKUs whose sellable date lands after their stockout date."}</p>
<p>{"All figures in this guide are invented planning inputs used to show the arithmetic. They are not customer results, supplier commitments or industry averages."}</p>
<GuideNextStep source="supplier-closure-notice-response" />
</article></main>); }
