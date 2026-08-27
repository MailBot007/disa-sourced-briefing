export type Band = "FACT" | "INFERENCE" | "OPINION" | "SPECULATION" | "UNKNOWN";

export type MemoBlock = {
  kicker?: string;
  title: string;
  band?: Band;
  body: string[];
  cites?: number[];
};

export const REDFACE = {
  hed: "DISA is a switchboard, not a laboratory.",
  dek: "Board memo on how DISA Global Solutions actually runs employee compliance, monitoring, and screening, and what the sales narrative will not say out loud.",
  date: "26 August 2026",
  classification: "Independent briefing. Not affiliated with DISA Global Solutions.",
  bottomLine: [
    "Buy DISA if you need a Houston third-party administrator that can order a test, find a collector tonight, push the specimen to an HHS-certified lab, put a physician between a non-negative result and the employer, and keep a contractor green-flagged across hundreds of owner sites.",
    "Do not buy the story that DISA “does the science.” Quest Diagnostics and Labcorp do the chemistry that 49 CFR Part 40 cares about. DISA sells the operating system around that chemistry.",
    "Treat every round number on a DISA webpage as unaudited marketing. The company is privately held. Its own pages currently disagree on clients (40,000 vs 72,000), Fortune 500 share (27% vs 30%), and consortium size (20,000 vs 25,000).",
    "The fact the brochure omits: a 2024 intrusion exposed personal data on more than 3.3 million current, former, and prospective employees of DISA customers, including Social Security numbers.",
  ],
  holds: [
    {
      title: "The relay is real.",
      band: "FACT" as Band,
      cites: [17, 18, 16, 28],
      body: [
        "A regulated workplace drug test is a six-hand-off. Employer order. Local collection. Chain of custody. HHS-certified laboratory. Medical Review Officer. Result back to the employer or owner site. DISA’s own MRO page describes that sequence. 49 CFR Part 40 requires it.",
        "Collection is geographically local. Analysis is not. DOT does not let a clinic down the street run the confirmation assay. 49 CFR § 40.81 permits U.S. DOT testing only at laboratories certified by HHS under the National Laboratory Certification Program. SAMHSA publishes that list.",
      ],
    },
    {
      title: "Named national lab partners exist.",
      band: "FACT" as Band,
      cites: [14, 15, 29, 30],
      body: [
        "DISA publishes partnership pages for Quest Diagnostics and Labcorp. Quest is positioned for urine, hair, and oral fluid workplace testing. Labcorp is positioned for drug-free-workplace testing plus biometric screenings and flu clinics. Both firms operate SAMHSA-certified toxicology laboratories. That is the “national” half of the model.",
      ],
    },
    {
      title: "Local collection is a product, not a metaphor.",
      band: "FACT" as Band,
      cites: [6, 19, 21, 27, 26],
      body: [
        "DISA claims more than 6,000 in-network collection sites and more than 1,900 eCCF-capable facilities, covering 95% of its DOT and non-DOT customers. It runs more than 30 mobile units, 24 hours a day, including docks, heliports, and offshore platforms, and says it performed over 90,000 on-site collections in a recent year. It also owns Texas service centers in Pasadena, Texas City, and Nederland.",
      ],
    },
    {
      title: "The consortium is the actual lock-in in energy and construction.",
      band: "FACT" as Band,
      cites: [10, 32],
      body: [
        "Current DISA figures: 25,000+ contractor companies, 420+ owner sites, 6+ million workers, 178,600 redundant tests avoided in 2025, $21.9 million saved. DISA is also a NASAP and NABSC consortium TPA. For a Houston refinery contractor, this is the product. Drug testing is the tollbooth.",
      ],
    },
    {
      title: "Monitoring is not the same thing as a drug test.",
      band: "FACT" as Band,
      cites: [11, 12, 5],
      body: [
        "DISA’s continuous-monitoring product is post-hire FCRA surveillance of motor-vehicle records, professional licenses, sanctions, federal watchlists, and the FMCSA Clearinghouse. Random drug testing is a separate DOT or employer-policy program. Conflating the two is a category error.",
      ],
    },
  ],
  fails: [
    {
      title: "Overnight shipping is an invention.",
      band: "UNKNOWN" as Band,
      cites: [17, 18],
      body: [
        "Part 40 requires secure, documented shipment of a sealed specimen. It does not require overnight air. DISA’s MRO page says the site “will ship the specimen.” It does not say overnight. Do not brief a board with a courier SLA you cannot source.",
      ],
    },
    {
      title: "The 25% eCCF speedup is DISA talking about DISA.",
      band: "INFERENCE" as Band,
      cites: [19, 20],
      body: [
        "Electronic custody forms are real. DOT issued collector guidance for eCCF. DISA uses FormFox. The “up to 25%” faster turnaround is a DISA claim first published around 2018 and still on the product page. No independent time study was found. “Up to” is doing the work. Quote it as DISA’s claim or drop it.",
      ],
    },
    {
      title: "Quest’s 10 million tests are not DISA’s 3 million tests.",
      band: "FACT" as Band,
      cites: [8, 14],
      body: [
        "DISA’s Quest page repeats Quest’s claim of approximately 10 million drug tests a year through Quest’s network. DISA’s 2025 marketing says DISA performs 3 million. Mixing them inflates DISA by more than 3x. The careers page adds a third number: more than 20 million “results” a year. That is a blended product count, not a drug-test count.",
      ],
    },
    {
      title: "DISA cannot keep its own scoreboard straight.",
      band: "FACT" as Band,
      cites: [1, 9, 10, 32],
      body: [
        "Homepage and 2025 news: 72,000+ clients and 30% of the Fortune 500. Government page, still live: more than 40,000 customers and 27% of the Fortune 500. 2021 anniversary: 27%. DCC product page: 20,000+ companies. Consortium homepage: 25,000+. A vendor that cannot reconcile public stats is not a vendor whose stats you should treat as diligence.",
      ],
    },
    {
      title: "“In-house” and “lab partners” are both on the website.",
      band: "INFERENCE" as Band,
      cites: [13, 14, 15],
      body: [
        "The about page says DISA brought most of the screening process in-house instead of relying on third parties. The integrations pages name Quest and Labcorp. Both statements can be true only if “in-house” means software, collectors DISA controls, and MRO review. It does not mean DISA replaced NLCP laboratories. Anyone who briefed “DISA does the lab work” briefed it wrong.",
      ],
    },
    {
      title: "“Largest of its kind” is a slogan.",
      band: "OPINION" as Band,
      cites: [10, 32],
      body: [
        "DISA calls the Contractors Consortium the largest and most diversified program of its kind. No independent ranking supports that. NASAP and NABSC exist as industry programs DISA also administers. Size is plausible. Superlative is not established.",
      ],
    },
  ],
  blindSpot: {
    title: "The 2024 breach is the risk that changes the buy.",
    band: "FACT" as Band,
    cites: [34],
    body: [
      "DISA told Maine regulators that an external intrusion beginning 9 February 2024, discovered 22 April 2024, affected more than 3.3 million people. Names, Social Security numbers, driver’s licenses, other government IDs, and in some cases financial account data. Current, former, and prospective employees of DISA’s customers. DISA said it was unaware of misuse. Unaware is not the same as unused.",
      "You are concentrating the most sensitive workforce files of CDL drivers, refinery contractors, and healthcare hires in a privately held TPA that has already lost a file of that scale. That is a board-level residual risk, not an IT footnote. It does not appear on the product pages that advertise 72,000 clients.",
    ],
  },
  action: [
    "If you are presenting DISA internally, use the sourced briefing, not the brochure. Every figure in the deck now has a numbered Chicago note. Click the number. Read the URL. If the source is DISA, say so out loud.",
    "If you are buying DISA, demand four artifacts in writing: (1) the current collection-site list for your ZIPs, split by eCCF vs paper, (2) the named HHS-certified laboratory or laboratories for your panels, (3) MRO verification turnaround for non-negatives, (4) post-2024 incident response, encryption, and subprocessors.",
    "If you are comparing vendors, compare TPA workflow plus named lab, not logo versus logo. HireRight, First Advantage, and Quest Employer Solutions are in the same market. DISA’s edge in Gulf Coast contractor site access is the consortium, not a secret laboratory.",
    "Do not repeat overnight shipping, a flat 25% speedup, 20,000 consortium companies, or Quest’s 10 million tests as DISA facts. Those fail a source check.",
  ],
  split: [
    {
      band: "FACT" as Band,
      text: "DOT-regulated tests must be analyzed at HHS-certified laboratories. MRO review of non-negatives is required. DISA publishes Quest and Labcorp partnerships, an eCCF product, mobile collection, and consortium site access.",
    },
    {
      band: "INFERENCE" as Band,
      text: "For a typical DISA client, a urine cup collected in Miami is analyzed at a Quest or Labcorp toxicology lab, then verified by a DISA MRO. That is the intended design. It is not proven for every panel, every client, and every geography.",
    },
    {
      band: "OPINION" as Band,
      text: "DISA is a credible industrial TPA with a real Gulf Coast franchise. It is not a transparent one. Marketing stats move. The breach should reprice the data-protection conversation.",
    },
    {
      band: "UNKNOWN" as Band,
      text: "Independent audit of test volume, Fortune 500 penetration, collector quality, false-positive rates, and current MRO throughput. Lab assignment rules when both Quest and Labcorp are in network. Whether every non-DOT test uses an HHS-certified lab (the statute requires it for DOT, not for every private panel).",
    },
  ],
};
