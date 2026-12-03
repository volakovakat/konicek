# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Koníček 🐴: „Tinder pro koně“, čistě frontend (bez backendu), primárně pro mobil.
Zadání: `podklady/brief.md`, skica: `podklady/skica.png`. Před prací na UI si přečti obojí.
Checkpointy workshopu jsou ve větvích `origin/krok-1` až `krok-6`.

## Příkazy

- `npm run dev` · `npm run build` (tsc + vite) · `npm run lint` (oxlint) · `npm run format`
- `npm test` (bez TTY proběhne jednou) · jeden soubor: `npx vitest run src/lib/x.test.ts` · jeden test: `-t "název"`

## Stack

React 19 + TS + Vite, npm. Tailwind v4 (bez configu, nastavení v CSS). `motion` na animace a tahání.
Vitest v prostředí `node`, jen na logiku. Prettier s `prettier-plugin-tailwindcss`.

## Pravidla

- Funkční komponenty s pojmenovaným exportem, jedna komponenta na soubor v `src/components/`.
- Logika bez Reactu patří do `src/lib/`, test vedle ní (`*.test.ts`).
- Texty v UI česky a s humorem (koňské hříčky vítány), kód anglicky.
- Barvy, fonty a zaoblení jen z design tokenů v `@theme` v `src/index.css`. Žádný fialový gradient.
- Žádné nové závislosti bez zeptání.
- Než řekneš „hotovo“, musí projít `npm run build` a `npm test`.
- Commity malé, zprávy česky v rozkazovacím způsobu („Přidej kartu koně“).

## Data a zadání

- `podklady/kone.json`: `id, name, age, breed, distanceKm, likesYou, bio, interests[], photo`.
  `likesYou: true` + ♥ = shoda. `photo` je relativní k `podklady/` (SVG v `podklady/kone/`).
- `podklady/` nemaž, nepřesouvej ani neformátuj (je v `.prettierignore`).
- Rozhodování tažením (myš i prst), tlačítky ✕/♥ i šipkami ←/→.
- Shody a viděné koně ukládej do `localStorage`.
- Přístupnost: klávesnice, popisky pro čtečky, `prefers-reduced-motion`.
