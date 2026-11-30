import { site } from "@/content/site";
import { EmojiStickers } from "./EmojiSticker";
import { Entry } from "./Entry";

function GraduationCap() {
  return (
    <span
      aria-hidden="true"
      className="flex size-11 shrink-0 items-center justify-center rounded-[10px] border border-ink"
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 9 12 4.5 22 9 12 13.5Z" />
        <path d="M6 11v5c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-5" />
        <path d="M22 9v6" />
      </svg>
    </span>
  );
}

export function Education() {
  const { heading, title, location, school, dates } = site.education;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative border-b border-rule"
    >
      <h2 id="education-heading" className="h2 px-6 pt-8 pb-5">
        {heading}
      </h2>
      <Entry
        logo={<GraduationCap />}
        title={title}
        location={location}
        meta={`${school} │ ${dates}`}
      />
      <EmojiStickers section="education" />
    </section>
  );
}
