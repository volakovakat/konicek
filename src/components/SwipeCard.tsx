import {
  motion,
  useIsPresent,
  useMotionValue,
  usePresenceData,
  useReducedMotion,
  useTransform,
  type Variants,
} from "motion/react";
import type { Horse } from "../data/horses";
import { useState } from "react";
import { HorseCard } from "./HorseCard";

/**
 * Co se s kartami právě děje. App to předává přes `custom` u AnimatePresence,
 * takže to vidí odcházející i nově příchozí karta.
 * - `decide`: karta odlétá na stranu `direction` (-1 ✕, 1 ♥)
 * - `undo`: vrácený kůň přilétá zpátky ze strany, kam odešel
 * - `reset`: nový začátek, karta jen zmizí
 */
export type CardMotion =
  | { kind: "decide"; direction: 1 | -1 }
  | { kind: "undo"; direction: 1 | -1 }
  | { kind: "reset" };

type SwipeCardProps = {
  horse: Horse;
  onDecide: (liked: boolean) => void;
};

/** Jak daleko (px), nebo jak rychle (px/s) a aspoň kam, musí karta letět, aby to bylo rozhodnutí. */
const DISTANCE = 110;
const SPEED = 600;
const FLICK_DISTANCE = 50;

/** Jak daleko za okraj karta odlétá a odkud se při vracení přilétá. */
const FLY = 640;

function variants(reduce: boolean): Variants {
  return {
    enter: { scale: 0.96, y: 8 },
    // Vrácený kůň přilétá ze strany; natočení dopočítá `tilt` z polohy, jako při tahání.
    returning: (m: CardMotion) =>
      reduce || m.kind !== "undo"
        ? { opacity: 0 }
        : { x: m.direction * FLY, y: 0, scale: 1, opacity: 1 },
    center: {
      x: 0,
      y: 0,
      scale: 1,
      opacity: 1,
      transition: reduce
        ? { duration: 0.15 }
        : { type: "spring", stiffness: 320, damping: 30 },
    },
    exit: (m: CardMotion) => {
      if (m.kind === "undo") {
        // Zasune se zpátky do pozadí, kde na ni čeká stejný kůň.
        return {
          scale: 0.96,
          y: 8,
          transition: reduce ? { duration: 0 } : { duration: 0.3 },
        };
      }
      if (reduce || m.kind === "reset") {
        return { opacity: 0, transition: { duration: reduce ? 0.12 : 0.2 } };
      }
      return {
        x: m.direction * FLY,
        rotate: m.direction * 24,
        opacity: 0,
        transition: { duration: 0.35, ease: "easeIn" },
      };
    },
  };
}

export function SwipeCard({ horse, onDecide }: SwipeCardProps) {
  const reduce = useReducedMotion() ?? false;
  const leaving = !useIsPresent();
  const cardMotion = (usePresenceData() as CardMotion | undefined) ?? {
    kind: "reset",
  };
  // Jak karta přišla, se rozhodne jednou při připojení.
  const [arrivedBy] = useState(cardMotion.kind);
  // Pořadí musí sedět hned od prvního snímku, ne až z animace, jinak karta problikne.
  // Odlétající karta jde přes novou; při vracení naopak přilétající přes tu, co se zasouvá.
  const zIndex = leaving ? (cardMotion.kind === "undo" ? 0 : 2) : 1;
  const x = useMotionValue(0);
  const tilt = useTransform(x, [-240, 0, 240], [-16, 0, 16]);
  const likeOpacity = useTransform(x, [24, DISTANCE], [0, 1]);
  const nopeOpacity = useTransform(x, [-DISTANCE, -24], [1, 0]);

  return (
    <motion.div
      className="absolute inset-0 flex cursor-grab touch-pan-y flex-col select-none active:cursor-grabbing"
      style={{ x, rotate: reduce ? 0 : tilt, zIndex }}
      variants={variants(reduce)}
      custom={cardMotion}
      initial={arrivedBy === "undo" ? "returning" : "enter"}
      animate="center"
      exit="exit"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.9}
      dragTransition={{ bounceStiffness: 500, bounceDamping: 30 }}
      onDragEnd={(_, info) => {
        const { x: offset } = info.offset;
        const { x: velocity } = info.velocity;
        if (
          offset > DISTANCE ||
          (offset > FLICK_DISTANCE && velocity > SPEED)
        ) {
          onDecide(true);
        } else if (
          offset < -DISTANCE ||
          (offset < -FLICK_DISTANCE && velocity < -SPEED)
        ) {
          onDecide(false);
        }
      }}
    >
      <HorseCard horse={horse} />

      {/* Razítka během tahání; čtečky dostanou výsledek přes živou oblast v App. */}
      <motion.span
        aria-hidden="true"
        style={{ opacity: likeOpacity }}
        className="font-display border-rose-dark text-rose-dark bg-paper/80 rounded-photo pointer-events-none absolute top-6 left-5 -rotate-12 border-4 px-4 py-1 text-3xl font-black tracking-tight"
      >
        ÍHAHÁ!
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={{ opacity: nopeOpacity }}
        className="font-display border-ink-soft text-ink-soft bg-paper/80 rounded-photo pointer-events-none absolute top-6 right-5 rotate-12 border-4 px-4 py-1 text-3xl font-black tracking-tight"
      >
        NEE-E
      </motion.span>
    </motion.div>
  );
}
