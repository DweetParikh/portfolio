import Image from "next/image";
import { site } from "@/content/site";
import { EmojiStickers } from "./EmojiSticker";
import { Entry } from "./Entry";
import { TagList } from "./TagList";

export function Experience() {
  const { heading, entries } = site.experience;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative border-b border-rule"
    >
      <h2 id="experience-heading" className="h2 px-6 pt-8 pb-5">
        {heading}
      </h2>

      {entries.map((entry) => (
        <Entry
          key={entry.title}
          title={entry.title}
          location={entry.location}
          logo={
            <Image
              src={entry.logo}
              alt=""
              width={44}
              height={44}
              className="size-11 shrink-0 rounded-[10px] border border-ink object-cover"
            />
          }
          meta={
            <>
              {entry.meta.role}
              {entry.meta.highlight && (
                <span className="bg-marker-mint px-1 font-bold text-marker-ink">
                  {entry.meta.highlight}
                </span>
              )}
              {" │ "}
              {entry.meta.dates}
            </>
          }
        >
          {entry.summary && <p className="text-[15px] text-ink2">{entry.summary}</p>}
          <ul className="list-disc pl-[38px] text-base leading-[1.55] marker:text-faint">
            {entry.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          <TagList tags={entry.tags} className="mt-1 ml-[18px]" />
        </Entry>
      ))}

      <EmojiStickers section="experience" />
    </section>
  );
}
