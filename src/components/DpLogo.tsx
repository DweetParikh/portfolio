import { site } from "@/content/site";

/** 7s CSS loop: draw, highlight, build, finish, erase (spec §7.1). */
export function DpLogo() {
  const { command, cursor, check, done } = site.logoLoop;
  const state =
    "absolute inset-0 z-[1] flex items-center justify-center whitespace-nowrap";

  // The words are drawn by CSS from data-text, so the link's only name is its label
  return (
    // Reserves the widest state, so the nav never re-wraps while the logo grows
    <div className="w-[150px] shrink-0">
      <a
        href="#top"
        aria-label={site.nav.homeLabel}
        className="dp relative block h-[34px] w-[46px] overflow-hidden font-mono font-medium"
      >
        <span aria-hidden="true" className="dp-hl" />
        <svg
          width="46"
          height="34"
          viewBox="0 0 46 34"
          aria-hidden="true"
          className="dp-svg absolute top-0 left-0"
        >
          <path
            className="dp-ink"
            d="M1 1 H45 V33 H1 Z"
            pathLength="100"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
        <span
          aria-hidden="true"
          data-text={site.nav.logoText}
          className={`dp-text dp-idle text-[15px] ${state}`}
        />
        <span aria-hidden="true" className={`dp-build text-sm ${state}`}>
          <span data-text={command} className="dp-text" />
          <span data-text={cursor} className="dp-text dp-cursor" />
        </span>
        <span aria-hidden="true" className={`dp-done gap-[1ch] text-sm ${state}`}>
          <span data-text={check} className="dp-text font-bold text-check" />
          <span data-text={done} className="dp-text" />
        </span>
      </a>
    </div>
  );
}
