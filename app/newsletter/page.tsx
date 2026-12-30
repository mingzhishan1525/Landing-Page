import Link from "next/link";
import NewsletterSignup from "../components/NewsletterSignup";

export const metadata = {
  alternates: { canonical: "/newsletter/" },
  title: "Product updates contact | China Supply Radar",
  description:
    "Ask China Supply Radar about product updates, the China holiday calendar, and inventory planning resources. Email only, no mailing list.",
};

export default function NewsletterPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-14 text-slate-950 dark:bg-slate-950 dark:text-white">
      <section className="mx-auto max-w-3xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
          Newsletter
        </p>
        <h1 className="mt-4 text-4xl font-bold">
          Ask about China Supply Radar updates
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
          Contact us about product updates, China holiday planning guides and
          reorder examples for ecommerce sellers.
        </p>
        <NewsletterSignup source="newsletter_page" />

        <section className="mt-12 space-y-5 leading-8">
          <h2 className="text-2xl font-bold">What this page is, and what it is not</h2>
          <p className="text-slate-600 dark:text-slate-300">
            There is no mailing list behind this page. The button above opens your
            email app with a request addressed to us; sending it does not add you
            to anything, and there is no form storing your address on this site.
            If a mailing list is set up later, it will be described here first
            rather than switched on quietly.
          </p>

          <h2 className="text-2xl font-bold">What people usually ask for</h2>
          <ul className="list-disc space-y-2 pl-6 text-slate-600 dark:text-slate-300">
            <li>
              The 2027 holiday dates and cut-off dates, in a form that can be
              pasted into a planning sheet. The published sources are the State
              Council notice for public holidays and{" "}
              <Link
                href="/blog/chinese-new-year-2027/"
                className="text-teal-700 underline dark:text-teal-300"
              >
                the 2027 Chinese New Year supply chain guide
              </Link>
              .
            </li>
            <li>
              A worked example for a specific SKU — daily sales, lead time and
              cover — turned into a reorder date using{" "}
              <Link
                href="/tools/reorder-calculator/"
                className="text-teal-700 underline dark:text-teal-300"
              >
                the reorder calculator
              </Link>
              .
            </li>
            <li>
              Notice of a new guide, a new calculator, or a change in the holiday
              calendar that moves a cut-off date.
            </li>
          </ul>

          <h2 className="text-2xl font-bold">Before you write</h2>
          <p className="text-slate-600 dark:text-slate-300">
            Product questions about the extension or the Shopify app are handled
            through{" "}
            <Link href="/contact/" className="text-teal-700 underline dark:text-teal-300">
              the contact page
            </Link>
            , which lists what to include for a bug report. Planning answers that
            already exist on the site are linked above, so you will often find the
            number you need without waiting for a reply.
          </p>
        </section>
      </section>
    </main>
  );
}
