import { ArrowUp } from "lucide-react";
import { SOURCES, flashAnchor, getSource, type Source } from "@/lib/sources";
import { useDeck } from "@/lib/store";
import { useRouterState, useNavigate } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

function SourceLine({ s }: { s: Source }) {
  const dateBit = s.date ?? "n.d";
  const accessed = s.accessed ? ` Accessed ${s.accessed}.` : "";
  const titleClose = /[?!]$/.test(s.title) ? "”" : ".”";
  return (
    <>
      <span className="font-mono text-cite">{s.id}.</span> {s.owner}. “{s.title}
      {titleClose}{" "}
      {s.site ? (
        s.italicSite ? (
          <>
            <em>{s.site}</em>, {dateBit}.
          </>
        ) : (
          <>
            {s.site}. {dateBit}.{accessed}
          </>
        )
      ) : (
        <>
          {dateBit}.{accessed}
        </>
      )}{" "}
      <a
        href={s.url}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all text-cite underline decoration-cite/30 underline-offset-2"
      >
        {s.url}
      </a>
      .
    </>
  );
}

export function ReferencesList({
  heading = "References",
  compact = false,
}: {
  heading?: string;
  compact?: boolean;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const pendingRef = useDeck((s) => s.pendingRef);
  const goToCite = useDeck((s) => s.goToCite);
  const navigate = useNavigate();

  return (
    <section className={cn("flex min-h-0 flex-col", compact && "gap-3")}>
      <h2
        className={
          compact
            ? "font-display text-[clamp(1.45rem,2.4vw,2.15rem)] leading-[1.12] tracking-tight text-ink"
            : "font-display text-2xl text-ink"
        }
      >
        {heading}
      </h2>
      <p className="mt-1 text-[0.8rem] text-muted">
        Chicago Notes and Bibliography formatting adapted for linked digital
        references. Click a number in the text to jump here. Click a URL to
        open the source.
      </p>
      <ol className={cn("mt-3 space-y-3 pb-16", compact && "space-y-2 pr-1 pb-8")}>
        {SOURCES.map((s) => (
          <li
            key={s.id}
            id={`ref-${s.id}`}
            className={cn(
              "scroll-mt-20 rounded-sm px-1 py-1 text-[0.82rem] leading-snug text-ink-soft",
              pendingRef === s.id && "bg-paper-2",
            )}
          >
            <SourceLine s={s} />
            <button
              type="button"
              className="ml-2 inline-flex size-8 items-center justify-center rounded-sm text-muted hover:bg-paper-2 hover:text-ink"
              aria-label={`Return to first citation of reference ${s.id}`}
              onClick={() => {
                const src = getSource(s.id);
                if (src.firstPath !== pathname) {
                  if (src.firstPath === "/") goToCite(s.id);
                  void navigate({
                    to: src.firstPath,
                    hash: `cite-${s.id}`,
                  });
                  return;
                }
                if (pathname === "/") goToCite(s.id);
                else flashAnchor(`cite-${s.id}`);
              }}
            >
              <ArrowUp className="size-3.5" />
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
