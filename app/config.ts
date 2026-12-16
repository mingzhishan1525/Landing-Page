const productionShopifyAppStoreUrl =
  "https://apps.shopify.com/china-supply-radar";
const configuredShopifyAppUrl = process.env.NEXT_PUBLIC_SHOPIFY_APP_URL?.trim();

export const siteConfig = {
  name: "China Supply Radar",
  url: "https://chinasupplyradar.com",
  description:
    "Free Shopify inventory risk & 2027 Chinese New Year reorder planner for up to 50 SKUs. Deterministic stockout alerts + PII-free AI Copilot from $9.99/mo with zero GMV tax.",
  supportEmail: "support@chinasupplyradar.com",
  helloEmail: "hello@chinasupplyradar.com",
  shopifyAppUrl:
    configuredShopifyAppUrl && configuredShopifyAppUrl !== "/support"
      ? configuredShopifyAppUrl
      : productionShopifyAppStoreUrl,
  chromeStoreUrl:
    "https://chromewebstore.google.com/detail/china-supply-radar/ilkmanjaigbnbnicnoobffekdcdfmlkg",
  chromeStoreStatus:
    "published",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  googleSiteVerification:
    process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "",
};

export const chromeStoreCta =
  siteConfig.chromeStoreStatus === "published"
    ? "Install from Chrome Web Store"
    : "Chrome Web Store Review Pending";

export const isChromeStorePublished =
  siteConfig.chromeStoreStatus === "published";
