import type { ReactNode } from "react";

type DecisionButtonsProps = {
  horseName: string;
  canUndo: boolean;
  onNope: () => void;
  onLike: () => void;
  onUndo: () => void;
};

const base =
  "grid place-items-center rounded-full shadow-button transition-transform duration-150 " +
  "hover:-translate-y-0.5 active:translate-y-0.5 active:shadow-button-pressed motion-reduce:transition-none " +
  "focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-carrot " +
  "disabled:opacity-40 disabled:shadow-none disabled:hover:translate-y-0 disabled:cursor-not-allowed";

const big = "size-20 short:size-16";

/** Klávesová zkratka pod tlačítkem, jen tam, kde je myš (a tedy nejspíš klávesnice). */
function KeyHint({ children }: { children: ReactNode }) {
  return (
    <kbd
      aria-hidden="true"
      className="rounded-pill border-hay bg-paper text-ink-soft hidden border px-2.5 py-0.5 text-xs font-semibold whitespace-nowrap pointer-fine:block"
    >
      {children}
    </kbd>
  );
}

export function DecisionButtons({
  horseName,
  canUndo,
  onNope,
  onLike,
  onUndo,
}: DecisionButtonsProps) {
  return (
    <div className="flex items-start justify-around px-6">
      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={onNope}
          aria-label={`Ne, ${horseName} mě nebere. Další kůň`}
          aria-keyshortcuts="ArrowLeft"
          className={`${base} ${big} border-ink-soft/40 bg-paper text-ink-soft hover:text-carrot-dark border-2`}
        >
          <svg
            viewBox="0 0 24 24"
            className="short:size-8 size-9"
            aria-hidden="true"
          >
            <path
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <KeyHint>← ne</KeyHint>
      </div>

      <div className="short:pt-3 flex flex-col items-center gap-2 pt-4">
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          aria-label="Ups, vrať posledního koně"
          aria-keyshortcuts="Backspace Control+Z Meta+Z"
          className={`${base} border-ink-soft/40 bg-paper text-ink-soft hover:text-carrot-dark size-12 border-2`}
        >
          <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true">
            <path
              d="M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <KeyHint>⌫ ups</KeyHint>
      </div>

      <div className="flex flex-col items-center gap-2">
        <button
          type="button"
          onClick={onLike}
          aria-label={`Ano, ${horseName} se mi líbí`}
          aria-keyshortcuts="ArrowRight"
          className={`${base} ${big} bg-rose-dark text-paper`}
        >
          <svg
            viewBox="0 0 24 24"
            className="short:size-9 size-10"
            aria-hidden="true"
          >
            <path
              d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"
              fill="currentColor"
            />
          </svg>
        </button>
        <KeyHint>→ ano</KeyHint>
      </div>
    </div>
  );
}
