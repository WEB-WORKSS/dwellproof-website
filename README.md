# Dwellproof website

A static multi-page site, plus an in-browser demo that runs on a fictional clearing agent, fictional shipping lines and terminal, and fictional containers. There is no framework and there are no dependencies. The build needs Node 18 or later.

```
npm run build     # writes dist/ and runs QA checks (links, anchors, one h1 per page, no placeholder text)
npm run preview   # serves dist/ at http://localhost:4340 with clean URLs and the 404 page
```

## Where things live

| Path | What |
|---|---|
| `src/config.json` | **All company facts**: name, domain, email, founders, legal name, address and form endpoint. Blank fields are left off the site; nothing is filled in for them. A founder added here appears on the home page, the About page, the footer and the structured data. |
| `src/pages/*.mjs` | One file per route. The published figures and their sources are in `src/pages/shared.mjs`. |
| `src/lib.mjs` | The layout (head, SEO, JSON-LD, header, footer), icons, logo and product visuals. |
| `src/assets/js/model.js` | The fictional agent, two shipping lines and a terminal with sample terms, eight containers, nine invoices, and the checks: billed period against the documents, free days, rate and arithmetic; plus free-time deadlines, deposits and the draft letters. No document is read and no AI runs: everything is pre-set. |
| `src/assets/js/demo.js` | The `/demo` app, with three views:<ul><li>container files (`#/files`, and `#/file/C01` to `C08`)</li><li>deadlines and deposits (`#/deadlines`)</li><li>dispute packs and activity (`#/claims`)</li></ul>State is kept in `localStorage` under `dwellproof-demo-v1`. |
| `src/assets/css/` | `site.css` (the design system) and `demo.css`. |
| `infra/contact-form/` | An optional AWS Lambda + Amazon SES handler for the contact form. |
| `tools/og.html` | The source for `og-image.png` (1200×630). |

## Routes

| Route | Anchors or parameters |
|---|---|
| `/` | `#team` |
| `/product/` | `#invoice-check`, `#evidence-vault`, `#deadline-alerts`, `#deposit-tracker`, `#dispute-pack` |
| `/how-it-works/` | |
| `/solutions/` | `#clearing-agents`, `#freight-forwarders`, `#manufacturers`, `#distributors` |
| `/technology/` | |
| `/security/` | |
| `/pricing/` | |
| `/about/` | `#team` |
| `/demo/` | `#/files`, `#/file/C01`…`C08`, `#/deadlines`, `#/claims` |
| `/contact/` | `?plan=files`, `importer`, `pilot` or `other` preselects "Interested in" |
| `/privacy/`, `/terms/` | |
| `/404.html` | Branded not-found page |

## The demo's numbers

- Today in the demo is 18 December 2026. Days are counted including the first and last day.
- At the start: ₦2,490,000 billed on nine invoices; ₦447,000 questioned on five; ₦208,000 can't be checked yet; ₦6,600,000 of container deposits outstanding.
- The tariffs, free days and rates are samples, not any real line's or terminal's. The checks are Dwellproof's own rules, and the site says so.

## Rebuilding the share image

Edit `tools/og.html`, then render it with Edge or Chrome in headless mode:

```
msedge --headless=new --disable-gpu --hide-scrollbars --window-size=1200,630 --virtual-time-budget=6000 --screenshot=src/assets/img/og-image.png file:///<full path>/tools/og.html
```

The figures on the card match the demo's starting state; update both together.

## Deploying

`vercel.json` is set up for Vercel (`node build.mjs`, output `dist/`, trailing slashes). Any static host works: upload `dist/` and serve `404.html` for missing pages.
