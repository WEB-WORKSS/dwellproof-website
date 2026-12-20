import { icon, esc, ctaBand, founderCards } from '../lib.mjs';
import { URLS } from './shared.mjs';

export default (c) => ({
  path: '/about/',
  title: 'About the company, mission and team',
  crumb: 'About',
  description: `${c.name} was founded in ${c.foundedYear} as an early-stage Nigerian startup building software that helps clearing agents and importers prove port charges, dispute wrong ones and recover container deposits.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">About</span>
    <h1>Port charges are counted by the day. <em>So is the evidence.</em></h1>
    <p class="lede">${esc(c.name)} is an early-stage Nigerian company building software that keeps the documents for every container, checks every port charge against them, and follows every deposit until it is refunded.</p>
  </div>
</section>

<section class="section">
  <div class="container split" style="align-items:start">
    <div>
      <h2>Why we started</h2>
      <p>Cargo stays 10 to 18 days at Nigerian ports, against three to five at leading international ports, and customs agents estimate demurrage at about ₦63,000 per container per day once free time runs out (<a class="text-link" href="${URLS.bd}" rel="noopener" target="_blank">BusinessDay</a>). Every one of those days is billed later, by a shipping line or a terminal, against dates on slips that are easy to lose.</p>
      <p>In 2026 port charges got a regulator. The NPERA Act requires providers to file and publish their tariffs (<a class="text-link" href="${URLS.aelex}" rel="noopener" target="_blank">ǼLEX</a>), and the agency is already handling complaints about arbitrary charges and deposit refunds (<a class="text-link" href="${URLS.sp}" rel="noopener" target="_blank">Shipping Position</a>). A dispute or a complaint still needs proof: the right slip, the right tariff, the right dates.</p>
      <p class="mb-0">${esc(c.name)} isn't a law firm or a regulator, and it doesn't clear goods. What it can do is keep the evidence for every container in one place and check every charge the same way. That's what we're building, and it has to prove itself in pilots.</p>
    </div>
    <div class="card reveal">
      <span class="label">Mission</span>
      <p class="lede" style="font-size:1.15rem">Make sure no one in Nigerian trade pays a port charge they can't check, or waits for a deposit nobody is chasing.</p>
      <hr class="rule" style="margin:20px 0">
      <dl class="dl-facts">
        <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
        <div><dt>First market</dt><dd>${esc(c.firstMarket)}, starting with the Lagos ports</dd></div>
        <div><dt>Stage</dt><dd>Planning and prototype</dd></div>
        <div><dt>Company type</dt><dd>Privately held</dd></div>
        ${c.legalName ? `<div><dt>Legal entity</dt><dd>${esc(c.legalName)}${c.registrationCountry ? `, ${esc(c.registrationCountry)}` : ''}</dd></div>` : ''}
        ${c.address ? `<div><dt>Address</dt><dd>${esc(c.address)}</dd></div>` : ''}
        <div><dt>Email</dt><dd><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></dd></div>
      </dl>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's next</span><h2>Where we are.</h2><p class="lede">Our plan may change based on what pilot partners teach us.</p></div>
    <ol class="roadmap reveal">
      <li><span class="when">Now</span><h3>Build</h3><p>The invoice check, evidence vault, deadline alerts, deposit tracker and dispute pack; the architecture on AWS; and the in-browser demo.</p></li>
      <li><span class="when">Next</span><h3>Pilot</h3><p>Review 20 past invoices with three licensed clearing agents in Lagos; test whether current tariffs and free-time terms can be collected reliably; measure reading accuracy on real slips.</p></li>
      <li><span class="when">Then</span><h3>Grow</h3><p>Email and WhatsApp alerts, a library of filed tariffs, and direct access for importers to their agents' files.</p></li>
    </ol>
  </div>
</section>

<section class="section" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>The people building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? `${founderCards(c)}<p class="mt-2 muted">To reach the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>` : `<p class="lede">To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How we work</span><h2>Three rules.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('doc')}</div><h3>Show the evidence</h3><p>Every finding names the document and the term it was checked against.</p></div>
      <div class="card reveal"><div class="ico">${icon('alert')}</div><h3>Never act as a lawyer</h3><p>We check charges and draft letters. You and your client decide what to dispute.</p></div>
      <div class="card reveal"><div class="ico">${icon('user')}</div><h3>A person sends</h3><p>Nothing goes to a shipping line, terminal or regulator unless someone on your team sends it.</p></div>
    </div>
  </div>
</section>

${ctaBand('Work with us', 'We are looking for licensed clearing agents, forwarders and import-heavy companies in Lagos to pilot with.')}
`
});
