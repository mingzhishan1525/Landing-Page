import Link from "next/link";
import TrackedLink from "../components/TrackedLink";
import InstallCta from "../components/InstallCta";
import PricingAnalytics from "./PricingAnalytics";
import { growthLinks, withUtm } from "../../lib/growth-links";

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
    ctaLabel: "Install Free (50 SKUs)",
    ctaSource: "pricing_free",
    buttonName: "pricing_install_free",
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
    badge: "Most popular · Zero GMV tax",
    featured: true,
    ctaLabel: "Start AI Pro ($9.99/mo)",
    ctaSource: "pricing_ai_pro",
    buttonName: "pricing_upgrade_pro",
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
    ctaLabel: "Start AI Business ($29.99/mo)",
    ctaSource: "pricing_ai_business",
    buttonName: "pricing_upgrade_business",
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
            <Link href="/stocky-alternative/" className="hidden hover:text-slate-950 dark:hover:text-white sm:inline">
              Stocky Alternative
            </Link>
            <Link href="/chinese-new-year-2027-shopify-inventory-checklist/" className="hidden hover:text-slate-950 dark:hover:text-white sm:inline">
              2027 CNY Guide
            </Link>
            <Link href="/support/" className="hidden hover:text-slate-950 dark:hover:text-white sm:inline">
              Support
            </Link>
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "pricing_nav")}
              buttonName="shopify_install"
              eventSource="pricing_page"
              className="whitespace-nowrap rounded-md bg-slate-950 px-4 py-2 font-semibold text-white hover:bg-slate-800 dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300"
            >
              Install Free on Shopify
            </TrackedLink>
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

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={
                plan.featured
                  ? "flex flex-col justify-between rounded-xl border-2 border-teal-600 bg-white p-6 shadow-lg shadow-teal-600/10 dark:border-teal-400 dark:bg-slate-900"
                  : "flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"
              }
            >
              <div>
                <span
                  className={
                    plan.featured
                      ? "inline-block rounded-full bg-teal-600 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white dark:bg-teal-400 dark:text-slate-950"
                      : "inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  }
                >
                  {plan.badge}
                </span>
                <h2 className="mt-3 text-2xl font-bold text-slate-950 dark:text-white">
                  {plan.name}
                </h2>
                <p className="mt-2 text-3xl font-bold text-teal-700 dark:text-teal-300">
                  {plan.price}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                  {plan.description}
                </p>
                <ul className="mt-6 space-y-3 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2.5 text-slate-700 dark:text-slate-300">
                      <span className="font-bold text-teal-600 dark:text-teal-300">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-7 pt-4">
                <TrackedLink
                  href={withUtm(growthLinks.shopifyInstallUrl, plan.ctaSource)}
                  buttonName={plan.buttonName}
                  eventSource="pricing_page"
                  commercialEvent={plan.name === "Free" ? undefined : "UPGRADE_CLICK"}
                  className={
                    plan.featured
                      ? "inline-flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-md bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700"
                      : "inline-flex min-h-11 w-full items-center justify-center whitespace-nowrap rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:hover:border-slate-500"
                  }
                >
                  {plan.ctaLabel}
                </TrackedLink>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          Paid subscriptions are billed every 30 days in USD through Shopify
          Billing (AI Pro $9.99/month, AI Business $29.99/month; legacy Pro
          $29/month subscriptions remain supported). Review current billing terms
          in Shopify before approving a subscription. Deterministic math governs
          your stock coverage and reorder dates; optional AI analyses only
          process anonymized SKU-level metrics with zero customer PII.
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <TrackedLink
            href={withUtm(growthLinks.shopifyInstallUrl, "pricing_bottom")}
            buttonName="pricing_upgrade_pro"
            eventSource="pricing_page"
            commercialEvent="UPGRADE_CLICK"
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-600 px-6 py-3 text-base font-semibold text-white hover:bg-teal-700"
          >
            Install on Shopify · Free up to 50 SKUs
          </TrackedLink>
          <InstallCta
            label="Add Chrome Extension — Free"
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md border border-teal-600 px-6 py-3 text-base font-semibold text-teal-700 dark:text-teal-300"
          />
        </div>
      </section>
    </main>
  );
}
