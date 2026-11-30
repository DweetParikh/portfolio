"use client";

import { useEffect, useState } from "react";
import { site, snippets } from "@/content/site";
import { highlightRust, type TokenKind } from "./highlightRust";
import { useReducedMotion } from "./useReducedMotion";

const tokenClass: Record<TokenKind, string> = {
  keyword: "font-medium text-red",
  call: "text-accent",
  macro: "font-medium text-accent",
  string: "text-check",
  number: "text-red",
  comment: "italic text-faint",
  plain: "",
};

const TICK_MS = 55;
const HOLD_TICKS = 70;
const REDUCED_SWITCH_MS = 5000;

type Typing = {
  index: number;
  /** Characters currently visible, newlines included. */
  count: number;
  mode: "type" | "hold" | "erase";
  held: number;
};

const initialIndex = snippets.findIndex((s) => s.file === site.hero.initialSnippet);

const fullyTyped = (index: number): Typing => ({
  index,
  count: snippets[index].code.length,
  mode: "hold",
  held: 0,
});

function tick(state: Typing): Typing {
  if (state.mode === "hold") {
    const held = state.held + 1;
    return held < HOLD_TICKS ? { ...state, held } : { ...state, mode: "erase" };
  }
  if (state.mode === "erase") {
    const count = Math.max(0, state.count - 2);
    return count > 0
      ? { ...state, count }
      : { index: (state.index + 1) % snippets.length, count: 0, mode: "type", held: 0 };
  }
  const count = state.count + 1;
  return count < snippets[state.index].code.length
    ? { ...state, count }
    : fullyTyped(state.index);
}

/** One line of code, cut off after `visible` characters. */
function Line({ text, visible }: { text: string; visible: number }) {
  // Tokenise the whole line so colours do not change while it is being typed
  const parts = highlightRust(text).reduce<{ start: number; text: string; kind: TokenKind }[]>(
    (list, token) => {
      const previous = list[list.length - 1];
      const start = previous ? previous.start + previous.text.length : 0;
      return [...list, { start, ...token }];
    },
    [],
  );

  return parts.map((part) => (
    <span key={part.start} className={tokenClass[part.kind]}>
      {part.text.slice(0, Math.max(0, visible - part.start))}
    </span>
  ));
}

export function CodeBanner() {
  const reducedMotion = useReducedMotion();
  const [state, setState] = useState<Typing>(() => fullyTyped(initialIndex));

  useEffect(() => {
    const id = reducedMotion
      ? window.setInterval(
          () => setState((s) => fullyTyped((s.index + 1) % snippets.length)),
          REDUCED_SWITCH_MS,
        )
      : window.setInterval(() => setState(tick), TICK_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  const { codeDirectory, codeDescription } = site.hero;
  const snippet = snippets[state.index];
  const count = reducedMotion ? snippet.code.length : state.count;
  const lines = snippet.code.split("\n");
  // Offset of each line's first character within the snippet
  const starts = lines.map((_, i) =>
    lines.slice(0, i).reduce((sum, line) => sum + line.length + 1, 0),
  );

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
            {state.index + 1} / {snippets.length}
          </span>
        </div>

        {/* 470 × 120 of content plus padding */}
        <pre
          aria-hidden="true"
          className="h-[146px] w-[500px] max-w-full overflow-x-auto overflow-y-hidden pt-3 pr-4 pb-3.5 pl-3.5 font-mono text-[15px] leading-6"
        >
          {lines.map((line, i) => {
            const visible = count - starts[i];
            const hasCursor = visible >= 0 && visible <= line.length;
            return (
              <div key={`${snippet.file}-${i}`} className="flex h-6">
                <span className="w-[2.2em] shrink-0 text-faint select-none">{i + 1}</span>
                <code className="font-mono">
                  <Line text={line} visible={visible} />
                  {hasCursor && <span className="code-cursor" />}
                </code>
              </div>
            );
          })}
        </pre>
        <p className="sr-only">{codeDescription}</p>
      </div>
    </div>
  );
}
