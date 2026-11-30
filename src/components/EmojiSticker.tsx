/* eslint-disable @next/next/no-img-element -- decorative stickers (spec §1) */
import { emojiPath, emojiPlacements, type EmojiSection } from "@/content/site";
import { outside } from "./margin";

/** The die-cut emoji in one section's margins (spec §8.4). */
export function EmojiStickers({ section }: { section: EmojiSection }) {
  return emojiPlacements[section].map(({ name, side, offset, top, size, rot }) => (
    <img
      key={name}
      src={emojiPath(name)}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      // Lazy images that are display:none are never downloaded
      loading="lazy"
      data-emoji={name}
      className="deco emo absolute z-[5] max-w-none"
      style={
        {
          ...outside(side, offset),
          top,
          width: size,
          height: size,
          "--rot": `${rot}deg`,
        } as React.CSSProperties
      }
    />
  ));
}
