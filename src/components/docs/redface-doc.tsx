import { Cite, Cites } from "@/components/cite";
import { ReferencesList } from "@/components/references";
import { REDFACE, type Band, type MemoBlock } from "@/lib/redface";
import { cn } from "@/lib/utils";

const BAND: Record<Band, string> = {
  FACT: "Verified fact",
  INFERENCE: "Reasonable inference",
  OPINION: "Opinion",
  SPECULATION: "Speculation",
  UNKNOWN: "Unknown",
};

function BandMark({ band }: { band: Band }) {
  return (
    <span className="font-mono text-[0.62rem] tracking-[0.16em] text-cite uppercase">
      {BAND[band]}
    </span>
  );
}

function Block({ b }: { b: MemoBlock }) {
  return (
    <div>
      {b.band ? <BandMark band={b.band} /> : null}
      <h3 className="mt-1 font-display text-xl">{b.title}</h3>
      {b.body.map((p, i) => (
        <p key={p.slice(0, 40)} className="mt-2 leading-relaxed text-ink-soft">
          {p}
          {i === b.body.length - 1 && b.cites ? <Cites ns={b.cites} /> : null}
        </p>
      ))}
    </div>
  );
}

export function RedfaceDoc() {
  return (
    <div className="min-h-[calc(100dvh-3.25rem)] bg-paper text-ink">
      <article className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
        <p className="font-mono text-[0.68rem] tracking-[0.22em] text-cite uppercase">
          {REDFACE.classification}
        </p>
        <p className="mt-2 text-sm text-muted">{REDFACE.date}</p>
        <h1 className="mt-4 font-display text-[clamp(2.1rem,6vw,3.4rem)] leading-[0.95] tracking-tight">
          {REDFACE.hed}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{REDFACE.dek}</p>

        <section className="mt-10 border-t border-rule pt-6">
          <h2 className="font-display text-2xl">Bottom line</h2>
          <div className="mt-4 space-y-4 text-[1.02rem] leading-relaxed text-ink-soft">
            <p>
              Buy DISA if you need a Houston third-party administrator that can
              order a test, find a collector tonight, push the specimen to an
              HHS-certified lab, put a physician between a non-negative result
              and the employer, and keep a contractor green-flagged across
              hundreds of owner sites.
              <Cite n={2} />
              <Cite n={16} />
              <Cite n={17} />
              <Cite n={10} />
            </p>
            <p>
              Do not buy the story that DISA “does the science.” Quest
              Diagnostics and Labcorp do the chemistry that 49 CFR Part 40 cares
              about. DISA sells the operating system around that chemistry.
              <Cite n={14} />
              <Cite n={15} />
              <Cite n={18} />
            </p>
            <p>
              Treat every round number on a DISA webpage as unaudited marketing.
              The company is privately held. Its own pages currently disagree on
              clients (40,000 vs 72,000), Fortune 500 share (27% vs 30%), and
              consortium size (20,000 vs 25,000).
              <Cite n={1} />
              <Cite n={9} />
              <Cite n={10} />
              <Cite n={32} />
            </p>
            <p>
              The fact the brochure omits: a 2024 intrusion exposed personal data
              on more than 3.3 million current, former, and prospective employees
              of DISA customers, including Social Security numbers.
              <Cite n={34} />
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl">What holds up</h2>
          <div className="mt-5 space-y-6">
            {REDFACE.holds.map((b) => (
              <Block key={b.title} b={b} />
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl">What does not hold up</h2>
          <div className="mt-5 space-y-6">
            {REDFACE.fails.map((b) => (
              <Block key={b.title} b={b} />
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-md bg-paper-2 p-5">
          <Block b={REDFACE.blindSpot} />
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl">Recommended action</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-ink-soft">
            {REDFACE.action.map((p) => (
              <li key={p.slice(0, 40)}>{p}</li>
            ))}
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl">How to read the labels</h2>
          <ul className="mt-4 space-y-3">
            {REDFACE.split.map((s) => (
              <li key={s.band} className="border-l-2 border-cite pl-4">
                <BandMark band={s.band} />
                <p className="mt-1 leading-relaxed text-ink-soft">{s.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <p className={cn("mt-10 border-t border-rule pt-4 text-sm text-muted")}>
          This memo does not invent a laboratory, a courier SLA, or an audited
          headcount.
        </p>

        <section className="mt-10 border-t border-rule pt-6">
          <ReferencesList />
        </section>
      </article>
    </div>
  );
}
