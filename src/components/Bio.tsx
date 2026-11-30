import { site } from "@/content/site";

export function Bio() {
  const { file, edited, heading, first, second, third } = site.bio;
  const paragraph = "text-[19px] leading-[1.65] text-ink2";

  return (
    <section
      id="bio"
      aria-labelledby="bio-heading"
      className="relative flex flex-col gap-4 border-b border-rule px-6 py-8"
    >
      <div className="flex flex-wrap justify-between gap-2 font-mono text-xs text-muted">
        <span>{file}</span>
        <span>{edited}</span>
      </div>
      <h2 id="bio-heading" className="h2">
        {heading}
      </h2>
      <p className={paragraph}>{first}</p>
      <p className={paragraph}>
        {second.before}
        {/* ProofCard and lightbox arrive in Phase 3 */}
        <button
          type="button"
          className="cursor-zoom-in border-b-2 border-dashed border-marker-ink bg-marker-yellow px-1 text-marker-ink"
        >
          {second.highlight}
        </button>
        {second.after}
      </p>
      <p className={paragraph}>{third}</p>
    </section>
  );
}
