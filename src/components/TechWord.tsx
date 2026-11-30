import Image from "next/image";
import { techLogos } from "@/content/site";

/** A word or tag whose logos pop up on hover or focus (spec §7.6). */
export function TechWord({
  children,
  logos,
  className = "",
}: {
  children: React.ReactNode;
  logos: readonly string[];
  className?: string;
}) {
  return (
    <span
      tabIndex={0}
      className={`tech-word inline-block cursor-default whitespace-nowrap ${className}`}
    >
      {children}
      <span aria-hidden="true" className={logos.length > 1 ? "lg-pop lg-pop--wide" : "lg-pop"}>
        {logos.map((name) => (
          <Image
            key={name}
            src={techLogos[name]}
            alt=""
            width={44}
            height={44}
            fetchPriority="low"
            className="size-11 max-w-none object-contain"
          />
        ))}
      </span>
    </span>
  );
}
