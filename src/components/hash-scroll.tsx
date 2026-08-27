import { flashAnchor } from "@/lib/sources";
import { useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";

export function HashScroll() {
  const hash = useRouterState({ select: (s) => s.location.hash });
  useEffect(() => {
    const id = hash.replace(/^#/, "");
    if (!id) return;
    let n = 0;
    let t = 0;
    const tick = () => {
      if (flashAnchor(id)) return;
      if (n++ < 24) t = window.setTimeout(tick, 50);
    };
    t = window.setTimeout(tick, 40);
    return () => window.clearTimeout(t);
  }, [hash]);
  return null;
}
