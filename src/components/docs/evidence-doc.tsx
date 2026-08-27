import { Cite } from "@/components/cite";
import { ReferencesList } from "@/components/references";
import {
  CLAIMS,
  MISSING_CONTEXT,
  OVERALL_EXPLAIN,
  OVERALL_VERDICT,
  WHAT_IS_TRUE,
  WHAT_IS_WRONG,
} from "@/lib/claims";
import { cn } from "@/lib/utils";

const VERDICT_TONE: Record<string, string> = {
  TRUE: "text-ok",
  "MOSTLY TRUE": "text-ok",
  "HALF TRUE": "text-warn",
  MISLEADING: "text-warn",
  OUTDATED: "text-warn",
  UNPROVEN: "text-warn",
  "MOSTLY FALSE": "text-bad",
  FALSE: "text-bad",
};

export function EvidenceDoc() {
  return (
    <div className="min-h-[calc(100dvh-3.25rem)] bg-paper text-ink">
      <article className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
        <p className="font-mono text-[0.68rem] tracking-[0.22em] text-cite uppercase">
          Fact check · 26 August 2026
        </p>
        <h1 className="mt-3 font-display text-[clamp(2rem,5vw,3.2rem)] leading-[0.95] tracking-tight">
          Claim ledger
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          Every material claim from the DISA briefing, verified independently.
          DISA pages are treated as first-party marketing, not as proof of
          themselves, except where the claim is “DISA currently states X.”
          Superscript numbers jump to the References section.
        </p>

        <section className="mt-10 border-t border-rule pt-6">
          <h2 className="font-display text-2xl">Overall verdict</h2>
          <p className="mt-2 font-mono text-sm tracking-[0.16em] text-cite uppercase">
            {OVERALL_VERDICT}
          </p>
          <p className="mt-3 leading-relaxed text-ink-soft">{OVERALL_EXPLAIN}</p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-2xl">Claim by claim</h2>
          <ol className="mt-4 space-y-3">
            {CLAIMS.map((c) => (
              <li
                key={c.id}
                className="rounded-md border border-rule bg-paper-2/40 p-4"
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="font-mono text-cite">{c.id}</span>
                  <span
                    className={cn(
                      "font-mono text-[0.7rem] tracking-wide",
                      VERDICT_TONE[c.verdict] ?? "text-ink",
                    )}
                  >
                    {c.verdict}
                  </span>
                  <span className="text-[0.72rem] text-muted">{c.priority}</span>
                </div>
                <p className="mt-2 font-medium leading-snug">{c.claim}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {c.evidence}
                </p>
                {c.correction ? (
                  <p className="mt-2 text-sm leading-relaxed">
                    Correction: {c.correction}
                  </p>
                ) : null}
                <div className="mt-2">
                  {c.sources.map((n) => (
                    <Cite key={n} n={n} first={c.id === 15 && n === 34} />
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10 space-y-3">
          <h2 className="font-display text-2xl">What is true</h2>
          <ul className="list-disc space-y-2 pl-5 text-ink-soft">
            {WHAT_IS_TRUE.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="font-display text-2xl">What is wrong or misleading</h2>
          <ul className="list-disc space-y-2 pl-5 text-ink-soft">
            {WHAT_IS_WRONG.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8 space-y-3">
          <h2 className="font-display text-2xl">Missing context</h2>
          <ul className="list-disc space-y-2 pl-5 text-ink-soft">
            {MISSING_CONTEXT.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </section>

        <p className="mt-10 border-t border-rule pt-4 text-sm text-muted">
          Bottom line: brief DISA as a TPA with named national labs and a local
          collection net. Do not brief overnight shipping, Quest’s 10 million
          tests as DISA’s, or a flat 25% eCCF speedup as measured fact.
        </p>

        <section className="mt-10 border-t border-rule pt-6">
          <ReferencesList />
        </section>
      </article>
    </div>
  );
}
