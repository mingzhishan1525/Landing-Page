import PlanningCtas from "../../components/PlanningCtas";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import TrackedLink from "../../components/TrackedLink";
import { getSeoArticle, seoArticles } from "../../../lib/data/blog-posts";
import { growthLinks, withUtm } from "../../../lib/growth-links";
import { defaultOgImages } from "@/lib/og";

const calendarGuides: { slug: string; title: string }[] = [
  { slug: "chinese-new-year-2027", title: "Chinese New Year 2027 supply chain planning guide" },
  { slug: "china-holiday-calendar-2027", title: "China holiday calendar 2027 for ecommerce sellers" },
  { slug: "china-factory-shutdown-guide", title: "China factory shutdown guide for reorders" },
  { slug: "china-national-day-2026", title: "China National Day 2026 reorder planning" },
  { slug: "shopify-chinese-new-year-guide", title: "Shopify Chinese New Year inventory planning" },
  { slug: "amazon-chinese-new-year-guide", title: "Amazon Chinese New Year reorder planning" },
  { slug: "tiktok-shop-chinese-new-year-guide", title: "TikTok Shop Chinese New Year stockout planning" },
];

const comparisonPages: { href: string; title: string }[] = [
  { href: "/stocky-alternative/", title: "Stocky alternative for Shopify inventory planning" },
  { href: "/inventory-planner-alternative/", title: "Inventory Planner alternative with China lead times" },
  { href: "/fabrikator-alternative/", title: "Fabrikator alternative for reorder dates" },
  { href: "/prediko-vs-cin7/", title: "Prediko vs CIN7 for Shopify stock planning" },
  { href: "/prediko-vs-inventory-planner/", title: "Prediko vs Inventory Planner compared" },
];

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return seoArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getSeoArticle(slug);

  if (!article) {
    return {};
  }

  return {
    title: article.metaTitle,
    description: article.metaDescription,
    alternates: {
      canonical: `/blog/${article.slug}/`,
      languages:
        article.slug === "chinese-new-year-2027"
          ? {
              en: `/blog/${article.slug}/`,
              de: "/de/chinesisches-neujahr-2027-lieferkette/",
            }
          : undefined,
    },
    twitter: { title: article.metaTitle, description: article.metaDescription, card: "summary_large_image" },
    openGraph: {
    images: defaultOgImages,
      type: "article",
      title: article.metaTitle,
      description: article.metaDescription,
      url: `/blog/${article.slug}/`,
    },
  };
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = getSeoArticle(slug);

  if (!article) {
    notFound();
  }

  const pageUrl = `https://chinasupplyradar.com/blog/${article.slug}/`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.intro,
    datePublished: article.datePublished,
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
    mainEntityOfPage: pageUrl,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://chinasupplyradar.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Guides",
        item: "https://chinasupplyradar.com/blog/",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: pageUrl,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <main className="min-h-screen bg-slate-50 px-5 py-14 text-slate-950 dark:bg-slate-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <nav
        aria-label="Breadcrumb"
        className="mx-auto mb-8 max-w-4xl text-sm text-slate-600 dark:text-slate-300"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-teal-700 dark:hover:text-teal-300">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/blog/" className="hover:text-teal-700 dark:hover:text-teal-300">
              Guides
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-slate-900 dark:text-white">
            {article.title}
          </li>
        </ol>
      </nav>
      <article className="mx-auto max-w-4xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
          China Supply Risk Guide
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-tight">{article.title}</h1>
        <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
          {article.intro}
        </p>

        {slug === "chinese-new-year-2027" && <PlanningCtas source="blog" />}
        <section className="mt-10 grid gap-5 md:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
            <h2 className="font-bold">Key Dates</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {article.keyDates.map((date) => (
                <li key={date}>{date}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
            <h2 className="font-bold">Risk Level</h2>
            <p className="mt-3 text-2xl font-bold text-teal-700 dark:text-teal-300">
              {article.riskLevel}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-900">
            <h2 className="font-bold">Recommended Order Deadline</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {article.recommendedOrderDeadline}
            </p>
          </div>
        </section>

        {slug === "chinese-new-year-2027" && (
          <>
          <p className="mt-6 leading-7">
            After confirming your factory’s dates, <Link className="underline" href="/chinese-new-year-2027-shopify-reorder-dates/">work back from the date each SKU needs to arrive</Link>.
          </p>
          <section className="mt-10 space-y-8">
            <div>
              <h2 className="text-2xl font-bold">{"What actually stops, and what keeps moving"}</h2>
              <p className="mt-3 leading-7 text-slate-700 dark:text-slate-300">
                {"Three different things go quiet on three different schedules. Production stops first: lines finish before the break and restart after workers travel home and return in stages, which is why a supplier’s own shutdown is usually longer than the public holiday. Domestic trucking thins out in the days on either side of the break. Ports, customs and ocean schedules keep running, but with reduced capacity, so a booking made for early February can roll."}
              </p>
              <p className="mt-3 leading-7 text-slate-700 dark:text-slate-300">
                {"A factory closure date is therefore not a shipping date, and a shipping date is not a delivery date. The public dates are a floor to plan against, not the answer to when your goods can be sold."}
              </p>
              <p className="mt-3 leading-7 text-slate-700 dark:text-slate-300">
                {"Official dates: public holiday 5–13 February 2027, festival day 6 February, make-up workdays 31 January and 14 February. "}
                <a className="underline" href="https://www.gov.cn/zhengce/content/202611/content_7085101.htm">
                  {"Source: State Council notice (国办发明电〔2026〕10号)"}
                </a>
                {"."}
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold">{"Four questions to settle with your supplier this week"}</h2>
              <ol className="mt-4 list-decimal space-y-3 pl-6 leading-7 text-slate-700 dark:text-slate-300">
                <li>{"What is your last production start date that still finishes before the break, and what is your restart date? Give both as calendar dates, not as a number of days."}</li>
                <li>{"Will you inspect, pack and release goods during 5–13 February, or does everything stop?"}</li>
                <li>{"Once you restart, how many days until the first post-holiday container is ready to leave?"}</li>
                <li>{"Which of my open orders already depends on a February finish, and what is the new date if it slips?"}</li>
              </ol>
              <p className="mt-4 leading-7 text-slate-700 dark:text-slate-300">
                {"Write the answers down with the date you asked. An estimate without a date cannot be checked later, and a blank stage is unknown rather than zero days. The "}
                <Link className="underline" href="/blog/supplier-lead-time-checklist/">
                  {"eight-question supplier lead time checklist"}
                </Link>
                {" covers the rest of the stages."}
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold">{"Which SKUs to protect first"}</h2>
              <ul className="mt-4 space-y-2 leading-7 text-slate-700 dark:text-slate-300">
                <li>{"Highest units sold per week: a gap there becomes a stockout soonest."}</li>
                <li>{"Longest total lead time: least room to react once a date moves."}</li>
                <li>{"Single-sourced, or custom packaging and artwork: no quick substitute exists."}</li>
                <li>{"Tied to a fixed launch, promotion or contract date: a slip costs more than the buffer would have."}</li>
              </ul>
              <p className="mt-4 leading-7 text-slate-700 dark:text-slate-300">
                {"The SKU-level version of this list, with the checks to run per item, is in the "}
                <Link className="underline" href="/chinese-new-year-2027-shopify-inventory-checklist/">
                  {"2027 inventory checklist"}
                </Link>
                {"."}
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold">{"Three numbers on one line"}</h2>
              <p className="mt-3 leading-7 text-slate-700 dark:text-slate-300">
                {"Days of cover, total lead time (production plus freight plus receiving), and the buffer you refuse to plan without. Put them on one line: cover minus total lead time minus buffer. Zero or negative means the order is already late against that deadline, whether the deadline is a promotion or simply the day your current stock runs out."}
              </p>
              <p className="mt-3 leading-7 text-slate-700 dark:text-slate-300">
                {"The "}
                <Link className="underline" href="/blog/cny-2027-freight-cutoff/">
                  {"freight cut-off page"}
                </Link>
                {" runs the same arithmetic for a shipment that is too late to recover by sea, and shows when paying for air is the cheaper mistake."}
              </p>
            </div>
          </section>
          </>
        )}
        <section className="mt-10 rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900">
          <h2 className="text-2xl font-bold">How China Supply Radar helps</h2>
          <ul className="mt-5 space-y-3">
            {article.howRadarHelps.map((item) => (
              <li key={item} className="flex gap-3 text-slate-700 dark:text-slate-300">
                <span className="font-bold text-teal-600 dark:text-teal-300">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          {slug !== "chinese-new-year-2027" && (
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <TrackedLink
                href={withUtm(growthLinks.chromeInstallUrl, "blog")}
                buttonName="chrome_install"
                eventSource="blog"
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-teal-600 px-5 py-3 font-semibold text-white hover:bg-teal-700"
              >
                Install Chrome Extension
              </TrackedLink>
              <TrackedLink
                href={withUtm(growthLinks.shopifyInstallUrl, "blog")}
                buttonName="shopify_install"
                eventSource="blog"
                className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-900 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              >
                Connect Shopify Store
              </TrackedLink>
            </div>
          )}
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">FAQ</h2>
          <div className="mt-5 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white dark:divide-slate-700 dark:border-slate-700 dark:bg-slate-900">
            {article.faqs.map((faq) => (
              <details key={faq.question} className="p-5">
                <summary className="cursor-pointer font-bold">{faq.question}</summary>
                <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold">Related tools</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {article.relatedTools.map((tool) => (
              <Link
                key={tool.href}
                href={tool.href}
                className="rounded-md border border-slate-300 bg-white px-4 py-3 font-semibold text-slate-900 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {tool.label}
              </Link>
            ))}
          </div>
        </section>
        <nav className="mt-10" aria-label="China calendar and holiday guides">
          <h2 className="text-2xl font-bold">China calendar and holiday guides</h2>
          <ul className="mt-4 space-y-2">
            {calendarGuides
              .filter((guide) => guide.slug !== article.slug)
              .map((guide) => (
                <li key={guide.slug}>
                  <Link className="underline" href={`/blog/${guide.slug}/`}>
                    {guide.title}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
        <nav className="mt-10" aria-label="Alternative comparisons">
          <h2 className="text-2xl font-bold">Alternative comparisons</h2>
          <ul className="mt-4 space-y-2">
            {comparisonPages
              .filter((page) => page.href !== `/${article.slug}/`)
              .map((page) => (
                <li key={page.href}>
                  <Link className="underline" href={page.href}>
                    {page.title}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </article>
    </main>
  );
}
