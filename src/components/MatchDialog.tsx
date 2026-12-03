import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Horse } from "../data/horses";
import { assetUrl } from "../lib/assets";

type MatchDialogProps = {
  horse: Horse;
  onClose: () => void;
};

/** „Je to shoda!“ Modální okno přes nativní <dialog>: fokus, Esc a pozadí řeší prohlížeč. */
export function MatchDialog({ horse, onClose }: MatchDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const reduce = useReducedMotion();
  const [triedToWrite, setTriedToWrite] = useState(false);

  // Bez úklidu: close() by v StrictMode vyvolal `close` a okno by hned zase zavřelo.
  // Odpojený <dialog> z DOMu zmizí i s pozadím sám.
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="match-title"
      aria-describedby="match-text"
      onClose={onClose}
      className="text-ink backdrop:bg-ink/55 m-auto w-[min(22rem,calc(100%-2rem))] overflow-visible bg-transparent"
    >
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={
          reduce
            ? { duration: 0.15 }
            : { type: "spring", stiffness: 380, damping: 22 }
        }
        className="rounded-card bg-paper shadow-card border-hay flex flex-col items-center gap-5 border-2 px-6 pt-7 pb-5 text-center"
      >
        <h2
          id="match-title"
          className="font-display text-4xl leading-none font-black tracking-tight"
        >
          Je to shoda! <span aria-hidden="true">💘</span>
        </h2>

        <div aria-hidden="true" className="flex items-center">
          <img
            src={assetUrl("/ty.svg")}
            alt=""
            width={600}
            height={800}
            className="border-carrot-dark bg-hay-light size-24 rounded-full border-4 object-cover object-[50%_45%]"
          />
          <span className="bg-rose-dark text-paper z-10 -mx-3 grid size-9 place-items-center rounded-full text-lg">
            ♥
          </span>
          <img
            src={assetUrl(horse.photo)}
            alt=""
            className="border-rose-dark bg-hay-light size-24 rounded-full border-4 object-cover object-[50%_45%]"
          />
        </div>

        <p
          id="match-text"
          aria-live="polite"
          className="text-ink-soft min-h-12 text-base leading-snug text-balance"
        >
          {triedToWrite
            ? `${horse.name} má zrovna plnou pusu sena. Zkus to za chvilku! 🥕`
            : `Ty a ${horse.name} se máte rádi. Tohle chce oslavu u žlabu.`}
        </p>

        <button
          type="button"
          onClick={() => setTriedToWrite(true)}
          className="rounded-pill bg-rose-dark text-paper shadow-button active:shadow-button-pressed focus-visible:outline-carrot w-full px-6 py-3 text-base font-bold transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-4 focus-visible:outline-offset-4 active:translate-y-0.5 motion-reduce:transition-none"
        >
          Napsat zprávu
        </button>
        <button
          type="button"
          onClick={() => ref.current?.close()}
          className="text-ink-soft hover:text-carrot-dark focus-visible:outline-carrot rounded-pill px-3 py-1 text-sm font-semibold underline underline-offset-4 focus-visible:outline-4"
        >
          Hledat dál
        </button>
      </motion.div>
    </dialog>
  );
}
