/* eslint-disable @next/next/no-img-element -- decorative stickers (spec §1) */
"use client";

import { useRef, useState } from "react";
import { emojiPath, site, stickerEmoji } from "@/content/site";

const SIZE = 62;
const KEEP = 40;

type Sticker = { id: number; emoji: string; x: number; y: number; rot: number };

const between = (min: number, max: number) => min + Math.random() * (max - min);

/** A random spot in the left margin, within the part of the page on screen. */
function keyboardSpot() {
  const sheet = document.querySelector(".sheet")?.getBoundingClientRect();
  const half = SIZE / 2;
  return {
    x: between(half, Math.max(half, (sheet?.left ?? 0) - half)),
    y: window.scrollY + between(half, window.innerHeight - half),
  };
}

/** The sticker gun: click the bare graph paper to slap on an emoji (spec §7.9). */
export function PaperBackground() {
  const [stickers, setStickers] = useState<Sticker[]>([]);
  const nextId = useRef(0);
  const gunRef = useRef<HTMLButtonElement>(null);

  function slap(event: React.MouseEvent<HTMLButtonElement>) {
    const { offsetX, offsetY } = event.nativeEvent;
    // Keyboard "clicks" have no pointer position
    const fromKeyboard = event.detail === 0 || (offsetX === 0 && offsetY === 0);
    const spot = fromKeyboard ? keyboardSpot() : { x: offsetX, y: offsetY };

    const sticker: Sticker = {
      id: nextId.current++,
      emoji: stickerEmoji[Math.floor(Math.random() * stickerEmoji.length)],
      rot: between(-22, 22),
      ...spot,
    };
    setStickers((list) => [...list, sticker].slice(-KEEP));
  }

  function reset() {
    setStickers([]);
    gunRef.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <button
        ref={gunRef}
        type="button"
        aria-label={site.stickerGun.label}
        onClick={slap}
        className="gun absolute inset-0 z-0 cursor-copy bg-transparent focus-visible:-outline-offset-4"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
        {stickers.map((s) => (
          <img
            key={s.id}
            src={emojiPath(s.emoji)}
            alt=""
            width={SIZE}
            height={SIZE}
            className="slap sticker-edge absolute max-w-none"
            style={
              {
                left: s.x - SIZE / 2,
                top: s.y - SIZE / 2,
                "--rot": `${s.rot}deg`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      {stickers.length > 0 && (
        <button
          type="button"
          onClick={reset}
          className="fixed bottom-5 left-5 z-[150] min-h-11 -rotate-2 cursor-pointer border-[1.5px] border-[#111111] bg-marker-yellow px-3 font-hand text-2xl font-medium text-marker-ink shadow-[3px_3px_0_#111111]"
        >
          {site.stickerGun.reset(stickers.length)}
        </button>
      )}
    </>
  );
}
