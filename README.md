# Kisvállalkozói weboldal sablon

Újrahasznosítható, statikus weboldal-sablon kisvállalkozásoknak (Astro + Tailwind CSS, Vercelre élesítve). A mintaadatok egy kitalált autószervizé (Csavarház Autószerviz).

**Új ügyfélnél csak a `src/config/site.json` fájlt és a `public/images/` képeit kell cserélni.** Részletes útmutató: [UJ-UGYFEL.md](UJ-UGYFEL.md).

## Mit tud?
- Oldalak: főoldal, szolgáltatások (árlista), kapcsolat (Formspree-űrlap, térkép, nyitvatartás, kattintható telefonszám), adatkezelési tájékoztató (vázlat), 404.
- SEO: oldalankénti cím és leírás, Open Graph, canonical, `sitemap-index.xml`, `robots.txt`, LocalBusiness (pl. AutoRepair) JSON-LD a site.json adataiból.
- Süti-sáv, ami csak akkor jelenik meg, ha az analitika be van kapcsolva; az analitika csak elfogadás után töltődik be.
- Mobilra optimalizált, alsó „Hívás / Útvonal” sávval, „Most nyitva / zárva” jelzéssel.
- Színek és betűtípusok a site.json-ből (Google Fonts), CSS-változókon keresztül.

## Indítás
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # dist/
npm run preview
```

## Fájlok
| Fájl | Mire való |
|---|---|
| `src/config/site.json` | minden ügyféladat |
| `src/pages/` | oldalak (index, szolgaltatasok, kapcsolat, adatkezeles, 404, robots.txt) |
| `src/components/` | építőelemek (Hero, Header, Footer, ContactForm, CookieBanner …) |
| `src/styles/global.css` | Tailwind téma (CSS-változók) |
| `public/images/` | logó, hero kép, OG kép |
| `design/og-source.svg` | az OG kép forrása (szerkeszthető) |
| `CLAUDE.md`, `WORKFLOW.md` | szabályok AI-asszisztensnek |
| `UJ-UGYFEL.md` | lépésről lépésre útmutató új ügyfélhez |
