import { cn } from "../lib/cn";

const tokenColor = {
  kw: "text-secondary",
  fn: "text-accent",
  st: "text-emerald-300",
  cm: "text-muted italic",
  tx: "text-soft",
} as const;

export type CodeLine = ReadonlyArray<readonly [keyof typeof tokenColor, string]>;

interface CodeWindowProps {
  filename: string;
  lines: ReadonlyArray<CodeLine>;
  /** Wrap long lines (prose-like files) instead of scrolling sideways. */
  wrap?: boolean;
  className?: string;
}

/** Ink editor window with line numbers and hand-tokenised highlighting. */
export function CodeWindow({ filename, lines, wrap = false, className }: CodeWindowProps) {
  return (
    <div className={cn("theme-dark overflow-hidden rounded-xl border border-line shadow-[0_24px_60px_rgb(124_58_237/0.35)]", className)}>
      <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-red-400/80" />
        <span className="size-2.5 rounded-full bg-yellow-400/80" />
        <span className="size-2.5 rounded-full bg-emerald-400/80" />
        <span className="ml-3 truncate font-mono text-[11px] text-muted">{filename}</span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-6">
        <code>
          {lines.map((tokens, i) => (
            <div key={i} className="flex">
              <span className="mr-4 w-4 shrink-0 text-right text-muted/60 select-none">{i + 1}</span>
              <span className={wrap ? "min-w-0 whitespace-pre-wrap" : undefined}>
                {tokens.map(([kind, text], j) => (
                  <span key={j} className={tokenColor[kind]}>
                    {text}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
