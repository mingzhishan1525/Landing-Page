"use client";

const consent = "csr.growth.consent.v1";
const internal = "csr.growth.internal.v1";
const test = "csr.growth.test.v1";
const sources = new Map([
  ["shopify-community", "forum"],
  ["shopify_community", "forum"],
  ["agency_outreach", "email"],
  ["pitchwall", "directory"],
  ["shopify-app-store", "marketplace"],
  ["newsletter", "email"],
  ["blog", "internal"],
]);
const campaigns =
  /^(?:growth_engine_v1|(?:cny2027|stocky-migration|csr|reorder-calculator|stocky|supplier-migration-kit)-20\d\d(?:0[1-9]|1[0-2]))$/;
const origins = new Set([
  "https://community.shopify.com",
  "https://pitchwall.com",
  "https://pitchwall.co",
  "https://apps.shopify.com",
  "https://www.google.com",
  "https://www.bing.com",
]);

const toolSources = new Map([
  ["/tools/holiday-calculator/", "tool_holiday_calculator"],
  ["/tools/reorder-calculator/", "tool_reorder_calculator"],
  ["/tools/reorder-deadline-calculator/", "tool_reorder_deadline_calculator"],
  ["/tools/stockout-risk-calculator/", "tool_stockout_risk_calculator"],
]);
const toolPaths = [...toolSources.keys()];

export type Choice = "allow" | "decline" | "ask" | "off";
type EventName = "landing_view" | "app_store_cta_click" | "app_store_redirect";
type ToolEventName = "calculator_used" | "csv_export";

export function preference(choice?: "allow" | "decline"): Choice {
  try {
    const { localStorage, sessionStorage, navigator } = window;
    const params = new URL(window.location.href).searchParams;
    const control = params.get("csr_internal");
    if (control === "1" || control === "0")
      localStorage.setItem(internal, control);
    if (params.getAll("csr_test").includes("1"))
      sessionStorage.setItem(test, "1");
    const privacy = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (choice === "decline") localStorage.setItem(consent, choice);
    if (
      params.has("csr_internal") ||
      localStorage.getItem(internal) === "1" ||
      privacy.globalPrivacyControl ||
      navigator.doNotTrack === "1" ||
      (navigator.webdriver && sessionStorage.getItem(test) !== "1")
    )
      return "off";
    if (choice === "allow") localStorage.setItem(consent, choice);
    const saved = localStorage.getItem(consent);
    return saved === "allow" || saved === "decline" ? saved : "ask";
  } catch {
    return "off"; // Includes SSR and browsers that block storage.
  }
}

export function landingFields(
  url: URL,
  referrer: string,
  paths: readonly string[],
) {
  const path = url.pathname.endsWith("/") ? url.pathname : url.pathname + "/";
  if (
    !paths.includes(path) ||
    path.length > 120 ||
    !/^\/[a-z0-9/-]*$/.test(path)
  )
    return null;
  const single = (name: string) => {
    const values = url.searchParams.getAll(name);
    return values.length === 1 ? values[0] : "";
  };
  const source = single("utm_source");
  const medium = single("utm_medium");
  const campaign = single("utm_campaign");
  const known = sources.get(source) === medium;
  let origin = "";
  try {
    origin = new URL(referrer).origin;
  } catch {
    /* Direct visit */
  }
  return {
    landing_path: path,
    referrer_origin: origins.has(origin) ? origin : null,
    utm_source: known ? source : null,
    utm_medium: known ? medium : null,
    utm_campaign: known && campaigns.test(campaign) ? campaign : null,
  };
}

export function appStoreTarget(href: string) {
  try {
    const url = new URL(href);
    return (
      url.origin === "https://apps.shopify.com" &&
      /^\/china-supply-radar\/?$/.test(url.pathname) &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

function currentToolFields() {
  return landingFields(new URL(window.location.href), document.referrer, toolPaths);
}

function sendGrowthEvent(
  event_type: EventName | ToolEventName,
  fields: NonNullable<ReturnType<typeof landingFields>>,
) {
  const is_test =
    window.sessionStorage.getItem(test) === "1" ||
    window.location.origin !== "https://chinasupplyradar.com";
  const body = JSON.stringify({
    event_id: crypto.randomUUID(),
    event_type,
    ...fields,
    is_test,
  });
  void fetch("https://app.chinasupplyradar.com/api/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
    redirect: "error",
  }).catch(() => {});
}

export function trackToolEvent(eventType: ToolEventName) {
  try {
    if (preference() !== "allow") return;
    const fields = currentToolFields();
    if (fields) sendGrowthEvent(eventType, fields);
  } catch {
    /* Optional analytics must never block calculator use. */
  }
}

// One landing per document, including client-side navigation. No cross-page
// identity, arbitrary metadata or raw search string is stored or forwarded.
export function createTracker(paths: readonly string[]) {
  let landing: ReturnType<typeof landingFields> = null;
  function trackGrowthEvent(eventType: EventName, href?: string) {
    try {
      if (preference() !== "allow") {
        landing = null;
        return;
      }
      if (eventType === "landing_view") {
        if (landing) return;
        landing = landingFields(new URL(window.location.href), document.referrer, paths);
      }

      const tool = href ? currentToolFields() : null;
      // Attribute a tagged CTA to its calculator even after client-side navigation.
      // Keep the approved inbound campaign fields when a landing was recorded.
      const toolSource = tool && toolSources.get(tool.landing_path);
      const fields = tool && href && new URL(href).searchParams.get("utm_source") === toolSource
        ? { ...(landing ?? tool), landing_path: tool.landing_path }
        : landing;
      if (fields) sendGrowthEvent(eventType, fields);
    } catch {
      /* Optional analytics must never block navigation. */
    }
  }
  return trackGrowthEvent;
}
