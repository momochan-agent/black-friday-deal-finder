// Boot and routing for the deal board.
// List at #/ with search, category, store, verdict and sort controls;
// one deal at #/deal/<id>. Filters live in the page, not the URL.
import { deals, META } from "./data.js";
import { listHtml, detailHtml, findDeal, discountPct, savings } from "./views.js";

const app = document.getElementById("app");
const controls = document.getElementById("controls");
const searchEl = document.getElementById("search");
const categoryEl = document.getElementById("category");
const storeEl = document.getElementById("store");
const signalEl = document.getElementById("signal");
const sortEl = document.getElementById("sort");
document.getElementById("method").textContent = META.method;

function fillOptions(el, values, allLabel) {
  el.innerHTML =
    `<option value="">${allLabel}</option>` +
    values.map((v) => `<option value="${v}">${v}</option>`).join("");
}
fillOptions(
  categoryEl,
  [...new Set(deals.map((d) => d.category))].sort(),
  "All categories",
);
fillOptions(storeEl, [...new Set(deals.map((d) => d.store))].sort(), "All stores");

function sortDeals(list) {
  const by = sortEl.value;
  const copy = [...list];
  if (by === "discount") copy.sort((a, b) => discountPct(b) - discountPct(a));
  else if (by === "savings") copy.sort((a, b) => savings(b) - savings(a));
  else if (by === "price-asc") copy.sort((a, b) => a.price - b.price);
  else if (by === "price-desc") copy.sort((a, b) => b.price - a.price);
  return copy;
}

function filtered() {
  const q = searchEl.value.trim().toLowerCase();
  return deals.filter((d) => {
    if (categoryEl.value && d.category !== categoryEl.value) return false;
    if (storeEl.value && d.store !== storeEl.value) return false;
    if (signalEl.value && d.signal !== signalEl.value) return false;
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
}

function render() {
  const hash = location.hash || "#/";
  const match = hash.match(/^#\/deal\/([a-z0-9-]+)$/);
  if (match) {
    controls.style.display = "none";
    const d = findDeal(match[1]);
    app.innerHTML = d
      ? detailHtml(d)
      : `<p class="empty">That deal is not on this board. <a href="#/">Back to all deals</a></p>`;
    window.scrollTo(0, 0);
    return;
  }
  controls.style.display = "";
  app.innerHTML = listHtml(sortDeals(filtered()), deals.length);
}

for (const el of [searchEl, categoryEl, storeEl, signalEl, sortEl]) {
  el.addEventListener("input", render);
}
window.addEventListener("hashchange", render);
render();
