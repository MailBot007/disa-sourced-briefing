import { create } from "zustand";
import { REF_SLIDE_INDEX, getSource } from "@/lib/sources";

type DeckState = {
  index: number;
  overview: boolean;
  pendingRef: number | null;
  pendingCite: number | null;
  setIndex: (n: number) => void;
  next: (len: number) => void;
  prev: () => void;
  setOverview: (v: boolean) => void;
  goToRef: (n: number) => void;
  goToCite: (n: number) => void;
  clearPending: () => void;
};

export const useDeck = create<DeckState>((set) => ({
  index: 0,
  overview: false,
  pendingRef: null,
  pendingCite: null,
  setIndex: (n) => set({ index: n, overview: false }),
  next: (len) =>
    set((s) => ({ index: Math.min(len - 1, s.index + 1), overview: false })),
  prev: () => set((s) => ({ index: Math.max(0, s.index - 1), overview: false })),
  setOverview: (v) => set({ overview: v }),
  goToRef: (n) =>
    set({ index: REF_SLIDE_INDEX, overview: false, pendingRef: n, pendingCite: null }),
  goToCite: (n) => {
    const src = getSource(n);
    set({
      index: Math.max(0, src.firstSlide),
      overview: false,
      pendingCite: n,
      pendingRef: null,
    });
  },
  clearPending: () => set({ pendingRef: null, pendingCite: null }),
}));
