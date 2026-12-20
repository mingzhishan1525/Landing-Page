import TrackedLink from "./TrackedLink";
import { growthLinks, withUtm } from "../../lib/growth-links";

export default function PlanningCtas({ source }: { source: "tool_reorder_calculator" | "blog" }) {
  return (
    <div className="mt-6 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
      <TrackedLink
        href={withUtm(growthLinks.shopifyInstallUrl, source)}
        buttonName="shopify_install"
        eventSource={source}
        className="inline-flex min-h-12 items-center rounded-md bg-teal-700 px-5 py-3 font-semibold text-white hover:bg-teal-800"
      >
        Get Started for Free
      </TrackedLink>
      <TrackedLink
        href={withUtm(growthLinks.chromeInstallUrl, source)}
        buttonName="chrome_install"
        eventSource={source}
        className="text-sm text-slate-600 underline underline-offset-4 hover:text-teal-700 dark:text-slate-300"
      >
        Also available as a Chrome extension
      </TrackedLink>
    </div>
  );
}
