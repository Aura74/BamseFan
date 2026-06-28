# Trä & Tass – Premium leksaker med hjärta

En premium **leksaks-showcase** (demosida) för det fiktiva varumärket *Trä & Tass*. Mjuk skandinavisk design i klass med Maileg, Liewood och Babyshop. Byggd med vanilla HTML/CSS/JS – inga byggverktyg.

> Sidan ligger kvar i mappen `BamseFan/` av historiska skäl (tidigare en Bamse-fansida). Inget git-relaterat har rörts – mappnamn/historik uppdateras separat.

---

## Struktur

```
BamseFan/
├── index.html          # Hela sidan (alla sektioner)
├── css/style.css       # Palett, layout, kvällsläge, perf-läge, responsivt
├── js/main.js          # Lenis, Swiper, AOS, favoriter, lightbox, tema/perf
└── README.md
```

## Sektioner

| Sektion | Beskrivning |
|---------|-------------|
| **Topbar** | Roterande löften (fri frakt, CE-märkt, FSC-trä) – marquee på mobil |
| **Hero** | Editorial rubrik (Fraunces), riktig livsstilsbild i lutat kort + flytande "Giftfritt/FSC"-badge, proof-stats |
| **Trygghetsrad** | 4 löften (CE-märkt, giftfritt, fri frakt, hållbart) |
| **Kategorier** | 6 kategorikort med riktiga foton, masonry (Mjukisdjur, Träleksaker, Pedagogiskt, Bygg, Pyssel, Baby) |
| **Föräldrarnas favoriter** | Filtrerbart produktrutnät (12 produkter, JS-renderat från katalog) med ålders- + kategorifilter, badges, favorit-hjärta, Snabbtitt |
| **Nyheter** | Swiper-karusell (JS-renderad från katalog, 10 slides → loop på desktop) med pilar runt prickarna + piltangenter |
| **Nyligen visade** | Horisontell rad som fylls från `localStorage` (`tt:recent`) när man öppnar Snabbtitt |
| **Om oss** | Varumärkesberättelse + editorial foto, "familjeägt sedan 1962" |
| **Hållbarhet** | 4 värdekort (FSC, giftfria färger, säkerhetstestat, byggt för generationer) |
| **Galleri** | Livsstilsfoton i bento/masonry + lightbox (tangentbord/svep) |
| **Omdömen** | 3 föräldraomdömen med betyg |
| **Nyhetsbrev** | E-postanmälan (demo-stub, validering + toast) |
| **Footer** | Varumärke + 3 kollapsbara länkkolumner (accordion med +/− på mobil) |

## Funktioner

| Funktion | Detalj |
|----------|--------|
| **Produktkatalog** | Central `PRODUCTS`-array i `main.js` (en sanningskälla) driver rutnät, karusell, snabbtitt, favoriter, nyligen visade & JSON-LD |
| **Ålders- + kategorifilter** | Chips (`Alla / 0–1 / 1–3 / 3–6 år` + 6 kategorier), AND-logik, klientsidigt. På mobil: visar 6 + "Visa fler" |
| **Snabbtitt (quick-view)** | Modal med bildgalleri (flera miniatyrer), badges, pris, beskrivning, favorit-knapp. Esc/backdrop stänger |
| **Produktbadges** | Bästsäljare / Nyhet / Eko / FSC, färgkodade |
| **Favoriter** | Hjärta på kort, `localStorage` (`tt:favorites`), räknare i navbar + slide-in-panel med borttagning, toast |
| **Nyligen visade** | `localStorage` (`tt:recent`), max 8, visas bara när man tittat på produkter |
| **Kvällsläge (dark mode)** | Sol/måne-toggle, `localStorage` (`theme`), läses *före paint*, faller tillbaka på `prefers-color-scheme`. Varm mörk palett. |
| **Prestandaläge (lätt version)** | Blixt-toggle, `localStorage` (`tt:perfMode`), auto-detektion. Stänger Lenis, split-text, parallax, magnetisk CTA, dekorformer, marquee, backdrop-filter. |
| **Polish/motion** | Split-text-reveal på hero-rubriken (med skyddsnät), mjuk parallax på hero-bilden, magnetiska CTA-knappar (endast fine pointer) |
| **Lenis** | Mjuk scroll (ankarlänkar + back-to-top). Av vid `prefers-reduced-motion`/lätt-läge. |
| **Karusell** | Pilar runt pagineringsprickarna + piltangenter (Swiper keyboard, av när lightbox öppen), autoplay, loop |
| **Lightbox** | Klick/Enter öppnar, piltangenter + ‹ › bläddrar, Esc/klick utanför stänger. |
| **Footer-accordion** | Kollapsbara länkkolumner med +/− på mobil (≤768px) |
| **SEO** | JSON-LD (Organization + ItemList av produkter), OG/Twitter-meta, inline SVG-favicon (tass) |
| **Övrigt** | Scroll-progress, sticky navbar, hamburgermeny, scroll-spy |

## Designsystem

- **Palett (mjuk skandinavisk):** gräddvit `#FAF6F0`, salvia `#A9B89E` / `#7E9070`, dammig rosa `#E8C4C0` / `#C98C86`, varmt trä `#C89B6A` / `#9A7344`, bläck `#3A352F`.
- **Typografi:** Fraunces (editorial serif, rubriker) + Nunito (brödtext). Kursiv Fraunces för accentord.
- **Skuggor:** varma, flerlagrade (aldrig platt svart). Radier 4–28px.
- **Eyebrows** med flankerande linjer i accentfärg (magasinskänsla).

## Bibliotek (CDN)

| Bibliotek | Version | Användning |
|-----------|---------|------------|
| Swiper.js | 11 | Nyhetskarusell |
| AOS | 2.3.4 | Scroll-reveal |
| Lenis | 1.1.14 | Mjuk scroll |
| Google Fonts | – | Fraunces + Nunito |
| Unsplash | – | Riktiga produkt- & livsstilsfoton |

## Köra lokalt

Dubbelklicka på `index.html`, eller kör en lokal server:

```powershell
cd c:\HEMSIDOR\BamseFan
npx serve .
```

## Demo-stubbar → riktiga tjänster i skarp drift

| Funktion | Tjänst att koppla på |
|----------|----------------------|
| Nyhetsbrev | Klaviyo, Mailchimp, Beehiiv |
| Varukorg/kassa (om butik) | Shopify Storefront API, Snipcart, Stripe Checkout |
| Riktiga omdömen | Trustpilot, Yotpo, Junip |
| Produktbilder | Byt Unsplash-platshållarna mot egna/licensierade produktfoton |

## Webbläsarstöd

Chrome 90+, Firefox 88+, Safari 14+. Responsiv: 480 / 768 / 1024 / 1200.
