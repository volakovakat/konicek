import type { Horse } from "../data/horses";
import { formatAge } from "./format";

type Introducible = Pick<Horse, "name" | "age" | "breed">;

/** Krátké představení koně pro čtečku obrazovky. */
export function introduce(horse: Introducible): string {
  return `${horse.name}, ${formatAge(horse.age)}, ${horse.breed}.`;
}

/**
 * Co čtečka řekne po rozhodnutí: jak to dopadlo s předchozím koněm
 * a kdo je na řadě (nebo že stáj došla).
 */
export function decisionAnnouncement(
  previous: Pick<Horse, "name">,
  outcome: "nope" | "like" | "match",
  next: Introducible | undefined,
): string {
  const result = {
    nope: `${previous.name} jde z kola ven.`,
    like: `${previous.name} dostává srdíčko.`,
    match: `Je to shoda! Ty a ${previous.name} se máte rádi.`,
  }[outcome];

  const then = next ? `Další: ${introduce(next)}` : "Došli koně.";
  return `${result} ${then}`;
}
