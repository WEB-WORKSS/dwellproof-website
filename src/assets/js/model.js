// Dwellproof sample data and checks, shared by the build (page visuals) and the in-browser demo.
// Everything here is fictional: the clearing agent, its clients, the shipping lines, the terminal,
// container and bill numbers, dates, tariffs, free days, invoices and deposits. The container numbers
// are made up. The tariffs and free days are samples, not any real line's or terminal's filed rates.
// The checks are Dwellproof's own rules for the demo. Days are counted inclusively (both the first and
// the last day count). No document is read, no AI runs, and nothing is sent to anyone.

export const AGENT = { name: 'Harbourline Clearing & Forwarding', short: 'Harbourline', what: 'licensed clearing agent', where: 'Apapa, Lagos' };
export const TODAY = '2026-12-18';

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export const naira = (n) => `${n < 0 ? '−' : ''}₦${String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
export const nm = (n) => (Math.abs(n) >= 1e6 ? `₦${(n / 1e6).toFixed(2)}m` : naira(n));

/* ---------------- Dates ---------------- */
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ms = (s) => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10));
export const span = (a, b) => Math.round((ms(b) - ms(a)) / 864e5) + 1; // inclusive day count
export const since = (a, b = TODAY) => Math.round((ms(b) - ms(a)) / 864e5); // days elapsed
export const addDays = (s, n) => new Date(ms(s) + n * 864e5).toISOString().slice(0, 10);
export const fmt = (s) => (s ? `${+s.slice(8, 10)} ${MON[+s.slice(5, 7) - 1]}` : '–');
export const fmtY = (s) => (s ? `${fmt(s)} ${s.slice(0, 4)}` : '–');

/* ---------------- Parties and their terms (samples) ---------------- */
export const PARTIES = {
  ABL: { name: 'Atlantic Bay Line', kind: 'Shipping line', dem: { free: 7, rate: 45000 }, det: { free: 5, rate: 30000 }, deposit: 1500000, source: 'Filed tariff (sample)' },
  GSS: { name: 'Gulfstar Shipping', kind: 'Shipping line', dem: { free: 10, rate: 52000 }, det: { free: 7, rate: 28000 }, deposit: 1200000, source: 'Free-time letter for this client (sample)' },
  WQT: { name: 'Westquay Terminal', kind: 'Terminal operator', stor: { free: 3, rate: 18000 }, source: 'Filed tariff (sample)' }
};
export const TYPES = {
  dem: { name: 'Demurrage', start: 'discharge', end: 'gateOut', startDoc: 'do', endDoc: 'eir', what: 'from discharge to gate-out' },
  stor: { name: 'Storage', start: 'discharge', end: 'gateOut', startDoc: 'do', endDoc: 'eir', what: 'from discharge to gate-out' },
  det: { name: 'Detention', start: 'gateOut', end: 'emptyRet', startDoc: 'eir', endDoc: 'ret', what: 'from gate-out to empty return' }
};
export const DOCS = { do: 'Delivery order and discharge notice', eir: 'Gate-out slip (EIR)', ret: 'Empty return slip', terms: 'Tariff or free-time letter' };
export const DATE_OF = { discharge: 'discharge', gateOut: 'gate-out', emptyRet: 'empty return' };

/* ---------------- Container files ---------------- */
// Dates are what the documents in the vault show. docs: which documents are in the vault at the start.
export const CONTAINERS = [
  { id: 'C01', no: 'QZXU 412073 6', client: 'Ibadan Foods Ltd', goods: 'Tomato paste', line: 'ABL', bl: 'ABL-LOS-77120', discharge: '2026-11-02', gateOut: '2026-11-16', emptyRet: '2026-11-20', docs: { do: true, eir: true, ret: true, terms: true }, dep: { req: '2026-11-21', refunded: '2026-12-02' } },
  { id: 'C02', no: 'QZXU 418820 1', client: 'Ibadan Foods Ltd', goods: 'Vegetable oil', line: 'ABL', bl: 'ABL-LOS-77188', discharge: '2026-11-04', gateOut: '2026-11-19', emptyRet: '2026-11-24', docs: { do: true, eir: true, ret: true, terms: true }, dep: { req: '2026-11-26', refunded: null } },
  { id: 'C03', no: 'QZTU 520114 9', client: 'Kano Agro Mills', goods: 'Milling spare parts', line: 'GSS', bl: 'GSS-APP-30417', discharge: '2026-11-06', gateOut: '2026-11-20', emptyRet: '2026-11-25', docs: { do: true, eir: true, ret: true, terms: true }, dep: { req: null, refunded: null } },
  { id: 'C04', no: 'QZTU 523377 2', client: 'Kano Agro Mills', goods: 'Packaging rolls', line: 'GSS', bl: 'GSS-APP-30452', discharge: '2026-11-09', gateOut: '2026-11-21', emptyRet: '2026-12-01', docs: { do: true, eir: true, ret: true, terms: true }, dep: { req: '2026-12-02', refunded: null } },
  { id: 'C05', no: 'QZXU 430215 4', client: 'Lekki Home Goods', goods: 'Ceramic tiles', line: 'ABL', bl: 'ABL-LOS-77251', discharge: '2026-11-10', gateOut: '2026-11-18', emptyRet: '2026-11-30', docs: { do: true, eir: true, ret: true, terms: true }, dep: { req: '2026-12-01', refunded: null } },
  { id: 'C06', no: 'QZTU 531908 5', client: 'Lekki Home Goods', goods: 'Sanitary ware', line: 'GSS', bl: 'GSS-APP-30498', discharge: '2026-11-12', gateOut: '2026-11-23', emptyRet: '2026-12-03', docs: { do: true, eir: false, ret: true, terms: true }, dep: { req: '2026-12-04', refunded: null } },
  { id: 'C07', no: 'QZXU 441760 0', client: 'Ibadan Foods Ltd', goods: 'Vegetable oil', line: 'ABL', bl: 'ABL-LOS-77402', discharge: '2026-12-12', gateOut: null, emptyRet: null, docs: { do: true, eir: false, ret: false, terms: true }, dep: { req: null, refunded: null } },
  { id: 'C08', no: 'QZTU 540221 7', client: 'Kano Agro Mills', goods: 'Milling spare parts', line: 'GSS', bl: 'GSS-APP-30561', discharge: '2026-12-15', gateOut: null, emptyRet: null, docs: { do: true, eir: false, ret: false, terms: true }, dep: { req: null, refunded: null } }
];
export const cById = (id) => CONTAINERS.find((c) => c.id === id);

/* ---------------- Invoices received (one charge each) ---------------- */
// What each invoice says (pre-set; in the product, read from the PDF or photo).
export const BILLS = [
  { id: 'B01', c: 'C01', party: 'ABL', type: 'dem', no: 'ABL/DM/50112', date: '2026-11-17', from: '2026-11-02', to: '2026-11-16', days: 15, free: 7, rate: 45000, amount: 360000 },
  { id: 'B02', c: 'C01', party: 'WQT', type: 'stor', no: 'WQT/ST/88031', date: '2026-11-16', from: '2026-11-02', to: '2026-11-16', days: 15, free: 3, rate: 18000, amount: 216000 },
  { id: 'B03', c: 'C02', party: 'ABL', type: 'dem', no: 'ABL/DM/50187', date: '2026-11-23', from: '2026-11-04', to: '2026-11-22', days: 19, free: 7, rate: 45000, amount: 540000 },
  { id: 'B04', c: 'C03', party: 'GSS', type: 'dem', no: 'GSS/DEM/2214', date: '2026-11-21', from: '2026-11-06', to: '2026-11-20', days: 15, free: 7, rate: 52000, amount: 416000 },
  { id: 'B05', c: 'C04', party: 'GSS', type: 'dem', no: 'GSS/DEM/2238', date: '2026-11-22', from: '2026-11-09', to: '2026-11-21', days: 13, free: 10, rate: 58000, amount: 174000 },
  { id: 'B06', c: 'C05', party: 'ABL', type: 'dem', no: 'ABL/DM/50203', date: '2026-11-19', from: '2026-11-10', to: '2026-11-18', days: 9, free: 7, rate: 45000, amount: 90000 },
  { id: 'B07', c: 'C05', party: 'WQT', type: 'stor', no: 'WQT/ST/88114', date: '2026-11-18', from: '2026-11-10', to: '2026-11-18', days: 9, free: 3, rate: 18000, amount: 126000 },
  { id: 'B08', c: 'C05', party: 'ABL', type: 'det', no: 'ABL/DT/31077', date: '2026-12-05', from: '2026-11-18', to: '2026-12-04', days: 17, free: 5, rate: 30000, amount: 360000 },
  { id: 'B09', c: 'C06', party: 'GSS', type: 'dem', no: 'GSS/DEM/2260', date: '2026-11-26', from: '2026-11-12', to: '2026-11-25', days: 14, free: 10, rate: 52000, amount: 208000 }
];
export const bById = (id) => BILLS.find((b) => b.id === id);
export const billsOf = (cid) => BILLS.filter((b) => b.c === cid);
export const termsOf = (b) => PARTIES[b.party][b.type];

/* ---------------- State ---------------- */
// dec: per finding { d: 'dispute' } or { d: 'accept', reason }. docs: documents added in the demo.
// packs: per party { s: 'draft' | 'sent' | 'replied' | 'credited' | 'escalated' }. dep: deposit changes.
// chase: days after empty return before a refund counts as overdue.
const SEED_LOG = [
  ...CONTAINERS.map((c) => ({ t: fmtY(c.discharge), ref: c.id, what: `${c.no} discharged for ${c.client}. ${PARTIES[c.line].name}, B/L ${c.bl}.` })),
  ...BILLS.map((b) => ({ t: fmtY(b.date), ref: b.id, what: `Invoice from ${PARTIES[b.party].name}: ${b.no}, ${TYPES[b.type].name.toLowerCase()} ${naira(b.amount)} for ${cById(b.c).no}.` }))
];
export const freshState = () => ({ v: 1, dec: {}, docs: {}, packs: {}, dep: {}, chase: 21, log: SEED_LOG.map((x) => ({ ...x })), clock: 0 });

export const hasDoc = (c, k, st) => !!(c.docs[k] || (st.docs[c.id] && st.docs[c.id][k]));
const known = (c, field, st) => {
  if (!c[field]) return null;
  const doc = field === 'discharge' ? 'do' : field === 'gateOut' ? 'eir' : 'ret';
  return hasDoc(c, doc, st) ? c[field] : null;
};

/* ---------------- Checks ---------------- */
// What the evidence supports for one invoice: the period, the days and the amount under your terms.
export function evidence(b, st) {
  const c = cById(b.c), ty = TYPES[b.type], t = termsOf(b);
  const from = known(c, ty.start, st), to = known(c, ty.end, st);
  if (!from || !to) return { ok: false, from, to, missing: !from ? ty.startDoc : ty.endDoc };
  const days = span(from, to);
  return { ok: true, from, to, days, expected: Math.max(0, days - t.free) * t.rate };
}
export const diffOf = (b, st) => { const e = evidence(b, st); return e.ok ? b.amount - e.expected : null; };

// level: 'fail' (questioned until resolved) or 'review' (check before paying).
export function findings(b, st) {
  const c = cById(b.c), ty = TYPES[b.type], t = termsOf(b), p = PARTIES[b.party], e = evidence(b, st), out = [];
  if (!e.ok) out.push({ key: 'noevidence', level: 'review', title: `${DOCS[e.missing]} is not in the vault`,
    basis: `Needed to check the ${DATE_OF[e.from ? ty.end : ty.start]} date`,
    text: `The invoice counts ${TYPES[b.type].name.toLowerCase()} ${ty.what}, up to ${fmt(b.to)}. Without the ${DOCS[e.missing].toLowerCase()}, that date can't be checked. Add it before paying.`,
    ask: null });
  else if (b.from !== e.from || b.to !== e.to) out.push({ key: 'days', level: 'fail', title: `Billed ${fmt(b.from)} to ${fmt(b.to)}, but the documents show ${fmt(e.from)} to ${fmt(e.to)}`,
    basis: `${DOCS[b.to !== e.to ? ty.endDoc : ty.startDoc]}: ${DATE_OF[b.to !== e.to ? ty.end : ty.start]} on ${fmtY(b.to !== e.to ? e.to : e.from)}`,
    text: `${b.days} days are billed; the documents support ${e.days}. ${b.type === 'det' ? 'Detention should stop when the empty container is returned.' : 'Charges should stop at gate-out.'}`,
    ask: `${TYPES[b.type].name} counted ${fmt(e.from)} to ${fmt(e.to)} (${e.days} days), as shown on the attached ${DOCS[b.to !== e.to ? ty.endDoc : ty.startDoc].toLowerCase()}` });
  if (b.free < t.free) out.push({ key: 'free', level: 'fail', title: `${b.free} free days applied; your terms give ${t.free}`,
    basis: `${p.source}: ${t.free} free days of ${TYPES[b.type].name.toLowerCase()}`,
    text: `${t.free - b.free} free days are missing from the invoice, at ${naira(t.rate)} a day.`,
    ask: `the ${t.free} free days in our terms applied` });
  if (b.rate !== t.rate) out.push({ key: 'rate', level: 'fail', title: `Rate ${naira(b.rate)} a day; your terms say ${naira(t.rate)}`,
    basis: `${p.source}: ${naira(t.rate)} a day`,
    text: `The daily rate is ${naira(b.rate - t.rate)} higher than the rate on file.`,
    ask: `the rate on file, ${naira(t.rate)} a day` });
  const chargeable = Math.max(0, b.days - b.free);
  if (chargeable * b.rate !== b.amount) out.push({ key: 'math', level: 'review', title: `${chargeable} days × ${naira(b.rate)} is ${naira(chargeable * b.rate)}, not ${naira(b.amount)}`,
    basis: 'Arithmetic check: (days − free days) × rate = amount',
    text: 'The invoice total does not follow from its own days and rate. Probably a typing error; ask for a corrected invoice.',
    ask: `a total that follows from the days and rate (${naira(chargeable * b.rate)})` });
  return out.map((f) => ({ ...f, id: `${b.id}-${f.key}` }));
}

export const decision = (st, fid) => st.dec[fid] || null;
export const openFindings = (b, st) => findings(b, st).filter((f) => !decision(st, f.id));
export function billStatus(b, st) {
  const fs = findings(b, st), open = fs.filter((f) => !decision(st, f.id));
  if (open.some((f) => f.level === 'fail')) return 'query';
  if (open.length) return 'review';
  if (fs.some((f) => (decision(st, f.id) || {}).d === 'dispute')) return 'disputed';
  return 'ok';
}
export const inDispute = (b, st) => findings(b, st).some((f) => (decision(st, f.id) || {}).d === 'dispute');

/* ---------------- Deposits and deadlines ---------------- */
export function deposit(c, st) {
  const p = PARTIES[c.line], ch = st.dep[c.id] || {};
  const req = ch.req || c.dep.req, refunded = ch.refunded || c.dep.refunded;
  if (!c.emptyRet) return { c, amount: p.deposit, s: 'inuse', req, refunded, days: null };
  const days = since(c.emptyRet);
  const s = refunded ? 'refunded' : days > st.chase ? 'overdue' : req ? 'requested' : 'due';
  return { c, amount: p.deposit, s, req, refunded, days };
}
export function deadline(c) {
  if (c.gateOut) return null;
  const lineEnd = addDays(c.discharge, PARTIES[c.line].dem.free - 1), termEnd = addDays(c.discharge, PARTIES.WQT.stor.free - 1);
  const lineLeft = since(TODAY, lineEnd), termLeft = since(TODAY, termEnd);
  const perDay = (lineLeft < 0 ? PARTIES[c.line].dem.rate : 0) + (termLeft < 0 ? PARTIES.WQT.stor.rate : 0);
  const accrued = Math.max(0, -termLeft) * PARTIES.WQT.stor.rate + Math.max(0, -lineLeft) * PARTIES[c.line].dem.rate;
  return { c, lineEnd, termEnd, lineLeft, termLeft, perDay, accrued, inPort: span(c.discharge, TODAY) };
}
export const leftText = (n) => (n > 1 ? `${n} days left` : n === 1 ? '1 day left' : n === 0 ? 'ends today' : `${-n} day${n === -1 ? '' : 's'} over`);

/* ---------------- Totals ---------------- */
export function totals(st) {
  const t = { billed: 0, questioned: 0, nQuestioned: 0, unverified: 0, nUnverified: 0, disputed: 0, recovered: 0, depOut: 0, nDepOut: 0, nOverdue: 0, depOverdue: 0, nAlerts: 0 };
  for (const b of BILLS) {
    const s = billStatus(b, st), d = diffOf(b, st);
    t.billed += b.amount;
    if ((s === 'query' || s === 'review') && d == null) { t.unverified += b.amount; t.nUnverified += 1; }
    else if ((s === 'query' || s === 'review') && d > 0) { t.questioned += d; t.nQuestioned += 1; }
    if (inDispute(b, st) && d > 0) { const pk = (st.packs[b.party] || {}).s; if (pk === 'credited') t.recovered += d; else t.disputed += d; }
  }
  for (const c of CONTAINERS) {
    const dp = deposit(c, st);
    if (dp.s !== 'refunded' && dp.s !== 'inuse') { t.depOut += dp.amount; t.nDepOut += 1; }
    if (dp.s === 'overdue') { t.nOverdue += 1; t.depOverdue += dp.amount; }
    const dl = deadline(c);
    if (dl && Math.min(dl.lineLeft, dl.termLeft) <= 7) t.nAlerts += 1;
  }
  return t;
}

export function fileStatus(c, st) {
  const ss = billsOf(c.id).map((b) => billStatus(b, st));
  if (ss.includes('query')) return 'query';
  if (ss.includes('review')) return 'review';
  const dl = deadline(c);
  if (dl && Math.min(dl.lineLeft, dl.termLeft) < 0) return 'accruing';
  if (dl && Math.min(dl.lineLeft, dl.termLeft) <= 7) return 'soon';
  if (deposit(c, st).s === 'overdue') return 'overdue';
  if (ss.includes('disputed')) return 'disputed';
  return 'ok';
}

/* ---------------- Dispute packs ---------------- */
export function packBills(party, st) { return BILLS.filter((b) => b.party === party && inDispute(b, st)); }
export const PACK_STEPS = [['draft', 'Drafted'], ['sent', 'Sent'], ['replied', 'Replied'], ['credited', 'Credited'], ['escalated', 'Complaint drafted']];

/* ---------------- Chips ---------------- */
export const STATUS = {
  ok: ['s-ok', 'Checked'], query: ['s-under', 'Questioned'], review: ['s-watch', 'To review'], disputed: ['s-gap', 'In dispute'],
  accruing: ['s-under', 'Charges running'], soon: ['s-watch', 'Free time ending'], overdue: ['s-under', 'Deposit overdue'],
  fail: ['s-under', 'Questioned'], freview: ['s-watch', 'Review'], accepted: ['s-ok', 'Accepted'], dispute: ['s-gap', 'In dispute'], pass: ['s-ok', 'Pass'],
  refunded: ['s-ok', 'Refunded'], requested: ['s-watch', 'Requested'], due: ['s-gap', 'Not requested'], inuse: ['s-gap', 'Container out'],
  draft: ['s-gap', 'Drafted'], sent: ['s-watch', 'Sent'], replied: ['s-watch', 'Replied'], credited: ['s-ok', 'Credited'], escalated: ['s-under', 'Complaint drafted'],
  have: ['s-ok', 'In vault'], missing: ['s-under', 'Missing']
};
export const statusChip = (k) => `<span class="verdict ${STATUS[k][0]}">${STATUS[k][1]}</span>`;

/* ---------------- Visual helpers (HTML strings) ---------------- */
const row = (name, val, note, ok) => `<tr class="${ok === false ? 'flag' : ''}"><th scope="row">${name}${note ? `<span class="reg">${note}</span>` : ''}</th><td${ok === false ? ' class="neg"' : ''}>${val}</td></tr>`;
export function chargeTable(b, st) {
  const p = PARTIES[b.party], t = termsOf(b), e = evidence(b, st), chargeable = Math.max(0, b.days - b.free);
  return `<table class="ledger cost"><caption class="sr-only">Sample invoice ${esc(b.no)} from ${esc(p.name)}, as billed and as the documents support</caption><thead><tr><th scope="col">${TYPES[b.type].name}, ${esc(b.no)}</th><th scope="col">Billed</th></tr></thead><tbody>
    ${row('Period', `${fmt(b.from)} – ${fmt(b.to)}`, e.ok ? `Documents: ${fmt(e.from)} – ${fmt(e.to)}` : 'Documents: not provable yet', e.ok ? b.from === e.from && b.to === e.to : false)}
    ${row('Days', String(b.days), e.ok ? `Documents: ${e.days}` : '', e.ok ? b.days === e.days : undefined)}
    ${row('Free days', String(b.free), `Your terms: ${t.free}`, b.free >= t.free)}
    ${row('Rate a day', naira(b.rate), `Your terms: ${naira(t.rate)}`, b.rate === t.rate)}
    ${row('Amount', naira(b.amount), `${chargeable} × ${naira(b.rate)} = ${naira(chargeable * b.rate)}`, chargeable * b.rate === b.amount)}
    ${row('Supported by documents', e.ok ? naira(e.expected) : 'Not yet', e.ok ? `Difference: ${naira(b.amount - e.expected)}` : 'Add the missing document', e.ok ? b.amount === e.expected : false)}
  </tbody></table>`;
}
export function findingList(b, st) {
  const fs = findings(b, st);
  if (!fs.length) return `<ul class="alerts"><li class="closed"><span><b class="t">All checks pass</b><span class="meta">Dates, free days, rate and arithmetic match the documents and your terms.</span></span>${statusChip('pass')}</li></ul>`;
  return `<ul class="alerts">${fs.map((f) => { const d = decision(st, f.id); return `<li class="${d ? 'closed' : f.level === 'fail' ? 'high' : 'medium'}"><span><b class="t">${esc(f.title)}</b><span class="meta">${esc(f.basis)}</span></span>${statusChip(d ? (d.d === 'dispute' ? 'dispute' : 'accepted') : f.level === 'fail' ? 'fail' : 'freview')}<span class="txt">${esc(f.text)}</span></li>`; }).join('')}</ul>`;
}
export function timeline(c, st) {
  const dp = deposit(c, st), dl = deadline(c);
  const items = [
    [c.discharge, 'Discharged', hasDoc(c, 'do', st)],
    [addDays(c.discharge, PARTIES[c.line].dem.free - 1), `Line free time ends (${PARTIES[c.line].dem.free} days)`, true],
    [c.gateOut, 'Gate-out', c.gateOut ? hasDoc(c, 'eir', st) : null],
    [c.emptyRet, 'Empty returned', c.emptyRet ? hasDoc(c, 'ret', st) : null],
    [dp.req, 'Deposit refund requested', true],
    [dp.refunded, 'Deposit refunded', true]
  ];
  return `<ol class="track-list">${items.map(([d, label, proven]) => `<li class="${d ? 'on' : ''}"><span class="mono">${d ? fmt(d) : '–'}</span><span>${label}${d && proven === false ? ' <em>(document missing)</em>' : ''}</span></li>`).join('')}${dl ? `<li class="on now"><span class="mono">${fmt(TODAY)}</span><span>Today: day ${dl.inPort} in port</span></li>` : ''}</ol>`;
}

/* ---------------- Drafts ---------------- */
export function draftPack(party, st) {
  const p = PARTIES[party], bills = packBills(party, st);
  const lines = bills.map((b) => {
    const c = cById(b.c), e = evidence(b, st), asks = findings(b, st).filter((f) => (decision(st, f.id) || {}).d === 'dispute' && f.ask).map((f) => `   - ${f.ask}`);
    return `${b.no} · ${c.no} · B/L ${c.bl}
   Billed ${naira(b.amount)}; supported by documents ${e.ok ? naira(e.expected) : 'not yet proven'}; difference ${e.ok ? naira(b.amount - e.expected) : '–'}.
   We ask for:
${asks.join('\n')}`;
  }).join('\n\n');
  const total = bills.reduce((a, b) => a + Math.max(0, diffOf(b, st) || 0), 0);
  const docs = [...new Set(bills.flatMap((b) => { const c = cById(b.c), ty = TYPES[b.type]; return [`${DOCS[ty.startDoc]}, ${c.no}`, `${DOCS[ty.endDoc]}, ${c.no}`]; }))];
  return `Subject: Request for correction of ${bills.length} invoice${bills.length === 1 ? '' : 's'}, ${naira(total)} in dispute

Dear ${p.name} customer service team,

On behalf of our clients, we ask you to review and correct the following invoices. Each line is checked against the dates on the attached documents and the terms on file (${p.source.replace(' (sample)', '')}).

${lines}

Attached:
${docs.map((d) => `- ${d}`).join('\n')}

Please send corrected invoices or credit notes for ${naira(total)} within 7 days.

Yours faithfully,
Billing desk, ${AGENT.name}`;
}
export function draftComplaint(party, st) {
  const p = PARTIES[party], bills = packBills(party, st);
  const total = bills.reduce((a, b) => a + Math.max(0, diffOf(b, st) || 0), 0);
  return `Subject: Complaint about charges by ${p.name}

To the Complaints Unit, Nigerian Ports Economic Regulatory Agency (NPERA),

We wrote to ${p.name} about ${bills.length} invoice${bills.length === 1 ? '' : 's'} (${bills.map((b) => b.no).join(', ')}) that we believe overcharge our clients by ${naira(total)}. The charges do not match the dates on the gate and return documents or the terms on file. We have not received corrected invoices.

Timeline, documents and our earlier letter are attached.

Yours faithfully,
Billing desk, ${AGENT.name}`;
}
export function draftRefund(c, st) {
  const p = PARTIES[c.line], dp = deposit(c, st);
  return `Subject: Container deposit refund, ${c.no}, B/L ${c.bl}

Dear ${p.name} refunds team,

The empty container ${c.no} was returned on ${fmtY(c.emptyRet)}, ${dp.days} days ago. The empty return slip is attached. Please refund the container deposit of ${naira(dp.amount)} for ${c.client}, net of any undisputed charges, and confirm the payment date.

Yours faithfully,
Billing desk, ${AGENT.name}`;
}
