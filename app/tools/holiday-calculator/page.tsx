import HolidayCalculator from "./HolidayCalculator";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How is China holiday risk calculated?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Risk is based on how close the order date is to a major China holiday and the supplier lead time buffer needed before shutdowns.",
      },
    },
  ],
};

export const metadata = {
  title: "Free 2027 Chinese New Year (Feb 6) & China Holiday Risk Calculator | China Supply Radar",
  description:
    "Free calculator for Shopify & ecommerce sellers sourcing from China. Compare your order date with public holiday dates.",
  alternates: {
    canonical: "/tools/holiday-calculator/",
  },
  openGraph: {
    title: "Free 2027 Chinese New Year (Feb 6) & China Holiday Risk Calculator | China Supply Radar",
    description:
      "Free calculator for Shopify & ecommerce sellers sourcing from China. Compare your order date with public holiday dates.",
    url: "/tools/holiday-calculator/",
  },
};

export default function HolidayCalculatorPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-14 text-slate-950 dark:bg-slate-950 dark:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section className="mx-auto max-w-6xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
          Free Tool
        </p>
        <h1 className="mt-4 text-4xl font-bold">China Holiday Risk Calculator</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          Compare an order date with public holidays. The 2027 Spring Festival holiday runs 5–13 February (国办发明电〔2026〕10号). This standalone estimate uses planning buffers. Confirm the actual closure with your supplier in writing.
        </p>
        <div className="mt-8">
          <HolidayCalculator />
        </div>
      </section>
    </main>
  );
}
