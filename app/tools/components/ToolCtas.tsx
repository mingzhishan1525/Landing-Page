"use client";

import TrackedLink from "../../components/TrackedLink";
import { growthLinks, withUtm } from "../../../lib/growth-links";

type ToolCtasProps = {
  source: string;
};

export default function ToolCtas({ source }: ToolCtasProps) {
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
      <TrackedLink
        href={withUtm(growthLinks.shopifyInstallUrl, source)}
        buttonName="shopify_install"
        eventSource={source}
        className="inline-flex min-h-12 items-center justify-center rounded-md bg-teal-700 px-5 py-3 text-center text-base font-semibold text-white hover:bg-teal-800"
      >
        Connect Shopify Store
      </TrackedLink>
      <TrackedLink
        href={withUtm(growthLinks.chromeInstallUrl, source)}
        buttonName="chrome_install"
        eventSource={source}
        className="inline-flex min-h-12 items-center justify-center rounded-md border border-slate-300 px-5 py-3 text-center text-base font-semibold text-slate-900 hover:border-slate-400 dark:border-slate-700 dark:text-white dark:hover:border-slate-500"
      >
        Install Chrome Extension
      </TrackedLink>
    </div>
  );
}
