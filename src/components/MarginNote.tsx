import { marginNotes } from "@/content/site";

/** A handwritten note in the margin (spec §8.1). */
export function MarginNote({
  lines,
  className,
}: {
  lines: readonly string[];
  className: string;
}) {
  return (
    <p
      aria-hidden="true"
      className={`deco pointer-events-none absolute z-[5] font-hand leading-[1.1] font-medium ${className}`}
    >
      {lines.map((line) => (
        <span key={line} className="block whitespace-nowrap">
          {line}
        </span>
      ))}
    </p>
  );
}

/**
 * The three notes positioned against the sheet itself. The min() values only
 * apply from 1400px to about 1440px, where the spec position would be cut off.
 */
export function SheetNotes() {
  const { intro, honest, stickerHint } = marginNotes;

  return (
    <>
      <MarginNote
        lines={intro}
        className="top-[292px] right-[calc(-1*min(278px,50vw-432px))] w-[250px] -rotate-5 text-[33px] text-accent"
      />
      <MarginNote
        lines={honest}
        className="top-[712px] left-[-238px] w-[210px] -rotate-4 text-[33px] text-red"
      />
      <MarginNote
        lines={stickerHint}
        className="top-[492px] right-[calc(100%+min(64px,50vw-654px))] w-[210px] -rotate-6 text-[26px] text-red"
      />
    </>
  );
}

export function ProjectsNote() {
  return (
    <MarginNote
      lines={marginNotes.projects}
      className="top-[calc(50%+36px)] left-[calc(100%+80px)] w-[200px] -translate-y-1/2 -rotate-4 text-[35px] text-accent"
    />
  );
}

export function SideQuestNote() {
  const { lead, word } = marginNotes.sideQuest;

  return (
    <div
      aria-hidden="true"
      className="deco deco-flex pointer-events-none absolute top-1/2 right-[calc(100%+10px)] z-[5] -translate-y-1/2 flex-col items-end text-red"
    >
      <div className="mr-[46px] flex -rotate-7 flex-col items-center text-center font-hand leading-none">
        <span className="text-[32px] font-medium whitespace-nowrap">{lead}</span>
        <span className="text-[56px] font-bold">{word}</span>
        <svg
          width="106"
          height="15"
          viewBox="0 0 86 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 5 C20 2 40 8 58 4 S80 3 83 5" />
          <path d="M8 10 C26 7 48 11 78 8" />
        </svg>
      </div>
      <svg
        width="136"
        height="92"
        viewBox="0 0 112 76"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 58 C14 30 34 70 42 44 C48 22 66 24 62 42 C58 58 40 50 52 34 C64 20 84 34 104 38" />
        <path d="M92 28 L105 38 L91 47" />
      </svg>
    </div>
  );
}
