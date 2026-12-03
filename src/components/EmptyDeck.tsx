import { useEffect, useRef } from "react";

type EmptyDeckProps = {
  onRestart: () => void;
  onUndo: () => void;
};

/** Konec stáje: místo karty, když už žádný kůň nezbývá. */
export function EmptyDeck({ onRestart, onUndo }: EmptyDeckProps) {
  const restartRef = useRef<HTMLButtonElement>(null);

  // Tlačítko, které mělo fokus, zmizelo s poslední kartou; ať klávesnice neskončí v prázdnu.
  useEffect(() => {
    restartRef.current?.focus();
  }, []);

  return (
    <section
      aria-labelledby="empty-deck-title"
      className="rounded-card bg-paper shadow-card border-hay flex min-h-0 flex-1 flex-col items-center justify-center gap-4 border-2 border-dashed px-6 text-center"
    >
      <span aria-hidden="true" className="text-6xl">
        🐴
      </span>
      <h2
        id="empty-deck-title"
        className="font-display text-4xl leading-none font-black tracking-tight text-balance"
      >
        Došli koně!
      </h2>
      <p className="text-ink-soft max-w-[28ch] text-base leading-snug text-balance">
        Celá stáj je prohlédnutá. Seno došlo, kopyta bolí, pro dnešek
        odstrojeno.
      </p>
      <button
        ref={restartRef}
        type="button"
        onClick={onRestart}
        className="rounded-pill bg-carrot-dark text-paper shadow-button active:shadow-button-pressed focus-visible:outline-carrot mt-2 px-6 py-3 text-base font-bold transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-4 focus-visible:outline-offset-4 active:translate-y-0.5 motion-reduce:transition-none"
      >
        Projet stáj znovu
      </button>
      <button
        type="button"
        onClick={onUndo}
        className="text-ink-soft hover:text-carrot-dark focus-visible:outline-carrot rounded-pill px-3 py-1 text-sm font-semibold underline underline-offset-4 focus-visible:outline-4"
      >
        Ups, vrať posledního koně
      </button>
    </section>
  );
}
