// Renders the deal finder: the list with search and filters, and one page
// per deal on hash routes (#/ and #/deal/<id>). No network calls: every
// deal comes from deals.js, so the site works from static files alone.

import { deals, discountOf, money, VERDICTS, CHECKED_LABEL } from "./deals.js";

const app = document.getElementById("app");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const discountSelect = document.getElementById("discount");
const sortSelect = document.getElementById("sort");
const countLine = document.getElementById("count");

const CATEGORIES = [...new Set(deals.map((d) => d.category))].sort();
const STORES = [...new Set(deals.map((d) => d.store))].sort();

for (const c of CATEGORIES) {
  const o = document.createElement("option");
  o.value = c;
  o.textContent = c;
  categorySelect.appendChild(o);
}
for (const s of STORES) {
  const o = document.createElement("option");
  o.value = s;
  o.textContent = s;
  storeSelect.appendChild(o);
}

function state() {
  return {
    q: searchInput.value.trim().toLowerCase(),
    category: categorySelect.value,
    store: storeSelect.value,
    minOff: Number(discountSelect.value),
    sort: sortSelect.value,
  };
}

function visibleDeals() {
  const s = state();
  let list = deals.filter((d) => {
    if (s.category !== "all" && d.category !== s.category) return false;
    if (s.store !== "all" && d.store !== s.store) return false;
    if (discountOf(d) < s.minOff) return false;
    if (s.q) {
      const hay = (d.title + " " + d.store + " " + d.category).toLowerCase();
      if (!hay.includes(s.q)) return false;
    }
    return true;
  });
  if (s.sort === "discount") list = [...list].sort((a, b) => discountOf(b) - discountOf(a));
  else if (s.sort === "price") list = [...list].sort((a, b) => a.price - b.price);
  else if (s.sort === "saving") list = [...list].sort((a, b) => b.was - b.price - (a.was - a.price));
  return list;
}

function verdictChip(d) {
  const v = VERDICTS[d.verdict];
  return `<span class="verdict verdict-${d.verdict}" title="${v.hint}">${v.label}</span>`;
}

function cardHtml(d) {
  const off = discountOf(d);
  return `<article class="card">
    <div class="card-top"><span class="store">${d.store}</span><span class="cat">${d.category}</span></div>
    <h3><a href="#/deal/${d.id}">${d.title}</a></h3>
    <div class="prices"><span class="price">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="off">-${off}%</span></div>
    <div class="save">You save ${money(d.was - d.price)}</div>
    <div class="card-meta">${verdictChip(d)}</div>
    <p class="note">${d.note}</p>
    <p class="checked">Price checked ${CHECKED_LABEL} · ${d.source}</p>
    <a class="buy" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>
  </article>`;
}

function renderList() {
  const list = visibleDeals();
  countLine.textContent =
    list.length === deals.length
      ? `${deals.length} verified deals · prices checked ${CHECKED_LABEL}`
      : `${list.length} of ${deals.length} deals match`;
  app.innerHTML = list.length
    ? `<div class="grid">${list.map(cardHtml).join("")}</div>`
    : `<p class="empty">No deals match those filters. Clear the search or lower the discount filter.</p>`;
}

function renderDeal(id) {
  const d = deals.find((x) => x.id === id);
  if (!d) {
    location.hash = "#/";
    return;
  }
  const off = discountOf(d);
  const v = VERDICTS[d.verdict];
  const others = deals.filter((x) => x.category === d.category && x.id !== d.id).slice(0, 3);
  app.innerHTML = `<article class="detail">
    <p class="crumb"><a href="#/">&larr; All deals</a> · ${d.category} · ${d.store}</p>
    <h2>${d.title}</h2>
    <div class="prices big"><span class="price">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="off">-${off}%</span></div>
    <div class="save big">You save ${money(d.was - d.price)} (${off}% off)</div>
    <p class="verdict-line">${verdictChip(d)} <span>${v.hint}. ${d.note}</span></p>
    <p class="checked">Price checked ${CHECKED_LABEL} (UTC ${d.checked}). Source: ${d.source}.</p>
    <p><a class="buy big" href="${d.url}" target="_blank" rel="noopener">Buy at ${d.store} &rarr;</a></p>
    <p class="fine">Prices change fast during Black Friday week — confirm the price at the store before you buy. This finder lists only deals checked in the sources above; the usual price is the one the source lists.</p>
    ${others.length ? `<h3>More ${d.category} deals</h3><div class="grid">${others.map(cardHtml).join("")}</div>` : ""}
  </article>`;
}

function route() {
  const m = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (m) renderDeal(m[1]);
  else renderList();
}

for (const el of [searchInput, categorySelect, storeSelect, discountSelect, sortSelect]) {
  el.addEventListener("input", () => {
    if (location.hash.startsWith("#/deal/")) location.hash = "#/";
    else renderList();
  });
}

window.addEventListener("hashchange", route);
route();
