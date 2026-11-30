import Image from "next/image";
import { site } from "@/content/site";
import { EmojiStickers } from "./EmojiSticker";
import { ProjectsNote } from "./MarginNote";
import { ProjectsBrace } from "./ProjectsBrace";
import { ExternalLink } from "./ExternalLink";
import { TagList } from "./TagList";

type Project = (typeof site.projects.items)[number];

const badgeColor = {
  orange: "bg-marker-orange",
  mint: "bg-marker-mint",
};

function LogoTile({ logo }: { logo: NonNullable<Project["logo"]> }) {
  const tile = "size-16 shrink-0 overflow-hidden rounded-2xl border border-ink";

  if (logo.variant === "onBlack") {
    return (
      <div className={`${tile} flex items-center justify-center bg-black`}>
        <Image
          src={logo.src}
          alt=""
          width={logo.width}
          height={logo.height}
          sizes="56px"
          className="size-14 object-contain"
        />
      </div>
    );
  }

  return (
    <Image
      src={logo.src}
      alt=""
      width={logo.width}
      height={logo.height}
      sizes="64px"
      className={`${tile} object-cover`}
    />
  );
}

export function Projects() {
  const { heading, items, demoLabel, codeLabel } = site.projects;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative border-b border-rule">
      <h2 id="projects-heading" className="h2 px-6 pt-8 pb-5">
        {heading}
        <sup className="ml-1 align-super text-sm font-normal tracking-normal text-muted">
          ({items.length})
        </sup>
      </h2>

      {items.map((project) => (
        <article key={project.name} className="flex gap-5 border-t border-rule p-6">
          {project.logo && <LogoTile logo={project.logo} />}
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <div className="flex items-center gap-3">
                <h3 className="text-[21px] font-semibold">{project.name}</h3>
                {project.badge && (
                  <span
                    className={`border border-marker-ink px-1.5 py-px font-mono text-[11px] text-marker-ink ${badgeColor[project.badge.color]}`}
                  >
                    {project.badge.text}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-4 font-mono text-[13px]">
                {project.demo && (
                  <ExternalLink
                    href={project.demo}                    className="border border-marker-ink bg-marker-yellow px-2 py-[3px] text-marker-ink"
                  >
                    {demoLabel}
                  </ExternalLink>
                )}
                <ExternalLink href={project.code} className="underline underline-offset-4 hover:text-accent">
                  {codeLabel}
                </ExternalLink>
              </div>
            </div>
            <p className="text-base leading-[1.55] text-ink2">{project.description}</p>
            <TagList tags={project.tags} />
          </div>
        </article>
      ))}

      <ProjectsBrace />
      <ProjectsNote />
      <EmojiStickers section="projects" />
    </section>
  );
}
