import { icon, esc, badge, yes, no, part, ctaBand, founderCards, heroCard, chargeVisual, deadlineVisual, depositVisual, packVisual } from '../lib.mjs';
import { STATS, SIGNALS, SOURCE_NOTE, LIMIT_NOTE } from './shared.mjs';

export const statLinks = (s) => (s.url ? `Source: <a href="${s.url}" rel="noopener" target="_blank">${esc(s.source)}</a>` : esc(s.source));

export default (c) => ({
  path: '/',
  title: `${c.name}: prove every port charge, recover every deposit`,
  description: `${c.name} is building software for Nigerian clearing agents and importers that checks demurrage, detention and storage invoices against gate dates, free days and tariffs, keeps the evidence by container, warns before free time ends and tracks container deposit refunds. In development; pilot partners wanted.`,
  body: `
<section class="hero">
  <div class="container hero-grid">
    <div>
      <span class="pill"><span class="dot" aria-hidden="true"></span>In development · pilot partners wanted</span>
      <h1>Prove every port charge. <em>Recover every deposit.</em></h1>
      <p class="lede">A container that sits a few days too long, or a gate-out date billed two days late, can cost more than the clearing fee. ${esc(c.name)} reads your delivery orders, gate slips, return slips and invoices, checks each demurrage, detention and storage charge against the dates and your free days, and follows every container deposit until it comes back.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="/contact/">Join the pilot ${icon('arrow')}</a>
        <a class="btn btn-line" href="/demo/">Try the live demo</a>
      </div>
      <p class="hero-note">${esc(c.name)} has no customers yet. The card shows the demo: a fictional Apapa clearing agent with eight containers and nine invoices.</p>
    </div>
    <div class="hero-cards">
      ${heroCard()}
    </div>
  </div>
</section>

<section class="strip" aria-label="Who it's for">
  <div class="container strip-inner">
    <span class="strip-label">Built for</span>
    <ul class="strip-list">
      <li>${icon('folder')}Clearing agents</li>
      <li>${icon('truck')}Freight forwarders</li>
      <li>${icon('factory')}Manufacturers</li>
      <li>${icon('store')}Distributors</li>
    </ul>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="hl-grid reveal">
      <div class="hl"><b>Every charge checked</b><p>Dates, free days, rate and arithmetic. ${badge('dev')}</p></div>
      <div class="hl"><b>Every document filed</b><p>Delivery order, gate slip and return slip, by container. ${badge('dev')}</p></div>
      <div class="hl"><b>Every deadline watched</b><p>Line free time and terminal free storage. ${badge('dev')}</p></div>
      <div class="hl"><b>Every deposit followed</b><p>From empty return to refund. ${badge('dev')}</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">The problem</span><h2>Slow ports. <em>Charges by the day.</em></h2>
      <p class="lede">Every day a container stays past its free time adds demurrage from the shipping line and storage from the terminal. Once it leaves, detention runs until the empty is returned, and the deposit waits for a refund. The bills arrive weeks later, and checking them by hand means finding the right slip for the right container.</p></div>
    <div class="facts-grid">
      ${STATS.map((s) => `<article class="fact reveal"><b>${esc(s.figure)}</b><p>${esc(s.text)}</p><span class="src">${statLinks(s)}</span></article>`).join('')}
    </div>
    <p class="src-note">${SOURCE_NOTE}</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Why now</span><h2>Port charges now have a regulator. <em>Disputes need proof.</em></h2><p class="lede">${esc(c.name)} keeps the dated evidence that a dispute with a shipping line or terminal, or a complaint to the regulator, depends on.</p></div>
    <div class="grid g-2">
      ${SIGNALS.map((r) => `<div class="card reveal"><h3>${esc(r.title)}</h3><p class="muted">${esc(r.text)}</p><p class="small mb-0">${statLinks(r)}</p></div>`).join('')}
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head center"><span class="label">Today vs. with ${esc(c.name)}</span><h2>From a folder of slips <em>to a claim you can prove.</em></h2></div>
    <div class="ba reveal">
      <div class="b"><h3>Today</h3><ul>
        <li>${icon('x')}<span>Slips sit in WhatsApp chats, email and paper files.</span></li>
        <li>${icon('x')}<span>Invoices are paid because checking takes too long.</span></li>
        <li>${icon('x')}<span>Free time ends without anyone noticing.</span></li>
        <li>${icon('x')}<span>Deposit refunds are chased from memory.</span></li>
        <li>${icon('x')}<span>Disputes stall for lack of the right document.</span></li>
      </ul></div>
      <div class="a"><h3>With ${esc(c.name)}</h3><ul>
        <li>${icon('check')}<span>Each document filed by container as it arrives.</span></li>
        <li>${icon('check')}<span>Each charge checked against the dates and your terms.</span></li>
        <li>${icon('check')}<span>An alert before free time runs out.</span></li>
        <li>${icon('check')}<span>Every deposit tracked until it is refunded.</span></li>
        <li>${icon('check')}<span>A dispute pack, with the evidence, ready to send.</span></li>
      </ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Product</span><h2>Five parts, one container file.</h2><p class="lede">All five are in development. See each one on the <a class="text-link" href="/product/">product page</a>.</p></div>
    <div class="grid g-3">
      <a class="card card-link reveal" href="/product/#invoice-check"><div class="ico">${icon('search')}</div><h3>Invoice check</h3><p class="muted">Demurrage, detention and storage charges checked against event dates, free days and tariffs.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#evidence-vault"><div class="ico c">${icon('vault')}</div><h3>Evidence vault</h3><p class="muted">Delivery orders, gate slips, return slips and terms stored by container, with their dates.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#deadline-alerts"><div class="ico">${icon('clock')}</div><h3>Deadline alerts</h3><p class="muted">Warnings before line free time and terminal free storage run out.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#deposit-tracker"><div class="ico c">${icon('coin')}</div><h3>Deposit tracker</h3><p class="muted">Every container deposit followed from empty return to refund, with reminders.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/product/#dispute-pack"><div class="ico">${icon('send')}</div><h3>Dispute pack</h3><p class="muted">A letter with the timeline, the documents and the amounts, for you to review and send.</p><span class="arrow-link">More</span></a>
      <a class="card card-link reveal" href="/demo/"><div class="ico c">${icon('play')}</div><h3>Try it now</h3><p class="muted">Check eight sample containers in your browser. No sign-up.</p><span class="arrow-link">Open the demo</span></a>
    </div>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">How it works</span><h2>From the delivery order <em>to the refund.</em></h2></div>
    <ol class="steps reveal">
      <li><h3>Collect</h3><p>Forward or photograph each document and invoice.</p></li>
      <li><h3>Read</h3><p>Dates, container numbers and amounts are pulled out.</p></li>
      <li><h3>Check</h3><p>Fixed rules count the days and the money.</p></li>
      <li><h3>Act</h3><p>Dispute, accept with a reason, or add the missing slip.</p></li>
      <li><h3>Recover</h3><p>Send the pack; follow it and the deposit to the end.</p></li>
    </ol>
    <p class="mt-2"><a class="arrow-link" href="/how-it-works/">See each step in detail</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Invoice check</span>
      <h2>Three days off. <em>₦135,000 too much.</em></h2>
      <p class="lede">The invoice counts demurrage to 22 November. The gate-out slip says the container left on 19 November. ${esc(c.name)} compares every invoice with the dated documents for that container, so a wrong date, missing free days or the wrong rate shows up before you pay.</p>
      <a class="arrow-link" href="/demo/#/file/C02">See this container in the demo</a>
    </div>
    <div class="reveal">${chargeVisual('B03')}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container split">
    <div class="reveal">${deadlineVisual()}</div>
    <div>
      <span class="label">Deadline alerts</span>
      <h2>Know before <em>the meter starts.</em></h2>
      <p class="lede">Terminal free storage often ends days before the shipping line's free time. ${esc(c.name)} works out both dates for every container still in port and warns you while there is still time to clear it.</p>
      <a class="arrow-link" href="/product/#deadline-alerts">How the alerts will work</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Deposit tracker</span>
      <h2>Deposits are <em>your client's money.</em></h2>
      <p class="lede">Each container deposit is followed from the empty return to the refund. When a refund goes past your target, ${esc(c.name)} flags it and drafts the request, with the return slip attached.</p>
      <a class="arrow-link" href="/demo/#/deadlines">See the deposit tracker in the demo</a>
    </div>
    <div class="reveal">${depositVisual()}</div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Compared</span><h2>How port charges are checked today.</h2></div>
    <div class="table-wrap reveal">
      <table>
        <caption class="sr-only">How ${esc(c.name)} compares with common ways of handling port charges</caption>
        <thead><tr><th scope="col">Capability</th><th scope="col">Files and spreadsheets</th><th scope="col">Freight or accounting software</th><th scope="col">Recovery agents on commission</th><th scope="col" class="col-us">${esc(c.name)} (in development)</th></tr></thead>
        <tbody>
          <tr><th scope="row">Keeps each container's slips together, with dates</th><td>${part('If someone files them')}</td><td>${part('Varies')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Checks every invoice against dates and free days</th><td>${part('When there\'s time')}</td><td>${part('Varies')}</td><td>${part('After the fact')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Warns before free time ends</th><td>${no()}</td><td>${part('Some do')}</td><td>${no()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Tracks deposit refunds</th><td>${part('From memory')}</td><td>${part('Varies')}</td><td>${part('Some do')}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Drafts a dispute with the evidence</th><td>${no()}</td><td>${no()}</td><td>${yes()}</td><td class="col-us">${yes()}</td></tr>
          <tr><th scope="row">Clears goods or handles customs</th><td>${no()}</td><td>${part('Some do')}</td><td>${no()}</td><td class="col-us">${no()}</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">Compares common ways of working, not named companies; individual products differ. ${esc(c.name)}'s column describes the product being built. ${esc(LIMIT_NOTE)}</p>
  </div>
</section>

<section class="section">
  <div class="container ai-grid">
    <div>
      <span class="label">How the AI is used</span>
      <h2>AI reads. <em>Rules count. You decide.</em></h2>
      <div class="dd mt-2">
        <div class="card"><h3>${icon('check')}What it does</h3><ul><li>Reads slips, invoices and letters, including photos.</li><li>Matches each document to its container.</li><li>Explains each finding in plain words.</li><li>Drafts the dispute letter for your review.</li></ul></div>
        <div class="card"><h3>${icon('ban')}What it never does</h3><ul><li>Count days or money: fixed rules do.</li><li>Invent a date, rate or container number.</li><li>Send anything to a line, terminal or regulator.</li><li>Decide whether to dispute or pay.</li></ul></div>
      </div>
      <p class="mt-2"><a class="arrow-link" href="/technology/">See the proposed architecture</a></p>
    </div>
    <div class="reveal">${packVisual()}<p class="mock-caption">Every line in a pack names the document it rests on.</p></div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Your data</span><h2>Your files stay yours.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('lock')}</div><h3>Private to your company</h3><p class="muted">Documents, clients and amounts are visible only to the people you invite.</p></div>
      <div class="card reveal"><div class="ico c">${icon('ban')}</div><h3>Never sold or shared</h3><p class="muted">Your data is not shared with shipping lines, terminals or other customers, or used to train AI models.</p></div>
      <div class="card reveal"><div class="ico">${icon('scale')}</div><h3>Reviewed under Nigerian law</h3><p class="muted">The Nigeria Data Protection Act 2023, and whether preparing claims for clients needs any authorisation, will be reviewed with advisers before the first pilot.</p></div>
    </div>
    <p class="mt-2"><a class="arrow-link" href="/security/">Read about security and data</a></p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div class="reveal"><div class="plans" style="grid-template-columns:1fr"><div class="plan featured"><span class="ribbon">Pricing model</span><h3>Not decided yet</h3><p class="for">Pilots will test a subscription based on the number of active container files, possibly with an optional share of money recovered.</p><p class="small muted mb-0">${icon('info')} No prices are set. Nothing is charged today.</p></div></div></div>
    <div>
      <span class="label">Pricing</span>
      <h2>Paid for by <em>one wrong invoice.</em></h2>
      <p class="lede">A single wrong demurrage bill can cost more than a month of checking. Whether that holds at a price clearing agents will pay is what the pilots will test.</p>
      <a class="arrow-link" href="/pricing/">See the pricing page</a>
    </div>
  </div>
</section>

<section class="section section-white" id="team">
  <div class="container">
    <div class="head"><span class="label">Team</span><h2>Who is building ${esc(c.name)}.</h2></div>
    ${c.founders.length ? founderCards(c) : `<p class="lede">${esc(c.name)} is an early-stage company founded in ${c.foundedYear}. To speak with the team, email <a class="text-link" href="mailto:${esc(c.email)}">${esc(c.email)}</a>.</p>`}
    <dl class="dl-facts mt-3">
      <div><dt>Founded</dt><dd>${c.foundedYear}</dd></div>
      <div><dt>First market</dt><dd>${esc(c.firstMarket)}, starting with the Lagos ports</dd></div>
      <div><dt>Stage</dt><dd>Planning and prototype</dd></div>
      ${c.founders.map((f) => `<div><dt>${esc(f.title)}</dt><dd>${esc(f.name)}</dd></div>`).join('')}
    </dl>
    <p class="mt-2"><a class="arrow-link" href="/about/#team">More about the company</a></p>
  </div>
</section>

${ctaBand()}
`
});
