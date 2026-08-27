import { SLIDES } from "@/components/deck/slides";
import { flashAnchor } from "@/lib/sources";
import { useDeck } from "@/lib/store";
import { cn } from "@/lib/utils";
import { useRouterState } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, LayoutGrid, X } from "lucide-react";
import { useEffect, useRef } from "react";

export function Deck() {
  const index = useDeck((s) => s.index);
  const overview = useDeck((s) => s.overview);
  const pendingRef = useDeck((s) => s.pendingRef);
  const pendingCite = useDeck((s) => s.pendingCite);
  const clearPending = useDeck((s) => s.clearPending);
  const setIndex = useDeck((s) => s.setIndex);
  const next = useDeck((s) => s.next);
  const prev = useDeck((s) => s.prev);
  const setOverview = useDeck((s) => s.setOverview);
  const goToRef = useDeck((s) => s.goToRef);
  const goToCite = useDeck((s) => s.goToCite);
  const hash = useRouterState({ select: (s) => s.location.hash });
  const slide = SLIDES[index];
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOverview(false);
        return;
      }
      if (e.key === "ArrowRight" || e.key === "PageDown") next(SLIDES.length);
      if (e.key === "ArrowLeft" || e.key === "PageUp") prev();
      if (e.key === "g") setOverview(!overview);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, setOverview, overview]);

  useEffect(() => {
    const ref = /^#?ref-(\d+)$/.exec(hash);
    if (ref) goToRef(Number(ref[1]));
    const cite = /^#?cite-(\d+)$/.exec(hash);
    if (cite) goToCite(Number(cite[1]));
  }, [hash, goToRef, goToCite]);

  useEffect(() => {
    const id = pendingRef
      ? `ref-${pendingRef}`
      : pendingCite
        ? `cite-${pendingCite}`
        : null;
    if (!id) return;
    const t = window.setTimeout(() => {
      flashAnchor(id);
      clearPending();
    }, 40);
    return () => window.clearTimeout(t);
  }, [index, pendingRef, pendingCite, clearPending]);

  return (
    <div className="flex h-[calc(100dvh-3.25rem)] flex-col bg-stage">
      <div
        className="relative min-h-0 flex-1 p-2 sm:p-4"
        onTouchStart={(e) => {
          touchX.current = e.changedTouches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const start = touchX.current;
          touchX.current = null;
          if (start == null) return;
          const dx = e.changedTouches[0].clientX - start;
          if (dx < -50) next(SLIDES.length);
          if (dx > 50) prev();
        }}
      >
        {overview ? (
          <div className="grid h-full grid-cols-2 gap-2 overflow-auto sm:grid-cols-3 lg:grid-cols-4">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(i)}
                className={cn(
                  "flex flex-col items-start rounded-md border p-3 text-left",
                  i === index
                    ? "border-cite bg-stage-3"
                    : "border-paper/12 bg-stage-2 hover:border-paper/25",
                )}
              >
                <span className="font-mono text-[0.62rem] text-fog">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 font-display text-base leading-snug">
                  {s.title}
                </span>
              </button>
            ))}
          </div>
        ) : (
          <article className="slide-enter mx-auto flex h-full max-w-5xl flex-col overflow-hidden rounded-xl bg-paper text-ink shadow-panel">
            <div className="min-h-0 flex-1 overflow-auto p-3 sm:p-5">
              {slide.node}
            </div>
          </article>
        )}
      </div>

      <footer className="flex items-center justify-between gap-2 border-t border-paper/10 px-2 py-2 sm:px-4">
        <button
          type="button"
          className="flex size-11 items-center justify-center rounded-sm text-fog hover:bg-stage-3 hover:text-paper"
          onClick={prev}
          aria-label="Previous slide"
        >
          <ChevronLeft className="size-5" />
        </button>
        <p className="min-w-0 truncate font-mono text-[0.7rem] tracking-[0.14em] text-fog uppercase">
          {String(index + 1).padStart(2, "0")} / {String(SLIDES.length).padStart(2, "0")}
          <span className="hidden sm:inline"> · {slide.kicker}</span>
        </p>
        <div className="flex items-center">
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-sm text-fog hover:bg-stage-3 hover:text-paper"
            onClick={() => setOverview(!overview)}
            aria-label={overview ? "Close overview" : "Overview"}
          >
            {overview ? <X className="size-4" /> : <LayoutGrid className="size-4" />}
          </button>
          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-sm text-fog hover:bg-stage-3 hover:text-paper"
            onClick={() => next(SLIDES.length)}
            aria-label="Next slide"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
