import { site } from "@/content/site";
import { LogoStickers } from "./LogoSticker";

export function Stack() {
  const { heading, subheading, rows } = site.stack;

  return (
    <section id="stack" aria-labelledby="stack-heading" className="relative border-b border-rule">
      <div className="px-6 pt-8 pb-5">
        <h2 id="stack-heading" className="h2 flex flex-wrap items-center gap-3">
          {heading}
          <span className="font-mono text-sm font-normal tracking-normal text-muted">
            {subheading}
          </span>
        </h2>
      </div>

      {rows.map((row, i) => (
        <div
          key={row.label}
          className="grid grid-cols-1 border-t border-rule min-[760px]:grid-cols-[minmax(0,220px)_minmax(0,1fr)]"
        >
          <h3 className="flex items-center gap-3 px-6 pt-4 pb-1 text-[15px] min-[760px]:border-r min-[760px]:border-rule min-[760px]:py-4">
            <span className="font-mono text-faint">{String(i + 1).padStart(2, "0")}</span>
            {row.label}
          </h3>
          <ul className="flex flex-wrap content-center gap-2 px-6 pt-2 pb-4 min-[760px]:py-3">
            {row.chips.map((chip) => (
              <li key={chip} className="border border-tag px-2 py-1 font-mono text-[13px]">
                {chip}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <LogoStickers />
    </section>
  );
}
