import { techLogos } from "@/content/site";
import { TechWord } from "./TechWord";

const chip = "border border-tag px-2 py-[3px] font-mono text-xs";

export function TagList({
  tags,
  className = "",
}: {
  tags: readonly string[];
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {tags.map((tag) => (
        <li key={tag} className="flex">
          {tag in techLogos ? (
            <TechWord logos={[tag]} className={chip}>
              {tag}
            </TechWord>
          ) : (
            <span className={chip}>{tag}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
