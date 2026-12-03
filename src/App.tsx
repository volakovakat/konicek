import { useCallback, useEffect, useState } from "react";
import { MatchesBadge } from "./components/MatchesBadge";
import { DecisionButtons } from "./components/DecisionButtons";
import { EmptyDeck } from "./components/EmptyDeck";
import { HorseCard } from "./components/HorseCard";
import { horses } from "./data/horses";
import { decisionAnnouncement, introduce } from "./lib/announce";
import {
  currentHorse,
  decide,
  initialDeck,
  restart,
  undo,
  type DeckState,
} from "./lib/deck";

/** Klávesy nechceme chytat, když uživatelka píše nebo používá zkratky prohlížeče. */
function isTyping(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

export default function App() {
  // Zatím bez tahání a bez ukládání do localStorage.
  const [deck, setDeck] = useState<DeckState>(initialDeck);
  const [announcement, setAnnouncement] = useState(() => introduce(horses[0]));
  const horse = currentHorse(deck, horses);
  const canUndo = deck.history.length > 0;

  const choose = useCallback(
    (liked: boolean) => {
      if (!horse) return;
      const next = decide(deck, horses, liked);
      const outcome = !liked
        ? "nope"
        : next.matchIds.length > deck.matchIds.length
          ? "match"
          : "like";
      setDeck(next);
      setAnnouncement(
        decisionAnnouncement(horse, outcome, currentHorse(next, horses)),
      );
    },
    [deck, horse],
  );

  const goBack = useCallback(() => {
    if (!canUndo) return;
    const previous = undo(deck);
    const back = currentHorse(previous, horses);
    setDeck(previous);
    if (back) setAnnouncement(`Zpátky na řadě: ${introduce(back)}`);
  }, [deck, canUndo]);

  const startOver = useCallback(() => {
    setDeck(restart(deck));
    setAnnouncement(`Znovu od začátku. ${introduce(horses[0])}`);
  }, [deck]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.repeat || e.defaultPrevented || isTyping(e.target)) return;

      const undoCombo = e.key === "z" && (e.ctrlKey || e.metaKey) && !e.altKey;
      if (undoCombo || (e.key === "Backspace" && !e.ctrlKey && !e.metaKey)) {
        e.preventDefault();
        goBack();
        return;
      }

      // Alt+← je v prohlížeči „zpět“; s modifikátory koně nerozhodujeme.
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        choose(e.key === "ArrowRight");
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [choose, goBack]);

  // Fotku dalšího koně načteme dopředu, ať po rozhodnutí neprobleskne prázdná karta.
  const upcoming = horses[deck.index + 1];
  useEffect(() => {
    if (upcoming) new Image().src = upcoming.photo;
  }, [upcoming]);

  return (
    <main className="short:gap-3 short:pb-4 mx-auto flex h-dvh max-h-[60rem] w-full max-w-md flex-col gap-4 px-4 pt-4 pb-6">
      <header className="flex items-center gap-2 px-1">
        <span aria-hidden="true" className="text-3xl">
          🐴
        </span>
        <h1 className="font-display text-carrot-dark text-3xl font-black tracking-tight">
          Koníček
        </h1>
        <div className="ml-auto">
          <MatchesBadge count={deck.matchIds.length} />
        </div>
      </header>

      {horse ? (
        <HorseCard key={horse.id} horse={horse} />
      ) : (
        <EmptyDeck onRestart={startOver} onUndo={goBack} />
      )}

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      {horse && (
        <DecisionButtons
          horseName={horse.name}
          canUndo={canUndo}
          onNope={() => choose(false)}
          onLike={() => choose(true)}
          onUndo={goBack}
        />
      )}
    </main>
  );
}
