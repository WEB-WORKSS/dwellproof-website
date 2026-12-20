import { icon, esc, badge, ctaBand, chargeVisual, vaultVisual, deadlineVisual, depositVisual, packVisual } from '../lib.mjs';
import { URLS, LIMIT_NOTE } from './shared.mjs';

const F = (id, n, title, stage, what, benefit, when, visual) => `
<article class="feature" id="${id}">
  <div class="f-copy">
    <div class="f-meta"><span class="f-num">0${n} / 05</span>${badge(stage)}</div>
    <h3>${title}</h3>
    ${what}
    <p class="benefit"><b>Why it matters:</b> ${benefit}</p>
    <p class="small muted mb-0">${icon('layers')} <b>When you'd use it:</b> ${when}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

export default (c) => ({
  path: '/product/',
  title: 'Product: invoice check, evidence vault, deadline alerts, deposit tracker and dispute pack',
  crumb: 'Product',
  description: `The ${c.name} product in detail: checks of demurrage, detention and storage invoices, an evidence vault by container, free-time alerts, a container deposit tracker and dispute packs. All in development.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Product</span>
    <h1>Five parts. <em>One container file you can prove.</em></h1>
    <p class="lede">${esc(c.name)} is software for the clearing agents, forwarders and importers who pay port charges and then have to recover what was billed wrongly. All five parts below are in development and have not been used by a real company yet. The visuals on this page come from the in-browser demo: a fictional clearing agent, fictional shipping lines, a fictional terminal and fictional containers.</p>
    <div class="btn-row"><a class="btn btn-primary" href="/demo/">Try the live demo ${icon('arrow')}</a><a class="btn btn-line" href="/how-it-works/">How it works</a></div>
  </div>
</section>

<section class="section">
  <div class="container narrow">
    <div class="notice neutral">${icon('info')}<p class="mb-0"><b>What ${esc(c.name)} isn't.</b> ${esc(LIMIT_NOTE)} The checks are ${esc(c.name)}'s own rules, applied to the tariff or free-time letter you give it, and each finding says what it checked.</p></div>
  </div>
</section>

<section class="section" style="padding-top:0">
  <div class="container features">
    ${F('invoice-check', 1, 'Invoice check', 'dev',
      `<p>Every demurrage, detention and storage invoice is read and matched to its container and bill of lading. Then fixed rules check it: the billed period against the discharge, gate-out and empty return dates on the documents; the free days against the tariff or your client's free-time letter; the daily rate against the rate on file; and the total against the days and the rate.</p><p>Each finding shows the amount the documents support and the difference. Invoices that can't be checked because a document is missing say so, instead of being passed.</p>`,
      'charges are counted by the day, so one wrong date or two missing free days can add hundreds of thousands of naira to a single container. Most are paid because checking them by hand takes too long.',
      'as each invoice arrives, before it is paid or passed on to your client.',
      chargeVisual('B04'))}
    ${F('evidence-vault', 2, 'Evidence vault', 'dev',
      `<p>Delivery orders, discharge notices, gate-out slips (EIRs), empty return slips, tariffs and free-time letters, filed by container as they arrive by email, upload or phone photo. ${esc(c.name)} reads the dates and container numbers and builds each container's timeline.</p><p>A missing slip shows up as a gap on the timeline, while it is still easy to get.</p>`,
      'a dispute is only as good as its evidence. A gate-out slip found three weeks later in a WhatsApp chat is often too late.',
      'every day, as containers move.',
      vaultVisual('C06'))}
    ${F('deadline-alerts', 3, 'Deadline alerts', 'dev',
      `<p>For every container still in port, ${esc(c.name)} works out when the shipping line's free time and the terminal's free storage end, and warns your team a set number of days before each. Once charges start, it shows what is running each day.</p>`,
      'demurrage and storage start the day after free time ends. Customs agents estimate demurrage at about ₦63,000 per container per day (<a class="text-link" href="' + URLS.bd + '" rel="noopener" target="_blank">BusinessDay, Nov 2026</a>).',
      'daily, for every container not yet out of the port.',
      deadlineVisual())}
    ${F('deposit-tracker', 4, 'Deposit tracker', 'dev',
      `<p>Each container deposit is followed from the empty return to the refund. You set how long a refund may take; past that, ${esc(c.name)} flags it and drafts a refund request with the return slip attached.</p>`,
      `deposit refunds are among the complaints the regulator receives: 4 of the 63 complaints NPERA recorded in July to September 2026 were about them (<a class="text-link" href="${URLS.sp}" rel="noopener" target="_blank">Shipping Position, Oct 2026</a>).`,
      'weekly, and whenever a client asks where their deposit is.',
      depositVisual())}
    ${F('dispute-pack', 5, 'Dispute pack', 'dev',
      `<p>Findings you choose to dispute are grouped by shipping line or terminal into one letter, with each invoice, what the documents show, the amount asked for and the documents attached. You review and send it yourself. ${esc(c.name)} then tracks it: sent, replied, credited.</p><p>If there is no fix, it can draft a complaint to the regulator from the same record.</p>`,
      `providers must file their tariffs and publish their fees, and non-conforming charges are prohibited, according to a law firm's summary of the 2026 Act (<a class="text-link" href="${URLS.aelex}" rel="noopener" target="_blank">ǼLEX, Sep 2026</a>). A clear, dated record makes a dispute or a complaint faster to resolve.`,
      'whenever an invoice is wrong and the client wants the money back.',
      packVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">What's built</span><h2>Honest labels.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Status of each part of ${esc(c.name)}</caption>
        <thead><tr><th scope="col">Part</th><th scope="col">Status</th><th scope="col">Where you can try it today</th></tr></thead>
        <tbody>
          <tr><th scope="row">Invoice check</th><td>${badge('dev')}</td><td>Demo, with nine pre-set sample invoices and four checks; no document is read</td></tr>
          <tr><th scope="row">Evidence vault</th><td>${badge('dev')}</td><td>Demo, with sample documents you can add to a container</td></tr>
          <tr><th scope="row">Deadline alerts</th><td>${badge('dev')}</td><td>Demo, as a table of free-time dates; no alert is sent</td></tr>
          <tr><th scope="row">Deposit tracker</th><td>${badge('dev')}</td><td>Demo, with draft refund requests</td></tr>
          <tr><th scope="row">Dispute pack</th><td>${badge('dev')}</td><td>Demo, with draft letters and a sample complaint</td></tr>
          <tr><th scope="row">Reading documents with AI</th><td>${badge('roadmap')}</td><td>Not yet; the demo's documents are pre-set</td></tr>
          <tr><th scope="row">Email and WhatsApp alerts</th><td>${badge('roadmap')}</td><td>Not yet</td></tr>
          <tr><th scope="row">A library of filed tariffs</th><td>${badge('roadmap')}</td><td>Not yet; for now you give it your own tariff or letter</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

${ctaBand()}
`
});
