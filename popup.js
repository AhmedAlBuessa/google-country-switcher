// Firefox exposes the extension API as `browser`, Chrome and Edge as `chrome`.
const ext = globalThis.browser || globalThis.chrome;

const inputEl = document.getElementById("country-input");
const listEl = document.getElementById("country-list");
const langEl = document.getElementById("language");
const cityEl = document.getElementById("city");
const enabledEl = document.getElementById("enabled");
const statusEl = document.getElementById("status");
const switchCardEl = document.getElementById("switch-card");
const switchDescEl = document.getElementById("switch-desc");

let selectedGl = "us";       // currently chosen country code
let activeIndex = -1;        // highlighted item in the open list
let filtered = COUNTRIES;    // countries currently shown in the list

function countryByGl(gl) {
  return COUNTRIES.find((c) => c.gl === gl) || COUNTRIES[0];
}

/* ---------- searchable country combobox ---------- */

function renderList(term) {
  const q = term.trim().toLowerCase();
  filtered = q
    ? COUNTRIES.filter(
        (c) => c.name.toLowerCase().includes(q) || c.gl.includes(q)
      )
    : COUNTRIES;

  listEl.innerHTML = "";
  activeIndex = -1;

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "combo-empty";
    empty.textContent = "No matches";
    listEl.appendChild(empty);
    return;
  }

  filtered.forEach((c, i) => {
    const item = document.createElement("div");
    item.className = "combo-item";
    item.setAttribute("role", "option");
    if (c.gl === selectedGl) {
      item.classList.add("active");
      activeIndex = i;
    }
    const name = document.createElement("span");
    name.textContent = c.name;
    const code = document.createElement("span");
    code.className = "code";
    code.textContent = c.gl;
    item.append(name, code);
    item.addEventListener("mousedown", (e) => {
      e.preventDefault(); // keep focus so blur-close doesn't fire first
      choose(c.gl);
    });
    listEl.appendChild(item);
  });
}

function highlight(index) {
  const items = listEl.querySelectorAll(".combo-item");
  if (items.length === 0) return;
  activeIndex = (index + items.length) % items.length;
  items.forEach((el, i) => el.classList.toggle("active", i === activeIndex));
  items[activeIndex].scrollIntoView({ block: "nearest" });
}

function openList() {
  renderList(inputEl.value === countryByGl(selectedGl).name ? "" : inputEl.value);
  listEl.classList.add("open");
  inputEl.setAttribute("aria-expanded", "true");
  const active = listEl.querySelector(".combo-item.active");
  if (active) active.scrollIntoView({ block: "nearest" });
}

function closeList() {
  listEl.classList.remove("open");
  inputEl.setAttribute("aria-expanded", "false");
}

function choose(gl) {
  selectedGl = gl;
  const country = countryByGl(gl);
  inputEl.value = country.name;
  fillLanguages(country, langEl.value);
  fillCities(country, "");
  closeList();
  save();
}

/* ---------- language + city selects ---------- */

function fillLanguages(country, selected) {
  langEl.innerHTML = "";
  for (const l of country.langs) {
    const opt = document.createElement("option");
    opt.value = l;
    opt.textContent = LANG_NAMES[l] || l;
    langEl.appendChild(opt);
  }
  langEl.value = country.langs.includes(selected) ? selected : country.langs[0];
}

function fillCities(country, selectedCanonical) {
  cityEl.innerHTML = "";
  const none = document.createElement("option");
  none.value = "";
  none.textContent = "Country only";
  cityEl.appendChild(none);
  for (const city of country.cities || []) {
    const opt = document.createElement("option");
    opt.value = city.canonical;
    opt.textContent = city.label;
    cityEl.appendChild(opt);
  }
  cityEl.value =
    (country.cities || []).some((c) => c.canonical === selectedCanonical)
      ? selectedCanonical
      : "";
}

/* ---------- status + persistence ---------- */

function refreshStatus() {
  const on = enabledEl.checked;
  statusEl.textContent = on ? "On · " + selectedGl.toUpperCase() : "Off";
  statusEl.classList.toggle("on", on);
  switchCardEl.classList.toggle("on", on);
  switchDescEl.textContent = on
    ? "Showing results from " + countryByGl(selectedGl).name
    : "Searches are not changed";
}

function save() {
  const settings = {
    enabled: enabledEl.checked,
    gl: selectedGl,
    hl: langEl.value,
    canonical: cityEl.value
  };
  ext.storage.local.set({ settings });
  refreshStatus();
}

/* ---------- events ---------- */

inputEl.addEventListener("focus", () => {
  inputEl.select();
  openList();
});

inputEl.addEventListener("input", () => {
  renderList(inputEl.value);
  listEl.classList.add("open");
});

inputEl.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") {
    e.preventDefault();
    if (!listEl.classList.contains("open")) openList();
    else highlight(activeIndex + 1);
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    highlight(activeIndex - 1);
  } else if (e.key === "Enter") {
    e.preventDefault();
    // Enter picks the highlighted match, or the top match if none is highlighted
    const pick = filtered[activeIndex] || filtered[0];
    if (pick) choose(pick.gl);
  } else if (e.key === "Escape") {
    inputEl.value = countryByGl(selectedGl).name;
    closeList();
    inputEl.blur();
  }
});

inputEl.addEventListener("blur", () => {
  // Delay so a click on an item registers first; then restore the label.
  setTimeout(() => {
    closeList();
    inputEl.value = countryByGl(selectedGl).name;
  }, 120);
});

langEl.addEventListener("change", save);
cityEl.addEventListener("change", save);
enabledEl.addEventListener("change", save);

/* ---------- initial load ---------- */

ext.storage.local.get("settings").then((data) => {
  const s = data.settings || { enabled: false, gl: "us", hl: "en", canonical: "" };
  selectedGl = s.gl || "us";
  const country = countryByGl(selectedGl);
  inputEl.value = country.name;
  fillLanguages(country, s.hl);
  fillCities(country, s.canonical);
  enabledEl.checked = !!s.enabled;
  refreshStatus();
});
