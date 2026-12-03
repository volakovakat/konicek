---
name: novy-kun
description: Přidá do Koníčku nového koně podle popisu uživatelky. Vymyslí český profil (jméno, věk, plemeno, vzdálenost, vtipné bio do 90 znaků, 3 zájmy), nakreslí mu SVG portrét ve stylu ostatních v public/kone/ a zapíše ho do src/data/horses.ts. Použij, když chce přidat, vymyslet nebo nakreslit nového koně do appky.
argument-hint: "[popis koně, např. „líný poník, co miluje Netflix“]"
---

# Nový kůň 🐴

Přidej do appky jednoho nového koně podle popisu: `$ARGUMENTS`.
Když popis chybí, zeptej se na něj jednou větou. Nic dalšího se neptej, zbytek vymysli.

## 1. Rozhlédni se

- Přečti `src/data/horses.ts`: typ `Horse` a stávající koně. Nové `id`, jméno ani vtip se nesmí opakovat.
- Projdi barvy pozadí v `public/kone/*.svg` (první dva `stop-color` v `<linearGradient id="bg">`),
  ať nový kůň nemá stejné pozadí jako někdo jiný.
- `podklady/` needituj. Je to původní zadání. Nový kůň patří jen do `src/data/` a `public/kone/`.

## 2. Vymysli profil

Vyplň všechna pole typu `Horse`:

| pole | pravidlo |
|---|---|
| `id` | jméno malými písmeny bez diakritiky a mezer (`Žofka` → `zofka`), unikátní |
| `name` | české jméno nebo přezdívka, sedí k popisu |
| `age` | celé číslo; u neskutečných koní klidně absurdní (Trojan má 3200) |
| `breed` | skutečné plemeno, nebo vtipné v závorce: `Jednorožec (startup)` |
| `distanceKm` | kladné číslo; pod 1 se zobrazí v metrech |
| `likesYou` | zvol tak, aby `true` a `false` zůstaly v datech zhruba půl na půl |
| `bio` | česky, v první osobě, **nejvýš 90 znaků** včetně mezer a emoji, s pointou nebo koňskou hříčkou |
| `interests` | **přesně 3** krátké štítky (1–2 slova), malými písmeny, aspoň jeden překvapivý |
| `photo` | `/kone/<id>.svg` |

Tón: hravý, laskavý, žádné urážky ani dvojsmysly pro dospělé. Délku bia ověř (`node -e 'console.log([..."…"].length)'`),
nehádej ji.

## 3. Nakresli SVG

Všechny portréty mají **stejnou kostru** a liší se jen barvami, očima a jedním doplňkem.
Nekresli od nuly: zkopíruj nejpodobnější existující soubor (`cp public/kone/<vzor>.svg public/kone/<id>.svg`)
a uprav ho. Pevná pravidla:

- `viewBox="0 0 600 800" width="600" height="800"`, žádné externí obrázky, fonty, `<text>`, skripty ani `<style>`.
- Geometrii hlavy, uší, krku, hřívy, očí, čumáku a kopců **neměň**. Drž stejné souřadnice, aby koně v aplikaci seděli stejně.
- Id v `<defs>` nech `bg` a `head`, ostatní soubory se do stránky nevkládají, takže kolize nehrozí.

Co měnit (ve vzoru dohledáš podle hodnoty `fill`):

1. **Pozadí**: dvě barvy gradientu `bg`, světlá pastelová nahoře a sytější dole. Nová dvojice, která jinde není.
   Barva prvního kopce (`path` s `M0,640`) = spodní barva gradientu.
2. **Srst**: jedna barva pro hlavu i uši, o něco tmavší pro krk (`M196,800`), světlejší pro čumák (`ellipse cx="300" cy="604"`).
3. **Hříva a ofina**: vlastní barva, použitá ve všech třech `path` hřívy i ofiny.
4. **Znaky na hlavě** (volitelné, uvnitř `<g clip-path="url(#head)">`): lysina, hvězda, puntíky, pruhy.
5. **Oči**: nech základ (tmavá elipsa a dvě bílé tečky). Řasy (`l-14,-10` / `l14,-10`) přidej nebo uber podle povahy.
6. **Doplněk**, který prozradí popis (Bára má věneček, Trojan dvířka v čele, Doubek kulaté brýle):
   2–8 jednoduchých tvarů (`rect`, `circle`, `ellipse`, `path`) mezi ofinou a koncem souboru.
   Žádné detaily menší než ~4 px. Karta na mobilu ořízne spodek obrázku (od y ≈ 640 dolů často není vidět),
   takže doplněk, podle kterého koně poznáš, dej nad y ≈ 620. Přes oči jen průhledně (brýle jako Doubek, `fill-opacity` kolem `.18`),
   oči musí zůstat vidět. Přes čumák nic.

Paleta stylu: pastelová pozadí, teplé srsti, žádné syté neonové barvy. Tmavá hříva je v pořádku
(Doubek má `#191618`). Obrysy a pupily jsou `#2a2230`,
tvářičky `#ff7f9b` s `opacity=".3"`, odlesky bílé s průhledností. Žádný fialový gradient na pozadí:
fialové tóny už mají Ferda a Unicornelius.

## 4. Zapiš koně do dat

Přidej objekt na konec pole `horses` v `src/data/horses.ts` ve stejném tvaru jako ostatní.
Nic dalšího v souboru neměň (komentář nahoře nech být).

## 5. Ověř

1. `npm run build` a `npm test` musí projít.
2. SVG musí být platné XML: `xmllint --noout public/kone/<id>.svg` (když `xmllint` chybí, otevři ho v prohlížeči).
3. Prohlédni si výsledek: ve vestavěném prohlížeči otevři `http://localhost:<port>/kone/<id>.svg`
   a pak appku na šířce 375 px. Proklikej ✕ až k novému koni (je poslední). Porovnej obrázek vedle
   jednoho ze stávajících koní: stejná velikost hlavy, stejný styl, doplněk čitelný i v malé kartě.
   Když něco nesedí, oprav a podívej se znovu.

## 6. Odevzdej

Napiš uživatelce krátce: jméno, plemeno, bio, zájmy, jestli ji kůň chce (`likesYou`), a co je na obrázku.
Necommituj, dokud o to nepožádá. Když ano, zpráva česky v rozkazovacím způsobu: „Přidej koně <Jméno>“.
