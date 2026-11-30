import type { Side } from "@/content/site";

/** Places a decoration outside its section, `offset` px from the sheet edge. */
export const outside = (side: Side, offset: number): React.CSSProperties =>
  side === "left"
    ? { right: `calc(100% + ${offset}px)` }
    : { left: `calc(100% + ${offset}px)` };
