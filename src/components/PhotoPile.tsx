"use client";

import Image from "next/image";
import { useMemo, useRef } from "react";
import { mediaGroups, site } from "@/content/site";
import { useLightbox } from "./LightboxContext";
import { tapeColor } from "./markers";
import { PileVideo } from "./PileVideo";
import { useFitFan } from "./useFitFan";

/** Taped photos that fan out on hover or focus (spec §7.7). */
export function PhotoPile({
  group,
  height,
  label,
}: {
  group: "vfx" | "memecoin" | "concert";
  height: number;
  label: string;
}) {
  const open = useLightbox();
  const pileRef = useRef<HTMLDivElement>(null);
  const items = mediaGroups[group].items;
  const placements = useMemo(() => items.map((item) => item.pile), [items]);
  useFitFan(pileRef, placements);

  return (
    <div
      ref={pileRef}
      tabIndex={0}
      role="group"
      aria-label={label}
      className="pile relative"
      style={{ height }}
    >
      {items.map((item, i) => {
        const { w, sx, sy, sr, x, y, r, tape, label: caption, cropWide } = item.pile;
        const mediaClass = cropWide
          ? "block aspect-video h-auto w-full object-cover object-[center_55%]"
          : "block h-auto w-full";

        return (
          <figure
            key={item.id}
            className="pile-item"
            style={
              {
                "--sx": `${sx}px`,
                "--sy": `${sy}px`,
                "--sr": `${sr}deg`,
                "--x": `${x}px`,
                "--y": `${y}px`,
                "--r": `${r}deg`,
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
              onClick={(event) => open(group, i, event.currentTarget)}
              className="block w-full cursor-zoom-in"
            >
              {item.type === "video" ? (
                <PileVideo
                  src={item.src}
                  poster={item.poster}
                  label={item.alt}
                  width={item.width}
                  height={item.height}
                  className={mediaClass}
                />
              ) : (
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes={`${w}px`}
                  className={mediaClass}
                />
              )}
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
