import Link from "next/link";
import ArticleStructuredData from "../../components/ArticleStructuredData";
import GuideNextStep from "../../components/GuideNextStep";
import { createEditorialGuideMetadata } from "../../../lib/data/editorial-guides";
import styles from "../calculate-reorder-window/article.module.css";
export const metadata = createEditorialGuideMetadata("cny-2027-freight-cutoff");
export default function Cny2027FreightCutoffGuide() { return (
<main className={styles.page}><article className={styles.article}>
<ArticleStructuredData slug="cny-2027-freight-cutoff" />
<p className={styles.eyebrow}>SPRING FESTIVAL PLANNING</p>
<h1>{"Sea freight or air freight: how each one moves your Chinese New Year 2027 order cut-off"}</h1>
<p>{"China's 2027 Spring Festival public holiday runs 5–13 February, with the holiday itself on 6 February. Visiting factories start closing before that and ramp back after it, on dates each supplier decides for itself. For a merchant, the date that matters is not the holiday. It is the last day you can place an order and still have sellable stock before the closure bites."}</p>
<p>{"Choosing air over sea does not make that date safe. It changes the date by a known amount, which is useful only if you calculate it instead of assuming it."}</p>
<h2>{"The one date you are actually solving for"}</h2>
<p>{""}<strong>{"Latest order date = (first date you must not be out of stock) − freight transit to sellable − your buffer."}</strong>{""}</p>
<p>{"Production time is already inside the supplier's quoted lead time, so do not add it twice. What separates sea from air is the transit term, plus the fact that the two modes fail differently: ocean schedules slip in ways a plane does not, and air freight costs rise sharply when everyone moves at once."}</p>
<div className={styles.tableWrap}><table><thead><tr><th scope="col">{"Input"}</th><th scope="col">{"Where it comes from"}</th><th scope="col">{"What goes wrong"}</th></tr></thead><tbody><tr><td>{"Supplier factory-close cutoff"}</td><td>{"A written confirmation from that supplier"}</td><td>{"Assumed from last year or from a competitor's calendar"}</td></tr><tr><td>{"Production days to goods ready"}</td><td>{"The supplier's quote, in days from deposit"}</td><td>{"Treated as the full lead time and freight added on top twice"}</td></tr><tr><td>{"Freight transit to sellable"}</td><td>{"Your forwarder's quote for this lane and mode"}</td><td>{"Quoted port-to-port while you plan door-to-shelf"}</td></tr><tr><td>{"Inspection and booking buffer"}</td><td>{"Your own policy, written down"}</td><td>{"Copied from another store's number with no reasoning"}</td></tr></tbody></table></div>
<h2>{"A worked comparison with invented inputs"}</h2>
<p>{"Every number below is an invented planning input. They are not benchmarks, carrier quotes or promises about your lane."}</p>
<p>{"Say a SKU must not be out of stock before 20 February 2027, the supplier needs 25 days from deposit to goods ready, and you hold a 7-day buffer."}</p>
<ul>
<li>{"Sea, 38 days door to sellable: latest order date = 20 Feb − 38 − 7 = "}<strong>{"6 January 2027"}</strong>{". That is before most factories close, so the order is normal, not urgent."}</li>
<li>{"Air, 12 days door to sellable: latest order date = 20 Feb − 12 − 7 = "}<strong>{"1 February 2027"}</strong>{". Later, but the factory may already be closed or running at reduced capacity, and the freight rate is no longer the one you budgeted."}</li>
</ul>
<p>{"The interesting case is the gap in the middle. If the sea date has already passed and the air date has not, the decision is not 'air is faster'. It is whether the extra freight cost is smaller than the margin you lose by being out of stock. That comparison is a cost calculation, not a logistics one, and it belongs in the "}<Link href="/blog/stockout-cost-calculation/">{"stockout cost calculation"}</Link>{"."}</p>
<h2>{"Why the sea date slips more than the calendar suggests"}</h2>
<p>{"Three effects stack in the weeks before Spring Festival, and none of them appear in a transit-time quote:"}</p>
<ol>
<li>{"Booking space. Space tightens as everyone ships at once, so the sailing you booked may roll to the next one."}</li>
<li>{"Port and customs congestion at both ends, including the destination side after arrival."}</li>
<li>{"Post-holiday restart. A factory that reopens on paper may still be short of staff or components for the first days, which pushes the next order, not this one."}</li>
</ol>
<p>{"A buffer covers all three only if you sized it for them. A buffer copied from a February with no holiday in it does not."}</p>
<h2>{"What to send each supplier, in writing"}</h2>
<p>{"One short message per SKU group, asking for answers you can put a date on:"}</p>
<ul>
<li>{"Last date you will accept new orders before the 2027 Spring Festival, and the date you reopen for production."}</li>
<li>{"Days from deposit to goods ready, and whether that changes in January."}</li>
<li>{"Whether partial shipments before the closure are possible, and at what cost."}</li>
</ul>
<p>{"The "}<Link href="/blog/supplier-lead-time-checklist/">{"supplier lead time checklist"}</Link>{" has the full question set and a message template. If an answer comes back vague, treat the date as unconfirmed rather than filling in a guess."}</p>
<h2>{"Where this belongs in your workflow"}</h2>
<ol>
<li>{"Fix the date you must not be out of stock, per SKU, before touching freight."}</li>
<li>{"Get one transit number per mode from your forwarder, door to sellable, not port to port."}</li>
<li>{"Subtract transit and buffer to get a latest order date for each mode."}</li>
<li>{"Compare the earlier of those dates against the supplier's written cutoff. If the order date is later than the cutoff, the plan needs a different mode, a partial shipment or an earlier order."}</li>
<li>{"Re-run the comparison when a milestone slips, as described in "}<Link href="/blog/recalculate-reorder-after-delay/">{"recalculating after a supplier delay"}</Link>{"."}</li>
</ol>
<p>{"If your confirmed lead times and buffers already live in Shopify, "}<Link href="/shopify/">{"China Supply Radar for Shopify"}</Link>{" uses a supplier lead time and buffer saved for a Shopify variant to estimate when to reorder. It does not choose your freight mode, and it does not book anything."}</p>
<h2>{"Common questions"}</h2>
<p>{""}<strong>{"Is air freight always the safer option before Spring Festival?"}</strong>{""}</p>
<p>{"No. It shortens the transit term, but the factory still has to be open, and the cost rises when capacity tightens. It is safer only when the arithmetic shows a date you can actually meet."}</p>
<p>{""}<strong>{"Should I use the public holiday dates as the cutoff?"}</strong>{""}</p>
<p>{"Only as a starting point. The public holiday is 5–13 February 2027, but each factory sets its own last order date and restart date, and those are what your order depends on."}</p>
<p>{""}<strong>{"Can I just order earlier for everything?"}</strong>{""}</p>
<p>{"That ties up cash and warehouse space in SKUs that did not need it. The per-SKU comparison exists so you spend the early-order premium only where the date demands it. If you must prioritise, start with "}<Link href="/blog/prioritize-sku-reorders/">{"which SKUs to reorder first"}</Link>{"."}</p>
<p>{"All figures in this guide are invented planning inputs used to show the arithmetic. They are not customer results, carrier rates or industry averages."}</p>
<GuideNextStep source="cny-2027-freight-cutoff" />
</article></main>); }
