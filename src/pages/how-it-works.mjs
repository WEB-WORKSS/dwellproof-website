import { icon, esc, ctaBand, heroCard, chargeVisual, vaultVisual, depositVisual, packVisual } from '../lib.mjs';
import { LIMIT_NOTE } from './shared.mjs';

const step = (n, title, lead, items, visual) => `
<div class="flow-step">
  <span class="flow-num" aria-hidden="true">${n}</span>
  <div><h3>${title}</h3><p>${lead}</p><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>
  <div class="flow-visual reveal">${visual}</div>
</div>`;

export default (c) => ({
  path: '/how-it-works/',
  title: 'How it works: from the delivery order to the refund',
  crumb: 'How it works',
  description: `How ${c.name} will work: collect each container's documents and invoices, read the dates and amounts, check every charge with fixed rules, decide what to dispute, and follow the dispute and the deposit until the money comes back.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">How it works</span>
    <h1>Five steps <em>from the delivery order to the refund.</em></h1>
    <p class="lede">This is how a container will move through ${esc(c.name)}, from discharge to the last refund. Everything shown is in development; the visuals come from the demo, with a fictional clearing agent, shipping lines, terminal and containers.</p>
  </div>
</section>

<section class="section">
  <div class="container flow">
    ${step(1, 'Collect', 'Your team forwards documents and invoices to one address, uploads them, or photographs them at the port. Each is kept exactly as received.', ['Delivery orders, gate slips, return slips, invoices.', 'Tariffs and free-time letters too.', 'Originals kept unchanged as evidence.'], heroCard())}
    ${step(2, 'Read', 'Each document is read for its container number, bill of lading, dates and amounts, and filed in that container\'s timeline. Readings that aren\'t clear go to a person.', ['Every value linked to the original.', 'Nothing filled in that isn\'t there.', 'Gaps in the timeline shown at once.'], vaultVisual('C06'))}
    ${step(3, 'Check', 'Fixed rules, not the language model, count the days and the money: the billed period against the documents, the free days and rate against your terms, and the total against both.', ['Each finding names the document and the term.', 'The supported amount and the difference shown.', 'Charges without proof marked, not passed.'], chargeVisual('B03'))}
    ${step(4, 'Decide', 'A named person on your team adds each finding to a dispute, accepts it with a reason, or adds the missing document so it can be checked.', ['Nothing is disputed or accepted without a person.', 'Every reason is kept on the record.', 'Your client can see why.'], packVisual())}
    ${step(5, 'Recover', 'You send the drafted dispute pack and refund requests yourself. Dwellproof follows each one until it is credited or refunded, and drafts a complaint to the regulator if it isn\'t.', ['Status for every pack and deposit.', 'Reminders when replies are late.', 'The full history kept for each container.'], depositVisual())}
  </div>
</section>

<section class="section section-white">
  <div class="container split" style="align-items:start">
    <div>
      <span class="label">The hard parts</span>
      <h2>What the software can't settle.</h2>
      <p class="lede">${esc(c.name)} is designed around what it can and can't know, and says so.</p>
    </div>
    <ul class="list-check">
      <li>${icon('check')}<span><b>It isn't a lawyer or a regulator.</b> ${esc(LIMIT_NOTE)}</span></li>
      <li>${icon('check')}<span><b>The terms must be right.</b> A check is only as good as the tariff or free-time letter it uses. Getting current tariffs and contract terms reliably is one of the things the pilots will test.</span></li>
      <li>${icon('check')}<span><b>Evidence has to be captured early.</b> A gate-out slip is easy to get on the day and hard three weeks later. ${esc(c.name)} shows gaps as soon as they appear, but someone still has to get the slip.</span></li>
      <li>${icon('check')}<span><b>Who may claim is an open question.</b> Whether preparing or filing claims on a client's behalf needs a legal or agency authorisation is being reviewed with advisers. Until then, ${esc(c.name)} drafts and you send.</span></li>
      <li>${icon('check')}<span><b>Photos vary.</b> A creased gate slip photographed at dusk is harder to read than a PDF. Uncertain readings go to a person.</span></li>
    </ul>
  </div>
</section>

${ctaBand('See it for yourself', 'The demo has eight fictional containers: check the invoices, add a missing slip, dispute what is wrong, chase deposits and draft the letters.')}
`
});
