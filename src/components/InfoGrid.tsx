import { Fragment } from "react";
import { site } from "@/content/site";
import { ExternalLink } from "./ExternalLink";
import { TechWord } from "./TechWord";

function Row({ glyph, children }: { glyph: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className="flex size-7 shrink-0 items-center justify-center border-[1.5px] border-ink text-xs"
      >
        {glyph}
      </span>
      <div className="relative min-w-0">{children}</div>
    </div>
  );
}

const column = "flex flex-col justify-center gap-4 px-6 py-5";

export function InfoGrid() {
  const { skills, location, socials } = site.info;

  return (
    <div className="mt-8 grid grid-cols-1 divide-y divide-rule border-y border-rule font-mono text-sm min-[760px]:grid-cols-2 min-[760px]:divide-x min-[760px]:divide-y-0">
      <div className={column}>
        <Row glyph="</>">
          <span className="inline-flex flex-wrap gap-x-2.5 gap-y-2">
            {skills.map((skill, i) => (
              <Fragment key={skill.word}>
                {i > 0 && (
                  <span aria-hidden="true" className="text-faint">
                    ·
                  </span>
                )}
                <TechWord
                  logos={skill.logos}
                  className="border-b-[1.5px] border-dashed border-tag"
                >
                  {skill.word}
                </TechWord>
              </Fragment>
            ))}
          </span>
        </Row>
        <Row glyph="◎">{location}</Row>
      </div>

      <div className={column}>
        <Row glyph="@">
          <a href={`mailto:${site.email}`} className="break-all hover:text-accent">
            {site.email}
          </a>
        </Row>
        <ul className="flex flex-wrap gap-2.5">
          {socials.map((social) => (
            <li key={social.label}>
              <ExternalLink
                href={social.href}
                className="block border-[1.5px] border-ink px-2.5 py-[5px] hover:text-accent"
              >
                {social.label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
