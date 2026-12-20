// Shared layout, icons and product visuals for the Dwellproof site build.
import { AGENT, TODAY, PARTIES, TYPES, DOCS, CONTAINERS, BILLS, cById, bById, freshState, evidence, diffOf, findings, billStatus, deposit, deadline, leftText, totals, fileStatus, statusChip, chargeTable, findingList, timeline, naira, nm, fmt, fmtY } from './assets/js/model.js';

export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* ---------------- Icons ---------------- */
const P = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  minus: '<path d="M5 12h14"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 3.1a4 4 0 0 1 0 7.8M22 21a7 7 0 0 0-4-6.3"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  doc: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15v3M12 10v8M17 6v12"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
  layers: '<path d="M12 3 2 8l10 5 10-5z"/><path d="m2 13 10 5 10-5M2 18l10 5 10-5" opacity=".9"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 6a3 3 0 0 0 6 0zM19 7l-3 6a3 3 0 0 0 6 0z"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  truck: '<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  factory: '<path d="M3 21V10l6 4V10l6 4V6l6-3v18z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
  store: '<path d="M3 9l2-5h14l2 5M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM5 13v8h14v-8M10 21v-5h4v5"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M9 9h4.5a2 2 0 0 1 0 4H9V8M9 13h5a2 2 0 0 1 0 4H9v-4"/>',
  down: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  box: '<rect x="2.5" y="6" width="19" height="12" rx="1"/><path d="M6.5 6v12M10.5 6v12M14.5 6v12M18 6v12"/>',
  ship: '<path d="M3 17l2 4h14l2-4H3z"/><path d="M5 17V11h14v6M9 11V7h6v4M12 7V3"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
  vault: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="12" r="4"/><path d="M12 8v1M12 15v1M8 12h1M15 12h1"/>'
};
export const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[n] || ''}</svg>`;

/* ---------------- Logo: a container with a proof seal ---------------- */
export const LOGO_SVG = '<rect width="32" height="32" rx="8" fill="#0a262d"/><rect x="4.5" y="9" width="19" height="13" rx="1.5" fill="none" stroke="#bfe0e6" stroke-width="1.8"/><path d="M9 9v13M13.5 9v13M18 9v13" stroke="#bfe0e6" stroke-width="1.5"/><circle cx="23" cy="22.5" r="6" fill="#e0a526" stroke="#0a262d" stroke-width="1.4"/><path d="M20.3 22.6l1.9 1.9 3.5-3.9" fill="none" stroke="#2a1d00" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>';
export function logoMark(size = 32) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" aria-hidden="true" focusable="false">${LOGO_SVG}</svg>`;
}
const wordmark = '<span class="wordmark">Dwell<b>proof</b></span>';

/* ---------------- Badges & chips ---------------- */
const B = { now: ['badge-now', 'Available now'], dev: ['badge-dev', 'In development'], roadmap: ['badge-roadmap', 'Roadmap'], proposed: ['badge-proposed', 'Proposed'], sample: ['badge-sample', 'Sample data'] };
export const badge = (k, t) => `<span class="badge ${B[k][0]}">${t || B[k][1]}</span>`;
export const yes = (t = 'Yes') => `<span class="yes">${icon('check')}${t}</span>`;
export const no = (t = 'No') => `<span class="no">${icon('minus')}${t}</span>`;
export const part = (t) => `<span class="part">${icon('clock')}${t}</span>`;

/* ---------------- Navigation & layout ---------------- */
export const NAV = [['/product/', 'Product'], ['/how-it-works/', 'How it works'], ['/solutions/', 'Who it\'s for'], ['/technology/', 'Technology'], ['/security/', 'Security'], ['/pricing/', 'Pricing'], ['/about/', 'About'], ['/about/#team', 'Team']];

export const initials = (name) => name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
export function founderCards(c) {
  return `<div class="team">${c.founders.map((f) => `
    <article class="person">
      ${f.photo ? `<img src="${esc(f.photo)}" alt="${esc(f.name)}" width="84" height="84" loading="lazy">` : `<span class="initials" aria-hidden="true">${esc(initials(f.name))}</span>`}
      <h3>${esc(f.name)}</h3>
      <span class="role">${esc(f.title)}, ${esc(c.name)}</span>
      ${f.bio ? `<p>${esc(f.bio)}</p>` : ''}
      ${f.linkedin ? `<a class="arrow-link" href="${esc(f.linkedin)}" rel="noopener" target="_blank">LinkedIn profile</a>` : ''}
    </article>`).join('')}</div>`;
}
const founderLine = (c) => c.founders.map((f) => `<a href="/about/#team">${esc(f.name)}</a>${f.title && f.title !== 'Founder' ? `, ${esc(f.title)}` : ''}`).join('; ');

export function header(c, p) {
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
    <nav class="nav" aria-label="Main">
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav-menu" aria-label="Open menu">${icon('menu', 'i-open')}${icon('x', 'i-close')}</button>
      <div class="nav-menu" id="nav-menu">
        <ul class="nav-links">${NAV.map(([h, l]) => `<li><a href="${h}"${p.path === h ? ' aria-current="page"' : ''}>${esc(l)}</a></li>`).join('')}</ul>
        <div class="nav-actions">
          <a class="nav-demo" href="/demo/"${p.path === '/demo/' ? ' aria-current="page"' : ''}>${icon('play')}Live demo</a>
          <a class="btn btn-primary btn-sm" href="/contact/">Join the pilot</a>
        </div>
      </div>
    </nav>
  </div>
</header>`;
}

export function footer(c) {
  const legal = c.legalName ? `${esc(c.legalName)}${c.registrationCountry ? `, registered in ${esc(c.registrationCountry)}` : ''}.` : '';
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/" aria-label="${esc(c.name)} home">${logoMark()}${wordmark}</a>
        <p>Prove every port charge. Recover every deposit. ${esc(c.name)} checks demurrage, detention and storage invoices against your documents and terms, watches free time and follows container deposits until they are refunded. Starting in ${esc(c.firstMarket)}.</p>
        ${c.founders.length ? (c.founders.some((f) => /founder/i.test(f.title)) ? `<p>Founded in ${c.foundedYear} by ${founderLine(c)}.</p>` : `<p>Led by ${founderLine(c)}.</p>`) : ''}
        <p><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>
        ${c.address ? `<p>${esc(c.address)}</p>` : ''}
        ${c.companyLinkedin ? `<p><a href="${esc(c.companyLinkedin)}" rel="noopener">LinkedIn</a></p>` : ''}
      </div>
      <div><h2>Product</h2><ul>
        <li><a href="/product/#invoice-check">Invoice check</a></li><li><a href="/product/#evidence-vault">Evidence vault</a></li><li><a href="/product/#deadline-alerts">Deadline alerts</a></li><li><a href="/product/#deposit-tracker">Deposit tracker</a></li><li><a href="/product/#dispute-pack">Dispute pack</a></li><li><a href="/demo/">Live demo</a></li></ul></div>
      <div><h2>For</h2><ul>
        <li><a href="/solutions/#clearing-agents">Clearing agents</a></li><li><a href="/solutions/#freight-forwarders">Freight forwarders</a></li><li><a href="/solutions/#manufacturers">Manufacturers</a></li><li><a href="/solutions/#distributors">Distributors</a></li></ul></div>
      <div><h2>Company</h2><ul>
        <li><a href="/about/">About</a></li><li><a href="/about/#team">Team</a></li><li><a href="/security/">Security</a></li><li><a href="/technology/">Technology</a></li><li><a href="/pricing/">Pricing</a></li><li><a href="/contact/">Contact</a></li></ul></div>
    </div>
    <div class="footer-status">
      <p>${esc(c.name)} is in development and has no customers yet. It is not a law firm or a regulator, and is not connected to or endorsed by the Nigerian Ports Economic Regulatory Agency (NPERA), the Nigerian Ports Authority, any shipping line or any terminal operator. It drafts letters and keeps the record; whether to dispute or pay a charge stays your decision and your client's. The demo runs on fictional containers, companies and invoices.</p>
      <p>© ${c.foundedYear} ${esc(c.name)}. ${legal} <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a></p>
    </div>
  </div>
</footer>`;
}

export function layout(c, p) {
  const site = `https://www.${c.domain}`;
  const url = site + p.path;
  const title = p.path === '/' ? p.title : `${p.title} | ${c.name}`;
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: c.name,
    ...(c.legalName ? { legalName: c.legalName } : {}),
    url: site + '/', logo: site + '/assets/img/logo-mark.svg', email: c.email, foundingDate: String(c.foundedYear),
    slogan: 'Prove every port charge. Recover every deposit.',
    description: 'Dwellproof is building software for Nigerian clearing agents and importers: it reads shipment documents, checks demurrage, detention and storage invoices against event dates, free days and tariffs, stores the evidence by container, warns before free time ends, tracks container deposit refunds and drafts dispute letters for people to review and send.',
    ...(c.founders.length ? { [c.founders.some((f) => /founder/i.test(f.title)) ? 'founder' : 'employee']: c.founders.map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.title, ...(f.linkedin ? { sameAs: [f.linkedin] } : {}) })) } : {}),
    ...(c.address ? { address: c.address } : {}),
    ...(c.companyLinkedin ? { sameAs: [c.companyLinkedin] } : {}),
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: c.email }]
  };
  const ld = [org];
  if (p.path === '/') ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: c.name, url: site + '/' });
  if (p.path !== '/' && !p.noindex) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site + '/' }, { '@type': 'ListItem', position: 2, name: p.crumb || p.title, item: url }] });
  return `<!doctype html>
<html lang="en" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.description)}">
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(c.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site}/assets/img/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a262d">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Public+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
${p.styles || ''}
<script>document.documentElement.classList.remove('no-js')</script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(c, p)}
<main id="main" tabindex="-1">
${p.body}
</main>
${footer(c)}
<script src="/assets/js/site.js" defer></script>
${p.scripts || ''}
</body>
</html>
`;
}

export function ctaBand(title = 'Check last month\'s port invoices with us', text = 'We are looking for licensed clearing agents and import-heavy companies in Lagos to run our checks on past demurrage, detention and storage invoices, and tell us what we miss.') {
  return `<section class="section-tight"><div class="container">
  <div class="cta reveal">
    <div><h2>${title}</h2><p>${text}</p></div>
    <div class="btn-row"><a class="btn btn-accent" href="/contact/">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/demo/">Try the live demo</a></div>
  </div>
</div></section>`;
}

/* ---------------- Visuals (computed from the demo model) ---------------- */
const ST = freshState();
const mock = (title, lbl, body) => `<div class="mock" role="img" aria-label="${esc(lbl)}"><div class="mock-bar"><span class="mock-title">${title}</span><span class="tag">Demo data</span></div><div class="mock-body">${body}</div></div>`;
const billHead = (b) => { const c = cById(b.c); return `<div class="site-head"><span class="site-no">${b.id}</span><div><b>${esc(PARTIES[b.party].name)}, ${esc(b.no)}</b><span class="reg">${TYPES[b.type].name} · <span class="mono">${esc(c.no)}</span> · ${naira(b.amount)}</span></div></div>`; };

export function heroCard() {
  const t = totals(ST);
  const top = BILLS.filter((b) => billStatus(b, ST) !== 'ok').slice(0, 5);
  return mock(`${AGENT.short} · port charges`, `Sample check of ${BILLS.length} fictional port invoices worth ${naira(t.billed)}: ${naira(t.questioned)} questioned on ${t.nQuestioned} invoices, ${naira(t.unverified)} can't be checked yet, and ${naira(t.depOut)} of container deposits outstanding.`,
    `<div class="counts"><div class="c-n"><b>${nm(t.billed)}</b><span>billed, ${BILLS.length} invoices</span></div><div class="c-r"><b>${nm(t.questioned)}</b><span>questioned</span></div><div class="c-g"><b>${nm(t.depOut)}</b><span>deposits to recover</span></div></div>
    <ul class="site-list">${top.map((b) => { const f = findings(b, ST)[0], d = diffOf(b, ST); return `<li><span><b>${esc(cById(b.c).no)} · ${TYPES[b.type].name}</b><span class="meta">${esc(f.title)}</span></span><span class="num">${d == null ? naira(b.amount) : `+${naira(d)}`}</span>${statusChip(billStatus(b, ST))}</li>`; }).join('')}</ul>
    <p class="small muted" style="margin:10px 0 0">Fictional agent, containers, lines and invoices.</p>`);
}

export function chargeVisual(id) {
  const b = bById(id);
  return mock('Invoice, checked against the documents', `Sample ${TYPES[b.type].name.toLowerCase()} invoice ${b.id} from a fictional ${PARTIES[b.party].kind.toLowerCase()}: ${findings(b, ST).map((f) => f.title).join('; ') || 'all checks pass'}.`,
    `${billHead(b)}${chargeTable(b, ST)}<div class="mt-1">${findingList(b, ST)}</div>`);
}

export function vaultVisual(id) {
  const c = cById(id);
  const need = { do: true, eir: !!c.gateOut, ret: !!c.emptyRet, terms: true };
  return mock(`Evidence vault · ${c.id}`, `Sample evidence vault for fictional container ${c.no}: ${Object.keys(DOCS).filter((k) => need[k] && c.docs[k]).length} documents filed, ${Object.keys(DOCS).filter((k) => need[k] && !c.docs[k]).length} missing.`,
    `<div class="site-head"><span class="site-no">${c.id}</span><div><b class="mono">${esc(c.no)}</b><span class="reg">${esc(c.client)} · ${esc(PARTIES[c.line].name)}</span></div></div>
    <table class="ledger cost"><caption class="sr-only">Documents for this container</caption><thead><tr><th scope="col">Document</th><th scope="col">Status</th></tr></thead><tbody>${Object.entries(DOCS).map(([k, name]) => `<tr class="${need[k] && !c.docs[k] ? 'flag' : ''}"><th scope="row">${esc(name)}<span class="reg">${k === 'eir' ? `Gate-out ${fmtY(c.gateOut)}` : k === 'ret' ? `Empty return ${fmtY(c.emptyRet)}` : k === 'do' ? `Discharged ${fmtY(c.discharge)}` : esc(PARTIES[c.line].source)}</span></th><td>${statusChip(c.docs[k] ? 'have' : 'missing')}</td></tr>`).join('')}</tbody></table>
    <div class="mt-1">${timeline(c, ST)}</div>`);
}

export function deadlineVisual() {
  const rows = CONTAINERS.map(deadline).filter(Boolean);
  return mock(`Free time · ${fmtY(TODAY)}`, `Sample free-time alerts for ${rows.length} fictional containers still in port.`,
    `<table class="ledger cost"><caption class="sr-only">Sample free-time alerts</caption><thead><tr><th scope="col">Container · free time</th><th scope="col">Status</th></tr></thead><tbody>${rows.map((d) => `<tr class="${Math.min(d.lineLeft, d.termLeft) < 0 ? 'flag' : ''}"><th scope="row"><span class="mono">${esc(d.c.no)}</span><span class="reg">Line to ${fmt(d.lineEnd)}: ${leftText(d.lineLeft)} · Terminal to ${fmt(d.termEnd)}: ${leftText(d.termLeft)}</span></th><td>${d.perDay ? `${naira(d.perDay)}/day` : 'Free'}</td></tr>`).join('')}</tbody></table>
    <p class="small muted" style="margin:10px 0 0">Terminal free storage often ends days before the line's free time.</p>`);
}

export function depositVisual() {
  const rows = CONTAINERS.map((c) => deposit(c, ST)).filter((d) => d.s !== 'inuse'), t = totals(ST);
  return mock('Container deposits', `Sample deposit tracker: ${rows.length} fictional containers returned, ${naira(t.depOut)} still to be refunded, ${t.nOverdue} overdue.`,
    `<table class="ledger cost"><caption class="sr-only">Sample container deposits</caption><thead><tr><th scope="col">Container · returned</th><th scope="col">Deposit</th></tr></thead><tbody>${rows.map((d) => `<tr class="${d.s === 'overdue' ? 'flag' : ''}"><th scope="row"><span class="mono">${esc(d.c.no)}</span><span class="reg">Returned ${fmt(d.c.emptyRet)} · ${d.refunded ? `refunded ${fmt(d.refunded)}` : d.req ? `requested ${fmt(d.req)}` : 'not requested'} · ${d.days} days</span></th><td>${naira(d.amount)} ${statusChip(d.s)}</td></tr>`).join('')}</tbody></table>`);
}

export function packVisual() {
  const b1 = bById('B03'), b2 = bById('B08'), d = diffOf(b1, ST) + diffOf(b2, ST);
  return mock(`Dispute pack · ${PARTIES.ABL.name}`, `Sample dispute pack to a fictional shipping line: two invoices, ${naira(d)} more than the documents support, with the gate-out and empty return slips attached.`,
    `<ol class="track"><li class="on">Drafted</li><li>Sent</li><li>Replied</li><li>Credited</li></ol>
    <table class="ledger cost mt-1"><caption class="sr-only">Invoices in this pack</caption><thead><tr><th scope="col">Invoice · what the documents show</th><th scope="col">Difference</th></tr></thead><tbody>
      ${[b1, b2].map((b) => { const e = evidence(b, ST); return `<tr><th scope="row">${esc(b.no)}<span class="reg">Billed to ${fmt(b.to)}; ${DOCS[TYPES[b.type].endDoc].toLowerCase()} shows ${fmt(e.to)}</span></th><td>${naira(diffOf(b, ST))}</td></tr>`; }).join('')}
      <tr><th scope="row"><b>In dispute</b></th><td><b>${naira(d)}</b></td></tr></tbody></table>
    <p class="small muted" style="margin:10px 0 0">${icon('send')} Drafted for you to review and send. If there is no fix, a complaint to NPERA can be drafted from the same pack.</p>`);
}

export { AGENT, PARTIES, CONTAINERS, BILLS, TYPES, naira, nm, fmtY, totals, fileStatus };
