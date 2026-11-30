export type TokenKind =
  | "comment"
  | "string"
  | "number"
  | "macro"
  | "keyword"
  | "call"
  | "plain";

export type Token = { text: string; kind: TokenKind };

// One capture group per kind, in priority order.
const pattern =
  /(\/\/.*)|("(?:[^"\\]|\\.)*"?)|(u64::MAX|\b\d+\b)|(\b\w+!)|(\b(?:fn|let|mut|loop|match|while)\b)|(\b\w+(?=\())/g;

const kinds: TokenKind[] = ["comment", "string", "number", "macro", "keyword", "call"];

/** Splits one line of a banner snippet into coloured tokens (spec §7.2). */
export function highlightRust(line: string): Token[] {
  const tokens: Token[] = [];
  let end = 0;

  for (const match of line.matchAll(pattern)) {
    if (match.index > end) {
      tokens.push({ text: line.slice(end, match.index), kind: "plain" });
    }
    const group = kinds.findIndex((_, i) => match[i + 1] !== undefined);
    tokens.push({ text: match[0], kind: kinds[group] });
    end = match.index + match[0].length;
  }

  if (end < line.length) tokens.push({ text: line.slice(end), kind: "plain" });
  return tokens;
}
