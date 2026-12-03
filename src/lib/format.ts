const kmFormat = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 1 });
const ageFormat = new Intl.NumberFormat("cs-CZ", { maximumFractionDigits: 0 });
const plural = new Intl.PluralRules("cs-CZ");

/** Vzdálenost pro kartu: pod kilometr v metrech, jinak v km s českým formátem čísel. */
export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${kmFormat.format(km)} km`;
}

/** Slovo za věkem ve správném tvaru: 1 rok, 2 roky, 5 let. */
export function ageUnit(age: number): string {
  switch (plural.select(age)) {
    case "one":
      return "rok";
    case "few":
      return "roky";
    default:
      return "let";
  }
}

/** Věk i s jednotkou, třeba pro čtečky: „3 200 let“. */
export function formatAge(age: number): string {
  return `${ageFormat.format(age)} ${ageUnit(age)}`;
}

/** Počet shod se správným tvarem: 1 shoda, 3 shody, 5 shod. */
export function formatMatchCount(count: number): string {
  const word = { one: "shoda", few: "shody" }[
    plural.select(count) as "one" | "few"
  ];
  return `${count} ${word ?? "shod"}`;
}
