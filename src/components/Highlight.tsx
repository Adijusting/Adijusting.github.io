import type { ReactNode } from "react";

/** Numbers with a unit or a plus sign: percentages, percentage points, multipliers, "50+". */
const METRIC = /([+-]?\d[\d,]*(?:\.\d+)?\s?(?:%|pp\b|x\b)|\d[\d,]*\+)/g;

/** Wraps measurable details in coloured accents so key numbers stand out from body text. */
export default function Highlight({ text }: { text: string }): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;

  for (const match of text.matchAll(METRIC)) {
    const start = match.index ?? 0;
    const token = match[0];
    if (start > last) out.push(text.slice(last, start));
    const isPercent = /(%|pp\b)/.test(token);
    out.push(
      <span key={key++} className={isPercent ? "hl hl-amber" : "hl hl-cyan"}>
        {token}
      </span>
    );
    last = start + token.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
