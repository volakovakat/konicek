import type { Horse } from "../data/horses";

/** Koně, se kterými je shoda, v pořadí, v jakém shody vznikly. Neznámá id přeskočí. */
export function matchedHorses(
  matchIds: readonly string[],
  horses: readonly Horse[],
): Horse[] {
  const byId = new Map(horses.map((h) => [h.id, h]));
  return matchIds.flatMap((id) => {
    const horse = byId.get(id);
    return horse ? [horse] : [];
  });
}

/**
 * Kolik prázdných (čárkovaných) koleček doplnit, aby poslední řada mřížky
 * nebyla poloprázdná. Vždy aspoň jedno: místo pro další shodu.
 */
export function freeSlots(count: number, columns: number): number {
  const rest = count % columns;
  return rest === 0 ? columns : columns - rest;
}
