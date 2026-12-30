import Link from "next/link";

const mathGuides: { slug: string; title: string }[] = [
  { slug: "supplier-lead-time-checklist", title: "Lead time checklist" },
  { slug: "calculate-reorder-window", title: "Reorder window" },
  { slug: "inbound-inventory-reorder-timeline", title: "Inbound timeline" },
  { slug: "stockout-cost-calculation", title: "Stockout cost" },
  { slug: "choose-reorder-quantity", title: "Reorder quantity" },
  { slug: "shopify-days-of-cover", title: "Days of cover" },
  { slug: "prioritize-sku-reorders", title: "SKU priority" },
  { slug: "supplier-closure-notice-response", title: "Closure notice" },
];

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <nav className="mx-auto mt-12 max-w-3xl border-t pt-8 pb-16 px-4" aria-label="Reorder and stockout math guides">
        <h2 className="text-2xl font-bold">Reorder and stockout math guides</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {mathGuides.map((guide) => (
            <li key={guide.slug}>
              <Link className="underline" href={`/blog/${guide.slug}/`}>
                {guide.title}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4">
          Free calculators: <Link className="underline" href="/tools/">all tools</Link>,{" "}
          <Link className="underline" href="/tools/reorder-calculator/">reorder date</Link>,{" "}
          <Link className="underline" href="/tools/stockout-risk-calculator/">stockout risk</Link>,{" "}
          <Link className="underline" href="/tools/holiday-calculator/">China holiday dates</Link>.
        </p>
        <p className="mt-2">
          Shopify app: <Link className="underline" href="/shopify-inventory-app-pricing/">pricing</Link>,{" "}
          <Link className="underline" href="/shopify-supplier-lead-time-tracking/">supplier lead time tracking</Link>.
        </p>
        <p className="mt-2">
          Official 2027 dates: <Link className="underline" href="/chinese-new-year-2027-factory-shutdown-calendar/">2027 shutdown calendar</Link>.
        </p>
      </nav>
    </>
  );
}
