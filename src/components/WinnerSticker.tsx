import { site } from "@/content/site";

/** Hover card, confetti and lightbox arrive in Phase 3. */
export function WinnerSticker() {
  const { lines, label } = site.hero.sticker;

  return (
    <button
      type="button"
      aria-label={label}
      className="absolute top-[14px] right-[14px] z-20 min-[760px]:right-[2px] flex size-[124px] rotate-12 cursor-pointer flex-col items-center justify-center rounded-full border-2 border-marker-ink bg-marker-coral text-center font-marker text-xl leading-[1.05] text-marker-ink shadow-[3px_3px_0_#111111]"
    >
      {lines.map((line) => (
        <span key={line}>{line}</span>
      ))}
    </button>
  );
}
