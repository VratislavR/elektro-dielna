# Elektro Dielňa

Hra na skladanie elektrických obvodov z dielov s kontaktmi. Diely sa kladú na dosku vo vrstvách a kontakty sa dotknú, len keď ležia v susedných vrstvách. Obvod sa naozaj počíta, takže zlé zapojenie nefunguje, skrat vypne poistku a LED bez rezistora zhorí.

![Nočná lampa v 3D pohľade](docs/ukazka.png)

*Venované môjmu otcovi Miroslavovi Režovi.*

**Autor:** Ing. Vratislav Režo, PhD.

## Režimy

- **Tutoriál**: prvý obvod so žiarovkou.
- **Príbeh**: 13 zákaziek v dielni po dedovi, od lampy po hudobnú skrinku.
- **Výučba**: 16 cvičení podľa pracovných listov I až VI (predpoklad, zapojenie, meranie, otázky, záver).
- **Voľná hra**: všetky diely, zapojenie sa ukladá v prehliadači.
- **Zošit s teóriou**: vysvetlenia, vysvetlivky k vzorcom, riešené príklady a úlohy podľa knihy *Od elektrónu po čip* a z hry *Prahové napätie*.

## Snímače

Fotorezistor číta jas z kamery, mikrofón počúva cez mikrofón zariadenia a reproduktor hrá cez jeho zvuk. Obraz ani zvuk neopúšťa prehliadač. Bez povolenia fungujú posuvníky. Prehliadač dá prístup len na adrese `https` alebo `localhost`.

## Spustenie

Otvor `index.html`, nič netreba inštalovať. Pre učiteľa: `index.html?vsetko` odomkne celý príbeh.

Ovládanie: ťuknutie na diel a potom na dosku, alebo ťahanie. `R` otočí, `Delete` odstráni, `Ctrl+Z` je krok späť. Doska sa dá ovládať aj šípkami a klávesom Enter.

## Testy

```sh
node --test
```

Testy postavia každé ukážkové zapojenie a overia, že splní všetky ciele úlohy.

## Súbory

| Súbor | Čo robí |
|---|---|
| `js/sim.js` | Riešič obvodov (uzlová analýza a Newton), prevzatý z Prahového napätia |
| `js/diely.js` | Súčiastky, vrstvy a spoje |
| `js/obvod.js` | Beh obvodu v čase, meranie, výpočet tónu |
| `js/ulohy.js`, `js/teoria.js`, `js/teoria-viac.js` | Tutoriál, príbeh, cvičenia a teória |
| `js/kresli.js` | Kresba dosky v 3D a zhora |
| `js/cviko.js`, `js/hra.js`, `js/senzory.js` | Pracovné listy, ovládanie, kamera a zvuk |

## Kde je hra jednoduchšia než skutočnosť

- Žiarovka má stály odpor teplého vlákna.
- Potenciometer nemá lineárnu dráhu, aby sa pri oboch koncoch dali nastaviť malé odpory.
- Časovač 555 funguje už od 3 V, bežný typ potrebuje asi 4,5 V.
- Rezistory nemajú toleranciu, grafitové pásiky majú presne 1 kΩ na každých 10 mm.
