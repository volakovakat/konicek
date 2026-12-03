import {
  motion,
  useIsPresent,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Variants,
} from "motion/react";
import type { Horse } from "../data/horses";
import { HorseCard } from "./HorseCard";

type SwipeCardProps = {
  horse: Horse;
  onDecide: (liked: boolean) => void;
};

/** Jak daleko (px), nebo jak rychle (px/s) a aspoň kam, musí karta letět, aby to bylo rozhodnutí. */
const DISTANCE = 110;
const SPEED = 600;
const FLICK_DISTANCE = 50;

/** Směr odletu (-1 doleva, 1 doprava, 0 jen zmizet) dostává přes `custom` od AnimatePresence. */
function variants(reduce: boolean): Variants {
  return {
    enter: { scale: 0.96, y: 8 },
    center: {
      x: 0,
      y: 0,
      scale: 1,
      opacity: 1,
      transition: reduce
        ? { duration: 0 }
        : { type: "spring", stiffness: 400, damping: 32 },
    },
    exit: (direction: number) =>
      reduce || direction === 0
        ? {
            opacity: 0,
            transition: { duration: reduce ? 0.12 : 0.2 },
          }
        : {
            x: direction * 640,
            rotate: direction * 24,
            opacity: 0,
            transition: { duration: 0.35, ease: "easeIn" },
          },
  };
}

export function SwipeCard({ horse, onDecide }: SwipeCardProps) {
  const reduce = useReducedMotion() ?? false;
  // Odcházející karta musí být nad novou hned od prvního snímku. Kdyby z-index
  // nastavovala až animace odletu, nová karta by na snímek problikla navrch.
  const leaving = !useIsPresent();
  const x = useMotionValue(0);
  const tilt = useTransform(x, [-240, 0, 240], [-16, 0, 16]);
  const likeOpacity = useTransform(x, [24, DISTANCE], [0, 1]);
  const nopeOpacity = useTransform(x, [-DISTANCE, -24], [1, 0]);

  return (
    <motion.div
      className="absolute inset-0 flex cursor-grab touch-pan-y flex-col select-none active:cursor-grabbing"
      style={{ x, rotate: reduce ? 0 : tilt, zIndex: leaving ? 2 : 1 }}
      variants={variants(reduce)}
      initial="enter"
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
