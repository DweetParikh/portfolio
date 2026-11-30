"use client";

import { useEffect, useRef, useState } from "react";
import { confettiEmoji, emojiPath, site } from "@/content/site";
import { Confetti, createBurst, type Burst } from "./Confetti";
import { useLightbox } from "./LightboxContext";
import { ProofCard } from "./ProofCard";
import { useReducedMotion } from "./useReducedMotion";

export function WinnerSticker() {
  const { lines, label } = site.hero.sticker;
  const open = useLightbox();
  const reducedMotion = useReducedMotion();
  const [burst, setBurst] = useState<Burst | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(window.clearTimeout);
  }, []);

  /** Warms the cache so the first burst is not blank. */
  function preload() {
    confettiEmoji.forEach((name) => {
      new window.Image().src = emojiPath(name);
    });
  }

  function handleClick(button: HTMLButtonElement) {
    if (reducedMotion) {
      open("fallSchool", 0, button);
      return;
    }
    if (burst) return;

    const box = button.getBoundingClientRect();
    setBurst(createBurst(box.left + box.width / 2, box.top + box.height / 2));
    timers.current.push(
      window.setTimeout(() => open("fallSchool", 0, button), 700),
      window.setTimeout(() => setBurst(null), 1000),
    );
  }

  return (
    // Static wrapper: the button and card both position against the hero
    <div className="proof-host">
      <button
        type="button"
        aria-label={label}
        onPointerEnter={preload}
        onFocus={preload}
        onClick={(event) => handleClick(event.currentTarget)}
        // Smaller and higher on phones, so it never covers the code
        className="absolute top-1 right-[14px] z-20 flex size-24 rotate-12 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-marker-ink bg-marker-coral text-center font-marker text-base leading-[1.05] text-marker-ink shadow-[3px_3px_0_#111111] min-[760px]:top-[14px] min-[760px]:size-[124px] min-[760px]:text-xl min-[880px]:right-[2px]"
      >
        {lines.map((line) => (
          // The trailing space keeps the words separate for screen readers
          <span key={line}>{line} </span>
        ))}
      </button>
      <ProofCard className="proof-card--sticker" />
      {burst && <Confetti {...burst} />}
    </div>
  );
}
