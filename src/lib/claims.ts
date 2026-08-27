export type Verdict =
  | "TRUE"
  | "MOSTLY TRUE"
  | "HALF TRUE"
  | "MISLEADING"
  | "MOSTLY FALSE"
  | "FALSE"
  | "OUTDATED"
  | "UNPROVEN"
  | "NOT VERIFIABLE"
  | "OPINION / NOT FACT-CHECKABLE";

export type Priority = "CRITICAL" | "IMPORTANT" | "MINOR";

export type Claim = {
  id: number;
  claim: string;
  priority: Priority;
  verdict: Verdict;
  evidence: string;
  correction?: string;
  sources: number[];
};

export const OVERALL_VERDICT = "MOSTLY RELIABLE" as const;

export const OVERALL_EXPLAIN =
  "The operating model is real: DISA is a Houston third-party administrator that orders tests, runs a local collection network, ships specimens to HHS-certified laboratories, and verifies non-negative results through Medical Review Officers. Scale figures (clients, Fortune 500 share, test volume, consortium size, the 25 percent eCCF claim) are DISA marketing, not audited filings, and DISA’s own pages disagree with each other. Two claims from the prior briefing do not survive: overnight shipping is undocumented, and Quest’s 10 million tests are Quest’s volume, not DISA’s.";

export const CLAIMS: Claim[] = [
  {
    id: 1,
    claim:
      "DISA Global Solutions is a third-party administrator: it orchestrates screening and does not itself run the mass-spectrometry analysis at HHS-certified laboratories.",
    priority: "CRITICAL",
    verdict: "MOSTLY TRUE",
    evidence:
      "DISA describes itself as a TPA and consumer reporting agency offering drug testing, background screening, occupational health, and DOT compliance. It documents lab partnerships with Quest Diagnostics and Labcorp. It also operates some collection sites, 30+ mobile units, software, and an MRO team, so it is not a pure pass-through. There is no evidence DISA operates an NLCP/HHS-certified analytical laboratory.",
    correction:
      "DISA owns the workflow, some collections, MRO review, and the client portal. Analytical chemistry for regulated tests is performed at HHS-certified labs such as Quest and Labcorp.",
    sources: [1, 13, 8, 14, 15, 17, 16, 2, 5],
  },
  {
    id: 2,
    claim: "DISA was founded in 1986 and is headquartered in Houston, Texas.",
    priority: "IMPORTANT",
    verdict: "TRUE",
    evidence:
      "DISA anniversary articles treat October 1986 as the founding (34 years in October 2020, 35 in October 2021). The careers page and about page say 1986 and place headquarters in Houston. Careers: 1,200 employees in the United States and Canada. LinkedIn’s “since 1987” conflicts and is weaker than DISA’s own anniversary math.",
    sources: [2, 13, 3, 4],
  },
  {
    id: 3,
    claim: "DISA serves 72,000+ clients worldwide.",
    priority: "CRITICAL",
    verdict: "TRUE",
    evidence:
      "Repeated on DISA’s homepage (“Trusted and Valued by 72,000+ Clients Worldwide”), careers (“72,000 clients”), high-volume hiring page, and 2025 Workday news. This is a first-party marketing figure. DISA is privately held, so the number is not independently audited. The government page still says “more than 40,000 customers,” which is stale relative to the current homepage.",
    correction:
      "DISA currently states 72,000+ clients. Treat as an unaudited company figure. Do not use 40,000 from the government page.",
    sources: [1, 6, 2, 9, 7],
  },
  {
    id: 4,
    claim: "30% of Fortune 500 companies use DISA.",
    priority: "CRITICAL",
    verdict: "MOSTLY TRUE",
    evidence:
      "Current DISA homepage, high-volume page, and 2025 Workday Gold announcement say 30% (or “nearly one-third”). The October 2021 35th-anniversary article and the still-live government page say 27%. A competitor comparison page has claimed 40%. No Fortune 500 list is published.",
    correction:
      "DISA currently claims 30% of the Fortune 500. Older DISA pages still say 27%. Unaudited, and DISA’s own pages are inconsistent.",
    sources: [1, 6, 3, 9, 7],
  },
  {
    id: 5,
    claim: "DISA performs 3 million drug tests a year.",
    priority: "CRITICAL",
    verdict: "TRUE",
    evidence:
      "DISA’s September 2025 article “Top Drug Testing Companies for Employers in 2026” states: “DISA performs 3 million drug tests annually for employers.” Distinct from (a) careers-page “more than 20 million results” to 72,000 clients, which is a broader product count, and (b) 3.3 million individuals in the 2024 data breach. Unaudited first-party figure.",
    correction:
      "DISA claims 3 million drug tests per year. Do not conflate with 20 million “results” or 3.3 million breach records.",
    sources: [2, 8, 34],
  },
  {
    id: 6,
    claim:
      "DISA’s collection network includes 1,900+ eCCF-capable sites and more than 6,000 in-network collection sites.",
    priority: "CRITICAL",
    verdict: "TRUE",
    evidence:
      "eCCF page: “more than 1,900 eCCF-capable collection facilities, and more than 95% of DISA’s DOT & Non-DOT customers have access to eCCF-capable facilities near them.” High-volume, government, and healthcare pages: “More than 6,000 Collection Sites In-Network.” Two different counts: eCCF-capable subset vs total in-network.",
    sources: [6, 19, 9, 25],
  },
  {
    id: 7,
    claim:
      "eCCF speeds the drug-testing process by about 25% versus paper chain of custody.",
    priority: "IMPORTANT",
    verdict: "MOSTLY TRUE",
    evidence:
      "DISA: “eCCFs speed up turnaround times by up to 25%.” DOT authorizes eCCF for collectors. No independent time-and-motion study was found. The accurate wording is DISA’s own: “up to 25%,” not a guaranteed 25%.",
    correction:
      "DISA reports up to 25% faster result turnaround with eCCF versus paper. That is a company claim, not an independent measurement.",
    sources: [19, 20],
  },
  {
    id: 8,
    claim:
      "Donors collect at a local clinic, a Quest or Labcorp patient service center, or a 24/7 mobile unit.",
    priority: "CRITICAL",
    verdict: "TRUE",
    evidence:
      "DISA’s in-network includes occupational clinics and, via documented partnerships, Quest and Labcorp workplace-testing networks. DISA also operates its own Texas service centers (Pasadena, Texas City, Nederland) with online check-in, plus more than 30 mobile collection units available 24/7/365, including docks, heliports, and offshore platforms.",
    sources: [14, 15, 21, 33, 26, 22],
  },
  {
    id: 9,
    claim:
      "The specimen is shipped overnight to a SAMHSA-certified national laboratory (Quest or Labcorp).",
    priority: "CRITICAL",
    verdict: "HALF TRUE",
    evidence:
      "DOT rules require U.S. laboratories used for DOT testing to be HHS-certified under the National Laboratory Certification Program (49 CFR § 40.81). SAMHSA publishes the certified list. DISA documents Quest and Labcorp as lab partners; both operate SAMHSA-certified workplace-toxicology labs. DISA’s MRO page says the collection site “will ship the specimen along with the lab’s copy of the CCF to the laboratory.” “Overnight” is not stated on DISA pages and is not a Part 40 requirement. Other HHS-certified labs could be used. Quest’s “approximately 10 million drug tests” is Quest’s network volume, not DISA’s.",
    correction:
      "The collector ships the sealed specimen under chain of custody to an HHS-certified laboratory. DISA’s documented lab partners are Quest Diagnostics and Labcorp. Speed of shipment is not specified.",
    sources: [14, 15, 17, 16, 23, 28, 29, 30],
  },
  {
    id: 10,
    claim: "DISA’s Medical Review Officers verify non-negative laboratory results.",
    priority: "CRITICAL",
    verdict: "TRUE",
    evidence:
      "DISA’s MRO page: negatives report automatically; non-negatives are reviewed by an MRO who interviews the donor for a legitimate medical explanation, then reports the verified result. DOT: an MRO is a licensed physician who receives lab results and evaluates medical explanations (49 CFR Part 40; ODAPC MRO page). DISA cites 1.4 million MRO verifications in 2017, an outdated figure still on the live page.",
    sources: [17, 18, 24, 28],
  },
  {
    id: 11,
    claim:
      "Verified results land in the DISA portal, an ATS/HRIS, or a contractor site-access system.",
    priority: "IMPORTANT",
    verdict: "MOSTLY TRUE",
    evidence:
      "DISA markets a client portal, ATS/HRIS integrations, and was named a Workday Gold screening partner in September 2025. The contractor consortium tracks compliance status for participating owner sites. Exact destination depends on the employer’s configuration.",
    sources: [1, 10, 7],
  },
  {
    id: 12,
    claim:
      "The DISA Contractors Consortium includes 20,000+ participating companies.",
    priority: "IMPORTANT",
    verdict: "OUTDATED",
    evidence:
      "The DCC product page still says “more than 20,000 participating contractor companies.” The current consortium landing page states 25,000+ participating companies, 420+ participating owners, 6+ million participating workers, 178,600 redundant tests avoided in 2025, and $21.9 million saved in 2025. DISA also administers NASAP and NABSC as a qualified/certified consortium TPA.",
    correction:
      "Use DISA’s current consortium figures: 25,000+ companies, 420+ owners, 6+ million workers. Note that a sibling DISA page still says 20,000+.",
    sources: [10, 32],
  },
  {
    id: 13,
    claim:
      "DISA offers 24/7/365 on-site and mobile collections, including post-accident dispatch.",
    priority: "IMPORTANT",
    verdict: "TRUE",
    evidence:
      "On-site page: 24/7/365, more than 30 mobile units, urine/oral/hair/breath alcohol, including offshore platforms. September 2024 DISA article: “over 90,000 on-site collections performed annually.” Separate 24/7 post-accident and reasonable-suspicion product page.",
    sources: [21, 27, 33, 26],
  },
  {
    id: 14,
    claim:
      "Continuous monitoring at DISA is ongoing post-hire checking of MVRs, licenses, sanctions, watchlists, and the FMCSA Clearinghouse, not a one-time background check.",
    priority: "IMPORTANT",
    verdict: "TRUE",
    evidence:
      "DISA’s March 2026 explainer describes enrollment with FCRA consent, defined data sources, automated ongoing checks, alerts, and adverse-action procedure. It is legally a consumer-report product. Distinct from random drug testing, which is a separate DOT/employer-policy program.",
    sources: [11, 12, 5],
  },
  {
    id: 15,
    claim:
      "A 2024 cybersecurity incident at DISA exposed personal data of more than 3.3 million people.",
    priority: "CRITICAL",
    verdict: "TRUE",
    evidence:
      "The Record, citing DISA’s Maine Attorney General filing: incident traced to February 9, 2024, discovered April 22, 2024, more than 3.3 million current, former, and prospective employees of DISA customers. Data elements included name, SSN, driver’s license, other government IDs, and in some cases financial account information. DISA said it was unaware of misuse.",
    sources: [34],
  },
  {
    id: 16,
    claim:
      "Quest Diagnostics performs approximately 10 million drug tests a year, and that volume is DISA’s.",
    priority: "IMPORTANT",
    verdict: "MISLEADING",
    evidence:
      "The 10 million figure appears on DISA’s Quest partnership page as Quest’s own claim about Quest’s nationwide workplace-testing network. DISA’s stated drug-test volume is 3 million annually. Treating 10 million as a DISA statistic is a category error.",
    correction:
      "Quest Diagnostics states it performs approximately 10 million drug tests a year. DISA states it performs 3 million.",
    sources: [8, 14],
  },
  {
    id: 17,
    claim:
      "DISA is PBSA-accredited for background screening and is listed by the CFPB as a consumer reporting agency.",
    priority: "MINOR",
    verdict: "TRUE",
    evidence:
      "DISA’s background-check page states it is a PBSA-accredited provider. CFPB lists DISA Global Solutions, Inc. as a company that provides background screening services, including driving-record and drug-and-alcohol-testing information.",
    sources: [12, 5],
  },
  {
    id: 18,
    claim:
      "The DISA Contractors Consortium is the largest contractor compliance program of its kind.",
    priority: "MINOR",
    verdict: "UNPROVEN",
    evidence:
      "DISA calls DCC “the largest and most diversified contractor compliance program of its kind.” No independent ranking or market-share study was found. NASAP and NABSC are separate industry programs that DISA also administers.",
    correction:
      "DISA describes DCC as the largest program of its kind. That superlative is unverified.",
    sources: [10, 32],
  },
];

export const WHAT_IS_TRUE = [
  "DISA is a Houston TPA/CRA founded in 1986, not a SAMHSA-certified analytical laboratory.",
  "Collection is local (6,000+ in-network sites, 1,900+ eCCF-capable, 30+ mobile units). Laboratory analysis for DOT tests must occur at HHS-certified labs.",
  "DISA documents Quest Diagnostics and Labcorp as laboratory partners.",
  "eCCF (via FormFox) is DISA’s electronic chain-of-custody product. DOT permits eCCF.",
  "DISA MROs review non-negative results and interview donors before a verified report.",
  "The contractor consortium is a reciprocity product: one enrollment, many owner sites.",
  "Continuous monitoring is a post-hire FCRA product (MVR, licenses, sanctions, Clearinghouse), separate from random drug testing.",
];

export const WHAT_IS_WRONG = [
  "“Overnight” shipping to the lab is not documented by DISA and is not required by 49 CFR Part 40.",
  "Quest’s ~10 million drug tests/year is Quest’s volume. DISA’s claimed volume is 3 million.",
  "“20,000+ consortium companies” is stale next to DISA’s current 25,000+ figure.",
  "“About 25% faster” overstates DISA’s own “up to 25%” wording and has no independent audit.",
  "LinkedIn’s 1987 founding year loses to DISA’s 1986 anniversary record.",
];

export const MISSING_CONTEXT = [
  "DISA is privately held. Client, Fortune 500, test, and consortium counts are unaudited marketing.",
  "DISA’s own pages disagree: 27% vs 30% of the Fortune 500; 40,000 vs 72,000 clients; 20,000 vs 25,000 consortium companies.",
  "“20 million results” on the careers page is not the same metric as 3 million drug tests.",
  "A 2024 breach exposed data on more than 3.3 million people. That is absent from sales pages.",
  "“In-house” on DISA’s about page coexists with named national lab partners. Both can be true only if “in-house” means TPA workflow, not mass spectrometry.",
];
