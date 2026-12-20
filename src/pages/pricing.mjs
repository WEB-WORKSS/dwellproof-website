import { icon, esc, badge, ctaBand } from '../lib.mjs';

const li = (t) => `<li>${icon('check')}<span>${t}</span></li>`;

export default (c) => ({
  path: '/pricing/',
  title: 'Pricing: a subscription by active container files',
  crumb: 'Pricing',
  description: `How ${c.name} plans to charge: a subscription based on the number of active container files, possibly with an optional share of money recovered. Prices are not set yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Pricing</span>
    <h1>Priced by the containers <em>you handle.</em></h1>
    <p class="lede">This is the model we plan to test. Prices aren't set yet, and pilot terms are agreed in writing with each early partner.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <p class="notice">${icon('info')}<span><b>Prices are not set yet.</b> Everything below is a working assumption that pilots will test, and it may change. Nothing is charged today.</span></p>
    <div class="plans mt-3">
      <article class="plan featured">
        <span class="ribbon">Core plan</span>
        <h3>Clearing agents and forwarders</h3>
        <p class="for">Agents handling containers for several importers.</p>
        <p><b>A subscription by the number of active container files.</b> Price not set.</p>
        <ul>${li('Invoice check and evidence vault')}${li('Deadline alerts')}${li('Deposit tracker')}${li('Dispute packs')}</ul>
        <a class="btn btn-primary" href="/contact/?plan=files">Check your container files</a>
      </article>
      <article class="plan">
        <h3>Importers</h3>
        <p class="for">Manufacturers and distributors with their own containers.</p>
        <p><b>A subscription by active container files</b>, or through your clearing agent. Price not set.</p>
        <ul>${li('Your containers, whichever agent clears them')}${li('Monthly view of billed, questioned and recovered')}${li('Deposits by shipping line')}</ul>
        <a class="btn btn-line" href="/contact/?plan=importer">Ask about importer pricing</a>
      </article>
      <article class="plan">
        <h3>Recovery share ${badge('roadmap')}</h3>
        <p class="for">Customers who prefer to pay from results.</p>
        <p><b>An optional share of money actually credited or refunded.</b> Not set, and may not be offered.</p>
        <ul>${li('Only on amounts confirmed as recovered')}${li('Whether it fits the rules on claims is a legal question')}${li('A pilot question, not a promise')}</ul>
        <a class="btn btn-line" href="/contact/?plan=other">Ask about this option</a>
      </article>
      <article class="plan">
        <h3>Pilot partners</h3>
        <p class="for">The first agents and importers to try ${esc(c.name)}.</p>
        <p><b>Terms agreed in writing</b> with each partner, before any documents are shared.</p>
        <ul>${li('Around 20 past invoices reviewed together')}${li('Our checks compared with your own')}${li('Your feedback shapes the product')}</ul>
        <a class="btn btn-line" href="/contact/?plan=pilot">Talk to us about a pilot</a>
      </article>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Who pays what</span><h2>Where the money comes from.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">${esc(c.name)} revenue streams</caption>
        <thead><tr><th scope="col">Stream</th><th scope="col">Who pays</th><th scope="col">Basis</th><th scope="col">Price</th></tr></thead>
        <tbody>
          <tr><th scope="row">Agent subscription</th><td>Licensed clearing agents and forwarders</td><td>Active container files</td><td>Not set</td></tr>
          <tr><th scope="row">Importer subscription</th><td>Manufacturers and distributors</td><td>Active container files</td><td>Not set</td></tr>
          <tr><th scope="row">Recovery share (optional, later)</th><td>Customers who choose it</td><td>Share of money confirmed as recovered</td><td>Not set</td></tr>
        </tbody>
      </table>
    </div>
    <p class="table-note">${esc(c.name)} takes no money from shipping lines or terminals, and none can pay to change a finding. Agents often pass port charges on to their clients, so who feels the cost of a wrong charge, and who will pay to catch it, is one of the main things pilots must answer.</p>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="label">Why it's worth paying for</span>
      <h2>Paid for by <em>one wrong invoice.</em></h2>
    </div>
    <p class="lede">This is our assumption, and pilots have to test it: charges are counted by the day, so a single wrong date or missing free days on one container can cost more than the subscription. Reviewing 20 past invoices with three clearing agents is the first test.</p>
  </div>
</section>

${ctaBand()}
`
});
