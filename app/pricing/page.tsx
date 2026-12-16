import Link from "next/link";
import { siteConfig } from "../config";
import TrackedLink from "../components/TrackedLink";
import InstallCta from "../components/InstallCta";
import PricingAnalytics from "./PricingAnalytics";

export const metadata = {
  alternates: { canonical: "/pricing/" },
  title: "Pricing | China Supply Radar",
  description:
    "Flat monthly pricing for China Supply Radar on Shopify — free forever for up to 50 SKUs, AI Pro at $9.99/month, and AI Business at $29.99/month with no GMV tax.",
};

const plans = [
  {
    name: "Free",
    price: "$0/month",
    badge: "Free forever",
    featured: false,
    description:
      "Deterministic stock coverage, China holiday risk, and 2 AI inventory checks/month on Shopify—plus our standalone Chrome extension.",
    features: [
      "Up to 50 active Shopify SKUs & 5 suppliers",
      "Deterministic stock coverage days & reorder dates",
      "2027 Chinese New Year & China holiday risk calendar",
      "2 AI inventory risk diagnoses / month (PII-free)",
      "Standalone Chrome Extension included",
    ],
  },
  {
    name: "AI Pro",
    price: "$9.99/month",
    badge: "Most popular · No GMV tax",
    featured: true,
    description:
      "Flat pricing for growing Shopify brands sourcing from China—stop paying $49–$199/mo GMV tiers or pasting CSVs into ChatGPT.",
    features: [
      "Up to 300 active Shopify SKUs & unlimited suppliers",
      "Flat monthly rate — never scales with store GMV",
      "30 AI inventory diagnoses / month",
      "Weekly AI Reorder & CNY Risk Brief",
      "Chrome Extension Pro entitlement included",
    ],
  },
  {
    name: "AI Business",
    price: "$29.99/month",
    badge: "Unlimited SKUs",
    featured: false,
    description:
      "Full catalog coverage, batch SKU purchase planning, and China factory shutdown buffer modeling for larger catalogs.",
    features: [
      "Unlimited Shopify SKUs & suppliers",
      "150 AI inventory & purchase analyses / month",
      "Batch SKU purchase plan & MOQ guidance",
      "China factory shutdown buffer modeling",
      "Chrome Extension Pro entitlement included",
    ],
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <PricingAnalytics />
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-base font-bold text-slate-950 dark:text-white">
            China Supply Radar
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Link href="/support" className="hover:text-slate-950 dark:hover:text-white">
              Support
            </Link>
            <Link href="/privacy" className="hover:text-slate-950 dark:hover:text-white">
              Privacy
            </Link>
          </div>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
          Pricing
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-950 dark:text-white sm:text-5xl">
          Flat monthly pricing. Zero GMV tax.
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          Start free forever on Shopify for up to 50 active SKUs and 5 suppliers.
          Upgrade only when you need weekly AI reorder briefs ($9.99/month) or
          unlimited SKU batch planning ($29.99/month).
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={
                plan.featured
                  ? "rounded-lg border-2 border-teal-600 bg-white p-6 shadow-sm dark:border-teal-400 dark:bg-slate-900"
                  : "rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"
              }
            >
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-teal-700 dark:text-teal-300">
                {plan.badge}
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-950 dark:text-white">
                {plan.name}
              </h2>
              <p className="mt-3 text-3xl font-bold text-teal-700 dark:text-teal-300">
                {plan.price}
              </p>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                {plan.description}
              </p>
              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-slate-700 dark:text-slate-300">
                    <span className="font-bold text-teal-600 dark:text-teal-300">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="mt-6 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          Paid subscriptions are billed every 30 days in USD through Shopify
          Billing (AI Pro $9.99/month, AI Business $29.99/month; legacy Pro
          $29/month subscriptions remain supported). Review current billing terms
          in Shopify before approving a subscription. Deterministic math governs
          your stock coverage and reorder dates; optional AI analyses only
          process anonymized SKU-level metrics with zero customer PII.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <TrackedLink
            href={siteConfig.shopifyAppUrl}
            buttonName="pricing_upgrade_pro"
            eventSource="pricing_page"
            commercialEvent="UPGRADE_CLICK"
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-teal-600 px-6 py-3 text-base font-semibold text-white hover:bg-teal-700"
          >
            Install on Shopify · Free up to 50 SKUs
          </TrackedLink>
          <InstallCta
            label="Add Chrome Extension — Free"
            className="inline-flex min-h-12 items-center justify-center rounded-md border border-teal-600 px-6 py-3 text-base font-semibold text-teal-700 dark:text-teal-300"
          />
        </div>
      </section>
    </main>
  );
}
