export const holidayNotice = "https://www.gov.cn/gongbao/2026/issue_13106/202611/content_7086651.html";
export const stockyGuide = "https://help.shopify.com/en/manual/inventory-and-locations/transitioning-from-stocky";
export const holidayDates =
  "Chinese New Year's Day falls on 6 February 2027. The public holiday runs 5–13 February, nine days (国办发明电〔2026〕10号). Make-up workdays fall on 31 January and 14 February. Confirm your factory’s closure and restart dates in writing.";

export function PlanningFacts() {
  return (
    <section id="availability" className="mt-8 space-y-3 rounded-xl border border-teal-200 bg-teal-50 p-6 leading-7 text-teal-950 dark:border-teal-800 dark:bg-teal-950 dark:text-teal-50">
      <h2 className="text-2xl font-bold">What is live today, and what is not</h2>
      <p><strong>Live today.</strong> China Supply Radar uses recent Shopify sales and inventory snapshots to estimate days of cover. Map a product variant to a supplier and use its saved lead time and buffer to estimate when to reorder.</p>
      <p><strong>Data freshness.</strong> The on-demand calculation uses a 30-day sales window. Snapshots can be stale. Check the data timestamp and current Shopify inventory before placing an order.</p>
      <p><strong>Not live yet.</strong> Automatic supplier shutdown adjustments, stockout-adjusted sales estimates and supplier CSV import are unavailable for general use.</p>
      <p>{holidayDates} <a className="underline" href={holidayNotice}>Read the State Council notice</a>.</p>
    </section>
  );
}
