# Munkafolyamat (WORKFLOW)

Ezt a fájlt minden munka előtt el kell olvasni, és végig követni.

## 1. Honnan jönnek a feladatok?
1. A feladatokat a **Notionben, a „Weboldalak” feladatadatbázisból** olvasod.
2. Csak az adott ügyfél feladataival foglalkozol: szűrj az **ügyfél címkéjére** (a címke neve általában megegyezik a repó / ügyfél nevével; ha nem egyértelmű, kérdezz rá).
3. **Csak a „Teendő” státuszú feladatokat** csinálod. A „Folyamatban”, „Kész” vagy egyéb státuszú feladatokhoz nem nyúlsz.
4. Egyszerre egy feladaton dolgozz. A feladat leírásában megadott stílust, szöveget és képeket kövesd; ha valami hiányzik vagy ellentmondásos, kérdezz, ne találgass.
5. Ha a feladat kész és átment az ellenőrzésen (lásd 3. pont):
   - a feladat státuszát állítsd **„Kész”-re**,
   - a feladat oldalára írj egy **rövid riportot**: mit csináltál, mely fájlok változtak, hogyan ellenőrizted, és van-e nyitott kérdés vagy a tulajdonosnak teendője.

## 2. Dizájnszabályok
- Használd a **frontend-design skillt** (Claude Code plugin). Ha nincs telepítve, állj meg és szólj.
- **Mobilra tervezz először**, utána bővíts tabletre és asztalira.
- **Nincs sablonos AI-kinézet:** kerüld a lila színátmenetet, az alapértelmezett Inter betűtípust és az egyforma kártyákból álló rácsokat. Legyen valódi hierarchia, karakteres tipográfia, változatos elrendezés.
- **A feladatban megadott stílust kövesd** (színek, hangulat, referenciák).
- Színt és betűtípust a `src/config/site.json` `theme` blokkjában állíts, ne a komponensekben. Minden ügyféladat a site.json-ből jöjjön.
- Akadálymentesség: megfelelő kontraszt (WCAG AA), látható fókuszjelzés, alt szöveg a képeken, címkék az űrlapmezőkön.

## 3. Átadás előtti ellenőrzés (minden feladat végén)
- [ ] Minden link és gomb működik (menü, CTA-k, `tel:` és `mailto:` linkek, térkép link, lábléc).
- [ ] Az űrlap működik: a Formspree végpont be van állítva, egy tesztüzenet megérkezik, a sikeres/hibás állapot üzenete megjelenik.
- [ ] Mobilon jól néz ki (390 px szélesen is), nincs vízszintes görgetés, a szövegek olvashatók.
- [ ] `npm run build` hiba és figyelmeztetés nélkül lefut.
- [ ] Lighthouse (mobil): Performance, Accessibility, Best Practices és SEO **mind 90 felett**.
- [ ] Ha be van kapcsolva az analitika, a süti-sáv megjelenik, és elutasítás esetén nem töltődik be analitika.

## 4. Commit, push, élesítés
**Commit, push és élesítés CSAK a tulajdonos jóváhagyása után.** Előbb előnézeti verzió (helyi `npm run preview` vagy Vercel preview), a tulajdonos megnézi, és csak utána jöhet a commit, a push és a deploy.
