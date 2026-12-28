import Link from "next/link";

type Faq = { question: string; answer: string };

export default function GermanArticleStructuredData({
  path,
  title,
  description,
  datePublished,
  dateModified,
  faqs,
}: {
  path: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  faqs: Faq[];
}) {
  const pageUrl = `https://chinasupplyradar.com${path}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished,
    dateModified,
    inLanguage: "de",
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
        name: "Startseite",
        item: "https://chinasupplyradar.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: title,
        item: pageUrl,
      },
    ],
  };
  const faqSchema =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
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
        aria-label="Brotkrumen-Navigation"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 8,
          marginBottom: 24,
          fontSize: 15,
        }}
      >
        <Link href="/">Startseite</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{title}</span>
      </nav>
    </>
  );
}
