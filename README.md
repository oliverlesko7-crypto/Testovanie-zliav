# Testovanie-zliav
# Testovanie-zliav

Bookmarklet na overenie, či e-shopy správne prepočítavajú zľavy a nezavádzajú zákazníkov.

## Čo skript robí

- Prečíta zľavnenú cenu, výšku zľavy a pôvodnú cenu z označených prvkov na stránke.
- Prepočíta reálnu zľavu v % aj v € a porovná ju s uvádzanou zľavou.
- Toleruje zaokrúhlenie (±0,5 p. b. pri %, ±0,01 € pri sume).
- Skontroluje, či je zľavnená cena nižšia ako pôvodná.
- Výsledok vypíše v okne (✔ alebo ✘ s vysvetlením).

## Spustenie

1. Zobrazte lištu záložiek (Ctrl+Shift+B).
2. Vytvorte novú záložku, napr. „Kontrola zliav".
3. Do poľa URL vložte celý obsah súboru `kontrola-zliav.js` (začína `javascript:`).
4. Otvorte e-shop a kliknite na záložku.
5. Klikajte postupne na:
   1. zľavnenú cenu,
   2. výšku zľavy (alebo stlačte Enter a zľavu dopíšte ručne),
   3. pôvodnú cenu.
6. Zobrazí sa výsledok kontroly. Klávesom Esc sa kontrola zruší.

## Alternatíva (konzola)

Ak e-shop bookmarklety blokuje (CSP), otvorte F12 → Console, vložte obsah súboru `kontrola-zliav.js` **bez** `javascript:` na začiatku a stlačte Enter (prípadne najprv napíšte `allow pasting`).

## Známe obmedzenia

- Ceny rozdelené na viac prvkov (napr. `29<sup>90</sup>`) sa môžu prečítať nesprávne, vtedy kliknite na nadradený prvok.
- Ak je v kliknutom prvku viac čísel, berie sa prvé.
- Niektoré e-shopy s prísnou bezpečnostnou politikou (CSP) bookmarklety blokujú.

## Stav

Vývojová verzia 0.5.
