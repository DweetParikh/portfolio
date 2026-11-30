import Image from "next/image";
import { site } from "@/content/site";

/**
 * Preview of the winners announcement. Shown while the surrounding
 * `.proof-host` is hovered or holds focus. Built from spans so it can sit
 * inside a paragraph.
 */
export function ProofCard({ className }: { className: string }) {
  const { media, caption, hint } = site.proofCard;

  return (
    <span aria-hidden="true" className={`proof-card ${className}`}>
      <span className="proof-tape" />
      <Image
        src={media.src}
        alt=""
        fetchPriority="low"
        width={media.width}
        height={media.height}
        sizes="(max-width: 512px) 86vw, 420px"
        className="block h-auto w-full"
      />
      <span className="flex flex-wrap items-center justify-between gap-x-3 pt-1.5">
        <span className="font-mono text-[11px] text-muted">{caption}</span>
        <span className="font-hand text-[22px] font-medium text-red">{hint}</span>
      </span>
    </span>
  );
}
