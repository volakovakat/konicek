import type { Horse } from "../data/horses";

/** Shoda nastane, když dáš ♥ koni, kterému se taky líbíš. */
export function isMatch(
  horse: Pick<Horse, "likesYou">,
  liked: boolean,
): boolean {
  return liked && horse.likesYou;
}
