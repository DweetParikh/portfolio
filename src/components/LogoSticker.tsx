/* eslint-disable @next/next/no-img-element -- decorative stickers (spec §1) */
import { stackLogos } from "@/content/site";
import { outside } from "./margin";
import { tapeColor } from "./markers";

/** Taped logo cards beside the Stack section (spec §8.3). */
export function LogoStickers() {
  return stackLogos.map(({ name, src, side, offset, top, size, rot, tape }) => (
    <div
      key={name}
      aria-hidden="true"
      className="deco pointer-events-none absolute z-[5] border-[1.5px] border-[#161616] bg-white p-1.5 shadow-[3px_3px_0_rgba(0,0,0,0.16)]"
      style={{ ...outside(side, offset), top, transform: `rotate(${rot}deg)` }}
    >
      <span
        className="absolute -top-[7px] left-1/2 -ml-[15px] h-[13px] w-[30px]"
        style={{ background: tapeColor(tape), transform: `rotate(${-rot / 2}deg)` }}
      />
      <img
        src={src}
        alt=""
        width={size}
        height={size}
        loading="lazy"
        className="block max-w-none object-contain"
        style={{ width: size, height: size }}
      />
    </div>
  ));
}
