import type { Marker } from "@/content/site";
import { markerBg } from "./markers";

export function StickyNote({
  title,
  copy,
  marker,
  rotate,
}: {
  title: string;
  copy: string;
  marker: Marker;
  rotate: number;
}) {
  return (
    <article
      className={`min-h-[150px] self-start p-[18px] text-marker-ink shadow-[3px_4px_0_rgba(0,0,0,0.14)] ${markerBg[marker]}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <h3 className="font-marker text-[25px] leading-tight">{title}</h3>
      <p className="mt-2 text-sm">{copy}</p>
    </article>
  );
}
