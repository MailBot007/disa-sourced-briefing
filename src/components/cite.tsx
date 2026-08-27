import { flashAnchor, getSource } from "@/lib/sources";
import { useDeck } from "@/lib/store";
import { cn } from "@/lib/utils";
import { useRouterState } from "@tanstack/react-router";

export function Cite({
  n,
  first,
  className,
}: {
  n: number;
  first?: boolean;
  className?: string;
}) {
  const goToRef = useDeck((s) => s.goToRef);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const src = getSource(n);

  return (
    <a
      id={first ? `cite-${n}` : undefined}
      href={`#ref-${n}`}
      className={cn("cite-btn", className)}
      aria-label={`Jump to reference ${n}: ${src.title}`}
      onClick={(e) => {
        if (pathname === "/") {
          e.preventDefault();
          goToRef(n);
          return;
        }
        requestAnimationFrame(() => flashAnchor(`ref-${n}`));
      }}
    >
      [{n}]
    </a>
  );
}

export function Cites({ ns, firstNs }: { ns: number[]; firstNs?: number[] }) {
  const first = new Set(firstNs ?? []);
  return (
    <>
      {ns.map((n) => (
        <Cite key={n} n={n} first={first.has(n)} />
      ))}
    </>
  );
}
