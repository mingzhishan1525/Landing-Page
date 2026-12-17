import Link from "next/link";
import type { Metadata } from "next";
import NewsletterSignup from "./components/NewsletterSignup";
import TrackedLink from "./components/TrackedLink";
import { isChromeStorePublished, siteConfig } from "./config";
import { growthLinks, withUtm } from "../lib/growth-links";

export const metadata: Metadata = {
  title: "China Supply Radar | Free Shopify Inventory & 2027 CNY Reorder Planner (50 SKUs Free)",
  description:
    "Post-Stocky Shopify inventory forecasting for brands sourcing from China. Free forever up to 50 SKUs, deterministic reorder dates, 2027 CNY factory alerts, and AI Pro at $9.99/mo with zero GMV tax.",
  alternates: {
    canonical: "/",
  },
};

const chromeStoreStatusText = isChromeStorePublished
  ? "Available on Chrome Web Store"
  : "Chrome Web Store review is pending";

const trustPoints = [
  "Free forever (50 SKUs)",
  "Zero GMV growth tax",
  "2027 CNY cutoff alerts",
  "PII-free AI Copilot",
  "Shopify App + Chrome",
];

const features = [
  {
    eyebrow: "Shopify App · Free up to 50 SKUs",
    title: "Deterministic Inventory Risk & Stock Coverage",
    body: "Sync Shopify products, inventory, and 30-day order velocity to calculate exact stock coverage days and latest reorder dates — zero trial cliff.",
  },
  {
    eyebrow: "AI Supply Chain Copilot",
    title: "Priority Risk Diagnosis & Weekly Reorder Briefs",
    body: "Deterministic math locks your stock counts while our PII-free AI Copilot ranks urgent SKUs, highlights 2027 CNY shutdown traps, and drafts purchase plan notes.",
  },
  {
    eyebrow: "China Sourcing Calendar",
    title: "2027 Chinese New Year & Factory Holiday Buffers",
    body: "Automatically flag SKUs whose reorder window overlaps Chinese New Year (Feb 6–20, 2027), Labor Day, or Golden Week factory closures.",
  },
  {
    eyebrow: "Fair Flat Pricing",
    title: "Zero GMV Tax — Built After Stocky's Sunset",
    body: "Stay Free up to 50 SKUs, or upgrade to AI Pro ($9.99/mo for 300 SKUs) or AI Business ($29.99/mo for unlimited SKUs) regardless of store revenue.",
  },
  {
    eyebrow: "Shopify App",
    title: "Supplier Lead-Time & SKU Mapping",
    body: "Assign Chinese factory lead times and safety buffers per SKU so high-risk items float to the top of your reorder queue automatically.",
  },
  {
    eyebrow: "Chrome Extension",
    title: "Companion Sourcing Notes on 1688 & Alibaba",
    body: "Keep supplier reliability context, holiday risk banners, and local sourcing notes right inside Chrome — Pro access is included with any paid Shopify plan.",
  },
];

const steps = [
  "Install China Supply Radar free from the Shopify App Store (up to 50 active SKUs & 5 suppliers free forever).",
  "Sync products & 30-day orders, then map your Chinese supplier lead times to lock exact reorder dates.",
  "Run your AI Inventory & 2027 CNY Diagnosis (2 free/mo), or unlock AI Pro ($9.99/mo flat) for 300 SKUs & weekly briefs.",
];

const scenarioMetrics = [
  ["Current Inventory", "1,240 units"],
  ["Daily Sales", "42 units"],
  ["Inventory Coverage", "29 days"],
  ["Risk Level", "High"],
];

const sellerTypes = [
  "Shopify Merchants",
  "Amazon FBA Sellers",
  "TikTok Shop Sellers",
  "Ecommerce Agencies",
  "Sourcing Teams",
];

const privacyPoints = [
  "Read-only Shopify sync — never modifies orders or checkout.",
  "AI Copilot strips customer PII, domains & supplier contacts.",
  "Encrypted Shopify tokens with instant uninstall cleanup.",
  "Chrome extension notes and local inputs stay in your browser.",
];

const faqs = [
  {
    question: "Is China Supply Radar free for Shopify stores?",
    answer:
      "Yes. Our Free plan is free forever for up to 50 active Shopify SKUs, 5 Chinese suppliers, deterministic reorder alerts, 2027 CNY risk checks, and 2 AI inventory diagnoses per month. Paid flat plans start at $9.99/month (AI Pro, 300 SKUs) and $29.99/month (AI Business, unlimited SKUs) with zero GMV tax.",
  },
  {
    question: "How does China Supply Radar replace Shopify Stocky?",
    answer:
      "After Shopify sunsetted Stocky in August 2026, lean stores needed simple stockout days, reorder deadlines, and supplier lead-time tracking without paying $99–$199/month GMV-based pricing. China Supply Radar delivers deterministic stock coverage + China holiday buffers free up to 50 SKUs.",
  },
  {
    question: "Does the AI Copilot ever see my customer data or supplier emails?",
    answer:
      "No. Only anonymized, aggregated SKU metrics (SKU label, inventory count, daily sales velocity, coverage days, lead time, MOQ, and holiday windows) are sent for optional AI analysis. Customer PII, store domains, and supplier contacts are stripped server-side. Read our Privacy Policy for details.",
  },
  {
    question: "Which platforms are supported?",
    answer:
      "The Shopify App connects directly to Shopify products, inventory, and orders via Shopify Admin. The companion Chrome Extension works on Alibaba, 1688, and Made-in-China pages and includes free local tools for Amazon and TikTok Shop sellers.",
  },
  {
    question: "Can I track multiple Chinese suppliers and 2027 CNY cutoff dates?",
    answer:
      "Yes. Free supports up to 5 Chinese suppliers and 50 active SKUs; AI Pro ($9.99/month) and AI Business ($29.99/month) include unlimited suppliers plus weekly AI reorder briefs ahead of Chinese New Year (Feb 6–20, 2027).",
  },
  {
    question: "How does billing work — is there any GMV revenue tier?",
    answer:
      "Never. All paid plans are billed at flat 30-day USD rates through Shopify App Billing ($9.99/month AI Pro or $29.99/month AI Business) regardless of your store GMV.",
  },
];

const waitlistItems = [
  "New China holiday alerts",
  "Supplier planning guides",
  "Reorder planning examples",
  "Product updates",
];

const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "China Supply Radar",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, Shopify, Chrome",
  url: "https://chinasupplyradar.com/",
  installUrl: "https://apps.shopify.com/china-supply-radar",
  offers: {
    "@type": "AggregateOffer",
    lowPrice: "0",
    highPrice: "29.99",
    priceCurrency: "USD",
    offerCount: 3,
  },
  description:
    "Free Shopify inventory risk, 2027 Chinese New Year reorder cutoff planner, and PII-free AI Supply Chain Copilot for merchants sourcing from China. Free up to 50 SKUs; AI Pro $9.99/mo with zero GMV tax.",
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

function ProductPreview() {
  const previewRows = [
    {
      sku: "Travel Adapter (US)",
      cover: "29d left",
      reorderBy: "Jan 10",
      risk: "CNY Risk",
      badgeClass:
        "bg-amber-100 text-amber-900 dark:bg-amber-900/60 dark:text-amber-200",
    },
    {
      sku: "Cordless Frother (Blk)",
      cover: "0 in stock",
      reorderBy: "Now",
      risk: "Out of stock",
      badgeClass:
        "bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200",
    },
    {
      sku: "Silicone Storage Set",
      cover: "96d left",
      reorderBy: "Mar 18",
      risk: "Healthy",
      badgeClass:
        "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200",
    },
  ];

  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/30">
      <div className="flex items-center justify-between gap-2 border-b border-slate-200 bg-slate-100/80 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-800/80">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-teal-500" />
          <span className="ml-2 truncate text-xs font-medium text-slate-500 dark:text-slate-400">
            admin.shopify.com/apps/china-supply-radar
          </span>
        </div>
        <span className="shrink-0 rounded-full bg-teal-100 px-2.5 py-0.5 text-[11px] font-semibold text-teal-800 dark:bg-teal-900/60 dark:text-teal-200">
          2027 CNY Ready
        </span>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-teal-700 dark:text-teal-300">
              China Supply Radar
            </p>
            <h3 className="text-base font-bold text-slate-950 dark:text-white">
              Inventory Risk &amp; Reorder Queue
            </h3>
          </div>
          <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
            AI Quota: 2 / 2 free
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              At-Risk SKUs
            </p>
            <p className="mt-1 text-lg font-bold text-rose-700 dark:text-rose-300">
              2
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-950">
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Earliest Stockout
            </p>
            <p className="mt-1 text-lg font-bold text-slate-950 dark:text-white">
              29 days
            </p>
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 dark:border-amber-800/70 dark:bg-amber-950/30">
            <p className="text-[11px] font-medium text-amber-900 dark:text-amber-200">
              Next Cutoff
            </p>
            <p className="mt-1 text-lg font-bold text-amber-950 dark:text-amber-100">
              Feb 6 CNY
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-[1.5fr_0.8fr_0.8fr_0.9fr] gap-2 border-b border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
            <span>SKU</span>
            <span>Cover</span>
            <span>Reorder</span>
            <span className="text-right">Status</span>
          </div>
          <div className="divide-y divide-slate-200 text-xs dark:divide-slate-800">
            {previewRows.map((row) => (
              <div
                key={row.sku}
                className="grid grid-cols-[1.5fr_0.8fr_0.8fr_0.9fr] items-center gap-2 px-3 py-2.5"
              >
                <span className="truncate font-semibold text-slate-900 dark:text-slate-100">
                  {row.sku}
                </span>
                <span className="text-slate-600 dark:text-slate-300">
                  {row.cover}
                </span>
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {row.reorderBy}
                </span>
                <span className="text-right">
                  <span
                    className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold ${row.badgeClass}`}
                  >
                    {row.risk}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-teal-200 bg-teal-50/70 p-3 dark:border-teal-800 dark:bg-teal-950/40">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-teal-900 dark:text-teal-200">
              AI Supply Chain Copilot
            </span>
            <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-teal-800 ring-1 ring-teal-200 dark:bg-slate-900 dark:text-teal-300 dark:ring-teal-800">
              Zero customer PII
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-5 text-teal-950 dark:text-teal-100">
            Place PO for <strong>Travel Adapter (US)</strong> before Jan 10 — normal 28-day lead time collides with the Feb 6 Guangdong CNY shutdown.
          </p>
        </div>

        <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
          Illustrative Shopify planning view — sample data, not a customer result.
        </p>
      </div>
    </div>
  );
}

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <JsonLd data={softwareApplicationSchema} />
      <JsonLd data={faqSchema} />
      <header className="border-b border-slate-200 bg-white/85 backdrop-blur dark:border-slate-800 dark:bg-slate-950/85">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-base font-bold text-slate-950 dark:text-white">
            China Supply Radar
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#features" className="hidden hover:text-slate-950 dark:hover:text-white sm:inline">
              Features
            </a>
            <Link href="/pricing" className="hidden hover:text-slate-950 dark:hover:text-white sm:inline">
              Pricing
            </Link>
            <Link href="/support" className="hidden hover:text-slate-950 dark:hover:text-white sm:inline">
              Support
            </Link>
            <a href="#privacy" className="hidden hover:text-slate-950 dark:hover:text-white sm:inline">
              Privacy
            </a>
            <Link href="/blog" className="hidden hover:text-slate-950 dark:hover:text-white sm:inline">
              Blog
            </Link>
            <Link href="/shopify" className="hidden hover:text-slate-950 dark:hover:text-white sm:inline">
              Shopify
            </Link>
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "website_nav")}
              buttonName="shopify_install"
              eventSource="website"
              className="rounded-md bg-slate-950 px-4 py-2 text-white hover:bg-slate-800 dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300"
            >
              Install Free on Shopify
            </TrackedLink>
          </div>
        </nav>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-7 sm:py-8 lg:grid-cols-[1.02fr_0.98fr] lg:py-9">
        <div className="min-w-0">
          <p className="mb-3 inline-flex rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200">
            Built for Shopify brands sourcing from China · 2027 CNY Ready
          </p>
          <h1 className="max-w-3xl break-words text-4xl font-bold leading-tight text-slate-950 dark:text-white sm:text-5xl lg:text-[2.95rem]">
            Stop Q1 China stockouts — free for up to 50 Shopify SKUs.
          </h1>
          <p className="mt-3 max-w-2xl text-lg font-semibold leading-snug text-slate-800 dark:text-slate-100 sm:text-xl">
            Deterministic stock coverage, 2027 Chinese New Year cutoff alerts, and
            a PII-free AI Reorder Copilot — with zero GMV tax.
          </p>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300">
            Free forever up to 50 active SKUs &amp; 5 suppliers (2 AI checks/mo).
            Upgrade to AI Pro at $9.99/mo (300 SKUs) or AI Business at $29.99/mo
            (unlimited SKUs) — flat monthly pricing as you grow.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "website_hero")}
              buttonName="shopify_install"
              eventSource="website"
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-md bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-teal-600/20 hover:bg-teal-700 sm:text-base"
            >
              Install Free on Shopify
            </TrackedLink>
            <Link
              href="/pricing/"
              className="inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-slate-500 sm:text-base"
            >
              Compare Plans ($0–$29.99)
            </Link>
          </div>
          <p className="mt-3 text-xs font-medium text-slate-600 dark:text-slate-300 sm:text-sm">
            Live on the Shopify App Store &amp; Chrome Web Store. No trial cliff — confirm factory schedules with your supplier.
          </p>
          <div className="mt-4 grid gap-x-5 gap-y-2 sm:grid-cols-3">
            {trustPoints.map((point) => (
              <div
                key={point}
                className="flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                <span className="text-sm font-bold text-teal-600 dark:text-teal-300">
                  ✓
                </span>
                <span>{point}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-slate-500 dark:text-slate-400 sm:text-sm">
            Also available as a{" "}
            <TrackedLink
              href={withUtm(growthLinks.chromeInstallUrl, "website_hero_secondary")}
              buttonName="chrome_install"
              eventSource="website"
              className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
            >
              free Chrome Extension
            </TrackedLink>{" "}
            ({chromeStoreStatusText}) or{" "}
            <TrackedLink
              href="/tools/holiday-calculator/"
              buttonName="cny_calculator_hero"
              eventSource="homepage"
              className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300"
            >
              free 2027 CNY calculator
            </TrackedLink>
            .
          </p>
        </div>
        <ProductPreview />
      </section>

      <section className="bg-white py-10 dark:bg-slate-900">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[0.78fr_1.22fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
              Shopify risk example
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 dark:text-white">
              See an inventory risk example
            </h2>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-950">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-lg font-bold text-slate-950 dark:text-white">
                Bamboo cutting boards may stock out before the next supplier shipment.
              </p>
              <span className="w-fit shrink-0 whitespace-nowrap rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-rose-700 dark:bg-rose-950/60 dark:text-rose-200">
                High risk
              </span>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {scenarioMetrics.map(([label, value]) => (
                <div
                  key={label}
                  className="flex flex-col justify-between rounded-md bg-white p-4 dark:bg-slate-900"
                >
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {label}
                  </p>
                  <p className="mt-2 text-lg font-bold text-slate-950 dark:text-white">
                    {value}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-md border border-teal-200 bg-teal-50 p-4 dark:border-teal-800 dark:bg-teal-950/40">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-800 dark:text-teal-200">
                Recommended Action
              </p>
              <p className="mt-2 text-lg font-bold text-teal-950 dark:text-teal-100">
                Add this product to the reorder queue and review China holiday impact.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="bg-white py-16 dark:bg-slate-900">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
              Features
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 dark:text-white">
              Shopify inventory planning with China supply risk in view.
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-lg border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-950"
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">
                  {feature.eyebrow}
                </p>
                <h3 className="mt-3 text-xl font-bold text-slate-950 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                  {feature.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
              Who It Is For
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 dark:text-white">
              Built For Sellers Working With China
            </h2>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {sellerTypes.map((sellerType) => (
              <div
                key={sellerType}
                className="rounded-lg border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                {sellerType}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
                How It Works
              </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 dark:text-white">
              Start with one SKU and one supplier decision.
            </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {steps.map((step, index) => (
                <div
                  key={step}
                  className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-slate-950 text-sm font-bold text-white dark:bg-teal-400 dark:text-slate-950">
                    {index + 1}
                  </span>
                  <p className="mt-5 text-base font-semibold leading-7 text-slate-800 dark:text-slate-100">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="privacy" className="bg-white py-16 dark:bg-slate-900">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
              Privacy
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 dark:text-white">
              Privacy-first store data handling.
            </h2>
          </div>
          <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
            Free extension data and Shopify store data follow different paths.
            Read the <Link href="/privacy" className="underline">Privacy Policy</Link> for local storage, limited usage events, subscription verification, and Shopify data processing.
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            {privacyPoints.map((point) => (
              <div
                key={point}
                className="flex items-center gap-3 rounded-md bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 dark:bg-slate-950 dark:text-slate-200"
              >
                <span className="text-sm font-bold text-teal-600 dark:text-teal-300">
                  ✓
                </span>
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl px-5">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 dark:text-white">
              Questions before installing
            </h2>
          </div>
          <div className="mt-8 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white dark:divide-slate-700 dark:border-slate-700 dark:bg-slate-900">
            {faqs.map((faq) => (
              <details key={faq.question} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-slate-950 dark:text-white">
                  {faq.question}
                  <span className="text-xl leading-none text-teal-600 group-open:rotate-45 dark:text-teal-300">
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 dark:bg-slate-900">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
              Stay Updated
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-950 dark:text-white">
              Get product and China supply risk updates.
            </h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-slate-600 dark:text-slate-300">
              Ask about updates on:
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {waitlistItems.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-md bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 dark:bg-slate-950 dark:text-slate-200"
                >
                  <span className="text-sm font-bold text-teal-600 dark:text-teal-300">
                    ✓
                  </span>
                  {item}
                </div>
              ))}
            </div>
            <NewsletterSignup source="home" />
          </div>
        </div>
      </section>

      <section className="px-5 py-16">
        <div className="mx-auto max-w-4xl rounded-xl bg-slate-950 px-6 py-10 text-center text-white dark:bg-teal-950/70">
          <h2 className="text-3xl font-bold">
            Stop guessing your 2027 China reorder timing.
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Free forever on Shopify for up to 50 SKUs &amp; 5 suppliers. Flat $9.99/mo AI Pro with zero GMV tax.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "website_footer_cta")}
              buttonName="shopify_install"
              eventSource="website"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md bg-teal-500 px-6 py-3 text-base font-semibold text-slate-950 hover:bg-teal-400"
            >
              Install Free on Shopify (50 SKUs)
            </TrackedLink>
            <Link
              href="/pricing/"
              className="inline-flex min-h-12 items-center justify-center whitespace-nowrap rounded-md border border-slate-600 px-6 py-3 text-base font-semibold text-white hover:border-slate-400"
            >
              View 3 Flat Plans
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12" aria-labelledby="planning-guides">
        <h2 id="planning-guides" className="text-3xl font-bold">2027 China Supply &amp; Stocky Replacement Guides</h2>
        <p className="mt-4 text-slate-600 dark:text-slate-300">Start with stock coverage, plan around the Feb 6, 2027 Chinese New Year shutdown, or compare post-Stocky Shopify forecasting tools.</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          <li><Link className="font-semibold text-teal-700 underline dark:text-teal-300" href="/stocky-alternative/">Best Free Shopify Stocky Alternative (No GMV Tax)</Link></li>
          <li><Link className="font-semibold text-teal-700 underline dark:text-teal-300" href="/inventory-planner-alternative/">Inventory Planner &amp; Prediko Alternative ($9.99 Flat)</Link></li>
          <li><Link className="font-semibold text-teal-700 underline dark:text-teal-300" href="/fabrikator-alternative/">Affordable Fabrikatör Alternative ($0–$29.99 Flat)</Link></li>
          <li><Link className="font-semibold text-teal-700 underline dark:text-teal-300" href="/chinese-new-year-2027-shopify-inventory-checklist/">2027 Chinese New Year (Feb 6) Reorder Cutoff Checklist</Link></li>
          <li><Link className="font-semibold text-teal-700 underline dark:text-teal-300" href="/chinese-new-year-2027-shopify-reorder-dates/">Shopify CNY 2027 Reorder Dates: Working Method</Link></li>
          <li><Link className="font-semibold text-teal-700 underline dark:text-teal-300" href="/shopify-supplier-lead-time-tracking/">Shopify Supplier Lead Times: Track Per SKU</Link></li>
          <li><Link className="font-semibold text-teal-700 underline dark:text-teal-300" href="/shopify-inventory-app-pricing/">Shopify Inventory App Pricing: Flat Fee vs Revenue Share</Link></li>
          <li><Link className="underline" href="/tools/holiday-calculator/">Free 2027 China Holiday Risk Calculator</Link></li>
          <li><Link className="underline" href="/blog/">Browse All Inventory &amp; Sourcing Guides</Link></li>
        </ul>
      </section>
      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-bold text-slate-950 dark:text-white">
              China Supply Radar
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Shopify App and Chrome Extension for inventory risk and China supply planning.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href={siteConfig.shopifyAppUrl} className="font-semibold text-teal-700 hover:text-teal-900 dark:text-teal-300 dark:hover:text-white">
              Shopify App Store
            </a>
            <Link href="/pricing/" className="hover:text-slate-950 dark:hover:text-white">
              Pricing
            </Link>
            <Link href="/stocky-alternative/" className="hover:text-slate-950 dark:hover:text-white">
              Stocky Alternative
            </Link>
            <Link href="/inventory-planner-alternative/" className="hover:text-slate-950 dark:hover:text-white">
              Inventory Planner Alternative
            </Link>
            <Link href="/chinese-new-year-2027-shopify-inventory-checklist/" className="hover:text-slate-950 dark:hover:text-white">
              2027 CNY Guide
            </Link>
            <a href={siteConfig.chromeStoreUrl} className="hover:text-slate-950 dark:hover:text-white">
              Chrome Web Store
            </a>
            <Link href="/privacy/" className="hover:text-slate-950 dark:hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms/" className="hover:text-slate-950 dark:hover:text-white">
              Terms of Service
            </Link>
            <Link href="/support/" className="hover:text-slate-950 dark:hover:text-white">
              Support
            </Link>
            <a href={`mailto:${siteConfig.supportEmail}`} className="hover:text-slate-950 dark:hover:text-white">
              Contact email
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
