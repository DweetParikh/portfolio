import Image from "next/image";
import { site, type PileItem } from "@/content/site";
import { tapeColor } from "./markers";

/** Stacked state only. Fanning, video playback and the lightbox arrive in Phase 3. */
export function PhotoPile({
  items,
  height,
  label,
}: {
  items: PileItem[];
  height: number;
  label: string;
}) {
  return (
    <div tabIndex={0} role="group" aria-label={label} className="pile relative" style={{ height }}>
      {items.map((item, i) => {
        const { w, sx, sy, sr, x, y, r, tape, label: caption, cropWide } = item.pile;
        const vars = {
          "--sx": `${sx}px`,
          "--sy": `${sy}px`,
          "--sr": `${sr}deg`,
          "--x": `${x}px`,
          "--y": `${y}px`,
          "--r": `${r}deg`,
        };

        return (
          <figure
            key={item.id}
            className="pile-item"
            style={
              {
                ...vars,
                // 6px padding and 1px border on each side
                width: w + 14,
                marginLeft: -(w + 12) / 2,
                zIndex: i + 1,
                transitionDelay: `${i * 35}ms`,
              } as React.CSSProperties
            }
          >
            <span aria-hidden="true" className="pile-tape" style={{ background: tapeColor(tape) }} />
            <button
              type="button"
              aria-label={`${site.offTheClock.openPrefix} ${item.caption}`}
              className="block w-full cursor-zoom-in"
            >
              <Image
                src={item.type === "video" ? item.poster : item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes={`${w}px`}
                className={
                  cropWide
                    ? "block aspect-video h-auto w-full object-cover object-[center_55%]"
                    : "block h-auto w-full"
                }
              />
            </button>
            {caption && (
              <figcaption className="pt-[5px] font-mono text-[11px] text-[#555555]">
                {caption}
              </figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );
}
