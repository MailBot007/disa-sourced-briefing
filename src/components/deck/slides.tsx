import { Cite, Cites } from "@/components/cite";
import { ReferencesList } from "@/components/references";
import { CLAIMS } from "@/lib/claims";
import type { ReactNode } from "react";

export type SlideDef = {
  id: string;
  kicker: string;
  title: string;
  node: ReactNode;
};

function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[0.65rem] tracking-[0.22em] text-cite uppercase">
      {children}
    </p>
  );
}

function H({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-display text-[clamp(1.45rem,2.4vw,2.15rem)] leading-[1.12] tracking-tight text-ink">
      {children}
    </h2>
  );
}

function P({ children }: { children: ReactNode }) {
  return (
    <p className="text-[0.92rem] leading-relaxed text-ink-soft sm:text-[0.98rem]">
      {children}
    </p>
  );
}

export const SLIDES: SlideDef[] = [
  {
    id: "cover",
    kicker: "Sourced briefing",
    title: "Cover",
    node: (
      <div className="relative flex h-full min-h-0 flex-col overflow-hidden rounded-lg bg-ink text-paper">
        <img
          src="/slides/houston.jpg"
          alt="Houston energy corridor at dawn, a chain-of-custody bag on a boardroom table"
          className="absolute inset-0 size-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/70 to-ink/25" />
        <div className="relative z-10 flex h-full flex-col justify-end gap-3 p-5 sm:p-8">
          <p className="font-mono text-[0.65rem] tracking-[0.28em] text-fog uppercase">
            Independent · Chicago numbered references · 26 August 2026
          </p>
          <h1 className="max-w-3xl font-display text-[clamp(2rem,5vw,3.6rem)] leading-[0.95] tracking-tight">
            How DISA runs compliance, monitoring, and screening
          </h1>
          <P>
            <span className="text-paper/85">
              Collection is local. The assay is national. DISA is the
              switchboard in between.
            </span>
            <Cite n={1} first />
          </P>
          <p className="text-xs text-fog">
            Not affiliated with DISA Global Solutions. Figures are sourced, then
            graded.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "who",
    kicker: "01 — Firm",
    title: "Who DISA is",
    node: (
      <div className="flex h-full min-h-0 flex-col gap-4 overflow-auto p-1">
        <Kicker>01 — Firm</Kicker>
        <H>
          A Houston TPA founded in 1986, not a certified toxicology lab
          <Cites ns={[2, 3, 4]} firstNs={[2, 3, 4]} />
        </H>
        <P>
          DISA Global Solutions is a privately held third-party administrator
          headquartered in Houston, Texas.
          <Cite n={2} />
          The CFPB lists it as a consumer reporting agency that reports driving
          records and drug-and-alcohol information.
          <Cite n={5} first />
          Careers: 1,200 employees in the United States and Canada.
          <Cite n={2} />
        </P>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {(
            [
              ["72,000+", "clients (DISA figure)", [1, 6, 2], [6]],
              ["30%", "of Fortune 500 (DISA figure)", [1, 6, 7], [7]],
              ["3 million", "drug tests / year (DISA, 2025)", [8], [8]],
              ["20 million", "results / year (broader count)", [2], []],
            ] as const
          ).map(([n, l, ids, firstNs]) => (
            <div key={n} className="rounded-md bg-paper-2 px-3 py-3">
              <p className="font-display text-2xl leading-none text-ink">{n}</p>
              <p className="mt-2 text-[0.72rem] leading-snug text-muted">
                {l}
                <Cites ns={[...ids]} firstNs={[...firstNs]} />
              </p>
            </div>
          ))}
        </div>
        <P>
          These four numbers are company marketing, not a 10-K. DISA’s
          government page still says 40,000 customers and 27% of the Fortune
          500.
          <Cite n={9} first />
        </P>
      </div>
    ),
  },
  {
    id: "pillars",
    kicker: "02 — Scope",
    title: "Three products, three legal regimes",
    node: (
      <div className="flex h-full min-h-0 flex-col gap-4 overflow-auto p-1">
        <Kicker>02 — Scope</Kicker>
        <H>Compliance, monitoring, and screening are not the same job</H>
        <div className="grid gap-2 sm:grid-cols-3">
          <article className="rounded-md bg-paper-2 p-4">
            <p className="font-mono text-[0.65rem] tracking-[0.16em] text-cite uppercase">
              Compliance
            </p>
            <h3 className="mt-2 font-display text-xl text-ink">
              Stay legal after the hire
            </h3>
            <P>
              DOT/FMCSA random pools, Clearinghouse queries, consortium site
              rules, return-to-duty. The employer’s duty. DISA is the TPA.
              <Cites ns={[8, 10, 11]} firstNs={[10, 11]} />
            </P>
          </article>
          <article className="rounded-md bg-paper-2 p-4">
            <p className="font-mono text-[0.65rem] tracking-[0.16em] text-cite uppercase">
              Monitoring
            </p>
            <h3 className="mt-2 font-display text-xl text-ink">
              Watch the file change
            </h3>
            <P>
              Post-hire FCRA product: MVRs, licenses, sanctions, watchlists,
              Clearinghouse. Requires ongoing consent. Not a drug test.
              <Cite n={11} />
            </P>
          </article>
          <article className="rounded-md bg-paper-2 p-4">
            <p className="font-mono text-[0.65rem] tracking-[0.16em] text-cite uppercase">
              Screening
            </p>
            <h3 className="mt-2 font-display text-xl text-ink">
              Decide before the badge
            </h3>
            <P>
              Pre-employment backgrounds (PBSA-accredited), drug and alcohol
              panels, occupational health. Configurable packages.
              <Cites ns={[12, 13]} firstNs={[12, 13]} />
            </P>
          </article>
        </div>
      </div>
    ),
  },
  {
    id: "relay",
    kicker: "03 — Model",
    title: "The relay",
    node: (
      <div className="flex h-full min-h-0 flex-col gap-4 overflow-auto p-1">
        <Kicker>03 — Model</Kicker>
        <H>
          DISA runs the workflow. HHS-certified labs run the assay.
          <Cites ns={[13, 14, 15, 16]} firstNs={[14, 15, 16]} />
        </H>
        <P>
          DISA’s about page says it brought most of the screening process
          in-house.
          <Cite n={13} />
          Its integrations pages name Quest Diagnostics and Labcorp as laboratory
          partners.
          <Cites ns={[14, 15]} />
          Both statements can be true only if “in-house” means software,
          collectors DISA controls, and MRO review — not mass spectrometry.
        </P>
        <ol className="grid gap-2 sm:grid-cols-3">
          {[
            ["Local", "Clinic, PSC, DISA service center, or mobile unit"],
            ["National", "HHS/NLCP-certified laboratory (49 CFR § 40.81)"],
            ["Verified", "DISA MRO reviews non-negatives, then reports"],
          ].map(([t, d], i) => (
            <li key={t} className="rounded-md border border-rule px-4 py-3">
              <p className="font-mono text-[0.65rem] text-muted">0{i + 1}</p>
              <p className="font-display text-lg text-ink">{t}</p>
              <p className="mt-1 text-sm text-ink-soft">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    ),
  },
  {
    id: "path",
    kicker: "04 — Chain of custody",
    title: "Six hand-offs",
    node: (
      <div className="flex h-full min-h-0 flex-col gap-3 overflow-auto p-1">
        <Kicker>04 — Chain of custody</Kicker>
        <H>
          A test is a relay, not a single vendor action
          <Cites ns={[17, 18]} firstNs={[17, 18]} />
        </H>
        <ol className="grid gap-1.5 sm:grid-cols-2">
          {(
            [
              [
                "01  Order",
                "Employer (or consortium) places the order in DISA. eCCF is the electronic Custody and Control Form.",
                [19, 20],
                [19, 20],
              ],
              [
                "02  Collect",
                "Donor appears at an in-network clinic, Quest or Labcorp site, DISA service center, or a 24/7 mobile unit.",
                [10, 21, 22],
                [21, 22],
              ],
              [
                "03  Seal",
                "Collector completes the CCF/eCCF, seals the specimen, and keeps the chain intact. Paper is still legal. eCCF is faster on DISA’s telling.",
                [19, 20],
                [],
              ],
              [
                "04  Ship & assay",
                "Specimen is shipped under chain of custody to an HHS-certified laboratory. Speed of shipment is not specified. “Overnight” is not sourced.",
                [17, 16, 23],
                [23],
              ],
              [
                "05  MRO",
                "Negatives report automatically. Non-negatives go to a DISA Medical Review Officer, who interviews the donor for a medical explanation.",
                [17, 24],
                [24],
              ],
              [
                "06  Report",
                "Verified result returns to the employer portal, an ATS/HRIS (including Workday), and/or consortium site-access status.",
                [17, 7],
                [],
              ],
            ] as const
          ).map(([t, d, ids, firstNs]) => (
            <li key={t} className="rounded-md bg-paper-2 px-3 py-2.5">
              <p className="font-mono text-[0.68rem] tracking-wide text-cite">
                {t}
              </p>
              <p className="mt-1 text-[0.86rem] leading-snug text-ink-soft">
                {d}
                <Cites ns={[...ids]} firstNs={[...firstNs]} />
              </p>
            </li>
          ))}
        </ol>
      </div>
    ),
  },
  {
    id: "local",
    kicker: "05 — Local",
    title: "Where the cup is filled",
    node: (
      <div className="grid h-full min-h-0 gap-3 overflow-auto p-1 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col gap-3">
          <Kicker>05 — Local collection</Kicker>
          <H>
            The network is clinics, PSCs, DISA’s own rooms, and trucks
            <Cites ns={[6, 19, 21]} />
          </H>
          <P>
            DISA claims more than 6,000 in-network collection sites and more
            than 1,900 eCCF-capable facilities — covering 95% of its DOT and
            non-DOT customers.
            <Cites ns={[6, 19, 25]} firstNs={[25]} />
            Mobile units (more than 30) run 24/7/365, including construction
            sites, docks, heliports, and offshore platforms.
            <Cites ns={[21, 26]} firstNs={[26]} />
            DISA reported over 90,000 on-site collections in a recent year.
            <Cite n={27} first />
          </P>
          <P>
            DISA also operates Texas service centers — Pasadena, Texas City,
            Nederland — with online check-in.
            <Cite n={22} />
          </P>
        </div>
        <div className="relative min-h-40 overflow-hidden rounded-md">
          <img
            src="/slides/clinic.jpg"
            alt="Occupational clinic collection room with a sealed specimen bag"
            className="absolute inset-0 size-full object-cover"
          />
        </div>
      </div>
    ),
  },
  {
    id: "labs",
    kicker: "06 — National",
    title: "Who runs the instrument",
    node: (
      <div className="flex h-full min-h-0 flex-col gap-3 overflow-auto p-1">
        <Kicker>06 — National laboratories</Kicker>
        <H>
          DOT testing may use only HHS-certified labs
          <Cite n={16} />
        </H>
        <P>
          49 CFR § 40.81: a U.S. laboratory may participate in DOT drug testing
          only if HHS certifies it under the National Laboratory Certification
          Program. SAMHSA publishes the current list.
          <Cites ns={[16, 23, 28]} firstNs={[28]} />
        </P>
        <div className="grid gap-2 sm:grid-cols-2">
          <article className="overflow-hidden rounded-md bg-paper-2">
            <img
              src="/slides/lab.jpg"
              alt="Toxicology laboratory instruments and labeled specimen cups"
              className="h-28 w-full object-cover sm:h-36"
            />
            <div className="p-4">
              <h3 className="font-display text-xl text-ink">Quest Diagnostics</h3>
              <P>
                DISA partner for lab, hair, and oral-fluid workplace testing.
                <Cite n={14} />
                Quest states it performs approximately 10 million drug tests a
                year — Quest’s volume, not DISA’s.
                <Cite n={14} />
                Quest operates SAMHSA-certified drug-testing laboratories.
                <Cite n={29} first />
              </P>
            </div>
          </article>
          <article className="rounded-md bg-paper-2 p-4">
            <h3 className="font-display text-xl text-ink">Labcorp</h3>
            <P>
              DISA partner for biometric screenings, flu clinics, and
              drug-free-workplace testing.
              <Cite n={15} />
              Labcorp’s workplace toxicology labs are SAMHSA-certified,
              including Houston and Raritan sites named on Labcorp’s own page.
              <Cites ns={[30, 31]} firstNs={[30, 31]} />
            </P>
            <p className="mt-3 font-mono text-[0.68rem] text-muted">
              DISA’s claimed test volume is 3 million / year, not 10 million.
              <Cite n={8} />
            </p>
          </article>
        </div>
      </div>
    ),
  },
  {
    id: "mro",
    kicker: "07 — Verification",
    title: "The physician in the loop",
    node: (
      <div className="flex h-full min-h-0 flex-col gap-4 overflow-auto p-1">
        <Kicker>07 — Medical Review Officer</Kicker>
        <H>
          A non-negative is not a firing until an MRO says so
          <Cites ns={[17, 24]} />
        </H>
        <P>
          DOT: an MRO is a licensed physician who receives laboratory results
          and evaluates medical explanations for positive, adulterated,
          substituted, and invalid results.
          <Cite n={24} />
          DISA’s process: lab results arrive electronically and link to the
          donor by chain-of-custody number. Negatives report to the employer
          automatically. Non-negatives are held for an MRO interview.
          <Cite n={17} />
        </P>
        <div className="grid gap-2 sm:grid-cols-3">
          {[
            ["Negative", "Auto-reported through DISA’s system"],
            ["Non-negative", "MRO interviews the donor"],
            ["Verified", "Final report to portal / ATS / site"],
          ].map(([t, d]) => (
            <div key={t} className="rounded-md border border-rule px-4 py-3">
              <p className="font-display text-lg text-ink">{t}</p>
              <p className="mt-1 text-sm text-ink-soft">{d}</p>
            </div>
          ))}
        </div>
        <P>
          DISA still publishes “1.4 million verifications in 2017” on the live
          MRO page. Treat that count as historical.
          <Cite n={17} />
          September 2025: DISA named a Workday Gold screening partner, so
          verified results can land inside the HRIS, not only a standalone
          portal.
          <Cite n={7} />
        </P>
      </div>
    ),
  },
  {
    id: "dcc",
    kicker: "08 — Consortium",
    title: "One screen, many gates",
    node: (
      <div className="flex h-full min-h-0 flex-col gap-4 overflow-auto p-1">
        <Kicker>08 — Contractor site access</Kicker>
        <H>
          The Gulf Coast product is reciprocity, not a cup
          <Cite n={10} />
        </H>
        <P>
          DISA enrolls contractors once, then tracks whether they meet owner
          rules across NASAP, NABSC, and DISA Contractor Consortium sites.
          <Cite n={10} />
          A sibling page still says 20,000+ companies.
          <Cite n={32} first />
          The current consortium homepage is larger.
        </P>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {[
            ["25,000+", "companies"],
            ["420+", "owner sites"],
            ["6 million+", "workers"],
            ["178,600", "tests avoided, 2025"],
            ["$21.9M", "saved, 2025"],
          ].map(([n, l]) => (
            <div key={n} className="rounded-md bg-paper-2 px-3 py-3">
              <p className="font-display text-xl leading-none text-ink sm:text-2xl">
                {n}
              </p>
              <p className="mt-2 text-[0.7rem] text-muted">{l}</p>
            </div>
          ))}
        </div>
        <p className="text-[0.8rem] text-muted">
          All five figures are DISA’s, 2025, unaudited.
          <Cite n={10} />
          DISA also calls DCC the largest program of its kind. That superlative
          is unverified.
          <Cite n={32} />
        </p>
      </div>
    ),
  },
  {
    id: "traces",
    kicker: "09 — Traces",
    title: "Three paths",
    node: (
      <div className="flex h-full min-h-0 flex-col gap-3 overflow-auto p-1">
        <Kicker>09 — National plus local</Kicker>
        <H>Illustrative traces, not client case studies</H>
        <div className="grid gap-2 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-36 overflow-hidden rounded-md">
            <img
              src="/slides/mobile.jpg"
              alt="Night-time mobile collection trailer at a Gulf Coast industrial dock"
              className="absolute inset-0 size-full object-cover"
            />
          </div>
          <div className="space-y-2">
            {[
              [
                "CDL driver, Miami",
                "Pre-employment urine at a local PSC. eCCF. HHS-certified lab. DISA MRO. Result into the employer file and, if DOT, the FMCSA Clearinghouse query path.",
              ],
              [
                "Refinery contractor, Houston",
                "DCC/NASAP/NABSC enrollment. One drug screen and background grade, many owner sites. Reciprocity is the point. Repeat testing is the cost DISA says it avoids.",
              ],
              [
                "Post-accident, Gulf dock",
                "24/7 mobile dispatch to the jobsite or offshore platform. Collector trained under Part 40. Same chain: seal, ship, assay, MRO. Time-to-collector is the product.",
              ],
            ].map(([t, d]) => (
              <article key={t} className="rounded-md bg-paper-2 px-3 py-2.5">
                <h3 className="font-display text-lg text-ink">{t}</h3>
                <p className="mt-1 text-[0.86rem] leading-snug text-ink-soft">
                  {d}
                </p>
              </article>
            ))}
          </div>
        </div>
        <p className="text-[0.78rem] text-muted">
          Built from DISA’s published products, not from named clients.
          <Cites ns={[10, 21, 33, 11]} firstNs={[33]} />
        </p>
      </div>
    ),
  },
  {
    id: "caveats",
    kicker: "10 — Corrections",
    title: "What we will not repeat",
    node: (
      <div className="flex h-full min-h-0 flex-col gap-3 overflow-auto p-1">
        <Kicker>10 — After the fact check</Kicker>
        <H>Overall verdict: mostly reliable, with a few hard misses</H>
        <ul className="grid gap-2 sm:grid-cols-2">
          {CLAIMS.filter((c) =>
            ["HALF TRUE", "MISLEADING", "OUTDATED", "UNPROVEN"].includes(
              c.verdict,
            ),
          ).map((c) => (
            <li key={c.id} className="rounded-md border border-rule px-3 py-2.5">
              <p className="font-mono text-[0.62rem] tracking-[0.14em] text-cite uppercase">
                {c.verdict}
              </p>
              <p className="mt-1 text-[0.86rem] leading-snug text-ink-soft">
                {c.correction ?? c.claim}
              </p>
            </li>
          ))}
        </ul>
        <P>
          Full claim-by-claim ledger is the Evidence document. The skeptical
          board memo is RedFace. This slide is the briefing’s correction log,
          not a sales close.
        </P>
      </div>
    ),
  },
  {
    id: "biblio",
    kicker: "11 — References",
    title: "References",
    node: (
      <div className="flex h-full min-h-0 flex-col overflow-auto p-1">
        <Kicker>11 — References</Kicker>
        <ReferencesList compact />
      </div>
    ),
  },
];
