import { site } from "@/content/site";
import { EmojiStickers } from "./EmojiSticker";
import { SideQuestNote } from "./MarginNote";
import { markerBg } from "./markers";
import { PhotoPile } from "./PhotoPile";
import { StickyNote } from "./StickyNote";

export function OffTheClock() {
  const { heading, aside, hint, cards } = site.offTheClock;

  return (
    <section
      id="off-the-clock"
      aria-labelledby="off-the-clock-heading"
      className="relative border-b border-rule pb-12"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-6 pt-8 pb-6">
        <h2 id="off-the-clock-heading" className="h2">
          {heading}
        </h2>
        <p className="-rotate-3 font-hand text-2xl font-medium text-red">{aside}</p>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-x-[26px] gap-y-[34px] px-6">
        {cards.map((card) =>
          card.kind === "note" ? (
            <StickyNote
              key={card.title}
              title={card.title}
              copy={card.copy}
              marker={card.marker}
              rotate={card.rotate}
            />
          ) : (
            <article key={card.title} className="photo-card relative flex flex-col gap-2.5">
              <h3
                className={`-rotate-[1.5deg] self-start px-2.5 font-marker text-[26px] text-marker-ink ${markerBg[card.marker]}`}
              >
                {card.title}
              </h3>
              <p className="text-sm text-ink2">{card.copy}</p>
              {card.ticket && (
                <p className="border-y-[1.5px] border-dashed border-ink py-[5px] font-mono text-[11px] tracking-[0.06em]">
                  {card.ticket}
                </p>
              )}
              <p className="font-hand text-[19px] font-medium text-muted">{hint}</p>
              <PhotoPile
                group={card.group}
                height={card.pileHeight}
                label={card.pileLabel}
              />
            </article>
          ),
        )}
      </div>

      <SideQuestNote />
      <EmojiStickers section="offTheClock" />
    </section>
  );
}
