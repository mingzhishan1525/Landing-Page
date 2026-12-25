import Link from "next/link";
import TrackedLink from "../components/TrackedLink";
import InstallCta from "../components/InstallCta";
import { growthLinks, withUtm } from "../../lib/growth-links";

export const metadata = {
  alternates: { canonical: "/pricing/" },
  title: "Pricing | China Supply Radar",
  description:
    "Compare Shopify plans for China Supply Radar. Start with Free, or review AI Pro at $9.99/month and AI Business at $29.99/month.",
};

const plans = [
  {
    name: "Free",
    price: "$0/month",
    badge: "Getting started",
    featured: false,
    ctaLabel: "Get Started for Free",
    ctaSource: "pricing_free",
    buttonName: "pricing_install_free",
    description: "Try basic planning on your own store.",
    features: ["Up to 50 SKUs and 5 suppliers", "Estimate days of cover and reorder dates", "2 AI runs per month"],
  },
  {
    name: "AI Pro",
    price: "$9.99/month",
    badge: "Monthly plan",
    featured: true,
    ctaLabel: "Start AI Pro ($9.99/mo)",
    ctaSource: "pricing_ai_pro",
    buttonName: "pricing_upgrade_pro",
    description: "Review AI Pro in Shopify before upgrading.",
    features: [
      "Up to 300 SKUs, unlimited suppliers",
      "Weekly inventory alerts and AI weekly brief",
      "30 AI runs per month",
      "Billed every 30 days in USD through Shopify Billing",
    ],
  },
  {
    name: "AI Business",
    price: "$29.99/month",
    badge: "Monthly plan",
    featured: false,
    ctaLabel: "Start AI Business ($29.99/mo)",
    ctaSource: "pricing_ai_business",
    buttonName: "pricing_upgrade_business",
    description: "Compare AI Business with your current plan before subscribing.",
    features: [
      "Unlimited SKUs and suppliers",
      "Batch purchase plan across SKUs",
      "150 AI runs per month",
      "Billed every 30 days in USD through Shopify Billing",
    ],
  },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-base font-bold text-slate-950 dark:text-white">
            China Supply Radar
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Link href="/shopify/" className="hidden hover:text-slate-950 dark:hover:text-white sm:inline">
              Shopify App
            </Link>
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
              Get Started for Free
            </TrackedLink>
          </div>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
          Pricing
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-950 dark:text-white sm:text-5xl">
          Shopify plans and pricing
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          Start with a free plan. Review current features and usage limits in Shopify before choosing a paid plan.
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
          in Shopify before approving a subscription.
        </p>

        <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-300">
          The plans differ in SKU and supplier limits and in monthly AI runs. Free
          covers up to 50 SKUs and 5 suppliers with 2 AI runs a month. AI Pro
          raises that to 300 SKUs with unlimited suppliers, adds weekly inventory
          alerts and the AI weekly brief, and allows 30 AI runs a month. AI
          Business removes the SKU cap, adds the batch purchase plan across SKUs,
          and allows 150 AI runs a month.
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <TrackedLink
            href={withUtm(growthLinks.shopifyInstallUrl, "pricing_bottom")}
            buttonName="pricing_upgrade_pro"
            eventSource="pricing_page"
            commercialEvent="UPGRADE_CLICK"
            className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-600 px-6 py-3 text-base font-semibold text-white hover:bg-teal-700"
          >
            Get Started for Free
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
