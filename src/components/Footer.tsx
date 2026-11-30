import { site } from "@/content/site";
import { EmojiStickers } from "./EmojiSticker";
import { RunnerTrack } from "./RunnerTrack";

export function Footer() {
  const { note } = site.footer;
  const [user, domain] = site.email.split("@");

  return (
    <footer className="relative flex flex-col items-start gap-4 px-6 pt-12 pb-16">
      <p className="max-w-[520px] -rotate-2 font-hand text-[32px] leading-[1.2] font-medium text-red">
        {note.before}
        <span className="inline-block rounded-[50%] border-2 border-red px-2 whitespace-nowrap">
          {note.circled}
        </span>
        {note.after}
      </p>
      <svg
        width="80"
        height="54"
        viewBox="0 0 80 54"
        fill="none"
        stroke="var(--red)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="ml-[120px]"
      >
        <path d="M6 6 C28 10 52 18 60 44" />
        <path d="M49 37 L60 47 L68 33" />
      </svg>
      <a
        href={`mailto:${site.email}`}
        className="max-w-full bg-marker-yellow px-3 py-1 text-[clamp(28px,4vw,40px)] font-bold [overflow-wrap:anywhere] text-marker-ink"
      >
        {user}
        <wbr />@{domain}
      </a>
      <RunnerTrack />
      <EmojiStickers section="footer" />
    </footer>
  );
}
