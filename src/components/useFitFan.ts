"use client";

import { useEffect, type RefObject } from "react";
import type { PilePlacement } from "@/content/site";

const SCALE = 1.06;
const EDGE = 8;

/** Left and right reach of a fanned pile, measured from the centre of the pile. */
function reach(figures: HTMLElement[], placements: PilePlacement[], spread: number) {
  let left = 0;
  let right = 0;
  figures.forEach((figure, i) => {
    const { x, r } = placements[i];
    const half = figure.offsetWidth / 2;
    const height = figure.offsetHeight;
    const angle = (r * Math.PI) / 180;
    // Corners relative to the transform origin at 50% 90%
    for (const cx of [-half, half]) {
      for (const cy of [-0.9 * height, 0.1 * height]) {
        const px = x * spread + SCALE * (cx * Math.cos(angle) - cy * Math.sin(angle));
        left = Math.min(left, px);
        right = Math.max(right, px);
      }
    }
  });
  return { left, right };
}

/**
 * Keeps a fanned pile on screen. Where it already fits, nothing changes;
 * otherwise the fan is shifted inwards and, on very narrow screens, tightened.
 */
export function useFitFan(ref: RefObject<HTMLElement | null>, placements: PilePlacement[]) {
  useEffect(() => {
    const pile = ref.current;
    if (!pile) return;

    function fit() {
      if (!pile) return;
      const figures = [...pile.querySelectorAll("figure")];
      const viewport = document.documentElement.clientWidth;
      const box = pile.getBoundingClientRect();
      const centre = box.left + box.width / 2;
      const room = viewport - EDGE * 2;

      let spread = 1;
      let { left, right } = reach(figures, placements, spread);
      while (right - left > room && spread > 0) {
        spread = Math.max(0, spread - 0.05);
        ({ left, right } = reach(figures, placements, spread));
      }

      let nudge = 0;
      if (centre + left < EDGE) nudge = EDGE - (centre + left);
      else if (centre + right > viewport - EDGE) nudge = viewport - EDGE - (centre + right);

      pile.style.setProperty("--spread", String(spread));
      pile.style.setProperty("--nudge", `${nudge}px`);
    }

    // Fires once straight away, then whenever the layout changes
    const observer = new ResizeObserver(fit);
    observer.observe(document.documentElement);
    observer.observe(pile);
    pile.addEventListener("pointerenter", fit);
    pile.addEventListener("focusin", fit);
    return () => {
      observer.disconnect();
      pile.removeEventListener("pointerenter", fit);
      pile.removeEventListener("focusin", fit);
    };
  }, [ref, placements]);
}
