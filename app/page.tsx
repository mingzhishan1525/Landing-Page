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
  "Free extension: no Shopify account required.",
  "Extension notes and entered inventory stay local.",
  "Sourcing-page content is processed locally.",
  "Limited usage events and Pro verification use online services.",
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
  return (
    <div className="min-w-0 overflow-hidden rounded-lg border border-slate-300 bg-slate-100 shadow-xl shadow-slate-200/70 dark:border-slate-700 dark:bg-slate-800 dark:shadow-black/30">
      <div className="flex items-center gap-2 border-b border-slate-300 px-4 py-3 dark:border-slate-700">
        <span className="h-3 w-3 rounded-full bg-rose-400" />
        <span className="h-3 w-3 rounded-full bg-amber-400" />
        <span className="h-3 w-3 rounded-full bg-teal-500" />
        <span className="ml-3 truncate text-xs font-medium text-slate-500 dark:text-slate-400">
          admin.shopify.com/store/example/apps/china-supply-radar
        </span>
      </div>
      <div className="bg-white p-4 dark:bg-slate-950">
        <div className="mx-auto max-w-[390px] rounded-md border border-slate-200 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
          <div className="border-b border-slate-200 px-4 py-3 dark:border-slate-700">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">
              China Supply Radar
            </p>
            <h3 className="mt-1 text-base font-bold text-slate-950 dark:text-white">
              Inventory Risk Dashboard
            </h3>
          </div>
          <div className="space-y-3 p-4">
            <div className="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2 dark:bg-slate-800">
              <span className="text-sm text-slate-600 dark:text-slate-300">
                Sales Velocity
              </span>
              <span className="text-sm font-bold text-slate-950 dark:text-white">
                42 units/day
              </span>
            </div>
            <div className="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2 dark:bg-slate-800">
              <span className="text-sm text-slate-600 dark:text-slate-300">
                Reorder Queue
              </span>
              <span className="text-sm font-bold text-teal-700 dark:text-teal-300">
                7 products
              </span>
            </div>
            <div className="rounded-md bg-teal-50 p-3 dark:bg-teal-950/40">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-teal-900 dark:text-teal-100">
                  Upcoming Stockout
                </span>
                <span className="text-xl font-bold text-teal-950 dark:text-teal-100">
                  29d
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-teal-100 dark:bg-teal-900">
                <div className="h-full w-[82%] rounded-full bg-teal-600 dark:bg-teal-300" />
              </div>
            </div>
            <div className="rounded-md border border-amber-200 bg-amber-50 p-3 dark:border-amber-800 dark:bg-amber-950/40">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-amber-950 dark:text-amber-100">
                  China Holiday Impact
                </span>
                <span className="rounded-full bg-amber-200 px-2 py-1 text-xs font-bold uppercase tracking-[0.1em] text-amber-950 dark:bg-amber-800 dark:text-amber-100">
                  High
                </span>
              </div>
              <p className="mt-2 text-xs leading-5 text-amber-900 dark:text-amber-100">
                CNY shutdown window may affect production and shipping timing.
              </p>
            </div>
          </div>
          <div className="border-t border-slate-200 px-4 py-3 dark:border-slate-700">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Illustrative Shopify planning view — sample data, not a customer result
            </p>
          </div>
        </div>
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

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-9 sm:py-10 lg:grid-cols-[1.02fr_0.98fr] lg:py-11">
        <div className="min-w-0">
          <p className="mb-3 inline-flex rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-800 dark:border-teal-800 dark:bg-teal-950/60 dark:text-teal-200">
            Built for Shopify brands sourcing from China · 2027 CNY Ready
          </p>
          <h1 className="max-w-3xl break-words text-4xl font-bold leading-tight text-slate-950 dark:text-white sm:text-5xl lg:text-[3.15rem]">
            Stop Q1 China stockouts — free for up to 50 Shopify SKUs.
          </h1>
          <p className="mt-4 max-w-2xl text-xl font-semibold leading-snug text-slate-800 dark:text-slate-100 sm:text-2xl">
            Deterministic stock coverage, 2027 Chinese New Year cutoff alerts, and
            a PII-free AI Reorder Copilot — with zero GMV tax.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
            Free forever up to 50 active SKUs &amp; 5 suppliers (2 AI checks/mo).
            Upgrade to AI Pro at $9.99/mo (300 SKUs) or AI Business at $29.99/mo
            (unlimited SKUs) — flat monthly pricing as you grow.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <TrackedLink
              href={withUtm(growthLinks.shopifyInstallUrl, "website_hero")}
              buttonName="shopify_install"
              eventSource="website"
              className="inline-flex min-h-12 items-center justify-center rounded-md bg-teal-600 px-6 py-3 text-base font-semibold text-white shadow-lg shadow-teal-600/20 hover:bg-teal-700"
            >
              Install Free on Shopify (50 SKUs)
            </TrackedLink>
            <TrackedLink
              href={withUtm(growthLinks.chromeInstallUrl, "website")}
              buttonName="chrome_install"
              eventSource="website"
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-300 bg-white px-6 py-3 text-base font-semibold text-slate-900 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:border-slate-500"
            >
              Add Free Chrome Extension
            </TrackedLink>
          </div>
          <p className="mt-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
            Live on the Shopify App Store &amp; Chrome Web Store ({chromeStoreStatusText}). No trial cliff — confirm actual factory schedules with your supplier.
          </p>
          <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
            Unsure where to start? <TrackedLink href="/reorder-review/" buttonName="reorder_review_start" eventSource="homepage" className="font-semibold text-teal-700 underline underline-offset-4 dark:text-teal-300">Request a free one-SKU reorder review</TrackedLink>. No installation required.
          </p>
          <div className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-3">
            {trustPoints.map((point) => (
              <div
                key={point}
                className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                <span className="text-sm font-bold text-teal-600 dark:text-teal-300">
                  ✓
                </span>
                {point}
              </div>
            ))}
          </div>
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
              <span className="w-fit rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-rose-700 dark:bg-rose-950/60 dark:text-rose-200">
                High risk
              </span>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {scenarioMetrics.map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-md bg-white p-4 dark:bg-slate-900"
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
        <div className="mx-auto max-w-4xl rounded-lg bg-slate-950 px-6 py-10 text-center text-white dark:bg-teal-500 dark:text-slate-950">
          <h2 className="text-3xl font-bold">
            Stop guessing your China reorder timing.
          </h2>
          <p className="mt-4 text-lg text-slate-300 dark:text-slate-900">
            Start with inventory risk visibility and China holiday impact.
          </p>
          <TrackedLink
            href={withUtm(growthLinks.chromeInstallUrl, "website")}
            buttonName="chrome_install"
            eventSource="website"
            className="mt-8 inline-flex min-h-12 items-center justify-center rounded-md bg-teal-500 px-6 py-3 text-base font-semibold text-slate-950 hover:bg-teal-400 dark:bg-slate-950 dark:text-white dark:hover:bg-slate-800"
          >
            Add to Chrome — Free
          </TrackedLink>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12" aria-labelledby="planning-guides">
        <h2 id="planning-guides" className="text-3xl font-bold">2027 China Supply &amp; Stocky Replacement Guides</h2>
        <p className="mt-4 text-slate-600 dark:text-slate-300">Start with stock coverage, plan around the Feb 6, 2027 Chinese New Year shutdown, or compare post-Stocky Shopify forecasting tools.</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          <li><Link className="font-semibold text-teal-700 underline dark:text-teal-300" href="/stocky-alternative/">Best Free Shopify Stocky Alternative (No GMV Tax)</Link></li>
          <li><Link className="font-semibold text-teal-700 underline dark:text-teal-300" href="/chinese-new-year-2027-shopify-inventory-checklist/">2027 Chinese New Year (Feb 6) Reorder Cutoff Checklist</Link></li>
          <li><Link className="underline" href="/tools/holiday-calculator/">Free 2027 China Holiday Risk Calculator</Link></li>
          <li><Link className="underline" href="/blog/calculate-reorder-window/">Calculate your reorder window</Link></li>
          <li><Link className="underline" href="/blog/supplier-lead-time-checklist/">Ask the right lead-time questions</Link></li>
          <li><Link className="underline" href="/blog/inbound-inventory-reorder-timeline/">Plan with inbound inventory and daily tables</Link></li>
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
            <a href={`mailto:${siteConfig.supportEmail}`} className="hover:text-slate-950 dark:hover:text-white">
              Contact email
            </a>
            <Link href="/privacy" className="hover:text-slate-950 dark:hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-slate-950 dark:hover:text-white">
              Terms of Service
            </Link>
            <Link href="/support" className="hover:text-slate-950 dark:hover:text-white">
              Support
            </Link>
            <Link href="/pricing" className="hover:text-slate-950 dark:hover:text-white">
              Pricing
            </Link>
            <a href={siteConfig.chromeStoreUrl} className="hover:text-slate-950 dark:hover:text-white">
              Chrome Web Store
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
