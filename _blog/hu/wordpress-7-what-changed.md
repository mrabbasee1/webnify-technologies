---
title: "WordPress 7.0: mi változott, és mit tegyen az oldal tulajdonosa"
meta_title: "WordPress 7.0: mi változott? | Webnify"
description: "A WordPress 7.0 beépített MI-kapcsolatokat, megújult admint és magasabb PHP-követelményt hozott. Mi jelent meg, mi maradt ki, és hogyan frissítsen biztonságosan."
date: 2026-12-03 11:00:00 +0100
categories: [Webfejlesztés]
tags: [WordPress, WordPress 7, MI, frissítések]
image: /assets/img/blog/cover-wordpress-7-what-changed-hu.jpg
image_alt: "WordPress 7 borító"
---
A WordPress 7.0, kódnevén „Armstrong", 2026. május 20-án jelent meg. Több mint egy évtizede ez a vezérlőpult legnagyobb változása, és az első verzió, amelynek magjába MI-kapcsolatok kerültek. Ha az oldala még régebbi verzión fut, ezzel jár a frissítés.

## Mi az új

**Beépített MI, alapból kikapcsolva.** A WordPress most tartalmaz egy MI-klienst és a Beállítások alatt egy Connectors képernyőt, ahol MI-szolgáltatót kapcsolhat össze. Az alapértelmezett lehetőségek az Anthropic, a Google és az OpenAI. Semmi nem kerül elküldésre, amíg Ön nem kéri, és nem adja meg a saját fiókját. Egy hivatalos MI-bővítmény kísérleti eszközöket ad, például alt-szöveg-javaslatot és kivonatvázlatot.

**Megújult admin.** A vezérlőpult 2013 óta az első nagy vizuális átalakítását kapta: új színséma, a Ctrl+K vagy Cmd+K billentyűkkel megnyitható parancspaletta és egy Fonts képernyő a Megjelenés alatt. A projekt akadálymentességi célja a WCAG 2.2 AA.

**Jobb ellenőrzési eszközök.** A szerkesztő jegyzetei e-mail értesítést küldenek, ha valakit megemlítenek, a Suggestions módban pedig az ellenőr módosításokat javasolhat, amelyeket a szerző elfogad vagy elutasít. A Visual Revisions megmutatja, mi változott a mentett változatok között.

**Új szerkesztőblokkok és beállítások.** Breadcrumbs és Icon blokk, lightbox diavetítés a galériákhoz, videóháttér a Cover blokkban, blokkok megjelenítése vagy elrejtése eszköz szerint, és egyedi CSS blokkonként.

## Ami nem került bele

A valós idejű közös szerkesztést, amikor többen egyszerre dolgoznak ugyanazon a bejegyzésen, tizenkét nappal a megjelenés előtt kivették. Matt Mullenweg azt mondta, nem biztos benne, hogy a megközelítés elég stabil a maghoz. A Gutenberg bővítményen keresztül továbbra is tesztelhető, és egy későbbi kiadásra tervezik. Néhány előre bemutatott blokk, köztük a Tabs és a Table of Contents, szintén nem került a magba.

## A követelmény, amely sokakat meglep

A minimális PHP-verzió 7.4-re emelkedett. A PHP 7.2-n vagy 7.3-on futó oldalak a WordPress 6.9-es ágán maradnak, és csak biztonsági frissítéseket kapnak. Minden más előtt nézze meg a tárhely felületén a PHP-verziót.

## Hogyan frissítsen biztonságosan

1. **Ellenőrizze a PHP-t.** Először váltson támogatott verzióra, és ezt a változást önmagában tesztelje.
2. **Készítsen teljes mentést** a fájlokról és az adatbázisról, és győződjön meg róla, hogy vissza tudja állítani.
3. **Frissítsen tesztmásolaton.** A legtöbb tárhely egy kattintással kínál staging környezetet.
4. **Először a bővítményeket és a sablont frissítse,** utána a WordPresst.
5. **Tesztelje, ami bevételt hoz:** űrlapok, pénztár, foglalás, kereső és belépés.
6. **Ellenőrizze az egyedi blokkokat és az oldalépítőket.** A szerkesztő az újabb blokkokat iframe-ben futtatja, ami hatással lehet a régebbi egyedi kódra.
7. **Az éles oldalt csendes időszakban frissítse,** és a mentést tartsa meg néhány hétig.

## Bekapcsolja az MI-funkciókat?

Csak céllal. Az alt-szöveg-javaslatok és a kivonatvázlatok nagy oldalakon időt spórolnak, de egy embernek továbbra is át kell néznie őket. Ne feledje, hogy a szolgáltató összekapcsolásával tartalom kerül a szolgáltatóhoz, ezért ellenőrizze az adatvédelmi tájékoztatóját és azt, mit tesz a szolgáltató az adatokkal.

## A mi véleményünk

A 7.0 megéri a frissítést, a régi PHP-verzión maradás pedig a nagyobb kockázat. Tervezze meg a frissítést, tesztelje staging környezetben, és az MI-eszközöket kezelje választható kiegészítőként.

## Források

- [DreamHost: WordPress 7.0 "Armstrong"](https://www.dreamhost.com/blog/wordpress-7-0/)
