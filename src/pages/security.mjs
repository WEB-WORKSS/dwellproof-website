import { icon, esc, badge, ctaBand } from '../lib.mjs';

export default (c) => ({
  path: '/security/',
  title: 'Security, data and honest limits',
  crumb: 'Security',
  description: `How ${c.name} is designed to keep each customer's container documents, clients and amounts private, show the basis of every finding, leave every dispute and payment decision with people, and never act as anyone's legal representative, with an honest list of what isn't settled yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Security &amp; data</span>
    <h1>Your files stay yours. <em>Every finding shows its proof.</em></h1>
    <p class="lede">Clearing agents and importers will trust ${esc(c.name)} with their clients, their shipments and the documents behind every charge. These are the rules it is being designed around. The product is in development, so this page also says plainly what isn't built or settled yet.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Principles</span><h2>Six commitments.</h2><p class="lede">These are design commitments for the product being built, not claims about a running service.</p></div>
    <div class="grid g-2">
      <div class="card"><div class="ico">${icon('lock')}</div><h3>Private to your company</h3><p>Documents, clients, containers, amounts and decisions are visible only to the people you invite.</p></div>
      <div class="card"><div class="ico c">${icon('ban')}</div><h3>Never shared or used for training</h3><p>Your data is not shared with shipping lines, terminals, other agents or other customers, not sold, and not used to train AI models.</p></div>
      <div class="card"><div class="ico">${icon('doc')}</div><h3>Every finding names its proof</h3><p>Each finding shows what the invoice says, what it was compared with, and which document or term that came from.</p></div>
      <div class="card"><div class="ico c">${icon('user')}</div><h3>People decide and send</h3><p>${esc(c.name)} never disputes, accepts, pays or sends anything on its own. A named person on your team does, and the reason is recorded.</p></div>
      <div class="card"><div class="ico">${icon('alert')}</div><h3>Not legal advice, and says so</h3><p>${esc(c.name)} checks charges against your documents and terms. It is not a law firm and does not represent you or your client in a dispute.</p></div>
      <div class="card"><div class="ico c">${icon('scale')}</div><h3>Says when it isn't sure</h3><p>When a document can't be read clearly or a date is missing, ${esc(c.name)} says so and asks a person to check. It never fills in a date, rate or container number.</p></div>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container ai-grid">
    <div>
      <span class="label">The AI</span>
      <h2>What the AI is allowed to do.</h2>
      <p class="lede">We plan to use Amazon Textract to read documents, and Amazon Bedrock to match them to containers, explain findings and draft letters. Their jobs are narrow.</p>
    </div>
    <div class="dd">
      <div class="card"><h3>${icon('check')}Allowed</h3><ul><li>Read slips, invoices and letters, including photos.</li><li>Match each document to its container.</li><li>Explain findings in plain words.</li><li>Draft letters for your review.</li></ul></div>
      <div class="card"><h3>${icon('ban')}Not allowed</h3><ul><li>Count days or money: fixed rules do.</li><li>Fill in a value that isn't on the document.</li><li>Decide to dispute, accept or pay.</li><li>Contact a line, terminal or regulator for you.</li></ul></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Data handling</span><h2>How data will be handled.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Planned data handling</caption>
        <thead><tr><th scope="col">Data</th><th scope="col">Why it's needed</th><th scope="col">Plan</th></tr></thead>
        <tbody>
          <tr><th scope="row">Names and emails of the people who use it</th><td>Sign-in, and recording who made each decision</td><td>Used only to run the service; reviewed under the Nigeria Data Protection Act 2023 before any pilot</td></tr>
          <tr><th scope="row">Port documents and invoices, as received</th><td>Building timelines and checking charges</td><td>Stored as received, encrypted; private to the customer</td></tr>
          <tr><th scope="row">Client names and shipment details</th><td>Matching documents and reporting to clients</td><td>Private to the customer; only what the documents already contain</td></tr>
          <tr><th scope="row">Tariffs and free-time letters</th><td>The terms each check uses</td><td>Private to the customer</td></tr>
          <tr><th scope="row">Findings, decisions, drafts and the activity log</th><td>Disputes, deposits and audits</td><td>Private to the customer and anyone it invites</td></tr>
        </tbody>
      </table>
    </div>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Honest status</span><h2>What isn't built or settled yet.</h2></div>
    <ul class="list-check">
      <li>${icon('clock')}<span><b>The product itself.</b> All features are ${badge('dev')}. ${esc(c.name)} has no customers and has not checked a real invoice; only this website and the in-browser demo exist today.</span></li>
      <li>${icon('clock')}<span><b>Reading accuracy.</b> How often slips and invoices, especially phone photos, are read correctly hasn't been measured.</span></li>
      <li>${icon('clock')}<span><b>Authorisation.</b> Whether preparing or filing claims on a client's behalf needs a legal or agency authorisation still has to be reviewed with advisers.</span></li>
      <li>${icon('clock')}<span><b>Data protection.</b> Obligations under the Nigeria Data Protection Act 2023, and how long documents should be kept, still have to be reviewed with advisers.</span></li>
      <li>${icon('clock')}<span><b>Liability.</b> Terms must make clear that dispute and payment decisions stay with the customer. They have to be reviewed by lawyers before any pilot.</span></li>
      <li>${icon('clock')}<span><b>Hosting and certifications.</b> The AWS Region isn't chosen, and ${esc(c.name)} holds no security certifications today.</span></li>
    </ul>
  </div>
</section>

${ctaBand('Questions about your data?', `Email ${esc(c.email)}. We'd rather answer hard questions now than after launch.`)}
`
});
