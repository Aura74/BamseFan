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
| **Hero** | Animerad himmel med moln, sol, skog-silhuetter, flygande bi, hängande titelskylt + subtil riktig skogsfoto-textur (soft-light) |
| **Om Bamse** | Introduktion med honungsburk-ikon, faktakort (årtal, skapare, motto, superkraft) |
| **Karaktärer** | 6 flip-kort: Bamse, Lille Skutt, Skalman, Farmor, Vargen, Husmusen |
| **Klassiska Äventyr** | Swiper.js-karusell med 6 äventyrskort (Världsresan, Reinard Räv, Skogen, m.fl.) |
| **Bamsevärlden** | 4 platskort + animerad CSS-scen med stuga, träd, blommor, fjäril och rök |
| **Galleri** | 6 riktiga naturfoton (Unsplash) i masonry-rutnät med lightbox (tangentbord + svep) |
| **Skaparen** | Rune Andréasson-sektion med porträttram och tidslinje (1925-1999) |
| **Citat** | "Den som är stark måste också vara snäll" |
| **Nyhetsbrev** | E-postanmälan (demo-stub, validering + toast – ingen riktig utskick) |
| **Footer** | Skogsilhuett, snabblänkar, disclaimer |

## Moderna funktioner (2026)

| Funktion | Detalj |
|----------|--------|
| **Kvällsläge (dark mode)** | Sol/moln-toggle, sparas i `localStorage` (`theme`), inline `<head>`-script läser tema **före paint** (ingen flash). Faller tillbaka på `prefers-color-scheme`. Hero blir stjärnhimmel. |
| **Prestandaläge** | Toggle (Auto/Standard/Lätt) via `data-perf="lite"`, sparas i `bamse:perfMode`. Auto-detektion på svag hårdvara. Lätt-läget stänger av Lenis, partiklar, hero-foto, backdrop-filter, tunga animationer. |
| **Lenis mjuk scroll** | Smörmjuk scroll, integrerad med ankarlänkar + "tillbaka till toppen". Av vid `prefers-reduced-motion`/lätt-läge. |
| **Scroll-progress** | Honungsgyllene framstegsstapel i toppen. |
| **Riktiga bilder** | Atmosfärsfoton från Unsplash (skog, honung, äng, fjäll, stjärnhimmel) i galleri + hero-textur. *OBS: ingen officiell Bamse-konst pga upphovsrätt.* |
| **Lightbox** | Klick/Enter öppnar, piltangenter + ‹ › bläddrar, Esc/klick utanför stänger. |
| **SEO/delning** | Open Graph + Twitter-meta, `theme-color`, inline SVG-favicon (tasstryck). |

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
| [Lenis](https://github.com/darkroomengineering/lenis) | 1.1.14 | Mjuk scroll (av i lätt-läge / reduced-motion) |
| [Unsplash](https://unsplash.com/) | – | Riktiga atmosfärsfoton (galleri + hero-textur) |
| [Google Fonts](https://fonts.google.com/) | – | Fredoka One (rubriker), Nunito (brödtext), Patrick Hand (handskrivet) |

> **Tjänster att koppla på i skarp drift:** nyhetsbrevet är en demo-stub – för riktig prenumeration använd **Mailchimp / Klaviyo / Beehiiv**. Galleribilderna är platshållarfoton; byt mot egna (eller licensierade) bilder vid lansering.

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
