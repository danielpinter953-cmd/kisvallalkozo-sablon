# Kisvállalkozói weboldal sablon

Minden munka előtt olvasd el és kövesd a WORKFLOW.md-t.

## A repóról röviden
- Astro (statikus build) + Tailwind CSS 4, backend nélkül, Vercelre élesítve.
- **Minden ügyfélspecifikus adat egyetlen fájlban van: `src/config/site.json`** (cégadatok, nyitvatartás, szolgáltatások és árak, színek, betűtípusok, SEO-szövegek, Formspree-végpont, analitika). Szöveget, színt vagy elérhetőséget ne írj bele közvetlenül a komponensekbe; ha új adat kell, vedd fel a site.json-be, és onnan olvasd.
- Képek: `public/images/` (logo.svg, hero.svg, og-image.png) és `public/favicon.svg`.
- A színek CSS-változókon keresztül jutnak a Tailwind témába (`src/styles/global.css` → `@theme inline`), ezért a `bg-primary`, `text-ink`, `font-heading` stb. osztályokat használd, ne fix színkódokat.

## Parancsok
- `npm install` – függőségek telepítése
- `npm run dev` – fejlesztői szerver (http://localhost:4321)
- `npm run build` – éles build a `dist/` mappába (hiba nélkül kell lefutnia)
- `npm run preview` – a kész build megtekintése

## Fontos szabály
Commit, push és élesítés CSAK a tulajdonos jóváhagyása után. Előbb előnézet, a tulajdonos megnézi, és csak utána jöhet a commit, a push és a deploy.
