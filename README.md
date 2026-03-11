# Bamse - Världens Starkaste Björn | Fan Sida

En magisk fansida tillägnad Bamse och Rune Andréassons underbara serievärld. Byggd med HTML, CSS och JavaScript med fokus på animationer, interaktivitet och Bamsevärldens charm.

---

## Struktur

```
BamseFan/
├── index.html          # Huvudsida (alla sektioner)
├── css/
│   └── style.css       # All styling, animationer, responsiv design
├── js/
│   └── main.js         # Interaktivitet, partikeleffekter, karusell
└── README.md
```

## Sektioner

| Sektion | Beskrivning |
|---------|-------------|
| **Hero** | Animerad himmel med moln, sol, skog-silhuetter, flygande bi och hängande titelskylt |
| **Om Bamse** | Introduktion med honungsburk-ikon, faktakort (årtal, skapare, motto, superkraft) |
| **Karaktärer** | 6 flip-kort: Bamse, Lille Skutt, Skalman, Farmor, Vargen, Husmusen |
| **Klassiska Äventyr** | Swiper.js-karusell med 6 äventyrskort (Världsresan, Reinard Räv, Skogen, m.fl.) |
| **Bamsevärlden** | 4 platskort + animerad CSS-scen med stuga, träd, blommor, fjäril och rök |
| **Skaparen** | Rune Andréasson-sektion med porträttram och tidslinje (1925-1999) |
| **Citat** | "Den som är stark måste också vara snäll" |
| **Footer** | Skogsilhuett, snabblänkar, disclaimer |

## Animationer & Effekter

- **Drivande moln** – 4 moln med olika hastigheter och storlekar
- **Pulserande sol** med roterande strålar
- **Flygande bi** med vingar som flakar
- **Fallande partiklar** – löv, honungsdroppar och stjärnor (15 aktiva max)
- **Hängande träskyltar** med rep och svajande animation på varje sektion
- **Flip-kort** på karaktärer (hover på desktop, tap på mobil)
- **Parallax-scrollning** på sol, solstrålar och bi
- **Animerad stuga** med rök ur skorstenen, glödande fönster
- **Svajande träd**, vajande blommor, flygande fjäril
- **Honungs-dripp** på CTA-knappen
- **AOS scroll-animationer** (fade, flip, zoom, swing-in)
- **Tidbaserad hälsning** (God morgon / God eftermiddag / God kväll / God natt)

## Easter Egg

Klicka **3 gånger** på honungsburk-ikonen i "Om Bamse"-sektionen för en **DUNDERHONUNG**-explosion med honungsdroppar!

## Bibliotek (CDN)

| Bibliotek | Version | Användning |
|-----------|---------|------------|
| [Swiper.js](https://swiperjs.com/) | 11 | Äventyrskarusell med autoplay, navigation, pagination |
| [AOS](https://michalsnik.github.io/aos/) | 2.3.4 | Scroll-animationer |
| [Google Fonts](https://fonts.google.com/) | – | Fredoka One (rubriker), Nunito (brödtext), Patrick Hand (handskrivet) |

## Designval

- **Färgpalett**: Honungsgult, skogsgrön, himmelsblått, träbrunt, krämvit – inspirerat av Bamse-serietidningens värme
- **Typografi**: Fredoka One för lekfullhet, Nunito för läsbarhet, Patrick Hand för handskriven känsla
- **CSS Custom Properties** (`:root`) för konsekvent teming
- **Accessibility**: `prefers-reduced-motion` stänger av animationer, ARIA-labels, semantisk HTML
- **Responsiv**: Mobil, tablet och desktop med breakpoints vid 480px, 768px och 1024px

## Köra lokalt

Öppna `index.html` direkt i webbläsaren – inga byggverktyg behövs. Internetanslutning krävs för CDN-bibliotek och Google Fonts.

## Upphovsrätt

Detta är en **inofficiell fansida**. Bamse © Bamse Förlaget. Skapad av Rune Andréasson (1925–1999). Alla rättigheter tillhör respektive ägare.
