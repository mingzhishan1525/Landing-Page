"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { siteConfig } from "../config";
import {
  appStoreTarget,
  createTracker,
  preference,
  type Choice,
} from "./growth-tracking";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: string,
  parameters?: Record<string, unknown>,
) {
  if (
    typeof window !== "undefined" &&
    window.gtag &&
    preference() === "allow"
  ) {
    window.gtag("event", eventName, parameters || {});
  }
}

export default function Analytics({ paths }: { paths: string[] }) {
  const pathname = usePathname();
  const search = useSearchParams();
  const [choice, setChoice] = useState<Choice>("off");
  const tracker = useRef(createTracker(paths));
  const measurementId = siteConfig.gaMeasurementId;

  useEffect(() => {
    const update = () => {
      setChoice(preference());
      tracker.current("landing_view");
    };
    update();
    window.addEventListener("storage", update);
    return () => window.removeEventListener("storage", update);
  }, [pathname, search]);

  useEffect(() => {
    if (choice !== "allow") return;
    const clicks = new WeakMap<MouseEvent, string>();
    const capture = (event: MouseEvent) => {
      if (
        !event.isTrusted ||
        event.button !== 0 ||
        !(event.target instanceof Element)
      )
        return;
      const link = event.target.closest("a[href]");
      if (
        !(link instanceof HTMLAnchorElement) ||
        link.hasAttribute("download") ||
        !appStoreTarget(link.href)
      )
        return;
      clicks.set(event, link.href);
      tracker.current("app_store_cta_click", link.href);
    };
    // Wait for the site's click handlers. This only means a navigation
    // attempt. Shopify has not confirmed arrival, installation or payment.
    const bubble = (event: MouseEvent) => {
      const href = clicks.get(event);
      if (href && !event.defaultPrevented)
        tracker.current("app_store_redirect", href);
    };
    document.addEventListener("click", capture, true);
    window.addEventListener("click", bubble);
    return () => {
      document.removeEventListener("click", capture, true);
      window.removeEventListener("click", bubble);
    };
  }, [choice]);

  function choose(value: "allow" | "decline") {
    setChoice(preference(value));
    tracker.current("landing_view");
  }

  if (choice === "off") return null;
  const button =
    "cursor-pointer rounded-md border border-slate-400 px-3 py-2 font-semibold hover:border-teal-600";
  return (
    <>
      <aside
        aria-label="Website analytics"
        className="border-t border-slate-300 bg-slate-50 px-5 py-4 text-sm text-slate-800 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3">
          <p className="min-w-[min(100%,18rem)] flex-1 leading-6">
            {choice === "ask"
              ? "May we measure campaign visits, calculator use, CSV downloads and Shopify App Store clicks? Our optional analytics keep events for 30 days."
              : choice === "allow"
                ? "Optional website analytics are on."
                : "Optional website analytics are off."}{" "}
            <a
              href="/privacy/#website-analytics"
              className="font-semibold text-teal-700 dark:text-teal-300"
            >
              Privacy details
            </a>
          </p>
          <div className="flex flex-wrap gap-2">
            {choice !== "allow" && (
              <button className={button} onClick={() => choose("allow")}>
                Allow analytics
              </button>
            )}
            {choice !== "decline" && (
              <button className={button} onClick={() => choose("decline")}>
                {choice === "allow" ? "Withdraw consent" : "Decline"}
              </button>
            )}
          </div>
        </div>
      </aside>
      {measurementId && choice === "allow" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('js', new Date());
            gtag('config', '${measurementId}', { send_page_view: false });
          `}
          </Script>
        </>
      )}
    </>
  );
}
