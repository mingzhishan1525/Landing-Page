import Link from "next/link";
import { getEditorialGuide } from "../../lib/data/editorial-guides";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export default function ArticleStructuredData({ slug }: { slug: string }) {
  const guide = getEditorialGuide(slug);

  if (!guide) {
    return null;
  }

  const pageUrl = `https://chinasupplyradar.com/blog/${guide.slug}/`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.metaDescription,
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
    inLanguage: "en",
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
    isPartOf: {
      "@type": "Blog",
      url: "https://chinasupplyradar.com/blog/",
    },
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
        name: guide.title,
        item: pageUrl,
      },
    ],
  };
  const faqSchema =
    guide.faqs && guide.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <nav
        aria-label="Breadcrumb"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "flex-start",
          gap: 8,
          marginBottom: 28,
          fontSize: 15,
        }}
      >
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/blog/">Guides</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{guide.title}</span>
      </nav>
      <p style={{ fontSize: 15, color: "#53656b", margin: "0 0 28px" }}>
        Published{" "}
        <time dateTime={guide.datePublished}>{formatDate(guide.datePublished)}</time>
        {" · "}Updated{" "}
        <time dateTime={guide.dateModified}>{formatDate(guide.dateModified)}</time>
      </p>
    </>
  );
}
