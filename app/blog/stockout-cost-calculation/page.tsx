import Link from "next/link";
import ArticleStructuredData from "../../components/ArticleStructuredData";
import GuideNextStep from "../../components/GuideNextStep";
import { createEditorialGuideMetadata } from "../../../lib/data/editorial-guides";
import styles from "../calculate-reorder-window/article.module.css";
export const metadata = createEditorialGuideMetadata("stockout-cost-calculation");

const quickAnswers = [
  {
    q: "What is a stockout cost?",
    a: "The contribution you do not earn on units you could have sold while out of stock. Start from units at risk multiplied by contribution per unit, then subtract the share you recover through substitution or backorders.",
  },
  {
    q: "Why is revenue the wrong figure?",
    a: "A $60 unit with $24 of landed product cost costs you $36 when it does not sell, not $60. Using revenue overstates the case for expedited freight by about the gross margin percentage.",
  },
  {
    q: "How do you calculate it in three steps?",
    a: "Multiply the daily units you would defend by the days out of stock, multiply that by contribution per unit, then adjust for substitution and backorders. Measure the gap from the replacement order's sellable date, not from the order date.",
  },
  {
    q: "Is the cost of avoiding the stockout part of this number?",
    a: "No. Price avoidance separately, counting only the increment over your normal plan, then compare it with the adjusted stockout estimate. Whichever is smaller is the arithmetic answer.",
  },
];
export default function StockoutCostCalculationGuide() { return (
<main className={styles.page}><article className={styles.article}>
<ArticleStructuredData slug="stockout-cost-calculation" />
<p className={styles.eyebrow}>REORDER ECONOMICS</p>
<h1>{"What a stockout costs: a margin-based calculation you can defend"}</h1>
<p>{"Most reorder decisions get stuck on the same question: is it worth paying more to avoid being out of stock? You cannot answer that with a feeling about lost sales. You need one number for the cost of the stockout, and one number for the cost of avoiding it."}</p>
<p>{"This guide builds the first number. It deliberately produces a conservative estimate, because an optimistic stockout cost is what makes merchants over-order."}</p>
<p>{""}<strong>{"In one line: stockout cost = units at risk × contribution per unit, less whatever you recover through substitution or backorders."}</strong>{""}</p>
<h2>{"Quick answers"}</h2>
<ul>
{quickAnswers.map((item) => (
<li key={item.q}><strong>{item.q}</strong> {item.a}</li>
))}
</ul>
<h2>{"Cost the margin, not the revenue"}</h2>
<p>{""}<strong>{"Stockout cost ≈ units you would have sold × margin per unit."}</strong>{""}</p>
<p>{"Revenue is the wrong figure. If a unit sells for $60 with $24 of landed product cost, a lost sale costs you $36 of contribution, not $60. Using revenue overstates the case for expensive expedited freight by roughly the gross margin percentage."}</p>
<div className={styles.tableWrap}><table><thead><tr><th scope="col">{"Item"}</th><th scope="col">{"Invented example"}</th><th scope="col">{"Why it belongs"}</th></tr></thead><tbody><tr><td>{"Daily units at recent rate"}</td><td>{"6"}</td><td>{"Same assumption you use for coverage, so the two numbers agree"}</td></tr><tr><td>{"Days out of stock"}</td><td>{"14"}</td><td>{"Measured from the sellable date of the replacement order, not the order date"}</td></tr><tr><td>{"Units at risk"}</td><td>{"84"}</td><td>{"6 × 14, before any adjustment"}</td></tr><tr><td>{"Contribution per unit"}</td><td>{"$36"}</td><td>{"Price minus landed cost, not price"}</td></tr><tr><td>{"Estimated stockout cost"}</td><td>{"$3,024"}</td><td>{"84 × $36, upper bound before shrink"}</td></tr></tbody></table></div>
<h2>{"Then reduce it, honestly"}</h2>
<p>{"Two adjustments usually apply, and both push the number down. Ignoring them is how a $3,024 estimate becomes a $3,024 decision."}</p>
<ul>
<li>{"Substitution. Some buyers take a different variant, colour or bundle. Count only the share you can actually observe, and keep the assumption written down."}</li>
<li>{"Backorders. If you accept backorders and fulfil them later, the sale is delayed, not lost. The cost then becomes waiting customers and cancellations, which is smaller but not zero."}</li>
</ul>
<p>{"Apply both to the example at, say, a 25% substitution share: $3,024 × 0.75 = "}<strong>{"$2,268"}</strong>{" as the planning figure. The point of writing it as a range is that the decision stays honest when the assumption is wrong."}</p>
<h2>{"Compare it with the cost of avoiding the stockout"}</h2>
<p>{"The alternatives usually come down to three, and each has a price you can actually look up:"}</p>
<ol>
<li>{"Expedited freight: the freight quote minus what you would have paid anyway. Only the difference is the cost of avoiding the gap."}</li>
<li>{"A second supplier at a higher unit cost: extra cost per unit × units needed."}</li>
<li>{"Ordering earlier next cycle: tied-up cash and storage, which is the hardest to estimate and the easiest to overstate."}</li>
</ol>
<p>{"If the cheapest avoidance option is below the reduced stockout estimate, the decision is arithmetic. If it is above, order normally and accept the gap deliberately, with the number written down so the same debate does not reopen next month."}</p>
<p>{"Freight-mode trade-offs, including how air changes the latest order date before Chinese New Year 2027, are covered in "}<Link href="/blog/cny-2027-freight-cutoff/">{"sea freight versus air freight cut-offs"}</Link>{"."}</p>
<h2>{"Three ways this calculation goes wrong"}</h2>
<ul>
<li>{"Using the order date instead of the sellable date. A 14-day gap is measured from when replacement stock can actually be sold."}</li>
<li>{"Using a peak-week sales rate. That inflates units at risk for the whole gap; use the rate you would defend for the period."}</li>
<li>{"Forgetting that the gap also hides the next problem: a stockout now often means a thin position for the following cycle, which is what "}<Link href="/blog/recalculate-reorder-after-delay/">{"recalculating after a supplier delay"}</Link>{" is for."}</li>
</ul>
<h2>{"A repeatable version"}</h2>
<ol>
<li>{"Set the daily units assumption and the same window you use for days of cover."}</li>
<li>{"Measure days out of stock from the replacement's sellable date."}</li>
<li>{"Multiply by contribution per unit, then apply substitution and backorder adjustments you can defend."}</li>
<li>{"Price each avoidance option, counting only the increment over the normal plan."}</li>
<li>{"Write the decision and the assumptions next to the SKU, so the next review starts from facts."}</li>
</ol>
<p>{"If your supplier lead times and buffers are already recorded in Shopify, "}<Link href="/shopify/">{"China Supply Radar for Shopify"}</Link>{" uses a supplier lead time and buffer saved for a Shopify variant to estimate when to reorder, so the sellable date in this calculation comes from your own inputs rather than a guess."}</p>
<h2>{"Common questions"}</h2>
<p>{""}<strong>{"Should I include lost lifetime value?"}</strong>{""}</p>
<p>{"Not in the first pass. Repeat-purchase effects are real but hard to attribute to a single stockout, and including them tends to justify any freight premium. Start with contribution on the units at risk."}</p>
<p>{""}<strong>{"What if I do not know how many days I will be out of stock?"}</strong>{""}</p>
<p>{"Then you cannot cost the stockout yet. Get the replacement's sellable date first, using the "}<Link href="/blog/calculate-reorder-window/">{"reorder window calculation"}</Link>{", and the gap becomes a subtraction."}</p>
<p>{""}<strong>{"Does this replace a demand forecast?"}</strong>{""}</p>
<p>{"No. It prices a decision you are already facing with the sales rate you already have. It is not a forecast and it does not model seasonality."}</p>
<p>{"All figures in this guide are invented planning inputs used to show the arithmetic. They are not customer results, industry averages or promises about your margin."}</p>
<GuideNextStep source="stockout-cost-calculation" />
</article></main>); }
