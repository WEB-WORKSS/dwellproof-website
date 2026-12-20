// Published facts used on the site. Each was checked on 20 Dec 2026 against the linked page.
// They describe Nigeria's ports and their regulation, not Dwellproof's results.

export const URLS = {
  bd: 'https://businessday.ng/maritime/article/nigeria-starts-n1-45trn-lagos-ports-rebuild-to-cut-4bn-loss/',
  sp: 'https://shippingposition.com.ng/npera-saves-stakeholders-over-n377m-resolves-34-complaints-in-q3-2026/',
  aelex: 'https://aelex.com/the-nigerian-ports-economic-regulatory-agency-act-2026/'
};

export const STATS = [
  { figure: '10–18 days', text: 'cargo dwell time at Nigerian ports, against three to five days at leading international ports, according to the Minister of Marine and Blue Economy.', source: 'BusinessDay, 26 Nov 2026', url: URLS.bd },
  { figure: '₦63,000', text: 'per container per day: what customs agents estimate demurrage costs once free time runs out.', source: 'BusinessDay, 26 Nov 2026', url: URLS.bd },
  { figure: '68%+', text: 'of Nigeria\'s container trade goes through two Lagos terminals, Apapa and Tin Can Island, according to the National Bureau of Statistics.', source: 'BusinessDay, 26 Nov 2026', url: URLS.bd }
];

export const SIGNALS = [
  { title: 'A new regulator for port charges', text: 'The Nigerian Ports Economic Regulatory Agency Act received presidential assent on 19 June 2026. According to a law firm\'s summary, providers must file their tariffs with NPERA and publish their fees, and charges that do not conform are prohibited.', source: 'ǼLEX, 24 Sep 2026', url: URLS.aelex },
  { title: 'Complaints are being filed', text: 'NPERA recorded 63 complaints in July to September 2026 and resolved 34. They included 8 about arbitrary charges and 4 about container deposit refunds.', source: 'Shipping Position, 12 Oct 2026', url: URLS.sp },
  { title: 'Delay is expensive', text: 'The ministry says port inefficiency costs Nigeria up to $4bn a year, and a ₦1.45 trillion rebuild of the Lagos ports has started.', source: 'BusinessDay, 26 Nov 2026', url: URLS.bd },
  { title: 'A complaint needs evidence', text: 'The Act sets out how complaints are made and investigated (section 42 in the law firm\'s summary). A complaint is stronger with dated documents, the tariff that applied and a record of what was asked and when.', source: 'ǼLEX, 24 Sep 2026', url: URLS.aelex }
];

export const LIMIT_NOTE = 'Dwellproof checks charges and keeps the record. It is not a law firm or a regulator, it does not act as anyone\'s legal representative, and it is not connected to NPERA, the Nigerian Ports Authority, any shipping line or any terminal. It drafts letters; you decide what to send, dispute or pay.';

export const SOURCE_NOTE = 'These sources are news reports and a law firm\'s commentary, published between September and November 2026, about Nigerian ports in general. The Act\'s own text should be checked before relying on any section number. None of this is a result achieved by Dwellproof, which has no customers yet.';
