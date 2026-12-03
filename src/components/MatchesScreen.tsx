import { useEffect, useRef } from "react";
import type { Horse } from "../data/horses";
import { formatMatchCount } from "../lib/format";
import { freeSlots } from "../lib/matches";
import { assetUrl } from "../lib/assets";

type MatchesScreenProps = {
  matches: readonly Horse[];
  onBack: () => void;
};

const COLUMNS = 3;

/** Obrazovka „Tvoje shody“: kolečka se shodami, nebo prázdný stav. */
export function MatchesScreen({ matches, onBack }: MatchesScreenProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // Po přepnutí obrazovky ať čtečka i klávesnice začnou u nadpisu, ne v prázdnu.
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <section
      aria-labelledby="matches-title"
      className="flex min-h-0 flex-1 flex-col gap-5"
    >
      <div>
        <button
          type="button"
          onClick={onBack}
          aria-keyshortcuts="Escape"
          className="text-ink-soft hover:text-carrot-dark focus-visible:outline-carrot rounded-pill -ml-1 inline-flex items-center gap-1.5 px-2 py-1 text-base font-semibold focus-visible:outline-4"
        >
          <span aria-hidden="true">←</span> Zpět
          <span className="sr-only">ke koním</span>
        </button>
      </div>

      <h2
        ref={headingRef}
        id="matches-title"
        tabIndex={-1}
        className="font-display text-4xl leading-none font-black tracking-tight outline-none"
      >
        Tvoje shody
      </h2>

      {matches.length === 0 ? (
        <div className="rounded-card border-ink-soft/40 bg-paper text-ink-soft border-2 border-dashed px-6 py-8 text-center">
          <p className="text-lg leading-snug font-semibold text-balance">
            Zatím žádná shoda… Swipuj dál! <span aria-hidden="true">🐴💔</span>
          </p>
          <p className="mt-2 text-sm text-balance">
            I ten nejlepší hřebec musí občas přešlapovat.
          </p>
        </div>
      ) : (
        <ul
          aria-label={formatMatchCount(matches.length)}
          className="-mx-1 grid min-h-0 grid-cols-3 content-start gap-x-3 gap-y-5 overflow-y-auto px-1 pt-1 pb-4"
        >
          {matches.map((horse) => (
            <li key={horse.id} className="flex flex-col items-center gap-2">
              <img
                src={assetUrl(horse.photo)}
                alt=""
                width={96}
                height={96}
                decoding="async"
                className="border-ink bg-hay-light shadow-button aspect-square w-full max-w-24 rounded-full border-[3px] object-cover object-[50%_45%]"
              />
              <span className="text-center text-sm leading-tight font-bold text-balance">
                {horse.name}
              </span>
            </li>
          ))}
          {Array.from(
            { length: freeSlots(matches.length, COLUMNS) },
            (_, i) => (
              <li
                key={`free-${i}`}
                aria-hidden="true"
                className="flex flex-col items-center"
              >
                <span className="border-ink-soft/40 aspect-square w-full max-w-24 rounded-full border-[3px] border-dashed" />
              </li>
            ),
          )}
        </ul>
      )}
    </section>
  );
}
