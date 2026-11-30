import { site } from "@/content/site";
import { DpLogo } from "./DpLogo";
import { ExternalLink } from "./ExternalLink";
import { ThemeToggle } from "./ThemeToggle";

const linkClass = "text-[15px] font-medium hover:text-accent";

export function Nav() {
  const { links, github } = site.nav;

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 border-b border-rule px-6 py-[22px]">
      <DpLogo />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        {links.map((link) => (
          <a key={link.href} href={link.href} className={linkClass}>
            {link.label}
          </a>
        ))}
        <ExternalLink href={github.href} className={linkClass}>
          {github.label}
        </ExternalLink>
        <ThemeToggle />
      </div>
    </nav>
  );
}
