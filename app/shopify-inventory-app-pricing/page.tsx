import Link from "next/link";
import type { Metadata } from "next";
import TrackedLink from "../components/TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

export const metadata: Metadata = {
  title: "Shopify Inventory App Pricing: Flat Fee vs Revenue Share",
  description:
    "How Shopify inventory apps actually bill: flat monthly vs revenue, order-volume or SKU tiers, and what to check before you install.",
  alternates: {
    canonical: "/shopify-inventory-app-pricing/",
  },
  openGraph: {
    title: "Shopify Inventory App Pricing: Flat Fee vs Revenue Share",
    description:
      "How Shopify inventory apps actually bill: flat monthly vs revenue, order-volume or SKU tiers, and what to check before you install.",
    url: "/shopify-inventory-app-pricing/",
    type: "article",
  },
};

const billingRows = [
  {
    basis: "Flat monthly",
    movement: "Constant; rises only when you change tier",
    fits: "Predictable cash flow, stable catalog, planning tools",
    verify:
      "SKU and supplier ceilings, what happens at the cap, whether AI features are metered separately",
  },
  {
    basis: "% of revenue or GMV",
    movement: "Rises with sales, regardless of SKU count",
    fits: "Rarely favourable for steady catalogs; sometimes the only option at enterprise scale",
    verify:
      "The exact base (GMV, net sales, or app-attributed sales), the threshold, whether returns are netted",
  },
  {
    basis: "Order-volume tiers",
    movement: "Steps up with order count",
    fits: "High-volume, low-SKU stores",
    verify: "Tier boundaries and what happens mid-month when you cross one",
  },
  {
    basis: "SKU-based tiers",
    movement: "Rises with catalog size",
    fits: "Catalogs that genuinely grow",
    verify: "Whether archived or draft variants count toward the SKU total",
  },
  {
    basis: "Credit / usage pools",
    movement: "Rises with AI or analysis usage",
    fits: "Heavy forecasting, occasional users",
    verify: "Credit expiry, cost per analysis, overage behaviour",
  },
];

const faqs = [
  {
    question: "Do Shopify apps charge a percentage of my revenue?",
    answer:
      "Some do, typically forecasting or analytics tools that price on GMV or order volume; many charge flat monthly or by SKU count. Either way the charge arrives through Shopify App Billing, and the basis is defined by the app, so check the listing rather than assuming.",
  },
  {
    question: "Is a flat fee always cheaper?",
    answer:
      "No. Below roughly $6,000 monthly GMV, a hypothetical 0.5% model can cost less than $29.99, and a free tier beats both. Flat pricing wins as revenue grows at a stable SKU count, and loses if you need capabilities the cheaper tool does not have.",
  },
  {
    question: "Does China Supply Radar take a cut of sales or GMV?",
    answer:
      "No. It bills flat monthly USD through Shopify App Billing, with tiers set by SKU, supplier, and monthly AI diagnosis limits. Your bill does not change when a product goes viral.",
  },
];

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Shopify Inventory App Pricing: Flat Fee vs Revenue Share",
  description:
    "How Shopify inventory apps actually bill: flat monthly vs revenue, order-volume or SKU tiers, and what to check before you install.",
  datePublished: "2026-12-17",
  dateModified: "2026-12-17",
  author: {
    "@type": "Organization",
    name: "China Supply Radar",
    url: "https://chinasupplyradar.com/",
  },
  publisher: {
    "@type": "Organization",
    name: "China Supply Radar",
    url: "https://chinasupplyradar.com/",
  },
  mainEntityOfPage: "https://chinasupplyradar.com/shopify-inventory-app-pricing/",
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function ShopifyInventoryAppPricingPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <Link
            href="/"
            className="text-base font-bold text-slate-950 dark:text-white"
          >
            China Supply Radar
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium">
            <Link
              href="/tools/holiday-calculator/"
              className="hidden text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white sm:inline"
            >
              CNY Calculator
            </Link>
            <Link
              href="/pricing/"
              className="text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
            >
              Pricing
            </Link>
            <TrackedLink
              href={withUtm(
                growthLinks.shopifyInstallUrl,
                "inventory_app_pricing_nav",
              )}
              buttonName="shopify_install"
              eventSource="shopify_inventory_app_pricing"
              className="whitespace-nowrap rounded-md bg-teal-600 px-4 py-2 font-semibold text-white hover:bg-teal-700"
            >
              Install Free (50 SKUs)
            </TrackedLink>
          </div>
        </nav>
      </header>

      <article className="mx-auto max-w-4xl px-5 py-14">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
          Shopify App Billing Buyer&apos;s Guide
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
          Shopify Inventory App Pricing: Flat Fee vs Revenue Share
        </h1>

        <section className="mt-6 rounded-xl border border-teal-200 bg-teal-50/70 p-6 dark:border-teal-800 dark:bg-teal-950/40">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-800 dark:text-teal-300">
            Quick Summary
          </p>
          <p className="mt-2 text-base leading-7 text-slate-900 dark:text-slate-100">
            Shopify inventory apps bill either <strong>flat per month</strong>{" "}
            or scaled to <strong>revenue, order volume, or SKU count</strong>.
            Flat pricing stays predictable at any GMV; revenue-based pricing
            rises as you grow. Before installing, check the billing basis, SKU
            ceiling, overage rules and trial cliff on the vendor&apos;s own
            listing, because Shopify App Billing charges whatever the app
            defines.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold">
            Why the headline price tells you almost nothing
          </h2>
          <p className="text-base leading-7 text-slate-700 dark:text-slate-300">
            Every listing shows a number. Almost none of them tell you what the
            number is tied to, and that is the part that determines what you pay
            in your best month — the month you can least afford a surprise.
          </p>
          <p className="text-base leading-7 text-slate-700 dark:text-slate-300">
            Three apps can all advertise &ldquo;$29&rdquo; and behave completely
            differently: one is flat at any volume, one is $29 up to a GMV
            threshold and then a percentage, one is $29 for 200 SKUs and then a
            step up. Same headline, three different cost curves.
          </p>
        </section>

        <section className="mt-10 space-y-4">
          <h2 className="text-2xl font-bold">
            The four billing bases you will actually encounter
          </h2>
          <p className="text-base leading-7 text-slate-700 dark:text-slate-300">
            Most inventory and forecasting apps price on one of four things: a
            flat monthly fee, a percentage of revenue or GMV, order volume
            tiers, or SKU count. A few use credit or usage pools for AI
            features. Each model rewards a different behaviour, and each one
            fails in a predictable way.
          </p>
          <p className="text-base leading-7 text-slate-700 dark:text-slate-300">
            The important asymmetry: your inventory work does not get harder as
            your revenue rises at constant SKU count. A store doing $40k a month
            with 300 SKUs and a store doing $160k a month with the same 300 SKUs
            are asking the software to do the same arithmetic. Revenue-based
            pricing charges the second store four times more for identical work
            — which is a fair criticism of the model, not of any particular
            vendor.
          </p>
        </section>

        <section className="mt-10 rounded-xl border border-amber-200 bg-amber-50/70 p-6 dark:border-amber-800 dark:bg-amber-950/30">
          <h2 className="text-2xl font-bold text-amber-950 dark:text-amber-100">
            Worked Math / Operational Example
          </h2>
          <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-amber-800 dark:text-amber-300">
            Illustrative example only. The percentage below is a hypothetical
            rate used to demonstrate the arithmetic — it is not a quote from any
            vendor. Check every vendor&apos;s current pricing on their own
            listing.
          </p>
          <div className="mt-4 space-y-3 text-sm leading-6 text-amber-950 dark:text-amber-100 sm:text-base sm:leading-7">
            <p>
              Consider a store at <strong>$120,000 monthly GMV</strong>,{" "}
              <strong>480 active SKUs</strong>, peaking near{" "}
              <strong>$180,000 in November</strong>:
            </p>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Flat $29.99/month: <strong>$359.88 per year</strong>, unchanged
                in November.
              </li>
              <li>
                At a hypothetical 0.5% of GMV: $600/month, or{" "}
                <strong>$7,200 per year</strong>; $900 in the November peak
                month alone.
              </li>
              <li>
                Cost per managed SKU on the flat tier: $29.99 ÷ 480 ≈{" "}
                <strong>$0.06 per SKU per month</strong>.
              </li>
              <li>
                Break-even: 0.5% of GMV equals $29.99 at roughly{" "}
                <strong>$6,000 monthly GMV</strong>. Below that, percentage
                pricing is cheaper; above it, the gap widens every month.
              </li>
            </ul>
            <p>
              Annual cost is the comparison that matters. A percentage model
              looks reasonable in a quiet January and expensive in the month you
              were counting on. The full tier breakdown is on the{" "}
              <Link
                href="/pricing/"
                className="font-semibold text-teal-800 underline underline-offset-4 dark:text-teal-300"
              >
                pricing page
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">
            Structured Comparison: Shopify Inventory Billing Models
          </h2>
          <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60">
                  <th className="p-4 font-bold">Billing Basis</th>
                  <th className="p-4 font-bold">How Cost Moves as You Grow</th>
                  <th className="p-4 font-bold">Where It Fits</th>
                  <th className="p-4 font-bold">What to Verify on Listing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {billingRows.map((row) => (
                  <tr key={row.basis}>
                    <td className="p-4 font-semibold">{row.basis}</td>
                    <td className="p-4 text-slate-700 dark:text-slate-300">
                      {row.movement}
                    </td>
                    <td className="p-4 text-slate-700 dark:text-slate-300">
                      {row.fits}
                    </td>
                    <td className="p-4 text-slate-600 dark:text-slate-400">
                      {row.verify}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6 text-sm leading-6 text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 sm:text-base sm:leading-7">
            <p>
              <strong>Where China Supply Radar sits:</strong> flat monthly USD
              through Shopify App Billing — <strong>Free ($0/mo)</strong> for up
              to 50 active SKUs, 5 suppliers, and 2 AI diagnoses/month;{" "}
              <strong>AI Pro ($9.99/mo)</strong> for up to 300 active SKUs,
              unlimited suppliers, and 30 AI diagnoses/month;{" "}
              <strong>AI Business ($29.99/mo)</strong> for unlimited SKUs,
              unlimited suppliers, and 150 AI analyses/month. Tiers move on SKU,
              supplier, and AI-analysis limits — never on revenue. The Free tier
              has no trial cliff, so a small catalog can stay there
              indefinitely.
            </p>
            <p>
              <strong>What you are paying for — and what you are not:</strong>{" "}
              deterministic coverage days and latest reorder dates computed from
              synced inventory and 30-day non-cancelled sales, per-supplier lead
              times, and the 2027 CNY and China holiday risk calendar. What it
              does not do: physical stocktakes, barcode scanning,
              multi-warehouse accounting or Bills of Materials. If you need
              those, this is the wrong purchase regardless of price — pair
              Shopify&apos;s native Purchase Orders and Transfers ($0) with an
              accounting or WMS system instead. If you are also replacing
              retired tooling, the{" "}
              <Link
                href="/stocky-alternative/"
                className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
              >
                Stocky alternative breakdown
              </Link>{" "}
              covers what Shopify&apos;s native PO workflows already handle for
              free.
            </p>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">
            3 Practical Steps Merchants Can Run Today
          </h2>
          <ol className="mt-5 list-decimal space-y-4 pl-5 text-base leading-7 text-slate-700 dark:text-slate-200">
            <li>
              <strong>Find the billing basis before the feature list.</strong>{" "}
              On the app listing, read what the price is attached to. If it says
              revenue, GMV or orders, model your own peak month, not your
              average one.
            </li>
            <li>
              <strong>Compare annual cost at three volumes.</strong> Your
              slowest month, your biggest month last year, and 2× your current
              volume. Pick the model that stays sane in the third scenario,
              because that is the one you are actually buying. If your peak
              season collides with a Chinese holiday, the{" "}
              <Link
                href="/tools/holiday-calculator/"
                className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
              >
                China holiday calculator
              </Link>{" "}
              shows which 2027 dates add days to your lead time.
            </li>
            <li>
              <strong>Interrogate the edges.</strong> What happens at the SKU
              cap, whether the trial ends before you can test a real order
              cycle, whether scopes are read-only, and what you can export if
              you leave. The{" "}
              <Link
                href="/chinese-new-year-2027-shopify-inventory-checklist/"
                className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
              >
                Chinese New Year 2027 Shopify inventory checklist
              </Link>{" "}
              is a useful test workload — if the app can handle that week, the
              trial told you something.
            </li>
          </ol>
          <p className="mt-5 text-base leading-7 text-slate-700 dark:text-slate-300">
            Related deep dives:{" "}
            <Link
              href="/shopify-supplier-lead-time-tracking/"
              className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
            >
              supplier lead time tracking
            </Link>{" "}
            and{" "}
            <Link
              href="/chinese-new-year-2027-shopify-reorder-dates/"
              className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
            >
              reorder dates before the January cutoff
            </Link>
            .
          </p>
          <p className="mt-4 text-base leading-7 text-slate-700 dark:text-slate-300">
            For the tier limits side by side, the{" "}
            <Link
              href="/pricing/"
              className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
            >
              pricing page
            </Link>{" "}
            lists SKU and supplier caps per plan; the free tier is enough to
            test the math against your own catalog before paying anything via
            the{" "}
            <TrackedLink
              href={withUtm(
                growthLinks.shopifyInstallUrl,
                "inventory_app_pricing_body",
              )}
              buttonName="shopify_install"
              eventSource="shopify_inventory_app_pricing"
              className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
            >
              Shopify App Store listing
            </TrackedLink>
            .
          </p>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-bold">FAQ</h2>
          <div className="mt-5 space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <h3 className="text-base font-bold">{faq.question}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-xl bg-slate-950 p-8 text-center text-white dark:bg-teal-950/60">
          <h2 className="text-2xl font-bold">
            Predictable flat pricing — Free forever up to 50 SKUs
          </h2>
          <p className="mt-3 text-slate-300">
            $0 Free · $9.99/mo AI Pro · $29.99/mo AI Business · Zero GMV tax via
            Shopify App Billing.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <TrackedLink
              href={withUtm(
                growthLinks.shopifyInstallUrl,
                "inventory_app_pricing_footer",
              )}
              buttonName="shopify_install"
              eventSource="shopify_inventory_app_pricing"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-500 px-6 py-3 text-base font-semibold text-slate-950 hover:bg-teal-400"
            >
              Install China Supply Radar Free
            </TrackedLink>
            <Link
              href="/pricing/"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md border border-slate-600 px-6 py-3 text-base font-semibold text-white hover:border-slate-400"
            >
              Compare All 3 Plans
            </Link>
          </div>
        </section>
      </article>
    </main>
  );
}
