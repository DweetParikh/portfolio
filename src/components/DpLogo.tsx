import { site } from "@/content/site";

/** Static state of the logo: "DP" in a drawn square. The loop arrives in Phase 3. */
export function DpLogo() {
  return (
    <a
      href="#top"
      aria-label={site.nav.homeLabel}
      className="relative block h-[34px] w-[46px] overflow-hidden font-mono font-medium"
    >
      <svg
        width="46"
        height="34"
        viewBox="0 0 46 34"
        aria-hidden="true"
        className="absolute top-0 left-0"
      >
        <path d="M1 1 H45 V33 H1 Z" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[15px]">
        {site.nav.logoText}
      </span>
    </a>
  );
}
