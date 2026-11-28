/* Google Country Switcher — background script
 *
 * Listens for every Google search request made in the browser and,
 * when the switcher is enabled, rewrites the URL to include:
 *   gl   = country context for results
 *   hl   = interface language
 *   uule = encoded city-level location (optional, stronger targeting)
 *   pws  = 0 (disables personalization so results are clean)
 */

let settings = {
  enabled: false,
  gl: "",
  hl: "",
  canonical: "" // e.g. "Paris,Ile-de-France,France" — empty = country-level only
};

// Load saved settings on startup
browser.storage.local.get("settings").then((data) => {
  if (data.settings) settings = data.settings;
  updateBadge();
});

// React instantly when the popup saves new settings
browser.storage.onChanged.addListener((changes) => {
  if (changes.settings) {
    settings = changes.settings.newValue;
    updateBadge();
    if (!settings.enabled || !buildUule(settings.canonical)) clearUuleCookie();
  }
});

/* Google remembers a uule location in a "UULE" cookie. Once we stop sending
 * uule (switcher off, or "Country only"), delete it so the old location
 * doesn't keep shaping results. Covers every cookie store (private windows,
 * containers). firstPartyDomain: null matches cookies whether or not
 * first-party isolation is turned on. */
async function clearUuleCookie() {
  const stores = await browser.cookies.getAllCookieStores();
  for (const store of stores) {
    const cookies = await browser.cookies.getAll({
      name: "UULE",
      storeId: store.id,
      firstPartyDomain: null
    });
    for (const c of cookies) {
      const host = c.domain.replace(/^\./, "");
      if (host !== "google.com" && host !== "www.google.com") continue;
      await browser.cookies.remove({
        url: "https://" + host + c.path,
        name: c.name,
        storeId: c.storeId,
        firstPartyDomain: c.firstPartyDomain
      });
    }
  }
}

function updateBadge() {
  // Badge APIs don't exist on Firefox for Android — feature-detect first
  if (!browser.browserAction || !browser.browserAction.setBadgeText) return;
  if (settings.enabled && settings.gl) {
    browser.browserAction.setBadgeText({ text: settings.gl.toUpperCase() });
    if (browser.browserAction.setBadgeBackgroundColor) {
      browser.browserAction.setBadgeBackgroundColor({ color: "#1a73e8" });
    }
  } else {
    browser.browserAction.setBadgeText({ text: "" });
  }
}

/* Google's uule parameter encodes a canonical location name.
 * Format: "w+CAIQICI" + <length key char> + <canonical name>
 * The key char is the base64 alphabet character at the index equal
 * to the canonical name's length. */
const UULE_KEY =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

function buildUule(canonical) {
  if (!canonical || canonical.length >= UULE_KEY.length) return null;
  return "w+CAIQICI" + UULE_KEY[canonical.length] + canonical;
}

browser.webRequest.onBeforeRequest.addListener(
  (details) => {
    if (!settings.enabled || !settings.gl) return {};

    const url = new URL(details.url);
    if (url.pathname !== "/search") return {};
    if (!url.searchParams.get("q")) return {}; // not an actual search

    // Loop guard: if the URL already carries our exact parameters, let it through
    const alreadyApplied =
      url.searchParams.get("gl") === settings.gl &&
      url.searchParams.get("hl") === (settings.hl || null) &&
      url.searchParams.get("pws") === "0" &&
      (settings.canonical
        ? url.searchParams.get("uule") === buildUule(settings.canonical)
        : !url.searchParams.get("uule"));

    if (alreadyApplied) return {};

    url.searchParams.set("gl", settings.gl);
    if (settings.hl) url.searchParams.set("hl", settings.hl);
    url.searchParams.set("pws", "0");

    const uule = buildUule(settings.canonical);
    if (uule) {
      url.searchParams.set("uule", uule);
    } else {
      url.searchParams.delete("uule");
    }

    return { redirectUrl: url.toString() };
  },
  {
    urls: ["*://www.google.com/search*", "*://google.com/search*"],
    types: ["main_frame"]
  },
  ["blocking"]
);
