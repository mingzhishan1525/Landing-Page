import { test } from "node:test";
import assert from "node:assert/strict";
import {
  createTracker,
  landingFields,
  appStoreTarget,
  preference,
  trackToolEvent,
} from "../app/components/growth-tracking";

const home = "https://chinasupplyradar.com";
const paths = ["/", "/blog/", "/tools/reorder-calculator/"];
const tags =
  "utm_source=pitchwall&utm_medium=directory&utm_campaign=stocky-migration-202612";
const init = () => {
  const localStorage = new Map<string, string>();
  const sessionStorage = new Map<string, string>();
  const storage = (map: Map<string, string>) => ({
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => map.set(key, value),
  });
  const calls: {
    url: string;
    options: RequestInit;
    body: Record<string, unknown>;
  }[] = [];
  const location = new URL(home + "/?" + tags + "&csr_test=1&token=private");
  const navigator = {
    webdriver: false,
    doNotTrack: "0",
    globalPrivacyControl: false,
  };
  const fakeWindow = {
    location,
    navigator,
    localStorage: storage(localStorage),
    sessionStorage: storage(sessionStorage),
  };
  const previous = global.fetch;
  Object.assign(global, {
    window: fakeWindow,
    document: { referrer: "https://pitchwall.com/a?private=1" },
    fetch: (url: string, options: RequestInit) => {
      calls.push({ url, options, body: JSON.parse(String(options.body)) });
      return Promise.resolve(new Response());
    },
  });
  return {
    calls,
    localStorage,
    sessionStorage,
    location,
    navigator,
    fakeWindow,
    track: createTracker(paths),
    restore() {
      global.fetch = previous;
      Reflect.deleteProperty(global, "window");
      Reflect.deleteProperty(global, "document");
    },
  };
};

test("only known campaign pairs, approved origin and sitemap path", () => {
  const url = new URL(home + "/blog?" + tags);
  assert.deepEqual(
    landingFields(url, "https://pitchwall.com/private?a=b", paths),
    {
      landing_path: "/blog/",
      referrer_origin: "https://pitchwall.com",
      utm_source: "pitchwall",
      utm_medium: "directory",
      utm_campaign: "stocky-migration-202612",
    },
  );
  assert.equal(landingFields(new URL(home + "/unknown/"), "", paths), null);
  assert.equal(
    landingFields(new URL(home + "/?" + tags + "&utm_source=blog"), "", paths)
      ?.utm_source,
    null,
  );
  for (const [source, medium] of [
    ["shopify-community", "forum"],
    ["pitchwall", "directory"],
    ["shopify-app-store", "marketplace"],
    ["newsletter", "email"],
    ["blog", "internal"],
  ]) {
    url.searchParams.set("utm_source", source);
    url.searchParams.set("utm_medium", medium);
    url.searchParams.set("utm_campaign", "sensitive-value");
    const data = landingFields(url, "https://pitchwall.com.evil.test/", paths);
    assert.equal(data?.utm_source, source);
    assert.equal(data?.utm_medium, medium);
    assert.equal(data?.referrer_origin, null);
    assert.equal(data?.utm_campaign, null);
    url.searchParams.set("utm_medium", "arbitrary");
    assert.equal(landingFields(url, "", paths)?.utm_source, null);
  }
});

test("only exact official App Store targets qualify", () => {
  for (const target of [
    "https://apps.shopify.com/china-supply-radar?x=1",
    "https://apps.shopify.com/china-supply-radar/",
  ])
    assert.ok(appStoreTarget(target));
  for (const target of [
    "/",
    "https://chromewebstore.google.com",
    "http://apps.shopify.com/china-supply-radar",
    "https://apps.shopify.com/china-supply-radar-other",
    "https://apps.shopify.com.evil.test/china-supply-radar",
  ])
    assert.ok(!appStoreTarget(target));
});

test("explicit opt-in, no raw metadata, stable test flag, one landing; withdrawal stops events", (t) => {
  const f = init();
  t.after(f.restore);
  assert.equal(preference(), "ask");
  f.track("landing_view");
  assert.equal(f.calls.length, 0);
  assert.equal(preference("allow"), "allow");
  f.track("landing_view");
  f.location.href = home + "/blog/";
  f.track("landing_view");
  f.track("app_store_cta_click");
  f.track("app_store_redirect");
  assert.equal(preference("decline"), "decline");
  f.track("app_store_cta_click");
  assert.deepEqual(
    f.calls.map((c) => c.body.event_type),
    ["landing_view", "app_store_cta_click", "app_store_redirect"],
  );
  assert.equal(new Set(f.calls.map((c) => c.body.event_id)).size, 3);
  for (const { url, options, body } of f.calls) {
    assert.equal(url, "https://app.chinasupplyradar.com/api/events");
    assert.equal(options.credentials, "omit");
    assert.equal(options.referrerPolicy, "no-referrer");
    assert.equal(options.keepalive, true);
    assert.equal(options.redirect, "error");
    assert.ok(!String(options.body).includes("private"));
    assert.deepEqual(Object.keys(body).sort(), [
      "event_id",
      "event_type",
      "is_test",
      "landing_path",
      "referrer_origin",
      "utm_campaign",
      "utm_medium",
      "utm_source",
    ]);
    assert.equal(body.is_test, true);
    assert.equal(body.landing_path, "/");
    assert.equal(body.utm_source, "pitchwall");
  }
  assert.deepEqual([...f.localStorage.keys()], ["csr.growth.consent.v1"]);
  assert.deepEqual([...f.sessionStorage.keys()], ["csr.growth.test.v1"]);
});

test("internal opt-out persists and control visits cannot generate events", (t) => {
  const f = init();
  t.after(f.restore);
  f.location.href = home;
  preference("allow");
  for (const path of ["/?csr_internal=1", "/blog/", "/?csr_internal=0"]) {
    f.location.href = home + path;
    f.track("landing_view");
    f.track("app_store_cta_click");
    assert.equal(f.calls.length, 0);
  }
  f.location.href = home + "/blog/";
  f.track("landing_view");
  assert.equal(f.calls.length, 1);
  assert.equal(f.calls[0].body.is_test, false);
  assert.equal(f.calls[0].body.utm_source, null);
});

test("privacy signals, blocked storage and unmarked browser automation fail closed", (t) => {
  const f = init();
  t.after(f.restore);
  f.location.href = home;
  preference("allow");
  f.navigator.doNotTrack = "1";
  f.track("landing_view");
  f.navigator.doNotTrack = "0";
  f.navigator.globalPrivacyControl = true;
  f.track("landing_view");
  f.navigator.globalPrivacyControl = false;
  f.navigator.webdriver = true;
  f.track("landing_view");
  f.navigator.webdriver = false;
  Object.defineProperty(f.fakeWindow, "localStorage", {
    get() {
      throw Error("blocked");
    },
  });
  assert.doesNotThrow(() => f.track("landing_view"));
  assert.equal(f.calls.length, 0);
});

test("server execution is a no-op", () =>
  assert.doesNotThrow(() => createTracker(paths)("landing_view")));


test("tool funnel records the active calculator path and respects consent", (t) => {
  const f = init();
  t.after(f.restore);
  preference("allow");
  f.track("landing_view");
  trackToolEvent("calculator_used");
  assert.equal(f.calls.length, 1);

  const deadlinePath = "/tools/reorder-deadline-calculator/";
  f.location.href = home + deadlinePath + "?private=example";
  trackToolEvent("calculator_used");
  trackToolEvent("csv_export");
  const href = "https://apps.shopify.com/china-supply-radar?utm_source=tool_reorder_deadline_calculator";
  f.track("app_store_cta_click", href);
  f.track("app_store_redirect", href);
  preference("decline");
  trackToolEvent("calculator_used");
  trackToolEvent("csv_export");

  assert.deepEqual(f.calls.slice(1).map(({ body }) => [body.event_type, body.landing_path]), [
    ["calculator_used", deadlinePath],
    ["csv_export", deadlinePath],
    ["app_store_cta_click", deadlinePath],
    ["app_store_redirect", deadlinePath],
  ]);
  assert.equal(f.calls[3].body.utm_source, "pitchwall");
  assert.ok(f.calls.every(({ options }) => !String(options.body).includes("private")));
});
