export type SourceTier = "A" | "C";

export type Source = {
  id: number;
  owner: string;
  title: string;
  site?: string;
  italicSite?: boolean;
  date?: string;
  accessed?: string;
  url: string;
  tier: SourceTier;
  firstSlide: number;
  firstPath: "/" | "/evidence" | "/redface";
};

const ACC = "August 26, 2026";

function web(opts: {
  id: number;
  owner: string;
  title: string;
  site?: string;
  italicSite?: boolean;
  date?: string;
  url: string;
  tier: SourceTier;
  firstSlide: number;
  firstPath?: Source["firstPath"];
  living?: boolean;
}): Source {
  const living = opts.living ?? !opts.date;
  return {
    id: opts.id,
    owner: opts.owner,
    title: opts.title,
    site: opts.site,
    italicSite: opts.italicSite,
    date: opts.date,
    accessed: living ? ACC : undefined,
    url: opts.url,
    tier: opts.tier,
    firstSlide: opts.firstSlide,
    firstPath: opts.firstPath ?? "/",
  };
}

export const SOURCES: Source[] = [
  web({
    id: 1,
    owner: "DISA Global Solutions",
    title: "Workforce Compliance & Screening Solutions",
    url: "https://disa.com/",
    tier: "C",
    firstSlide: 0,
  }),
  web({
    id: 2,
    owner: "DISA Global Solutions",
    title: "DISA Jobs",
    url: "https://disa.com/careers/",
    tier: "C",
    firstSlide: 1,
  }),
  web({
    id: 3,
    owner: "DISA Global Solutions",
    title: "DISA Celebrates 35th Anniversary",
    date: "October 29, 2021",
    url: "https://disa.com/news/disa-celebrates-35th-anniversary/",
    tier: "C",
    firstSlide: 1,
  }),
  web({
    id: 4,
    owner: "DISA Global Solutions",
    title: "DISA Celebrates 34 Years of Employment Screening Success",
    date: "October 2, 2020",
    url: "https://disa.com/news/disa-celebrates-anniversary/",
    tier: "C",
    firstSlide: 1,
  }),
  web({
    id: 5,
    owner: "Consumer Financial Protection Bureau",
    title: "DISA Global Solutions, Inc.",
    date: "January 30, 2024",
    url: "https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/consumer-reporting-companies/companies-list/disa-global-solutions-inc/",
    tier: "A",
    firstSlide: 1,
  }),
  web({
    id: 6,
    owner: "DISA Global Solutions",
    title: "High-Volume Hiring Solutions for Fast, Compliant Screening",
    url: "https://disa.com/other/",
    tier: "C",
    firstSlide: 1,
  }),
  web({
    id: 7,
    owner: "DISA Global Solutions",
    title: "DISA Named Workday Gold Partner for Employee Screening",
    date: "September 12, 2025",
    url: "https://disa.com/news/disa-named-workday-gold-partner-for-employee-screening/",
    tier: "C",
    firstSlide: 1,
  }),
  web({
    id: 8,
    owner: "DISA Global Solutions",
    title: "Top Drug Testing Companies for Employers in 2026",
    date: "September 1, 2025",
    url: "https://disa.com/news/top-drug-testing-companies/",
    tier: "C",
    firstSlide: 1,
  }),
  web({
    id: 9,
    owner: "DISA Global Solutions",
    title: "Government & Public Sector Screening Services",
    url: "https://disa.com/government/",
    tier: "C",
    firstSlide: 1,
  }),
  web({
    id: 10,
    owner: "DISA Global Solutions",
    title: "Contractor Consortium Programs for Site Access",
    url: "https://disa.com/contractor-consortium/",
    tier: "C",
    firstSlide: 2,
  }),
  web({
    id: 11,
    owner: "DISA Global Solutions",
    title: "What Is Continuous Monitoring for Employers?",
    date: "March 20, 2026",
    url: "https://disa.com/news/what-is-continuous-monitoring-for-employers/",
    tier: "C",
    firstSlide: 2,
  }),
  web({
    id: 12,
    owner: "DISA Global Solutions",
    title: "Employee Background Checks for Safer Hiring",
    url: "https://disa.com/background-checks/",
    tier: "C",
    firstSlide: 2,
  }),
  web({
    id: 13,
    owner: "DISA Global Solutions",
    title: "About DISA Global Solutions",
    url: "https://disa.com/disa-difference/",
    tier: "C",
    firstSlide: 2,
  }),
  web({
    id: 14,
    owner: "DISA Global Solutions",
    title: "DISA + Quest Diagnostics",
    url: "https://disa.com/integrations/quest-diagnostics/",
    tier: "C",
    firstSlide: 3,
  }),
  web({
    id: 15,
    owner: "DISA Global Solutions",
    title: "DISA + Labcorp",
    url: "https://disa.com/integrations/labcorp/",
    tier: "C",
    firstSlide: 3,
  }),
  web({
    id: 16,
    owner: "Code of Federal Regulations",
    title: "49 CFR § 40.81 What laboratories may be used for DOT drug testing?",
    site: "eCFR",
    url: "https://www.ecfr.gov/current/title-49/subtitle-A/part-40/subpart-F/section-40.81",
    tier: "A",
    firstSlide: 3,
    living: true,
  }),
  web({
    id: 17,
    owner: "DISA Global Solutions",
    title: "Certified MRO Services for Drug Test Review",
    url: "https://disa.com/drug-testing/medical-review-officer-mro-services/",
    tier: "C",
    firstSlide: 4,
  }),
  web({
    id: 18,
    owner: "Code of Federal Regulations",
    title:
      "49 CFR Part 40 Procedures for Transportation Workplace Drug and Alcohol Testing Programs",
    site: "eCFR",
    url: "https://www.ecfr.gov/current/title-49/subtitle-A/part-40",
    tier: "A",
    firstSlide: 4,
    living: true,
  }),
  web({
    id: 19,
    owner: "DISA Global Solutions",
    title: "Streamline Drug Testing with eCCF Technology",
    url: "https://disa.com/drug-testing/electronic-custody-control-forms-eccf/",
    tier: "C",
    firstSlide: 4,
  }),
  web({
    id: 20,
    owner: "Code of Federal Regulations",
    title: "49 CFR § 40.40 What form is used to document a DOT collection?",
    site: "eCFR",
    url: "https://www.ecfr.gov/current/title-49/subtitle-A/part-40/subpart-D/section-40.40",
    tier: "A",
    firstSlide: 4,
    living: true,
  }),
  web({
    id: 21,
    owner: "DISA Global Solutions",
    title: "On-Site & Mobile Drug Testing Services",
    url: "https://disa.com/drug-testing/on-site-mobile-services/",
    tier: "C",
    firstSlide: 4,
  }),
  web({
    id: 22,
    owner: "DISA Global Solutions",
    title: "Collection Site - Online Check-In",
    url: "https://disa.com/checkin/",
    tier: "C",
    firstSlide: 4,
  }),
  web({
    id: 23,
    owner: "Substance Abuse and Mental Health Services Administration",
    title: "Certified Drug Testing Laboratory List",
    url: "https://www.samhsa.gov/substance-use/drug-free-workplace/drug-testing-resources/lab-list",
    tier: "A",
    firstSlide: 4,
    living: true,
  }),
  web({
    id: 24,
    owner: "Code of Federal Regulations",
    title: "49 CFR § 40.121 Who is qualified to act as an MRO?",
    site: "eCFR",
    url: "https://www.ecfr.gov/current/title-49/subtitle-A/part-40/subpart-G/section-40.121",
    tier: "A",
    firstSlide: 4,
    living: true,
  }),
  web({
    id: 25,
    owner: "DISA Global Solutions",
    title: "Healthcare Employment Screening & Compliance",
    url: "https://disa.com/healthcare/",
    tier: "C",
    firstSlide: 5,
  }),
  web({
    id: 26,
    owner: "DISA Global Solutions",
    title: "On-Site Health & Mobile Testing Services",
    url: "https://disa.com/employer-health-services/on-site-health-and-mobile-collection-services/",
    tier: "C",
    firstSlide: 5,
  }),
  web({
    id: 27,
    owner: "DISA Global Solutions",
    title: "Top 5 Advantages of Onsite Mobile Drug Testing",
    date: "September 3, 2024",
    url: "https://disa.com/news/5-benefits-of-onsite-mobile-drug-testing/",
    tier: "C",
    firstSlide: 5,
  }),
  web({
    id: 28,
    owner: "Substance Abuse and Mental Health Services Administration",
    title: "Workplace Drug Testing Resources",
    date: "May 21, 2026",
    url: "https://www.samhsa.gov/substance-use/drug-free-workplace/drug-testing-resources",
    tier: "A",
    firstSlide: 6,
  }),
  web({
    id: 29,
    owner: "Quest Diagnostics",
    title: "Urine Testing Certifications & Cutoff Levels",
    url: "https://www.questdiagnostics.com/business-solutions/employers/drug-screening/products-services/urine-test/certifications",
    tier: "C",
    firstSlide: 6,
  }),
  web({
    id: 30,
    owner: "Labcorp",
    title: "Urine Drug Testing: Processes, Options & Purposes",
    url: "https://www.labcorp.com/organizations/capabilities/employee-testing-wellness/pre-employment-drug-testing/urine-lab-drug-testing",
    tier: "C",
    firstSlide: 6,
  }),
  web({
    id: 31,
    owner: "Labcorp",
    title: "Understanding the employee drug testing experience",
    date: "January 9, 2026",
    url: "https://www.labcorp.com/education-events/articles/understanding-employee-drug-testing-experience",
    tier: "C",
    firstSlide: 6,
  }),
  web({
    id: 32,
    owner: "DISA Global Solutions",
    title: "DISA’s Contractors Consortium (DCC)",
    url: "https://disa.com/drug-testing/disa-contractors-consortium-dcc/",
    tier: "C",
    firstSlide: 8,
  }),
  web({
    id: 33,
    owner: "DISA Global Solutions",
    title: "24/7 Drug Testing for Accidents & Suspicion",
    url: "https://disa.com/drug-testing/24-7-post-accident-reasonable-suspicion-testing/",
    tier: "C",
    firstSlide: 9,
  }),
  web({
    id: 34,
    owner: "Warminsky, Joe",
    title:
      "Background check and drug testing provider DISA Global Solutions reports data breach",
    site: "The Record",
    italicSite: true,
    date: "February 25, 2025",
    url: "https://therecord.media/background-check-company-disa-data-breach",
    tier: "C",
    firstSlide: -1,
    firstPath: "/evidence",
  }),
];

export const SOURCE_BY_ID = Object.fromEntries(
  SOURCES.map((s) => [s.id, s]),
) as Record<number, Source>;

export const REF_SLIDE_INDEX = 11;

export function getSource(id: number): Source {
  const s = SOURCE_BY_ID[id];
  if (!s) throw new Error(`Missing source ${id}`);
  return s;
}

export const TIER_LABEL: Record<SourceTier, string> = {
  A: "Primary authority",
  C: "First-party or specialist reporting",
};

export function flashAnchor(id: string): boolean {
  const el = document.getElementById(id);
  if (!el) return false;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  el.classList.add("cite-flash");
  window.setTimeout(() => el.classList.remove("cite-flash"), 1200);
  return true;
}
