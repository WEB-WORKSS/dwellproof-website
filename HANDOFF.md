# Dwellproof: handoff notes

What was built, what it rests on, and what to confirm before the site goes live. Written 20 December 2026.

## Facts to fill in

All in `src/config.json`; the site leaves anything blank off rather than inventing it.

| Field | Status |
|---|---|
| **Team** | Saad Sholagberu, **CEO** (as you gave it on 21 Dec 2026, not "Founder"). Shown on the home page, About (`#team`) and the footer ("Led by Saad Sholagberu, CEO."); the structured data lists Saad Sholagberu as an employee with the job title CEO, not as a founder. Add a LinkedIn URL, photo or short bio in `src/config.json` if wanted. |
| Legal name, registration country | Blank. Terms has no governing-law clause until the country is set. |
| Address | Blank. |
| Company LinkedIn | Blank. The concept lists a LinkedIn page that could not be verified. |
| Form endpoint | Blank, so the contact form opens a pre-filled email to `saad@dwellproof.site`. `infra/contact-form/` has an optional Lambda + SES handler. |

## Name and domain

| Item | Status |
|---|---|
| **Domain** | `dwellproof.site`. It was **available** on 20 Dec 2026 at US$1.98 for the first year, and is **not** in your Spaceship account. Nothing was bought. `dwellproof.top` (US$1.60) and `getdwellproof.site` were also available. If you choose another, change `domain` and `email` in `src/config.json` and rebuild. |
| **Business email** | `saad@dwellproof.site`, chosen by you on 21 Dec 2026. It only works once `dwellproof.site` is registered and a mailbox or forwarding is set up on it. |
| Name conflict | The concept's check found no company called Dwellproof; the nearest names were DwellWatch and Dwell Ledger. Run a web and CAC name search before registering the company. |

## Positioning choices made on the site

- **Not a law firm, not a regulator.** Every page that describes disputes says Dwellproof drafts and the customer sends, and that it is not connected to NPERA, the NPA, any shipping line or any terminal.
- **Rules count, AI reads.** As in the concept, fixed rules calculate days and money; the language model reads, matches, explains and drafts.
- **No named competitors.** The comparison table compares ways of working (files and spreadsheets, freight or accounting software, recovery agents on commission). The concept's competitor research (Sellexio, Nohena, Musskart, PortClaim AI) isn't on the site.
- **The legal question is stated.** Whether preparing or filing claims for clients needs a legal or agency authorisation is named as open on How it works, Technology, Security and Pricing.

## Industry facts: used and not used

Checked on 20 December 2026.

**Used:**

| Fact | Source | Note |
|---|---|---|
| Cargo dwell time at Nigerian ports is 10–18 days, against 3–5 at leading international ports. | BusinessDay, 26 Nov 2026, quoting the Minister of Marine and Blue Economy | Opened and read. |
| Customs agents estimate demurrage at ₦63,000 per container per day. | BusinessDay, 26 Nov 2026 | An estimate quoted in the article, labelled as such on the site. |
| Port inefficiency costs up to $4bn a year; a ₦1.45trn Lagos ports rebuild has started. | BusinessDay, 26 Nov 2026 | The ministry's figure. |
| Apapa and Tin Can Island handle more than 68% of container trade. | BusinessDay, 26 Nov 2026, citing the NBS | |
| NPERA recorded 63 complaints in Q3 2026 and resolved 34; 8 were about arbitrary charges and 4 about container deposit refunds. | Shipping Position, 12 Oct 2026 | Opened and read. |
| The NPERA Act received assent on 19 June 2026; providers must file tariffs and publish fees; non-conforming charges are prohibited; complaint procedures are in s.42. | ǼLEX, 24 Sep 2026 | A **law firm's commentary**, not the Act. The site says so. Check section numbers against the Act's text before relying on them. |

**Left out:**

- **The concept's "7 to 10 days" for Lomé and Tema**: the BusinessDay article says those ports are lower but gives no figure, so no number is used.
- **The money "saved" by NPERA in Q3**: the Shipping Position headline (₦377m) and body (₦38.1m plus $255,000) don't agree, so neither is used.
- **BusinessDay, 16 Nov 2026 (₦1.3trn article)**: paywalled, not used.

## Prices

None set. The pricing page shows:
- a subscription by active container files, for clearing agents and forwarders;
- the same for importers;
- an optional recovery share, marked Roadmap and "may not be offered", because it may raise legal questions;
- pilot partners.

All are marked "Not set". The concept calls the model untested; the first test is reviewing 20 past invoices with three clearing agents.

## AWS

Eleven services, all marked **Proposed**. The first six come from the concept: Textract, Bedrock, S3, Lambda, DynamoDB and API Gateway. To complete the picture I added EventBridge Scheduler (reminders), SES (inbound documents and reminders to the customer's own team only), Cognito, KMS, and CloudWatch with CloudTrail. The AWS Region is not chosen.

## Open risks the site names

These all come from the concept:
- An established platform could deepen its Nigerian coverage.
- Whether current tariffs and contract free days can be collected reliably.
- Whether agents capture evidence early enough.
- Incentives: agents often pass charges on to clients.
- Whether preparing or filing claims needs legal or agency authorisation.
- The Nigeria Data Protection Act 2023.

## What the demo contains

**Setting:** a fictional licensed clearing agent, Harbourline Clearing & Forwarding (Apapa, Lagos), with eight containers for three fictional importers, two fictional shipping lines (Atlantic Bay Line, with a filed tariff; Gulfstar Shipping, with a free-time letter) and a fictional terminal (Westquay). Today in the demo is 18 Dec 2026. Days are counted including the first and last day; this is the demo's own sample rule, and real tariffs may count differently.

**Starting state:** ₦2,490,000 billed on nine invoices; ₦447,000 questioned on five; ₦208,000 can't be checked yet (C06's gate-out slip is missing); ₦6,600,000 of deposits outstanding, two overdue at the 21-day setting.

| Invoice | Finding | Difference |
|---|---|---|
| B03 (C02, demurrage) | Billed to 22 Nov; gate-out slip says 19 Nov | ₦135,000 |
| B04 (C03, demurrage) | 7 free days applied; the letter gives 10 | ₦156,000 |
| B05 (C04, demurrage) | Rate ₦58,000; terms say ₦52,000 | ₦18,000 |
| B07 (C05, storage) | 6 × ₦18,000 is ₦108,000, not ₦126,000 | ₦18,000 |
| B08 (C05, detention) | Billed to 4 Dec; return slip says 30 Nov | ₦120,000 |
| B09 (C06, demurrage) | Gate-out slip missing. Adding the sample slip (23 Nov) shows ₦104,000 more than the documents support | ₦104,000 |

C07 and C08 are still in port: C07's line free time ends on the demo's "today", and terminal storage is already running on both.

**Tested in the browser on 20 Dec 2026, all passing:**
- adding findings to dispute packs and accepting one with a reason;
- adding C06's missing gate-out slip, which turns it into a ₦104,000 finding;
- moving packs through sent, replied and credited, and drafting a complaint to NPERA;
- changing the deposit chase setting and drafting a refund request;
- totals after each step (credited ₦255,000; still questioned ₦174,000);
- state kept after a reload, and reset.

On every page and demo view, at phone and desktop width, nothing runs off the side and each page has exactly one main heading. `/contact/?plan=importer` preselects the right option.
