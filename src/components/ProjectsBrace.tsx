/** Hand-drawn "}" spanning the three project rows (spec §8.2). */
export function ProjectsBrace() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 400"
      preserveAspectRatio="none"
      fill="none"
      stroke="var(--accent)"
      strokeWidth="3.2"
      strokeLinecap="round"
      className="deco pointer-events-none absolute top-[92px] left-[calc(100%+16px)] z-[5] h-[calc(100%-108px)] w-[52px] overflow-visible"
    >
      <path
        vectorEffect="non-scaling-stroke"
        d="M3 3 C21 4 19 22 19 62 L19 168 C19 190 25 197 37 200 C25 203 19 210 19 232 L19 338 C19 378 21 396 3 397"
      />
    </svg>
  );
}
