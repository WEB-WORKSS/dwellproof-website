import { icon, esc } from '../lib.mjs';

export default (c) => ({
  path: '/demo/',
  title: 'Live demo on sample container files',
  crumb: 'Live demo',
  description: `Try ${c.name} in your browser on sample data: a fictional Apapa clearing agent with eight containers and nine port invoices. Check each charge, add a missing gate slip, dispute what is wrong, watch free time and chase container deposits.`,
  styles: '<link rel="stylesheet" href="/assets/css/demo.css">',
  scripts: '<script type="module" src="/assets/js/demo.js"></script>',
  body: `
<section class="page-hero demo-hero">
  <div class="container">
    <span class="label">Live demo</span>
    <h1>Check eight container files. <em>On sample data.</em></h1>
    <p class="lede">A fictional clearing agent in Apapa handles eight containers for three fictional importers, with nine invoices from two fictional shipping lines and a fictional terminal. Open each container to see its timeline, documents and charges; dispute what the documents don't support or accept it with a reason; add a missing gate slip; watch free time; chase deposits; and see the dispute letters drafted.</p>
  </div>
</section>

<section class="demo-section">
  <div class="container">
    <div class="demo-note" role="note">${icon('info')}<p><b>Demo · Sample data.</b> The clearing agent, importers, shipping lines, terminal, container and bill numbers, dates, tariffs, free days, rates, invoices and deposits are all fictional; Apapa is used only for setting. The checks are ${esc(c.name)}'s own rules on sample data, with days counted including the first and last day; real tariffs and contracts may count differently. Today in the demo is 18 December 2026. No document is read, no AI runs, and nothing is sent to any shipping line, terminal or regulator. ${esc(c.name)} is itself in development and is not legal advice. Your changes are saved only in this browser until you reset.</p></div>
    <div class="demo-app" id="demo-app" aria-live="polite">
      <noscript><div class="card"><h2>The demo needs JavaScript</h2><p>Turn on JavaScript to run it, or read <a href="/how-it-works/">how ${esc(c.name)} works</a>.</p></div></noscript>
    </div>
  </div>
</section>

<section class="section-tight">
  <div class="container">
    <div class="cta">
      <div><h2>Try it on your own containers?</h2><p>We're looking for clearing agents and importers in Lagos for our first pilots.</p></div>
      <div class="btn-row"><a class="btn btn-accent" href="/contact/?plan=files">Join the pilot ${icon('arrow')}</a><a class="btn btn-ghost-dark" href="/contact/?plan=pilot">Become a pilot partner</a></div>
    </div>
  </div>
</section>
`
});
