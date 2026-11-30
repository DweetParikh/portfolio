import type { Marker } from "@/content/site";

export const markerBg: Record<Marker, string> = {
  yellow: "bg-marker-yellow",
  mint: "bg-marker-mint",
  orange: "bg-marker-orange",
  blue: "bg-marker-blue",
  pink: "bg-marker-pink",
  coral: "bg-marker-coral",
};

/** A marker colour at 90% alpha, for tape strips. */
export const tapeColor = (marker: Marker) =>
  `color-mix(in srgb, var(--color-marker-${marker}) 90%, transparent)`;
