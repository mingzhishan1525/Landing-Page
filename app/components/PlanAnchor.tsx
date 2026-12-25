import TrackedLink from "./TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

type PlanAnchorProps = {
  source: string;
};

export default function PlanAnchor({ source }: PlanAnchorProps) {
  return (
    <section className="mt-10 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-xl font-bold">Plans and price</h2>
      <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">
        Free $0 · AI Pro $9.99/month · AI Business $29.99/month. Paid plans are billed every 30 days
        in USD through Shopify Billing and can be managed in Shopify admin. The same reorder-date
        calculation is also available as a browser extension for stores that are not on Shopify.
      </p>
      <div className="mt-4 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <TrackedLink
          href={withUtm(growthLinks.shopifyInstallUrl, `${source}_plan_anchor`)}
          buttonName="shopify_install"
          eventSource={source}
          className="inline-flex min-h-12 items-center rounded-md bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800"
        >
          Get Started for Free
        </TrackedLink>
        <TrackedLink
          href={withUtm(growthLinks.chromeInstallUrl, `${source}_plan_anchor`)}
          buttonName="chrome_install"
          eventSource={source}
          className="text-sm text-slate-600 underline underline-offset-4 hover:text-teal-700 dark:text-slate-300"
        >
          Also available as a Chrome extension
        </TrackedLink>
      </div>
    </section>
  );
}
