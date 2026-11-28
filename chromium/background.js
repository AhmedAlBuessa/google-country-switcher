/* Google Country Switcher — background service worker (Chrome / Edge, Manifest V3)
 *
 * Chrome and Edge do not let extensions rewrite requests from a script, so
 * instead of intercepting each search (as the Firefox version does) this keeps
 * one declarativeNetRequest rule in sync with the saved settings. The browser
 * applies that rule to every Google search and adds:
 *   gl   = country context for results
 *   hl   = interface language
 *   uule = encoded city-level location (optional, stronger targeting)
 *   pws  = 0 (disables personalization so results are clean)
 *
 * A redirect whose result equals the original URL is skipped by the browser,
 * so a search that already carries these parameters is not redirected again.
 */

const RULE_ID = 1;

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

function buildRule(settings) {
  const params = [
    { key: "gl", value: settings.gl },
    { key: "pws", value: "0" }
  ];
  if (settings.hl) params.push({ key: "hl", value: settings.hl });

  const transform = { addOrReplaceParams: params };
  const uule = buildUule(settings.canonical);
  if (uule) params.push({ key: "uule", value: uule });
  else transform.removeParams = ["uule"];

  return {
    id: RULE_ID,
    priority: 1,
    action: {
      type: "redirect",
      redirect: { transform: { queryTransform: transform } }
    },
    condition: {
      // google.com or www.google.com, path /search, with a non-empty q= (an actual search)
      regexFilter: "^https?://(www\\.)?google\\.com/search\\?(.*&)?q=[^&]",
      resourceTypes: ["main_frame"]
    }
  };
}

/* Google remembers a uule location in a "UULE" cookie. Once we stop sending
 * uule (switcher off, or "Country only"), delete it so the old location
 * doesn't keep shaping results. Covers every cookie store (incl. incognito). */
async function clearUuleCookie() {
  const stores = await chrome.cookies.getAllCookieStores();
  for (const store of stores) {
    const cookies = await chrome.cookies.getAll({ name: "UULE", storeId: store.id });
    for (const c of cookies) {
      const host = c.domain.replace(/^\./, "");
      if (host !== "google.com" && host !== "www.google.com") continue;
      await chrome.cookies.remove({
        url: "https://" + host + c.path,
        name: c.name,
        storeId: c.storeId
      });
    }
  }
}

async function applySettings(settings) {
  const active = !!(settings && settings.enabled && settings.gl);
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: [RULE_ID],
    addRules: active ? [buildRule(settings)] : []
  });
  if (!active || !buildUule(settings.canonical)) await clearUuleCookie();
  await chrome.action.setBadgeText({ text: active ? settings.gl.toUpperCase() : "" });
  await chrome.action.setBadgeBackgroundColor({ color: "#1a73e8" });
}

async function loadAndApply() {
  const { settings } = await chrome.storage.local.get("settings");
  await applySettings(settings);
}

// Dynamic rules survive restarts, but re-sync on install/update and browser start
chrome.runtime.onInstalled.addListener(loadAndApply);
chrome.runtime.onStartup.addListener(loadAndApply);

// React instantly when the popup saves new settings
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.settings) applySettings(changes.settings.newValue);
});
