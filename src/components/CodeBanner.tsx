import { site, snippets } from "@/content/site";
import { highlightRust, type TokenKind } from "./highlightRust";

const tokenClass: Record<TokenKind, string> = {
  keyword: "font-medium text-red",
  call: "text-accent",
  macro: "font-medium text-accent",
  string: "text-check",
  number: "text-red",
  comment: "italic text-faint",
  plain: "",
};

/** Static: main.rs, fully typed. The typewriter arrives in Phase 3. */
export function CodeBanner() {
  const { codeDirectory, initialSnippet, codeDescription } = site.hero;
  const index = snippets.findIndex((s) => s.file === initialSnippet);
  const snippet = snippets[index];

  return (
    <div className="hatch hatch-banner flex h-auto items-start justify-center border border-rule px-3 pt-5 pb-[76px] min-[760px]:h-[220px] min-[760px]:pt-[22px] min-[760px]:pr-[100px] min-[760px]:pb-0 min-[760px]:pl-[166px]">
      <div className="code-card max-w-full min-w-0">
        <div className="flex items-center gap-3 border-b border-ink px-3.5 py-[7px] font-mono text-xs text-muted">
          <span aria-hidden="true" className="flex gap-1.5">
            <span className="size-2.5 rounded-full border border-ink" />
            <span className="size-2.5 rounded-full border border-ink" />
            <span className="size-2.5 rounded-full border border-ink bg-marker-yellow" />
          </span>
          <span>
            {codeDirectory}
            {snippet.file}
          </span>
          <span className="ml-auto text-faint">
            {index + 1} / {snippets.length}
          </span>
        </div>

        {/* 470 × 120 of content plus padding */}
        <pre
          aria-hidden="true"
          className="h-[146px] w-[500px] max-w-full overflow-x-auto overflow-y-hidden pt-3 pr-4 pb-3.5 pl-3.5 font-mono text-[15px] leading-6"
        >
          {snippet.code.split("\n").map((line, i) => (
            <div key={i} className="flex h-6">
              <span className="w-[2.2em] shrink-0 text-faint select-none">{i + 1}</span>
              <code className="font-mono">
                {highlightRust(line).map((token, j) => (
                  <span key={j} className={tokenClass[token.kind]}>
                    {token.text}
                  </span>
                ))}
              </code>
            </div>
          ))}
        </pre>
        <p className="sr-only">{codeDescription}</p>
      </div>
    </div>
  );
}
