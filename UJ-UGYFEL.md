# Új ügyfél weboldala – lépésről lépésre

Ez az útmutató kezdőknek szól. Nem kell programozni tudnod: a legtöbb lépés kattintgatás, a többi egyetlen fájl (`site.json`) szerkesztése.

**Amire szükséged lesz:** GitHub-fiók, Vercel-fiók (a GitHub-fiókkal is be lehet lépni), Formspree-fiók (ingyenes), és az ügyfél adatai, képei.

---

## 1. Új repó létrehozása a sablonból
1. Nyisd meg a sablon repót a GitHubon.
2. Kattints a zöld **„Use this template”** gombra, majd a **„Create a new repository”** menüpontra.
3. **Repository name:** az ügyfél neve kisbetűvel, ékezet és szóköz nélkül, pl. `kovacs-pekseg-web`.
4. Láthatóság: **Private** (ajánlott).
5. Kattints a **„Create repository”** gombra.

> Tipp: ha a gépeden szerkesztenéd, a repó oldalán a **Code → Open with GitHub Desktop** a legegyszerűbb. Kis módosításhoz a GitHub weboldalán is szerkesztheted a fájlt (ceruza ikon).

## 2. Az ügyfél adatainak beírása: `src/config/site.json`
Ez az egyetlen fájl, amit szövegesen át kell írnod. Figyelj a formátumra: a szövegek idézőjelben vannak, a sorok végén vessző van (az utolsó elem után nincs). Ha elrontod, a build hibát jelez.

| Blokk / mező | Mit írj bele | Példa |
|---|---|---|
| `site.url` | az ügyfél végleges domainje, `https://`-sel, perjel nélkül a végén | `https://kovacspekseg.hu` |
| `site.logo`, `site.favicon`, `site.heroImage`, `site.ogImage` | a képek útvonala (ha ugyanazzal a névvel cseréled a képeket, nem kell hozzányúlni) | `/images/logo.svg` |
| `site.heroImageAlt` | a főkép rövid leírása (akadálymentesség) | `Frissen sült kenyerek a pulton` |
| `business.type` | a vállalkozás típusa a schema.org szerint | `AutoRepair`, `Bakery`, `HairSalon`, `Dentist`, `Restaurant`, `Plumber`, vagy általánosan `LocalBusiness` |
| `business.name`, `shortName`, `legalName` | teljes név, rövid név (a logó mellé), hivatalos cégnév | |
| `business.slogan`, `description` | szlogen és 1–2 mondatos leírás | |
| `business.phone` | telefonszám szóköz nélkül, `+36`-tal (erre hív a gomb) | `+36301234567` |
| `business.phoneDisplay` | ugyanez olvasható formában | `+36 30 123 4567` |
| `business.email` | e-mail-cím | |
| `business.address` | utca, város, irányítószám, megye, ország (`HU`) | |
| `business.geo` | szélesség és hosszúság (Google Térképen jobb klikk a helyre → a számokra kattintva kimásolod) | `47.4979`, `19.0402` |
| `business.foundingYear` | alapítás éve | `2012` |
| `theme.colors` | színek hexakóddal. `primary` = fő gombszín, `ink` = sötét szövegszín, `paper` = háttér, `accent` = kiemelőszín. Fehér szöveg megy a `primary`-ra, ezért az legyen elég sötét (ellenőrzés: webaim.org/resources/contrastchecker, legalább 4.5:1) | `#C8431A` |
| `theme.fonts` | betűtípusok a Google Fonts-ról (fonts.google.com), pontos névvel és vastagságokkal | `"family": "Fraunces"` |
| `seo.titleTemplate` | a böngészőfülön és a Google-ben látszó cím mintája; a `%s` helyére kerül az oldal neve | `%s \| Kovács Pékség Szeged` |
| `seo.pages.*` | oldalanként cím (max. ~60 karakter) és leírás (max. ~155 karakter), benne a város és a fő szolgáltatás | |
| `hero` | a főoldal felső része: kis felirat, főcím, kiemelt szó (`highlight`, a címben szerepelnie kell), alcím, gombok, 3 szám (`facts`) | |
| `services.items` | szolgáltatások: név, rövid leírás, ár szövegesen. A `"featured": true` tétel nagyban jelenik meg a főoldalon | `"price": "4 500 Ft-tól"` |
| `whyUs.items` | 3–5 érv, miért őket válasszák | |
| `reviews` | valódi vélemények (csak az ügyfél engedélyével!). A `note` mezőt töröld vagy hagyd üresen (`""`). Ha nincs vélemény: `"enabled": false` | |
| `openingHours` | nyitvatartás. A `days` angol napnevek (Monday … Sunday), az idő `ÓÓ:PP`. Zárt nap: `"closed": true` | |
| `contact.formspreeEndpoint` | a Formspree-űrlap címe (lásd 4. lépés) | `https://formspree.io/f/abcdwxyz` |
| `contact.mapsLink` | Google Térkép link (Megosztás → Link másolása) | |
| `contact.mapsEmbedUrl` | beágyazható térkép. Egyszerű megoldás: `https://www.google.com/maps?q=` + a cím (szóköz helyett `+`) + `&output=embed`. Vagy: Google Térkép → Megosztás → Térkép beágyazása → az `src="..."` része | |
| `contact.formTopics` | az űrlap legördülő listájának elemei | |
| `social` | közösségi oldalak (`label` + `url`). Ha nincs: `[]` | |
| `analytics` | `"enabled": true` és a Google Analytics mérési azonosító (`G-...`), ha kell statisztika. Ilyenkor magától megjelenik a süti-sáv | |
| `privacy` | az adatkezelési tájékoztató adatai: cégnév, székhely, cégjegyzékszám, adószám, kapcsolattartó, dátum | |

## 3. Képek cseréje (`public/` mappa)
Ugyanazzal a fájlnévvel töltsd fel az új képeket, így a site.json-höz sem kell nyúlni:

| Fájl | Mi ez | Méret |
|---|---|---|
| `public/images/logo.svg` | logó (SVG a legjobb; PNG is jó, akkor írd át a kiterjesztést a site.json-ben) | négyzetes |
| `public/favicon.svg` | böngészőfül-ikon (lehet ugyanaz, mint a logó) | négyzetes |
| `public/images/hero.svg` | a főoldal nagy képe. Valódi fotó ajánlott: `hero.jpg` vagy `hero.webp`, és írd át a `site.heroImage`-et | kb. 1200×1350 px, max. 300 KB |
| `public/images/og-image.png` | a megosztáskor (Facebook, Messenger) látszó kép | pontosan 1200×630 px |

Tipp: az OG képet Canvában is elkészítheted („Facebook post” helyett egyedi méret: 1200×630). Fotók tömörítése: squoosh.app.

## 4. Kapcsolati űrlap: Formspree
1. Regisztrálj vagy lépj be: formspree.io.
2. **+ New Form** → név: az ügyfél neve → az e-mail-cím, ahová az üzenetek érkezzenek (az ügyfélé).
3. Másold ki a **form endpoint** címet (pl. `https://formspree.io/f/abcdwxyz`), és írd be a site.json `contact.formspreeEndpoint` mezőjébe.
4. Élesítés után küldj egy tesztüzenetet. Az első üzenetnél a Formspree megerősítést kérhet e-mailben; kattints rá.
5. A Formspree beállításaiban add meg az ügyfél domainjét az engedélyezett domainek közé (spam ellen).

## 5. Kipróbálás a saját gépeden (nem kötelező)
```bash
npm install
npm run dev
```
Nyisd meg: http://localhost:4321. Élesítés előtt: `npm run build` – ha hiba nélkül lefut, mehet.

## 6. Élesítés Vercelen
> Emlékeztető: commit, push és élesítés csak a tulajdonos jóváhagyása után. Előbb előnézet!

1. Lépj be: vercel.com (a GitHub-fiókoddal).
2. **Add New… → Project**.
3. Válaszd ki az ügyfél repóját (ha nem látszik: **Adjust GitHub App Permissions**, és add hozzá).
4. A Vercel felismeri, hogy Astro (Framework: Astro). Semmit nem kell átállítani: Build Command `npm run build`, Output Directory `dist`.
5. **Deploy**. Egy perc múlva kapsz egy `valami.vercel.app` címet. Nézd meg alaposan mobilon is.
6. Ezután minden GitHubra feltöltött (push) módosítás automatikusan újra élesít. Más ágon (branch) lévő módosításból előnézeti (preview) link készül, élesítés nélkül.

## 7. Az ügyfél domainjének bekötése
1. Vercelen: a projekt → **Settings → Domains** → írd be a domaint (pl. `kovacspekseg.hu`) → **Add**. Add hozzá a `www.kovacspekseg.hu`-t is; a Vercel felajánlja, hogy az egyik átirányítson a másikra (ajánlott: a `www` nélküli legyen a fő cím, ugyanaz, mint a site.json `site.url` mezője).
2. A Vercel kiírja, milyen **DNS-rekordokat** kell beállítani. Jellemzően:

   | Típus | Név (Host) | Érték |
   |---|---|---|
   | A | `@` (a domain maga) | `76.76.21.21` |
   | CNAME | `www` | `cname.vercel-dns.com` |

   **Mindig azt az értéket használd, amit a Vercel az adott projektnél kiír**, mert ezek változhatnak.
3. Lépj be a domain regisztrátorához (ahol a domaint vették, pl. Rackhost, Tárhely.eu, Websupport, GoDaddy) → DNS-beállítások.
   - Ha már van `@` A rekord vagy `www` rekord más értékkel, azt írd át (vagy töröld, és vedd fel az újat).
   - Az MX rekordokhoz (e-mail) **ne nyúlj**, különben megállhat az ügyfél levelezése.
4. Várj: a DNS-változás néhány perctől akár 24–48 óráig is tarthat. A Vercel Domains oldalán zöld pipa jelzi, ha kész; a HTTPS-tanúsítványt a Vercel magától intézi.
5. Ellenőrizd, hogy a site.json `site.url` mezője pontosan a végleges domain-e (enélkül rossz lesz a sitemap és a megosztási kép).

## 8. Átadás előtt
- Végigmenni a `WORKFLOW.md` „Átadás előtti ellenőrzés” listáján (linkek, űrlap, mobil nézet, build, Lighthouse 90 felett).
- Az adatkezelési tájékoztatóban (`/adatkezeles`) nem maradhat **[KITÖLTENDŐ]** jelölés: keress rá a `src/pages/adatkezeles.astro` fájlban és a site.json `privacy` blokkjában. Jogászi átnézés ajánlott.
- Google Cégprofil (Google Business Profile): a weboldal címét ott is add meg.
- Google Search Console: add hozzá a domaint, és küldd be a `https://domain.hu/sitemap-index.xml` címet.
