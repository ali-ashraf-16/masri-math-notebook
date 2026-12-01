import { Fragment, type ReactNode } from "react";

const FRACTION = /\{([^{}|]+)\|([^{}]+)\}/g;
const OPERATOR = /(\s*[=+−×÷±]\s*)/;

/** Spaces and centres the operators inside a plain run of math text. */
function renderRun(run: string, keyPrefix: string): ReactNode[] {
  return run
    .split(OPERATOR)
    .filter((part) => part !== "")
    .map((part, index) => {
      const trimmed = part.trim();
      if (trimmed.length === 1 && "=+−×÷±".includes(trimmed)) {
        return (
          <span
            className={`math-op ${trimmed === "=" ? "math-op--eq" : ""}`}
            key={`${keyPrefix}-op-${index}`}
          >
            {trimmed}
          </span>
        );
      }
      return <Fragment key={`${keyPrefix}-t-${index}`}>{part}</Fragment>;
    });
}

/**
 * Renders notebook math. `{a|b}` becomes a real stacked fraction with a clean
 * horizontal bar; operators get even spacing on both sides.
 */
export function MathText({ value, className }: { value: string; className?: string }) {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let match: RegExpExecArray | null;
  FRACTION.lastIndex = 0;

  while ((match = FRACTION.exec(value)) !== null) {
    if (match.index > cursor)
      nodes.push(...renderRun(value.slice(cursor, match.index), `r${cursor}`));
    const numerator = match[1] ?? "";
    const denominator = match[2] ?? "";
    nodes.push(
      <span
        className="math-frac"
        key={`f${match.index}`}
        role="math"
        aria-label={`${numerator} على ${denominator}`}
      >
        <span className="math-frac__num">{renderRun(numerator.trim(), `n${match.index}`)}</span>
        <span className="math-frac__den">{renderRun(denominator.trim(), `d${match.index}`)}</span>
      </span>,
    );
    cursor = match.index + match[0].length;
  }
  if (cursor < value.length) nodes.push(...renderRun(value.slice(cursor), `r${cursor}`));

  return <span className={`math-text ${className ?? ""}`}>{nodes}</span>;
}
