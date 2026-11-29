---
title: "Core Web Vitals érthetően: mit mérnek, és hogyan javíthatók"
meta_title: "Core Web Vitals érthetően: mérés és javítás | Webnify"
description: "LCP, INP és CLS közérthetően, a Google által ajánlott célértékek, és azok a javítások, amelyek általában elmozdítják az egyes számokat."
date: 2026-11-18 09:00:00 +0100
categories: [Webfejlesztés]
tags: [teljesítmény, Core Web Vitals, oldalsebesség]
image: /assets/img/blog/cover-core-web-vitals-explained-hu.jpg
image_alt: "Fejlesztő két monitoron dolgozik a kódon"
---
A Core Web Vitals három mérőszám, amellyel a Google leírja, milyennek érzi az oldalt egy valódi látogató: milyen gyorsan jelenik meg, milyen gyorsan reagál, és mennyire marad stabil betöltés közben.

## A három szám

| Mérőszám | Mit mér | Jó érték |
|---|---|---|
| **LCP** (Largest Contentful Paint) | Mennyi idő alatt válik láthatóvá a fő tartalom | legfeljebb 2,5 másodperc |
| **INP** (Interaction to Next Paint) | Milyen gyorsan reagál az oldal érintésre, kattintásra vagy billentyűleütésre | legfeljebb 200 ezredmásodperc |
| **CLS** (Cumulative Layout Shift) | Mennyit ugrál az elrendezés betöltés közben | legfeljebb 0,1 |

A Google akkor tekint megfelelőnek egy oldalt, ha a valódi látogatások legalább 75%-a teljesíti a célértéket.

## Az LCP javítása

- A fő képet modern formátumban (WebP vagy AVIF), a megjelenített méretben szolgálja ki.
- Töltse be előre a fő képet, és ne alkalmazzon rá késleltetett betöltést.
- Használjon gyors tárhelyet vagy CDN-t, és ahol lehet, gyorsítótárazza az oldalakat.
- A betűtípusokat `font-display: swap` beállítással töltse be, és saját tárhelyről szolgálja ki.

## Az INP javítása

- Kevesebb JavaScript kerüljön az oldalra. Távolítsa el a nem használt alkalmazásokat, bővítményeket és követőkódokat.
- A külső szkripteket (chat, analitika, hirdetések) azután töltse be, hogy az oldal már használható.
- A hosszú feladatokat bontsa kisebb részekre, hogy a böngésző közben reagálni tudjon.

## A CLS javítása

- Minden kép és videó kapjon `width` és `height` értéket, vagy CSS `aspect-ratio` beállítást.
- Foglaljon helyet a bannereknek, beágyazásoknak és hirdetéseknek, mielőtt betöltődnek.
- Ne szúrjon be tartalmat afölé, amit a látogató éppen olvas.

## Hogyan mérjen

Egyetlen oldalhoz használja a PageSpeed Insights eszközt, a teljes webhelyhez pedig a Google Search Console Core Web Vitals jelentését. A valós látogatói adat többet számít, mint egyetlen laborpontszám, és 28 napos időablakban frissül, ezért egy javítás megítélésével várjon néhány hetet.

Szeretné, ha átnéznénk weboldala sebességét? [Küldje el az URL-t](/hu/contact/).
