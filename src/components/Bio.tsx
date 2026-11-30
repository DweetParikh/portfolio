import { site } from "@/content/site";
import { EmojiStickers } from "./EmojiSticker";
import { TopFive } from "./TopFive";

export function Bio() {
  const { file, edited, heading, first, second, third } = site.bio;
  const paragraph = "text-[19px] leading-[1.65] text-ink2";

  return (
    <section
      id="bio"
      aria-labelledby="bio-heading"
      className="relative flex flex-col gap-4 border-b border-rule px-6 py-8"
    >
      <div className="flex flex-wrap justify-between gap-2 font-mono text-xs text-muted">
        <span>{file}</span>
        <span>{edited}</span>
      </div>
      <h2 id="bio-heading" className="h2">
        {heading}
      </h2>
      <p className={paragraph}>{first}</p>
      <p className={paragraph}>
        {second.before}
        <TopFive>{second.highlight}</TopFive>
        {second.after}
      </p>
      <p className={paragraph}>{third}</p>
      <EmojiStickers section="bio" />
    </section>
  );
}
