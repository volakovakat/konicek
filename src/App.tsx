import { AnimatePresence } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { MatchesBadge } from "./components/MatchesBadge";
import { DecisionButtons } from "./components/DecisionButtons";
import { EmptyDeck } from "./components/EmptyDeck";
import { HorseCard } from "./components/HorseCard";
import { MatchDialog } from "./components/MatchDialog";
import { MatchesScreen } from "./components/MatchesScreen";
import { SwipeCard, type CardMotion } from "./components/SwipeCard";
import { horses } from "./data/horses";
import { decisionAnnouncement, introduce } from "./lib/announce";
import {
  currentHorse,
  decide,
  justMatchedId,
  lastDirection,
  restart,
  undo,
  type DeckState,
} from "./lib/deck";
import { matchedHorses } from "./lib/matches";
import { browserStorage, loadDeck, saveDeck } from "./lib/storage";
import { assetUrl } from "./lib/assets";

/** Klávesy nechceme chytat, když uživatelka píše nebo používá zkratky prohlížeče. */
function isTyping(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}

export default function App() {
  const [deck, setDeck] = useState<DeckState>(() =>
    loadDeck(browserStorage(), horses),
  );
  const horse = currentHorse(deck, horses);
  const [announcement, setAnnouncement] = useState(() =>
    horse ? introduce(horse) : "Došli koně.",
  );
  /** Jak se mají karty pohnout při příští změně: odlet, návrat, nebo jen zmizení. */
  const [cardMotion, setCardMotion] = useState<CardMotion>({ kind: "reset" });
  const [matchId, setMatchId] = useState<string>();
  const matchedHorse = horses.find((h) => h.id === matchId);
  const canUndo = deck.history.length > 0;
  const [view, setView] = useState<"swipe" | "matches">("swipe");
  const badgeRef = useRef<HTMLButtonElement>(null);
  /** Po návratu ze shod vrátíme fokus na tlačítko, odkud uživatelka přišla. */
  const focusBadge = useRef(false);

  const openMatches = useCallback(() => {
    setView("matches");
    setAnnouncement("");
  }, []);

  const closeMatches = useCallback(() => {
    focusBadge.current = true;
    setView("swipe");
  }, []);

  useEffect(() => {
    if (view === "swipe" && focusBadge.current) {
      focusBadge.current = false;
      badgeRef.current?.focus();
    }
  }, [view]);

  useEffect(() => saveDeck(browserStorage(), deck), [deck]);

  const choose = useCallback(
    (liked: boolean) => {
      if (!horse) return;
      const next = decide(deck, horses, liked);
      const outcome = !liked
        ? "nope"
        : next.matchIds.length > deck.matchIds.length
          ? "match"
          : "like";
      setCardMotion({ kind: "decide", direction: liked ? 1 : -1 });
      setDeck(next);
      setMatchId(justMatchedId(next));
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
    setCardMotion({ kind: "undo", direction: lastDirection(deck) ?? 1 });
    setDeck(previous);
    if (back) setAnnouncement(`Zpátky na řadě: ${introduce(back)}`);
  }, [deck, canUndo]);

  const startOver = useCallback(() => {
    setCardMotion({ kind: "reset" });
    setDeck(restart(deck));
    setAnnouncement(`Znovu od začátku. ${introduce(horses[0])}`);
  }, [deck]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.repeat || e.defaultPrevented || isTyping(e.target)) return;
      // Nad oknem shody se nerozhoduje; to si klávesy (Tab, Esc, Enter) řeší samo.
      if (matchId) return;

      if (view === "matches") {
        if (e.key === "Escape") {
          e.preventDefault();
          closeMatches();
        }
        return;
      }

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
  }, [choose, goBack, matchId, view, closeMatches]);

  // Další kůň čeká pod kartou, takže fotku přespříštího načteme dopředu:
  // po rozhodnutí se dostane dospod a nesmí tam probliknout prázdný.
  const upcoming = horses[deck.index + 1];
  const afterUpcoming = horses[deck.index + 2];
  useEffect(() => {
    if (afterUpcoming) new Image().src = assetUrl(afterUpcoming.photo);
  }, [afterUpcoming]);

  return (
    <main className="short:gap-3 short:pb-4 mx-auto flex h-dvh max-h-[60rem] w-full max-w-md flex-col gap-4 px-4 pt-4 pb-6">
      {view === "matches" ? (
        <MatchesScreen
          matches={matchedHorses(deck.matchIds, horses)}
          onBack={closeMatches}
        />
      ) : (
        <>
          <header className="flex items-center gap-2 px-1">
            <span aria-hidden="true" className="text-3xl">
              🐴
            </span>
            <h1 className="font-display text-carrot-dark text-3xl font-black tracking-tight">
              Koníček
            </h1>
            <div className="ml-auto">
              <MatchesBadge
                ref={badgeRef}
                count={deck.matchIds.length}
                onOpen={openMatches}
              />
            </div>
          </header>

          <div className="relative flex min-h-0 flex-1 flex-col">
            {!horse && <EmptyDeck onRestart={startOver} onUndo={goBack} />}

            {/* Další kůň čeká pod kartou, ať je při tahání vidět, kdo jde na řadu. */}
            {upcoming && (
              <div
                aria-hidden="true"
                inert
                className="absolute inset-0 flex translate-y-2 scale-[0.96] flex-col opacity-90"
              >
                <HorseCard key={upcoming.id} horse={upcoming} />
              </div>
            )}

            <AnimatePresence custom={cardMotion} initial={false}>
              {horse && (
                <SwipeCard key={horse.id} horse={horse} onDecide={choose} />
              )}
            </AnimatePresence>
          </div>
        </>
      )}

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      {view === "swipe" && horse && (
        <DecisionButtons
          horseName={horse.name}
          canUndo={canUndo}
          onNope={() => choose(false)}
          onLike={() => choose(true)}
          onUndo={goBack}
        />
      )}

      {matchedHorse && (
        <MatchDialog
          key={matchedHorse.id}
          horse={matchedHorse}
          onClose={() => setMatchId(undefined)}
        />
      )}
    </main>
  );
}
