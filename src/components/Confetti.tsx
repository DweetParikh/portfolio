/* eslint-disable @next/next/no-img-element -- decorative stickers (spec §1) */
import { confettiEmoji, emojiPath } from "@/content/site";

export type Particle = {
  emoji: string;
  size: number;
  dx: number;
  dy: number;
  spin: number;
};

export type Burst = { x: number; y: number; particles: Particle[] };

const COUNT = 14;
const between = (min: number, max: number) => min + Math.random() * (max - min);

/** Particles spread evenly around a circle, with a little jitter (spec §7.4). */
export function createBurst(x: number, y: number): Burst {
  const particles = Array.from({ length: COUNT }, (_, i) => {
    const angle = (i / COUNT) * Math.PI * 2 + between(-0.2, 0.2);
    const distance = between(110, 190);
    return {
      emoji: confettiEmoji[i % confettiEmoji.length],
      size: between(30, 40),
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance,
      spin: between(-200, 200),
    };
  });
  return { x, y, particles };
}

/** Fixed to the viewport, so flying particles never widen the page. */
export function Confetti({ x, y, particles }: Burst) {
  return (
    <span aria-hidden="true" className="pointer-events-none fixed z-40" style={{ left: x, top: y }}>
      {particles.map((p, i) => (
        <img
          key={i}
          src={emojiPath(p.emoji)}
          alt=""
          className="confetti absolute max-w-none"
          style={
            {
              width: p.size,
              height: p.size,
              left: -p.size / 2,
              top: -p.size / 2,
              animationDelay: `${i * 12}ms`,
              "--dx": `${p.dx}px`,
              "--dy": `${p.dy}px`,
              "--r": `${p.spin}deg`,
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  );
}
