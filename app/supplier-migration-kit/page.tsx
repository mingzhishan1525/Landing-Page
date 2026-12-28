import Link from "next/link";
import { stockyGuide } from "../components/PlanningFacts";
import TrackedLink from "../components/TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";
import { defaultOgImages } from "@/lib/og";

const title = "Stocky Supplier Migration Kit | China Supply Radar";
const description = "Download a free 17-column CSV worksheet and rebuild your supplier list manually from purchase orders, invoices and supplier confirmations.";
const path = "/supplier-migration-kit/";

export const metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    images: defaultOgImages, title, description, url: path },
  twitter: { title, description, card: "summary_large_image" },
};

const questions = [
  "What are your last production day and first day back?",
  "How long will it take to return to full output?",
  "What minimum quantity and case pack apply to each SKU?",
  "What payment terms and deposit deadline apply?",
  "If I confirm on my planned order date, when will the goods be ready?",
];

export default function SupplierMigrationKit() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-white">
      <article className="mx-auto max-w-3xl space-y-8 px-5 py-12 leading-7">
        <Link className="font-semibold underline" href="/">China Supply Radar</Link>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Stocky Supplier Migration Kit</h1>
        <p className="text-xl">Manual migration assistance using your own records</p>
        <p>Shopify discontinued Stocky on August 31, 2026. <a className="underline" href={stockyGuide}>Shopify’s migration guide</a> explains why suppliers cannot be exported. Start with your invoices, purchase orders and correspondence.</p>
        <section className="space-y-4 rounded-xl bg-teal-50 p-6 text-teal-950 dark:bg-teal-950 dark:text-teal-50">
          <h2 className="text-2xl font-bold">1. Download the worksheet</h2>
          <p>This 17-column CSV is for offline use. China Supply Radar cannot import this file or retrieve supplier records from Stocky.</p>
          <a href="/supplier-migration-kit/suppliers_template.csv" download className="inline-block rounded-lg bg-teal-800 px-5 py-3 font-semibold text-white hover:bg-teal-900">Download suppliers_template.csv</a>
          <p className="text-sm">No signup required. Open in Excel, Numbers or Google Sheets and delete the fictional example row.</p>
        </section>
        <section className="space-y-3">
          <h2 className="text-2xl font-bold">2. Enter one supplier per row</h2>
          <p>Record supplier name, contact details, location, product categories and SKU count. Add order minimums, case packs and payment terms. Leave unknown values blank. Keep private contact details in a secure copy.</p>
          <h2 className="pt-4 text-2xl font-bold">3. Ask each supplier in writing</h2>
          <ul className="list-disc space-y-2 pl-5">{questions.map(q => <li key={q}>{q}</li>)}</ul>
          <h2 className="pt-4 text-2xl font-bold">4. Check your last three purchase orders</h2>
          <p>For each order, count calendar days from confirmation to goods ready. Compare the longest observed duration with the quoted production time. For example, 31, 38 and 45 days give a worst observed time of 45 days. Note a small sample in the notes column.</p>
          <h2 className="pt-4 text-2xl font-bold">5. Allow for closures and transit</h2>
          <p>Record confirmed closure dates, restart time and the last verification date. Apply any delays manually. Add freight, customs and receiving time separately if your lead time ends at goods ready. <Link className="underline" href="/chinese-new-year-2027-shopify-reorder-dates/">See an example with holiday assumptions</Link>.</p>
          <h2 className="pt-4 text-2xl font-bold">6. Enter suppliers by hand</h2>
          <p>Create supplier records in the app and link the relevant Shopify variants. Check each saved lead time and buffer. Keep the worksheet for fields outside the app.</p>
        </section>
        <TrackedLink href={withUtm(growthLinks.shopifyInstallUrl, "supplier_migration_kit")} eventSource="supplier_migration_kit" buttonName="shopify_install" className="inline-block rounded-lg bg-teal-800 px-5 py-3 font-semibold text-white">
          Get Started for Free
        </TrackedLink>
        <Link className="block underline" href="/stocky-alternative/">Review the planning options after Stocky</Link>
      </article>
    </main>
  );
}
