# Google Country Switcher

A lightweight browser extension for **Firefox, Chrome and Microsoft Edge** that lets you see **Google search results from any country, in any language, from your normal browser** — no VPN required, no URL editing, no third-party website.

Pick a country from the toolbar popup, flip one switch, and every Google search you make is transparently rewritten before it leaves the browser so that Google returns results as if you were searching from that country.

**Download:** get the latest version from the [Releases page](https://github.com/AhmedAlBuessa/google-country-switcher/releases/latest). The Firefox `.xpi` is signed by Mozilla and installs in one click. See [Installation](#installation).

---

## Table of contents

1. [Why this exists](#why-this-exists)
2. [How it works (the technical story)](#how-it-works-the-technical-story)
3. [What each URL parameter does](#what-each-url-parameter-does)
4. [Project structure](#project-structure)
5. [Packaging (building the .zip / .xpi)](#packaging-building-the-zip--xpi)
6. [Installation](#installation)
   - [Firefox (signed download)](#firefox-signed-download)
   - [Chrome and Edge](#chrome-and-edge)
   - [Temporary install (testing)](#temporary-install-testing)
   - [Signing your own Firefox build](#signing-your-own-firefox-build)
7. [Usage](#usage)
8. [Adding or editing countries and cities](#adding-or-editing-countries-and-cities)
9. [The uule parameter explained](#the-uule-parameter-explained)
10. [Limitations — what this does and does not change](#limitations--what-this-does-and-does-not-change)
11. [Combining with a Tailscale exit node (full local fidelity)](#combining-with-a-tailscale-exit-node-full-local-fidelity)
12. [Troubleshooting](#troubleshooting)
13. [Privacy](#privacy)
14. [Roadmap / ideas](#roadmap--ideas)

---

## Why this exists

Google localizes search results heavily. The same query returns different rankings, different ads, different news, and different local features depending on which country Google believes you are in. Normally that "belief" comes from your IP address and your account settings, and Google removed the built-in "change location" search filter years ago.

This extension restores that ability, directly inside your own browser:

- **SEO / rank checking** — see how a site ranks in different markets.
- **Research & news** — compare how a topic is presented across countries.
- **Shopping / availability** — see country-specific products and prices in results.
- **Curiosity** — the internet genuinely looks different from elsewhere.

## How it works (the technical story)

The Firefox version uses Firefox's `webRequest` API with **blocking mode**, which allows it to intercept a request *before* it is sent and redirect it to a modified URL.

The flow for every search:

1. You type a query into Google as usual and hit Enter.
2. Firefox begins a request to `https://www.google.com/search?q=...`.
3. The extension's background script (`background.js`) intercepts the request (main frame only — iframes, images, etc. are ignored).
4. It checks:
   - Is the switcher **enabled**?
   - Is this actually a search (does the URL have a `q` parameter)?
   - Does the URL **already** carry exactly the parameters we would add? (This is the loop guard — without it, the redirect would trigger the listener again forever.)
5. If a rewrite is needed, it appends/overwrites four parameters — `gl`, `hl`, `uule`, `pws` — and returns a `redirectUrl`.
6. Firefox transparently follows the redirect. Google receives the modified request and renders the results page for the chosen country. You never see the intermediate step.

Settings live in `browser.storage.local` and are picked up instantly by the background script through a `storage.onChanged` listener — no restart needed when you switch countries. The toolbar icon shows a badge with the active country code (e.g. `FR`) whenever the switcher is on.

**Chrome and Edge** (Manifest V3) don't let extensions rewrite requests from a script, so the Chromium version (`chromium/background.js`) does the same job with a `declarativeNetRequest` rule instead. Whenever you change a setting, it replaces a single redirect rule that matches `google.com/search?q=…` (main frame only) and adds or replaces `gl`, `hl`, `uule` and `pws` in the query string. The browser applies the rule itself, and skips any redirect whose result equals the original URL, which is what prevents loops. When the switcher is off, the rule is removed.

**Stale location cleanup:** Google can remember a `uule` location in a `UULE` cookie. Whenever the extension stops sending a city (you switch it off, or pick "Country only"), both versions delete that cookie from `google.com` in every cookie store, including private and incognito windows, so an old location doesn't keep shaping your results.

**Important:** nothing about your network traffic changes. No proxy, no VPN, no IP change. Only the query string of the search URL is modified.

## What each URL parameter does

| Parameter | Example | Effect |
|-----------|---------|--------|
| `gl` | `gl=fr` | **Country context.** Tells Google which country's result index, ranking signals, and regional rules to apply. This is the main lever. |
| `hl` | `hl=fr` | **Interface language.** Controls the language of Google's UI and influences the language of results. Independent from `gl` — `gl=de&hl=en` gives German-market results with an English interface. |
| `uule` | `uule=w+CAIQICIaParis,Ile-de-France,France` | **Encoded city-level location.** Overrides Google's IP-based location guess with a precise place. Optional; stronger targeting than `gl` alone. See [the uule section](#the-uule-parameter-explained). |
| `pws` | `pws=0` | **Personalization off.** Suppresses result personalization based on your history/account, so what you see is closer to what a generic user in that country sees. |

Note: the old country-specific domains (`google.fr`, `google.co.uk`, …) no longer matter — they redirect to `google.com`, and the `gl` parameter is the reliable mechanism.

## Project structure

```
google-country-switcher/
├── manifest.json        # Firefox manifest (MV2 — fully supported by Firefox)
├── background.js        # Firefox: request interception, URL rewriting, uule encoding, badge
├── popup.html           # Toolbar popup UI, shared by all browsers
├── popup.js             # Popup logic: searchable country picker, dropdowns, saving (shared)
├── countries.js         # Data: ~192 countries with gl codes, languages, cities (shared)
├── icon.svg             # Firefox toolbar icon
├── chromium/
│   ├── manifest.json    # Chrome / Edge manifest (MV3)
│   ├── background.js    # Chrome / Edge: declarativeNetRequest rule, badge, cookie cleanup
│   └── icons/           # PNG icons (Chrome and Edge don't accept SVG icons)
├── build.sh             # Builds both packages into dist/
└── README.md            # This file
```

- **`manifest.json`** requests these permissions: `webRequest` + `webRequestBlocking` (to intercept and redirect), `storage` (to save your settings), `cookies` (to delete Google's `UULE` location cookie), and host access to `google.com` (the only site it can touch). It also carries the `browser_specific_settings.gecko` block (the add-on `id`, minimum Firefox version, and the `data_collection_permissions` declaration Mozilla now requires).
- **`background.js`** contains the single `onBeforeRequest` listener and the `buildUule()` encoder. ~90 lines, no dependencies.
- **`chromium/manifest.json`** requests `declarativeNetRequestWithHostAccess` (to redirect searches), `storage`, `cookies`, and host access to `google.com` only.
- **`countries.js`** is a plain array — this is the file you edit to add countries or cities.

## Packaging (building the .zip / .xpi)

A browser extension is just a ZIP archive of its source files with a `manifest.json` at the **top level** of the archive. There is no compiler — the files you see are the files that ship.

### Quick way: `build.sh`

On macOS or Linux, run:

```bash
./build.sh
```

It builds both packages into `dist/`:

- `dist/google-country-switcher-firefox.zip` for Firefox (unpacked copy in `dist/firefox/`)
- `dist/google-country-switcher-chromium.zip` for Chrome and Edge (unpacked copy in `dist/chromium/`)

The rest of this section explains how to build the Firefox package by hand, for example on Windows.

### The one rule that trips everyone up

Zip the **contents** of the folder, not the folder itself. Firefox looks for `manifest.json` at the root of the archive. If you zip the enclosing folder you get `google-country-switcher/manifest.json` inside the archive instead of `manifest.json`, and the install fails with *"manifest.json not found"* or *"does not contain a valid manifest"*.

```
✅ correct archive          ❌ wrong archive
manifest.json               google-country-switcher/
background.js                 manifest.json
popup.html                    background.js
popup.js                      …
countries.js
icon.svg
```

### What to include (and exclude)

Include exactly the runtime files:

`manifest.json`, `background.js`, `popup.html`, `popup.js`, `countries.js`, `icon.svg`

Do **not** include `.git/`, the `README.md`, previous `.zip`/`.xpi` builds, or OS junk like `.DS_Store`. Listing the files explicitly (as below) is the simplest way to keep them out.

### Build it — macOS / Linux

From the project folder:

```bash
cd path/to/google-country-switcher

# remove any previous build so it can't get bundled into the new one
rm -f google-country-switcher.zip

# zip the files explicitly (keeps .git, README, .DS_Store out)
zip -r google-country-switcher.zip \
  manifest.json background.js popup.html popup.js countries.js icon.svg
```

If you prefer to zip "everything except the junk" instead of listing files:

```bash
zip -r google-country-switcher.zip . \
  -x '.git/*' -x '*.DS_Store' -x 'README.md' -x '*.zip' -x '*.xpi'
```

### Build it — Windows (PowerShell)

```powershell
cd C:\path\to\google-country-switcher
Remove-Item google-country-switcher.zip -ErrorAction SilentlyContinue
Compress-Archive -Path manifest.json,background.js,popup.html,popup.js,countries.js,icon.svg `
  -DestinationPath google-country-switcher.zip
```

### Verify the archive before uploading

Confirm `manifest.json` sits at the root and nothing unwanted slipped in:

```bash
unzip -l google-country-switcher.zip
```

You should see the six files at the top level and **no** `google-country-switcher/` prefix, no `.git/`, no `README.md`.

### From .zip to a signed .xpi

An `.xpi` is literally a ZIP with a different extension. You have two routes:

**Mozilla signing (for normal Firefox)** — upload the `.zip` to <https://addons.mozilla.org/developers/> as an **unlisted / "On your own"** add-on. Mozilla validates and signs it, and you download the finished `.xpi`. Regular Firefox will only install signed `.xpi` files, so this is the route for everyday use. (See [Signing your own Firefox build](#signing-your-own-firefox-build) for the click-by-click.)

**Self-made .xpi (unsigned)** — just rename the archive:

```bash
cp google-country-switcher.zip google-country-switcher.xpi
```

This unsigned `.xpi` installs **only** in Firefox Developer Edition, Nightly, or ESR with `xpinstall.signatures.required` set to `false` in `about:config`. Release Firefox will reject it.

### Bump the version on every rebuild

Mozilla rejects a re-upload that reuses an existing version number, and so do the Chrome Web Store and Edge Add-ons. Before you re-zip after any change, increment `"version"` in `manifest.json` and `chromium/manifest.json` (e.g. `1.2` → `1.3`). Semantic-ish is fine; it just has to be higher than the last one you uploaded.

## Installation

### Firefox (signed download)

The easiest way, and the one most people want. The `.xpi` on the Releases page is signed by Mozilla, so it installs permanently in regular Firefox.

1. Download `google-country-switcher-firefox.xpi` from the [latest release](https://github.com/AhmedAlBuessa/google-country-switcher/releases/latest).
2. Open it in Firefox (or drag it onto a Firefox window) and click **Add**.
3. Pin the globe icon from the extensions (puzzle piece) menu so it stays in the toolbar.

It stays installed after Firefox restarts. To update, install the `.xpi` from a newer release the same way.

### Chrome and Edge

Chrome and Edge install extensions from an unpacked folder:

1. Download `google-country-switcher-chromium.zip` from the [latest release](https://github.com/AhmedAlBuessa/google-country-switcher/releases/latest) and unzip it to a folder you'll keep (or run `./build.sh` and use `dist/chromium`).
2. Open `chrome://extensions` (Chrome) or `edge://extensions` (Edge).
3. Turn on **Developer mode** (top right in Chrome, left sidebar in Edge).
4. Click **Load unpacked** and select the unzipped folder.
5. Pin the globe icon from the extensions (puzzle piece) menu so it stays in the toolbar.

Keep the folder where it is: the browser loads the extension from it every time it starts. To publish it for everyone instead, upload the same zip to the [Chrome Web Store](https://chrome.google.com/webstore/devconsole) or [Microsoft Edge Add-ons](https://partner.microsoft.com/dashboard/microsoftedge/).

### Temporary install (testing)

Good for trying it out; removed when Firefox restarts. No packaging needed for this.

1. Open Firefox and navigate to `about:debugging#/runtime/this-firefox`
2. Click **Load Temporary Add-on…**
3. Select `manifest.json` from this folder
4. The globe icon appears in the toolbar

### Signing your own Firefox build

Only needed if you changed the code. Regular Firefox only runs **signed** extensions, so pick one of these.

First change the add-on `id` in `manifest.json` (under `browser_specific_settings.gecko`) to one of your own, such as `google-country-switcher@yourname.github.io`. Mozilla ties each ID to a single account, so it won't sign this project's ID for anyone else.

**Option A — self-sign via Mozilla (free, ~10 minutes)**

1. Build the `.zip` as described in [Packaging](#packaging-building-the-zip--xpi).
2. Create a free developer account at <https://addons.mozilla.org/developers/>
3. Choose **Submit a New Add-on**, then **"On your own"** (unlisted / self-distribution — *not* "On this site"). Upload the zip.
4. When asked whether you use build tools, code generators, minifiers, or bundlers: answer **No** — this is plain hand-written source, so no separate source upload is required.
5. Automated validation runs. Warnings are fine; only **errors** block signing.
6. Download the signed `.xpi` from your developer dashboard (**Manage Status & Versions** → the version → **Download**) and open it in Firefox → it installs permanently.

From the command line, the same signing can be done with Mozilla's `web-ext` tool, using API keys from <https://addons.mozilla.org/developers/addon/api/key/>:

```bash
./build.sh
WEB_EXT_API_KEY="user:…" WEB_EXT_API_SECRET="…" \
  npx web-ext sign --source-dir dist/firefox --channel unlisted --artifacts-dir dist/signed
```

**Option B — Firefox Developer Edition / Nightly / ESR**

These builds allow unsigned extensions:

1. Go to `about:config` and set `xpinstall.signatures.required` → `false`
2. Build the archive and rename it to `google-country-switcher.xpi`
3. Open the `.xpi` in Firefox and confirm the install.

## Usage

1. Click the globe icon in the toolbar.
2. **Country** — start typing to filter the ~192-country list (matches on country name or code), then click or press Enter to pick. Arrow keys navigate; Esc cancels.
3. **Interface language** — auto-populated with sensible options for that country; change it if you want, e.g., German results with an English UI.
4. **City-level targeting** (optional) — pick a city for tighter localization, or leave "Country only".
5. Turn on the **Rewrite my searches** switch.
6. Search Google normally. The toolbar badge shows the active country code.

Changes apply to your **next** search — no need to reload anything. Turn the switch off to go back to normal.

**Tip:** use a Private Browsing window if you also want to exclude your Google account's saved location and history from influencing results (the extension already sends `pws=0`, but a logged-out window is the cleanest baseline). Note that for the extension to work in Private Browsing you must allow it: `about:addons` → Google Country Switcher → "Run in Private Windows" → Allow. In Chrome and Edge: open the extension's **Details** and turn on **Allow in Incognito** (Chrome) or **Allow in InPrivate** (Edge).

## Adding or editing countries and cities

Everything lives in `countries.js`. Each entry looks like this:

```javascript
{ gl: "fr", name: "France", langs: ["fr", "en"], cities: [
  { label: "Paris", canonical: "Paris,Ile-de-France,France" },
  { label: "Lyon",  canonical: "Lyon,Auvergne-Rhone-Alpes,France" }
]},
```

- **`gl`** — the two-letter country code Google expects (ISO 3166-1, lowercase).
- **`langs`** — language codes offered in the popup for this country; the first is the default. If you add a new language code, also add its display name to `LANG_NAMES` at the bottom of the file.
- **`cities[].canonical`** — must exactly match a name in **Google's geotargets database**, format `City,Region,Country`. Download the current CSV from Google Ads API geotargets documentation and copy the "Canonical Name" column value verbatim — a name Google doesn't recognize is silently ignored.

The list is kept alphabetical by country name so the searchable dropdown stays easy to scan. The `gl`/`hl` country and language switching is reliable for every country; the bundled city canonical names for the bulk-added countries are best-effort — verify against the geotargets CSV if you need rock-solid city-level `uule`.

After editing, reload the extension (`about:debugging` → Reload) or rebuild and reinstall the signed version.

## The uule parameter explained

`uule` is how Google encodes a precise location in a URL. The format this extension uses:

```
uule = "w+CAIQICI" + <length key> + <canonical name>
```

- `w+CAIQICI` is a fixed protobuf-derived prefix.
- `<length key>` is a single character: the base64 alphabet character (`A–Z a–z 0–9 - _`) at the **index equal to the length of the canonical name**. Example: `"Paris,Ile-de-France,France"` is 26 characters → index 26 of the alphabet → `a`... (the code handles this; you never compute it by hand).
- `<canonical name>` is the exact string from Google's geotargets list.

Example produced by the extension for Paris:

```
w+CAIQICIaParis,Ile-de-France,France
```

which appears URL-encoded in the final address bar as `uule=w%2BCAIQICIaParis%2CIle-de-France%2CFrance`.

## Limitations — what this does and does not change

Be clear-eyed about what parameter rewriting can guarantee:

| Aspect | Changed? |
|--------|----------|
| Organic result rankings / index | ✅ Yes |
| Interface language | ✅ Yes |
| Ads shown for the target market | ✅ Largely |
| News, shopping, featured snippets | ✅ Largely |
| Map pack / "near me" / hyper-local features | ⚠️ Partially — Google still sees your **real IP** and may blend it in |
| Your IP address / network location | ❌ No — traffic is untouched |
| Other websites you click from results | ❌ No — they see your real IP and geo-block accordingly |
| YouTube, Maps, other Google properties | ❌ No — only `google.com/search` is intercepted |

If a result page element clearly betrays your real location (e.g., local business listings from your actual city), that's the IP showing through — see the next section.

## Combining with a Tailscale exit node (full local fidelity)

This repo's extension pairs naturally with a **Tailscale exit node** running on a VPS in the target country:

- The **exit node** changes your real IP → websites, geo-blocks, and Google's IP-based signals all see the target country.
- The **extension** pins the search parameters → results stay consistent even if Google's IP geolocation is fuzzy, and you control language/city precisely.

Setup summary (per country):

1. Rent a small VPS in the target country (Hetzner, Vultr, DigitalOcean…).
2. `curl -fsSL https://tailscale.com/install.sh | sh`
3. `sudo tailscale up --advertise-exit-node` (with IP forwarding enabled: `net.ipv4.ip_forward=1`, `net.ipv6.conf.all.forwarding=1`)
4. Approve the exit node in the Tailscale admin console.
5. Select it as the exit node on your device; set the matching country in this extension.

With both active, you are — for all practical purposes — browsing as a local.

## Troubleshooting

**The badge shows but results look unchanged.**
Check the address bar after searching: you should see `gl=`, `hl=`, and `pws=0` in the URL. If they're there, the rewrite worked — the difference for some queries is genuinely small. Try a commercial query ("buy iphone 15") where localization is dramatic.

**Parameters are not in the URL.**
The extension was likely loaded temporarily and Firefox restarted (temporary add-ons are removed on restart). Reload it via `about:debugging`.

**Install fails with "manifest.json not found" or "not a valid manifest".**
You zipped the folder instead of its contents, so `manifest.json` isn't at the archive root. Rebuild following [Packaging](#packaging-building-the-zip--xpi) and confirm with `unzip -l` that the files sit at the top level with no `google-country-switcher/` prefix.

**Mozilla rejects the upload: "Version already exists."**
Bump `"version"` in `manifest.json` and rebuild — each upload needs a higher version number.

**Doesn't work in Private Browsing.**
Extensions are blocked in private windows by default — allow it in `about:addons` → the extension → "Run in Private Windows".

**A city has no effect.**
The canonical name probably doesn't match Google's geotargets database exactly. Verify the string against the official CSV (spelling, region name, commas, no extra spaces).

**Google shows a consent page or captcha.**
Unrelated to the extension — Google sometimes challenges unusual traffic. Solve it once and continue.

**Results still show the old city after switching off.**
The extension deletes Google's `UULE` location cookie when you switch it off or pick "Country only". If you used a version older than 1.3, clear cookies for `google.com` once.

## Privacy

- The extension talks to **no server**. There is no telemetry, no analytics, no external requests of any kind.
- It only has permission to touch `google.com` URLs, and only reads/modifies the search URL's query string.
- Its only use of cookies is deleting Google's `UULE` location cookie on `google.com`. It never reads or sends any other cookie.
- Your settings (country/language/city/on-off) are stored locally in the extension's own storage (`storage.local`) and never leave your machine.

## Roadmap / ideas

- [x] Delete Google's `UULE` cookie automatically when the switcher is disabled (prevents a stale spoofed location from lingering)
- [ ] Keyboard shortcut to toggle on/off and cycle through favorite countries
- [x] Chrome / Edge support (Manifest V3 port using `declarativeNetRequest`)
- [ ] Searchable city picker backed by a larger geotargets list
- [ ] Per-tab country (different tabs, different countries simultaneously)
