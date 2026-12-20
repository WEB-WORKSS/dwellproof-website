import { icon, esc, ctaBand, heroCard, chargeVisual, deadlineVisual, depositVisual } from '../lib.mjs';
import { URLS } from './shared.mjs';

const seg = (c, id, ic, name, who, problem, how, benefit, visual, cta) => `
<article class="seg" id="${id}">
  <div>
    <div class="ico">${icon(ic)}</div>
    <h2 style="font-size:clamp(1.8rem,3vw,2.4rem)">${name}</h2>
    <dl>
      <div><dt>Who they are</dt><dd>${who}</dd></div>
      <div><dt>The problem</dt><dd>${problem}</dd></div>
      <div><dt>How they'd use ${esc(c.name)}</dt><dd>${how}</dd></div>
      <div><dt>The benefit</dt><dd>${benefit}</dd></div>
    </dl>
    <p class="mt-2 mb-0">${cta}</p>
  </div>
  <div class="reveal">${visual}</div>
</article>`;

const bd = `(<a class="text-link" href="${URLS.bd}" rel="noopener" target="_blank">BusinessDay, Nov 2026</a>)`;

export default (c) => ({
  path: '/solutions/',
  title: 'Who it\'s for: clearing agents, freight forwarders, manufacturers and distributors',
  crumb: 'Who it\'s for',
  description: `${c.name} is for Nigerian licensed clearing agents and freight forwarders first, and then for import-heavy manufacturers and distributors that pay port charges on their own containers.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Who it's for</span>
    <h1>For everyone who <em>pays for time in port.</em></h1>
    <p class="lede">${esc(c.name)} starts with the people who handle the paperwork for each container in Lagos, where Apapa and Tin Can Island carry more than 68% of Nigeria's container trade ${bd}. Jump to: <a class="text-link" href="#clearing-agents">clearing agents</a>, <a class="text-link" href="#freight-forwarders">freight forwarders</a>, <a class="text-link" href="#manufacturers">manufacturers</a>, <a class="text-link" href="#distributors">distributors</a>.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    ${seg(c, 'clearing-agents', 'folder', 'Clearing agents',
      'Licensed customs agents who clear containers for several importers and handle the shipping line and terminal paperwork for each.',
      'Dozens of containers at once, each with its own slips and invoices. Charges are often paid and passed on to the client without being checked, and deposit refunds are chased from memory.',
      'File every slip by container as it arrives, check each invoice before paying it, and send clients a clear record of what was disputed and recovered.',
      'Fewer wrong charges passed on to clients, deposits refunded sooner, and a service clients can see.',
      heroCard(), `<a class="arrow-link" href="/contact/?plan=files">Check your container files</a>`)}
    ${seg(c, 'freight-forwarders', 'truck', 'Freight forwarders',
      'Forwarders who arrange shipping, clearing and haulage end to end, often with their own trucks or haulage partners.',
      'Free time runs out while trucks are booked and goods wait at the terminal. Detention keeps running until the empty container is back.',
      'Free-time alerts for every container in port, and detention checked against the empty return slip.',
      'Containers moved before charges start, and detention invoices that match the return date.',
      deadlineVisual(), `<a class="arrow-link" href="/contact/?plan=files">Watch your free time</a>`)}
    ${seg(c, 'manufacturers', 'factory', 'Manufacturers',
      'Manufacturers that import raw materials, spare parts or packaging and pay port charges on their own containers.',
      `Every day in port adds cost, and customs agents put demurrage at about ₦63,000 per container per day ${bd}. Each charge is passed through without the evidence to question it.`,
      'Your clearing agent\'s files, or your own, checked the same way, with a monthly view of what was billed, questioned and recovered.',
      'Lower landed costs, and a record to hold your agent and the shipping lines to.',
      chargeVisual('B08'), `<a class="arrow-link" href="/contact/?plan=importer">Check your port charges</a>`)}
    ${seg(c, 'distributors', 'store', 'Distributors',
      'Importers and distributors of food, building materials and consumer goods bringing in many containers a year.',
      'Large sums sit in container deposits for weeks after the empties are returned, and refund requests get lost.',
      'Every deposit tracked from return to refund, with a drafted request as soon as one is overdue.',
      'Cash back sooner, and a list of what is owed by each shipping line.',
      depositVisual(), `<a class="arrow-link" href="/contact/?plan=importer">Track your deposits</a>`)}
  </div>
</section>

<section class="section section-white">
  <div class="container narrow">
    <div class="notice neutral">${icon('info')}<p class="mb-0">The figures on this page describe Nigerian ports in general, not results from ${esc(c.name)}, which has no customers yet. The visuals use a fictional clearing agent, importers, shipping lines and containers. ${esc(c.name)} is not a law firm and does not act for anyone in a dispute.</p></div>
  </div>
</section>

${ctaBand()}
`
});
