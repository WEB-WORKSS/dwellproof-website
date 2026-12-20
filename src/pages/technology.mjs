import { icon, esc, badge, ctaBand } from '../lib.mjs';

// [service, purpose]
const SERVICES = [
  ['Amazon Textract', 'Extracts text, tables, dates and container numbers from slips, invoices and letters, including phone photos.'],
  ['Amazon Bedrock', 'Classifies documents, matches them to containers, explains each finding and drafts letters. It does not count days or money.'],
  ['Amazon S3', 'Stores the original documents, unchanged, as evidence.'],
  ['AWS Lambda', 'Runs the fixed rules that count days and amounts, and builds each container\'s timeline.'],
  ['Amazon DynamoDB', 'Holds containers, events, charges, findings, deposits, disputes and the activity log.'],
  ['Amazon API Gateway', 'Secure API for the web app and phone uploads.'],
  ['Amazon EventBridge Scheduler', 'Triggers free-time and deposit reminders on the right day.'],
  ['Amazon SES', 'Receives documents forwarded to each customer\'s intake address, and sends reminders to the customer\'s own team. Nothing is sent to shipping lines or terminals.'],
  ['Amazon Cognito', 'Sign-in for each customer\'s team, with each customer\'s data kept separate.'],
  ['AWS KMS', 'Manages the keys that encrypt stored documents and records.'],
  ['Amazon CloudWatch + AWS CloudTrail', 'Monitoring and alarms for the service, and a record of administrative actions.']
];
const FROM_CONCEPT = 6;

export default (c) => ({
  path: '/technology/',
  title: 'Technology: proposed architecture on AWS',
  crumb: 'Technology',
  description: `The architecture ${c.name} proposes to build on AWS: Amazon Textract to read port documents, Amazon Bedrock to match and explain, AWS Lambda for the fixed rules that count days and money, and S3, DynamoDB and API Gateway behind the web app. Nothing is deployed yet.`,
  body: `
<section class="page-hero">
  <div class="container">
    <span class="label">Technology</span>
    <h1>A proposed architecture <em>for proving every charge.</em></h1>
    <p class="lede">${esc(c.name)} is in development. This is the architecture we plan to build on AWS. Every service below is proposed: none is deployed or tested yet, and we'll update this page as that changes.</p>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Status</span><h2>Where each piece stands.</h2></div>
    <div class="grid g-3">
      <div class="card"><h3>Deployed and tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Configured, not yet tested</h3><p class="muted mb-0">None yet.</p></div>
      <div class="card"><h3>Proposed</h3><p class="muted mb-0">All ${SERVICES.length} services listed on this page.</p></div>
    </div>
    <p class="table-note">This public website is a static site and does not run on the architecture below. The demo runs entirely in your browser: no document is read, no AI runs, and nothing is uploaded or sent.</p>
  </div>
</section>

<section class="section section-white">
  <div class="container">
    <div class="head"><span class="label">Architecture</span><h2>How a charge would be checked.</h2></div>
    <figure class="arch">
      <svg viewBox="0 0 980 500" role="img" aria-labelledby="arch-t arch-d" font-family="Public Sans, sans-serif">
        <title id="arch-t">Proposed ${esc(c.name)} architecture on AWS</title>
        <desc id="arch-d">Field staff and the office forward documents by email through Amazon SES or upload them from a phone, and the team uses the web app through Amazon API Gateway, signing in through Amazon Cognito. AWS Lambda builds each container's timeline and applies fixed rules using the tariffs and free-time letters the customer provides. Lambda uses Amazon Textract to read documents and Amazon Bedrock to match them to containers, explain findings and draft letters. Originals are stored in Amazon S3, encrypted with AWS KMS, and containers, events, charges, deposits and disputes are kept in Amazon DynamoDB. Amazon EventBridge Scheduler triggers free-time and deposit reminders. CloudWatch and CloudTrail provide monitoring and audit. Sending letters to shipping lines, terminals or the regulator is done by the customer, outside the system.</desc>
        <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="#566870"/></marker></defs>
        <g fill="#fff" stroke="#bccac7" stroke-width="1.5">
          <rect x="20" y="40" width="160" height="66" rx="10"/><rect x="20" y="150" width="160" height="66" rx="10"/><rect x="20" y="300" width="160" height="66" rx="10" fill="#dcedf0"/>
          <rect x="220" y="95" width="170" height="66" rx="10"/><rect x="220" y="230" width="170" height="66" rx="10"/>
          <rect x="425" y="146" width="170" height="80" rx="10"/>
          <rect x="640" y="30" width="320" height="62" rx="10"/><rect x="640" y="122" width="320" height="62" rx="10"/><rect x="640" y="214" width="320" height="62" rx="10"/><rect x="640" y="306" width="320" height="62" rx="10"/>
          <rect x="425" y="420" width="535" height="52" rx="10"/>
          <rect x="220" y="330" width="170" height="66" rx="10" fill="#fbefcf"/>
        </g>
        <g font-size="14" font-weight="700" fill="#0a262d">
          <text x="100" y="70" text-anchor="middle">Field staff &amp; office</text><text x="100" y="180" text-anchor="middle">Agent's team</text><text x="100" y="330" text-anchor="middle">Tariffs &amp; letters</text>
          <text x="305" y="125" text-anchor="middle">Amazon SES</text><text x="305" y="260" text-anchor="middle">API Gateway</text>
          <text x="510" y="176" text-anchor="middle">AWS Lambda</text><text x="510" y="198" text-anchor="middle">fixed rules</text>
          <text x="800" y="58" text-anchor="middle">Amazon Textract</text>
          <text x="800" y="150" text-anchor="middle">Amazon Bedrock</text>
          <text x="800" y="242" text-anchor="middle">Amazon S3 + AWS KMS</text>
          <text x="800" y="334" text-anchor="middle">Amazon DynamoDB</text>
          <text x="305" y="360" text-anchor="middle">EventBridge Scheduler</text>
          <text x="692" y="451" text-anchor="middle">Cognito · CloudWatch · CloudTrail: sign-in, monitoring, audit</text>
        </g>
        <g font-size="12" fill="#566870">
          <text x="100" y="90" text-anchor="middle">slips, invoices, photos</text>
          <text x="100" y="200" text-anchor="middle">web app, phone</text>
          <text x="100" y="350" text-anchor="middle">provided by the customer</text>
          <text x="305" y="145" text-anchor="middle">intake address</text>
          <text x="305" y="280" text-anchor="middle">app, uploads</text>
          <text x="305" y="380" text-anchor="middle">free-time, deposit reminders</text>
          <text x="510" y="216" text-anchor="middle">days · amounts · timeline</text>
          <text x="800" y="78" text-anchor="middle">dates, container numbers, amounts</text>
          <text x="800" y="170" text-anchor="middle">matching, explanations, drafts</text>
          <text x="800" y="262" text-anchor="middle">original documents</text>
          <text x="800" y="354" text-anchor="middle">containers, charges, deposits, log</text>
        </g>
        <g stroke="#566870" stroke-width="1.6" fill="none" marker-end="url(#ah)">
          <path d="M180 73 C200 73 200 122 218 122"/>
          <path d="M180 183 C200 183 200 258 218 258"/>
          <path d="M180 333 C200 333 200 300 230 298"/>
          <path d="M390 128 C408 128 405 172 423 172"/>
          <path d="M390 262 C408 262 405 204 423 204"/>
          <path d="M390 362 C420 362 440 280 460 228"/>
          <path d="M595 166 C618 166 618 61 638 61"/><path d="M595 178 C620 178 620 153 638 153"/><path d="M595 194 C620 194 620 245 638 245"/><path d="M595 210 C618 210 618 337 638 337"/>
        </g>
        <g fill="#0e5e6f" font-size="11" font-weight="700"><text x="20" y="492">All services: Proposed · Teal: provided by the customer · Yellow: scheduled reminders · Region to be confirmed</text></g>
      </svg>
    </figure>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Services</span><h2>What each service is for.</h2></div>
    <div class="table-wrap">
      <table>
        <caption class="sr-only">Proposed AWS services and their purpose</caption>
        <thead><tr><th scope="col">Service</th><th scope="col">Purpose in ${esc(c.name)}</th><th scope="col">Status</th></tr></thead>
        <tbody>${SERVICES.map(([s, p]) => `<tr><th scope="row">${esc(s)}</th><td>${esc(p)}</td><td>${badge('proposed')}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    <p class="table-note">The first ${FROM_CONCEPT} services are the core of the plan. The rest cover reminders, email intake, sign-in, encryption and monitoring. There is no connection to any shipping line, terminal, the Nigerian Ports Authority or NPERA today, and none is planned for sending: letters are drafted for the customer to send.</p>
  </div>
</section>

<section class="section on-dark">
  <div class="container">
    <div class="head"><span class="label">Design choices</span><h2>Why it's shaped this way.</h2></div>
    <div class="grid g-3">
      <div class="card reveal"><div class="ico">${icon('scale')}</div><h3>Rules count, AI reads</h3><p>Days and money are calculated by fixed rules from the dates on the documents and the terms on file. AI reads documents and writes explanations and drafts; it doesn't calculate what is owed.</p></div>
      <div class="card reveal"><div class="ico">${icon('doc')}</div><h3>Every date keeps its source</h3><p>Each date links back to the document it came from, so anyone, including a shipping line, can check it.</p></div>
      <div class="card reveal"><div class="ico">${icon('users')}</div><h3>People send, not software</h3><p>${esc(c.name)} drafts disputes, refund requests and complaints. A person reviews and sends each one.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="head"><span class="label">Open questions</span><h2>What we still have to prove.</h2></div>
    <div class="grid g-2">
      <div class="card"><h3>Reading accuracy</h3><p class="muted mb-0">Gate slips and return slips are often photographed in poor light. How reliably real ones can be read hasn't been measured; pilots will measure it, with every reading checkable against the original.</p></div>
      <div class="card"><h3>Current terms</h3><p class="muted mb-0">The checks need the tariff or free-time letter that applied to each container. Whether these can be collected reliably, from filed tariffs or from clients, is still to be tested.</p></div>
      <div class="card"><h3>Who may claim</h3><p class="muted mb-0">Whether preparing or filing claims for clients needs a legal or agency authorisation is being reviewed with advisers.</p></div>
      <div class="card"><h3>Hosting and data</h3><p class="muted mb-0">The AWS Region for customer data is not chosen yet, and the Nigeria Data Protection Act 2023 will be reviewed before pilots.</p></div>
    </div>
  </div>
</section>

${ctaBand('Build it with us', 'We are looking for clearing agents and importers in Lagos willing to compare our checks with their own on real port invoices.')}
`
});
