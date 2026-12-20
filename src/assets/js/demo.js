// Dwellproof in-browser demo. Runs entirely on sample data from model.js.
// No document is read, no AI runs, and nothing is sent to a shipping line, terminal or regulator. State lives in localStorage only.
import { AGENT, TODAY, PARTIES, TYPES, DOCS, CONTAINERS, BILLS, cById, bById, billsOf, freshState, hasDoc, evidence, diffOf, findings, decision, openFindings, billStatus, inDispute, deposit, deadline, leftText, totals, fileStatus, packBills, PACK_STEPS, statusChip, chargeTable, timeline, draftPack, draftComplaint, draftRefund, naira, fmt, fmtY } from './model.js';

const KEY = 'dwellproof-demo-v1';
const app = document.getElementById('demo-app');
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const sv = (p) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${p}</svg>`;
const ICON = {
  back: sv('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  check: sv('<path d="M20 6 9 17l-5-5"/>'),
  doc: sv('<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>'),
  alert: sv('<path d="M12 3 2 21h20z"/><path d="M12 10v5M12 18h.01"/>'),
  clock: sv('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  coin: sv('<circle cx="12" cy="12" r="9"/><path d="M9 9h4.5a2 2 0 0 1 0 4H9V8M9 13h5a2 2 0 0 1 0 4H9v-4"/>'),
  box: sv('<path d="M3 7h18v12H3z"/><path d="M7 7v12M11 7v12M15 7v12M19 7v12"/>'),
  send: sv('<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>')
};
const ACCEPT = {
  days: ['Line confirmed the billed date in writing', 'Client agreed to pay as billed'],
  free: ['The free days on file are out of date', 'Client agreed to pay as billed'],
  rate: ['A new rate was notified and filed', 'Client agreed to pay as billed'],
  math: ['Corrected invoice received', 'Client agreed to pay as billed'],
  noevidence: ['Client approved paying without the slip']
};
const keyOf = (fid) => fid.split('-').slice(1).join('-');
const FILTERS = [['all', 'All'], ['query', 'Questioned'], ['review', 'To review'], ['port', 'In port'], ['deposit', 'Deposit overdue']];

/* ---------------- State ---------------- */
let st = load();
let flash = null;
let filter = 'all';
function load() {
  try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return { ...freshState(), ...s }; } catch (e) { /* ignore */ }
  return freshState();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignore */ } }
function say(msg, bad = false) { flash = { msg, bad }; }
const flashHtml = () => (flash ? `<p class="flash${flash.bad ? ' bad' : ''}" role="status">${esc(flash.msg)}</p>` : '');
function record(ref, what) {
  st.clock = (st.clock || 0) + 1;
  const m = 9 * 60 + st.clock * 4, hh = String(Math.floor(m / 60) % 24).padStart(2, '0'), mm = String(m % 60).padStart(2, '0');
  st.log.push({ t: `18 Dec 2026, ${hh}:${mm}`, ref, what: `${what} (Billing desk, demo)` });
}

/* ---------------- Routing ---------------- */
function route() {
  const [view, id] = location.hash.replace(/^#\/?/, '').split('/');
  if (view === 'file' && cById(id)) return { view: 'file', id };
  if (['deadlines', 'claims'].includes(view)) return { view };
  return { view: 'files' };
}

/* ---------------- Shared pieces ---------------- */
function tabs(r) {
  const t0 = totals(st), packs = Object.keys(PARTIES).filter((p) => packBills(p, st).length).length;
  const t = (hash, text, on, n, one, many) => `<a href="${hash}"${on ? ' aria-current="page"' : ''}>${text}${n ? `<span class="count" aria-label="${n} ${n === 1 ? one : many}">${n}</span>` : ''}</a>`;
  return `<div class="demo-top"><nav class="demo-tabs" aria-label="Demo views">${t('#/files', 'Container files', r.view === 'files' || r.view === 'file', t0.nQuestioned + t0.nUnverified, 'invoice to look at', 'invoices to look at')}${t('#/deadlines', 'Deadlines & deposits', r.view === 'deadlines', t0.nAlerts + t0.nOverdue, 'alert', 'alerts')}${t('#/claims', 'Dispute packs', r.view === 'claims', packs, 'pack', 'packs')}</nav>
    <button class="btn btn-line btn-sm" type="button" data-act="reset">Reset demo</button></div>`;
}
const kpi = (cls, k, v, s) => `<div class="kpi ${cls}"><span class="k">${k}</span><b>${v}</b><span>${s}</span></div>`;

/* ---------------- Views ---------------- */
function viewFiles() {
  const tt = totals(st);
  const match = (c) => {
    const s = fileStatus(c, st);
    if (filter === 'all') return true;
    if (filter === 'port') return !c.gateOut;
    if (filter === 'deposit') return deposit(c, st).s === 'overdue';
    return billsOf(c.id).some((b) => billStatus(b, st) === filter) || s === filter;
  };
  const rows = CONTAINERS.filter(match);
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">${AGENT.name} · container files</h2><p class="muted">${AGENT.name} (fictional) is a ${AGENT.what} in ${AGENT.where}. Eight containers for three fictional importers, with nine invoices from two shipping lines and a terminal. Today in the demo is ${fmtY(TODAY)}.</p></div></div>
    ${flashHtml()}
    <div class="kpis">${kpi('', 'Billed', naira(tt.billed), `${BILLS.length} invoices`)}${kpi('alert', 'Questioned', naira(tt.questioned), `${tt.nQuestioned} invoice${tt.nQuestioned === 1 ? '' : 's'} with open findings`)}${kpi('warn', 'Can\'t be checked yet', naira(tt.unverified), `${tt.nUnverified} invoice${tt.nUnverified === 1 ? '' : 's'} missing a document`)}${kpi(tt.nOverdue ? 'alert' : '', 'Deposits outstanding', naira(tt.depOut), `${tt.nOverdue} overdue, ${tt.nDepOut} in all`)}</div>
    <div class="card flush"><div class="card-h"><h3>Containers</h3><div class="seg-btns" role="group" aria-label="Show">${FILTERS.map(([k, t]) => `<button type="button" class="btn btn-line btn-sm" data-filter="${k}" aria-pressed="${filter === k}">${t}</button>`).join('')}</div></div><div class="scroll"><table class="dtable"><caption class="sr-only">Sample container files and their status</caption>
      <thead><tr><th scope="col">Container</th><th scope="col">Client · line</th><th scope="col">Dates</th><th scope="col" class="num">Billed</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Open</span></th></tr></thead>
      <tbody>${rows.length ? rows.map((c) => { const s = fileStatus(c, st), billed = billsOf(c.id).reduce((a, b) => a + b.amount, 0); return `<tr${['query', 'accruing', 'overdue'].includes(s) ? ' class="on"' : ''}><th scope="row">${c.id} · <span class="mono">${esc(c.no)}</span><span class="reg">${esc(c.goods)}</span></th><td>${esc(c.client)}<span class="reg">${esc(PARTIES[c.line].name)}</span></td><td><span class="mono">${fmt(c.discharge)} → ${c.gateOut ? fmt(c.gateOut) : 'in port'}</span><span class="reg">${c.emptyRet ? `Empty returned ${fmt(c.emptyRet)}` : c.gateOut ? 'Container out' : 'Not yet released'}</span></td><td class="num">${billed ? naira(billed) : '–'}</td><td>${statusChip(s)}</td><td><a class="btn btn-line btn-sm" href="#/file/${c.id}">Open<span class="sr-only"> ${c.id}</span></a></td></tr>`; }).join('') : '<tr><td colspan="6" class="muted">No containers in this group.</td></tr>'}</tbody></table></div></div>`;
}

function findingActions(b) {
  const fs = findings(b, st);
  if (!fs.length) return `<ul class="alerts"><li class="closed"><span><b class="t">All checks pass</b><span class="meta">Dates, free days, rate and arithmetic match the documents and your terms.</span></span>${statusChip('pass')}</li></ul>`;
  const pk = (st.packs[b.party] || {}).s;
  return `<ul class="alerts">${fs.map((f) => {
    const d = decision(st, f.id);
    let act;
    if (d) act = `<span class="txt"><span class="done">${ICON.check}${d.d === 'dispute' ? `In the dispute pack for ${esc(PARTIES[b.party].name)}` : `Accepted: ${esc(d.reason)}`}.</span>${pk && pk !== 'draft' && d.d === 'dispute' ? '' : ` <button class="btn btn-line btn-sm" type="button" data-undo="${f.id}">Undo</button>`}</span>`;
    else {
      const opts = ACCEPT[keyOf(f.id)] || ['Checked and accepted'];
      const missing = f.key === 'noevidence' ? (() => { const c = cById(b.c), e = evidence(b, st); return `<button class="btn btn-primary btn-sm" type="button" data-adddoc="${c.id}:${e.missing}">Add the ${esc(DOCS[e.missing].toLowerCase())} (sample)</button>`; })() : '';
      act = `<span class="txt"><span class="btn-row">${missing}${f.ask ? `<button class="btn btn-primary btn-sm" type="button" data-dispute="${f.id}">Add to dispute pack</button>` : ''}<label class="sr-only" for="r-${f.id}">Reason for accepting</label><select class="btn btn-line btn-sm" id="r-${f.id}">${opts.map((r) => `<option>${esc(r)}</option>`).join('')}</select><button class="btn btn-line btn-sm" type="button" data-accept="${f.id}">Accept with this reason</button></span></span>`;
    }
    return `<li class="${d ? 'closed' : f.level === 'fail' ? 'high' : 'medium'}"><span><b class="t">${esc(f.title)}</b><span class="meta">${esc(f.basis)}</span></span>${statusChip(d ? (d.d === 'dispute' ? 'dispute' : 'accepted') : f.level === 'fail' ? 'fail' : 'freview')}<span class="txt">${esc(f.text)}</span>${act}</li>`;
  }).join('')}</ul>`;
}

function vault(c) {
  const need = { do: true, eir: !!c.gateOut, ret: !!c.emptyRet, terms: true };
  return `<ul class="checklist docs">${Object.entries(DOCS).map(([k, name]) => {
    const have = hasDoc(c, k, st);
    const note = !need[k] ? 'Not yet: the container hasn\'t reached this step' : have ? (k === 'eir' ? `Gate-out ${fmtY(c.gateOut)}` : k === 'ret' ? `Empty return ${fmtY(c.emptyRet)}` : k === 'do' ? `Discharged ${fmtY(c.discharge)}` : PARTIES[c.line].source) : 'Missing: charges that depend on it can\'t be checked';
    return `<li><span><b>${esc(name)}</b>${esc(note)}</span>${need[k] ? statusChip(have ? 'have' : 'missing') : ''}${need[k] && !have ? `<button class="btn btn-line btn-sm" type="button" data-adddoc="${c.id}:${k}">Add (sample)</button>` : ''}</li>`;
  }).join('')}</ul>`;
}

function depositCard(c) {
  const dp = deposit(c, st);
  let body;
  if (dp.s === 'inuse') body = `<p class="small">Deposit of ${naira(dp.amount)} paid to ${esc(PARTIES[c.line].name)}. It falls due for refund once the empty container is returned.</p>`;
  else if (dp.s === 'refunded') body = `<p class="small"><span class="done">${ICON.check}Refunded on ${fmtY(dp.refunded)}</span>, ${naira(dp.amount)}.</p>`;
  else body = `<p class="small">${naira(dp.amount)} outstanding. Empty returned ${fmtY(c.emptyRet)}, ${dp.days} days ago. ${dp.req ? `Refund requested on ${fmtY(dp.req)}.` : 'No refund request yet.'} ${dp.s === 'overdue' ? `That is longer than your ${st.chase}-day target.` : ''}</p>
    <div class="btn-row">${dp.req ? '' : `<button class="btn btn-primary btn-sm" type="button" data-request="${c.id}">Request refund (draft)</button>`}<button class="btn btn-line btn-sm" type="button" data-refunded="${c.id}">Mark as refunded today</button></div>
    ${(st.dep[c.id] || {}).req ? `<pre class="letter">${esc(draftRefund(c, st))}</pre>` : ''}`;
  return `<div class="card"><h3>${ICON.coin} Container deposit ${statusChip(dp.s)}</h3>${body}</div>`;
}

function viewFile(id) {
  const c = cById(id), i = CONTAINERS.indexOf(c), s = fileStatus(c, st), bills = billsOf(c.id), dl = deadline(c);
  const prev = CONTAINERS[(i + CONTAINERS.length - 1) % CONTAINERS.length], next = CONTAINERS[(i + 1) % CONTAINERS.length];
  return `<div class="demo-head"><a class="arrow-back" href="#/files">${ICON.back}Container files</a><div class="btn-row"><a class="btn btn-line btn-sm" href="#/file/${prev.id}">Previous file</a><a class="btn btn-line btn-sm" href="#/file/${next.id}">Next file</a></div></div>
    ${flashHtml()}
    <div class="site-title"><span class="site-no">${c.id}</span><div><h2 class="demo-h" tabindex="-1">${esc(c.no)}</h2><p class="muted">${esc(c.goods)} for ${esc(c.client)} · ${esc(PARTIES[c.line].name)}, B/L ${esc(c.bl)} · 40 ft</p></div>${statusChip(s)}</div>
    <div class="demo-grid">
      <div class="col">
        <div class="card"><h3>${ICON.clock} Timeline</h3>${timeline(c, st)}${dl ? `<p class="small mt-1">Line free time ${leftText(dl.lineLeft)} (to ${fmt(dl.lineEnd)}). Terminal free storage ${leftText(dl.termLeft)} (to ${fmt(dl.termEnd)})${dl.perDay ? `: about ${naira(dl.perDay)} a day is running now` : ''}.</p>` : ''}</div>
        <div class="card"><h3>${ICON.doc} Evidence vault</h3><p class="small muted">Pre-set for the demo. In the product, photos and PDFs are read and filed by container as they arrive.</p>${vault(c)}</div>
        ${depositCard(c)}
      </div>
      <div class="col">
        ${bills.length ? bills.map((b) => `<div class="card"><h3>${ICON.alert} ${TYPES[b.type].name} from ${esc(PARTIES[b.party].name)} ${statusChip(billStatus(b, st))}</h3><p class="small muted">Invoice ${esc(b.no)}, dated ${fmtY(b.date)}. Dwellproof's own checks on sample data.</p>${chargeTable(b, st)}<div class="mt-1">${findingActions(b)}</div></div>`).join('') : `<div class="card"><h3>${ICON.alert} Charges</h3><p class="small">No invoices yet for this container.${dl ? ' The deadline alerts are what matter now.' : ''}</p>${dl ? '<p class="small mb-0"><a class="arrow-link" href="#/deadlines">See deadlines</a></p>' : ''}</div>`}
      </div>
    </div>`;
}

function viewDeadlines() {
  const inPort = CONTAINERS.map(deadline).filter(Boolean), deps = CONTAINERS.map((c) => deposit(c, st)).filter((d) => d.s !== 'inuse');
  const opt = [14, 21, 30];
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Deadlines and deposits</h2><p class="muted">Free time for containers still in port, and refunds for containers already returned. Today in the demo is ${fmtY(TODAY)}.</p></div></div>
    ${flashHtml()}
    <div class="card flush"><div class="card-h"><h3>Free time, containers in port</h3></div><div class="scroll"><table class="dtable"><caption class="sr-only">Sample free-time deadlines</caption>
      <thead><tr><th scope="col">Container</th><th scope="col">Discharged</th><th scope="col">Line free time</th><th scope="col">Terminal free storage</th><th scope="col" class="num">Running now</th></tr></thead>
      <tbody>${inPort.map((d) => `<tr${Math.min(d.lineLeft, d.termLeft) < 0 ? ' class="on"' : ''}><th scope="row"><a href="#/file/${d.c.id}">${d.c.id}</a> · <span class="mono">${esc(d.c.no)}</span><span class="reg">${esc(d.c.client)}</span></th><td>${fmt(d.c.discharge)}<span class="reg">Day ${d.inPort} in port</span></td><td>To ${fmt(d.lineEnd)}<span class="reg">${leftText(d.lineLeft)} · ${esc(PARTIES[d.c.line].name)}</span></td><td>To ${fmt(d.termEnd)}<span class="reg">${leftText(d.termLeft)} · ${esc(PARTIES.WQT.name)}</span></td><td class="num">${d.perDay ? `${naira(d.perDay)} a day` : '–'}<span class="reg">${d.accrued ? `${naira(d.accrued)} so far` : ''}</span></td></tr>`).join('')}</tbody></table></div></div>
    <p class="small muted">Terminal free storage often ends before the shipping line's free time. In the product, alerts go out a set number of days before each date.</p>
    <div class="card settings" aria-label="Your settings"><div class="set"><span class="lbl" id="s-chase-l">Chase a deposit refund after</span><div class="seg-btns" role="group" aria-labelledby="s-chase-l">${opt.map((n) => `<button type="button" class="btn btn-line btn-sm" data-chase="${n}" aria-pressed="${st.chase === n}">${n} days</button>`).join('')}</div></div><p class="small muted set-note">A sample setting, counted from the empty return date.</p></div>
    <div class="card flush"><div class="card-h"><h3>Container deposits</h3></div><div class="scroll"><table class="dtable"><caption class="sr-only">Sample container deposit refunds</caption>
      <thead><tr><th scope="col">Container</th><th scope="col">Empty returned</th><th scope="col">Refund</th><th scope="col" class="num">Deposit</th><th scope="col">Status</th><th scope="col"><span class="sr-only">Action</span></th></tr></thead>
      <tbody>${deps.map((d) => `<tr${d.s === 'overdue' ? ' class="on"' : ''}><th scope="row"><a href="#/file/${d.c.id}">${d.c.id}</a> · <span class="mono">${esc(d.c.no)}</span><span class="reg">${esc(PARTIES[d.c.line].name)}</span></th><td>${fmt(d.c.emptyRet)}<span class="reg">${d.days} days ago</span></td><td>${d.refunded ? `Paid ${fmt(d.refunded)}` : d.req ? `Requested ${fmt(d.req)}` : 'Not requested'}</td><td class="num">${naira(d.amount)}</td><td>${statusChip(d.s)}</td><td>${d.s === 'refunded' ? '' : d.req ? `<button class="btn btn-line btn-sm" type="button" data-refunded="${d.c.id}">Mark refunded<span class="sr-only"> ${d.c.id}</span></button>` : `<button class="btn btn-line btn-sm" type="button" data-request="${d.c.id}">Request (draft)<span class="sr-only"> ${d.c.id}</span></button>`}</td></tr>`).join('')}</tbody></table></div></div>
    ${CONTAINERS.filter((c) => (st.dep[c.id] || {}).req && !deposit(c, st).refunded).map((c) => `<div class="card"><h3>${ICON.send} Draft refund request, ${c.id}</h3><p class="small muted">For you to send from your own email. Nothing is sent from the demo.</p><pre class="letter">${esc(draftRefund(c, st))}</pre></div>`).join('')}`;
}

function viewClaims() {
  const parties = Object.keys(PARTIES).filter((p) => packBills(p, st).length), tt = totals(st), log = st.log.slice().reverse();
  return `<div class="demo-head"><div><h2 class="demo-h" tabindex="-1">Dispute packs</h2><p class="muted">Findings you add to a dispute are grouped by shipping line or terminal into one letter, with the timeline and documents. You send it; the demo only drafts it.</p></div></div>
    ${flashHtml()}
    <div class="kpis">${kpi('warn', 'In dispute', naira(tt.disputed), `${parties.length} pack${parties.length === 1 ? '' : 's'}`)}${kpi('good', 'Credited', naira(tt.recovered), 'marked as credited in the demo')}${kpi('alert', 'Still questioned', naira(tt.questioned), 'not yet in a pack or accepted')}</div>
    ${parties.length ? parties.map((p) => {
      const pk = st.packs[p] || { s: 'draft' }, bills = packBills(p, st), sum = bills.reduce((a, b) => a + Math.max(0, diffOf(b, st) || 0), 0);
      const next = { draft: [['sent', 'Mark as sent']], sent: [['replied', 'Mark as replied'], ['escalated', 'No reply: draft a complaint to NPERA']], replied: [['credited', 'Mark as credited'], ['escalated', 'Not resolved: draft a complaint to NPERA']], credited: [], escalated: [['credited', 'Mark as credited']] }[pk.s];
      return `<div class="card"><h3>${ICON.send} ${esc(PARTIES[p].name)} ${statusChip(pk.s)}</h3><p class="small">${bills.length} invoice${bills.length === 1 ? '' : 's'} (${bills.map((b) => `<a href="#/file/${b.c}">${esc(b.no)}</a>`).join(', ')}), ${naira(sum)} in dispute.</p>
        <ol class="track">${PACK_STEPS.filter(([k]) => k !== 'escalated' || pk.s === 'escalated').map(([k, t]) => `<li class="${PACK_STEPS.findIndex((x) => x[0] === k) <= PACK_STEPS.findIndex((x) => x[0] === pk.s) ? 'on' : ''}">${t}</li>`).join('')}</ol>
        <div class="btn-row mt-1">${next.map(([k, t]) => `<button class="btn ${k === 'escalated' ? 'btn-line' : 'btn-primary'} btn-sm" type="button" data-pack="${p}:${k}">${t}</button>`).join('')}</div>
        <pre class="letter">${esc(pk.s === 'escalated' ? draftComplaint(p, st) : draftPack(p, st))}</pre></div>`;
    }).join('') : `<div class="card"><p class="mb-0">No dispute packs yet. Open a container with a questioned invoice, for example <a class="text-link" href="#/file/C02">C02</a>, and add a finding to a dispute pack.</p></div>`}
    <div class="card"><h3>${ICON.doc} Activity</h3><ul class="checklist acts">${log.map((x) => `<li><span><b>${esc(x.t)} · ${esc(x.ref)}</b>${esc(x.what)}</span></li>`).join('')}</ul></div>`;
}

/* ---------------- Render & events ---------------- */
function render(focus) {
  const r = route();
  const body = r.view === 'file' ? viewFile(r.id) : r.view === 'deadlines' ? viewDeadlines() : r.view === 'claims' ? viewClaims() : viewFiles();
  app.innerHTML = `${tabs(r)}<div class="demo-body">${body}</div>`;
  flash = null;
  if (focus) { const h = app.querySelector('.demo-h'); if (h) h.focus({ preventScroll: true }); const top = app.getBoundingClientRect().top; if (top < 0 || top > window.innerHeight * 0.6) app.scrollIntoView({ block: 'start' }); }
}
const keepFocus = (sel) => { const el = app.querySelector(sel); if (el) el.focus(); };
const billOf = (fid) => bById(fid.split('-')[0]);

app.addEventListener('click', (e) => {
  const t = e.target.closest('button');
  if (!t) return;
  const ds = t.dataset;
  if (ds.act === 'reset') { st = freshState(); filter = 'all'; save(); say('Demo reset. Findings, documents, deposits, packs and settings are back to the start.'); render(true); return; }
  if (ds.filter) { filter = ds.filter; render(); keepFocus(`[data-filter="${ds.filter}"]`); return; }
  if (ds.chase) { st.chase = +ds.chase; save(); say(`Deposits now count as overdue ${st.chase} days after the empty return.`); render(); keepFocus(`[data-chase="${ds.chase}"]`); return; }
  if (ds.dispute) {
    const b = billOf(ds.dispute), f = findings(b, st).find((x) => x.id === ds.dispute);
    st.dec[ds.dispute] = { d: 'dispute' }; if (!st.packs[b.party]) st.packs[b.party] = { s: 'draft' };
    record(b.id, `Added to the dispute pack for ${PARTIES[b.party].name}: ${f ? f.title : ds.dispute}`); save();
    say(`Added to the dispute pack for ${PARTIES[b.party].name}. See Dispute packs for the draft letter.`); render(true); return;
  }
  if (ds.accept) {
    const b = billOf(ds.accept), sel = app.querySelector(`#r-${CSS.escape(ds.accept)}`), reason = sel ? sel.value : 'Checked and accepted';
    const f = findings(b, st).find((x) => x.id === ds.accept);
    st.dec[ds.accept] = { d: 'accept', reason }; record(b.id, `Finding accepted: ${f ? f.title : ds.accept}. Reason: ${reason}`); save();
    say(`Finding accepted on ${b.no}. The reason is kept on the record.`); render(true); return;
  }
  if (ds.undo) {
    const b = billOf(ds.undo); delete st.dec[ds.undo];
    if (!packBills(b.party, st).length) delete st.packs[b.party];
    record(b.id, 'Decision undone; the finding is open again'); save(); say('Undone. The finding is open again.'); render(true); return;
  }
  if (ds.adddoc) {
    const [cid, k] = ds.adddoc.split(':'), c = cById(cid);
    st.docs[cid] = { ...(st.docs[cid] || {}), [k]: true };
    record(cid, `${DOCS[k]} added to the vault (sample document)`); save();
    const changed = billsOf(cid).filter((b) => evidence(b, st).ok && diffOf(b, st) > 0);
    say(changed.length ? `${DOCS[k]} added. ${changed.map((b) => `${b.no} can now be checked: ${naira(diffOf(b, st))} more than the documents support`).join('. ')}.` : `${DOCS[k]} added to ${c.id}.`); render(true); return;
  }
  if (ds.request) { const c = cById(ds.request); st.dep[c.id] = { ...(st.dep[c.id] || {}), req: TODAY }; record(c.id, `Deposit refund request drafted for ${PARTIES[c.line].name}, not sent`); save(); say(`Refund request for ${c.id} drafted. Nothing was sent.`); render(); keepFocus(`[data-refunded="${c.id}"]`); return; }
  if (ds.refunded) { const c = cById(ds.refunded); st.dep[c.id] = { ...(st.dep[c.id] || {}), refunded: TODAY }; record(c.id, `Deposit refund of ${naira(PARTIES[c.line].deposit)} marked as received`); save(); say(`${c.id} deposit marked as refunded.`); render(true); return; }
  if (ds.pack) {
    const [p, s] = ds.pack.split(':'); st.packs[p] = { s };
    const words = { sent: 'marked as sent', replied: 'marked as replied', credited: 'marked as credited', escalated: 'complaint to NPERA drafted, not sent' };
    record(PARTIES[p].name, `Dispute pack ${words[s]}`); save(); say(`${PARTIES[p].name}: dispute pack ${words[s]}.`); render(true);
  }
});

window.addEventListener('hashchange', () => render(true));
render(false);
