// Rendering for the deal board: the list view and one deal's detail view.
// All numbers come from data.js; nothing here fetches or loads anything.
import { deals, META } from "./data.js";

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function discountPct(d) {
  return Math.round((1 - d.price / d.was) * 100);
}

export function savings(d) {
  return d.was - d.price;
}

const SIGNAL_LABEL = {
  strong: "Strong deal",
  good: "Good deal",
  modest: "Modest cut",
};

export function signalChip(d) {
  return `<span class="signal signal-${d.signal}">${SIGNAL_LABEL[d.signal]} — ${discountPct(d)}% off</span>`;
}

function escapeHtml(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function cardHtml(d) {
  return `<a class="card" href="#/deal/${d.id}">
    <h2>${escapeHtml(d.title)}</h2>
    <p class="meta">${escapeHtml(d.store)} · ${escapeHtml(d.category)}</p>
    <p class="prices"><span class="price">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="pct">−${discountPct(d)}%</span></p>
    ${signalChip(d)}
    <p class="note">${escapeHtml(d.note)}</p>
  </a>`;
}

export function listHtml(list, total) {
  if (list.length === 0) {
    return `<p class="empty">No deals match those filters. Try clearing the search or a filter.</p>`;
  }
  const head = `<p class="summary">Showing ${list.length} of ${total} deals · checked ${META.checkedLabel} · sorted by biggest discount</p>`;
  return head + `<div class="grid">` + list.map(cardHtml).join("") + `</div>`;
}

export function detailHtml(d) {
  return `<article class="detail">
    <h1>${escapeHtml(d.title)}</h1>
    <p class="meta">${escapeHtml(d.store)} · ${escapeHtml(d.category)}</p>
    <p class="prices"><span class="price">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="pct">−${discountPct(d)}%</span></p>
    <p class="saving">You save ${money(savings(d))}</p>
    ${signalChip(d)}
    <p class="note">${escapeHtml(d.note)}</p>
    <dl>
      <dt>Checked</dt><dd>${META.checkedLabel} (UTC ${d.checked})</dd>
      <dt>Where the price was read</dt><dd>${escapeHtml(d.source)}</dd>
      <dt>Store link</dt><dd><a href="${escapeHtml(d.url)}" rel="noopener">${escapeHtml(d.url)}</a></dd>
    </dl>
    <a class="store-link" href="${escapeHtml(d.url)}" rel="noopener">See it at ${escapeHtml(d.store)} →</a>
    <br><a class="back" href="#/">← Back to all deals</a>
  </article>`;
}

export function findDeal(id) {
  return deals.find((d) => d.id === id);
}
