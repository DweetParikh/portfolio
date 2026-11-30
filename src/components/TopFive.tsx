"use client";

import { useLightbox } from "./LightboxContext";
import { ProofCard } from "./ProofCard";

export function TopFive({ children }: { children: React.ReactNode }) {
  const open = useLightbox();

  return (
    // Below 760px the card is placed against the section, so it stays on screen
    <span className="proof-host min-[760px]:relative min-[760px]:inline-block">
      <button
        type="button"
        onClick={(event) => open("fallSchool", 0, event.currentTarget)}
        className="cursor-zoom-in border-b-2 border-dashed border-marker-ink bg-marker-yellow px-1 text-marker-ink"
      >
        {children}
      </button>
      <ProofCard className="proof-card--inline" />
    </span>
  );
}
