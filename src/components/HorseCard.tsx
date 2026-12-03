import type { Horse } from "../data/horses";
import { ageUnit, formatDistance } from "../lib/format";
import { assetUrl } from "../lib/assets";

type HorseCardProps = {
  horse: Horse;
};

export function HorseCard({ horse }: HorseCardProps) {
  return (
    <article
      aria-labelledby={`horse-${horse.id}-name`}
      className="rounded-card bg-paper shadow-card flex min-h-0 flex-1 flex-col overflow-hidden"
    >
      {/* Portréty mají hlavu zhruba mezi 25 a 85 % výšky, ořez míří na oči a čumák. */}
      <img
        src={assetUrl(horse.photo)}
        alt={horse.photoAlt}
        width={600}
        height={800}
        decoding="async"
        draggable={false}
        className="bg-hay-light min-h-40 w-full flex-1 object-cover object-[50%_55%]"
      />

      <div className="border-hay short:px-4 short:pt-3 short:pb-4 border-t-2 border-dashed px-5 pt-4 pb-5">
        <h2
          id={`horse-${horse.id}-name`}
          className="font-display short:text-[clamp(1.5rem,8vw,1.875rem)] text-[clamp(1.625rem,8.5vw,2.25rem)] leading-none font-black tracking-tight text-balance"
        >
          {horse.name}
          <span className="whitespace-nowrap">
            , <span className="font-semibold">{horse.age}</span>
            <span className="sr-only"> {ageUnit(horse.age)}</span>
          </span>
        </h2>
        <p className="text-ink-soft short:mt-1.5 mt-2 text-sm font-medium">
          {horse.breed} · {formatDistance(horse.distanceKm)} od tebe
        </p>
        <p className="short:mt-2 mt-3 line-clamp-3 text-base leading-snug">
          {horse.bio}
        </p>

        <ul
          aria-label="Zájmy"
          className="short:mt-2 short:gap-1.5 mt-3 flex flex-wrap gap-2"
        >
          {horse.interests.map((interest) => (
            <li
              key={interest}
              className="rounded-pill bg-hay-light text-ink short:px-2.5 short:py-0.5 short:text-xs px-3 py-1 text-sm font-semibold"
            >
              {interest}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
