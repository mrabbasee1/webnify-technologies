---
title: "WebMCP és az ágensekre kész weboldal: mi érkezik a böngészőbe"
meta_title: "WebMCP és az ágensekre kész weboldal | Webnify"
description: "A Chrome teszteli a WebMCP-t, egy javasolt szabványt, amellyel a weboldalak műveleteket kínálhatnak az MI-ágenseknek. Mi ez, hol tart, és hogyan készüljön fel."
date: 2026-12-03 09:00:00 +0100
categories: [Webfejlesztés]
tags: [WebMCP, MI-ágensek, Chrome, webes szabványok]
image: /assets/img/blog/cover-webmcp-and-the-agent-ready-website-hu.jpg
image_alt: "WebMCP borító"
---
Eddig egy weboldalnak kétféle látogatója volt: emberek és keresőrobotok. Érkezik egy harmadik. A böngészőben futó MI-ágensek megnyithatnak egy oldalt, és megpróbálhatnak elvégezni egy feladatot a felhasználó helyett, például időpontot foglalni vagy kitölteni egy ajánlatkérő űrlapot. A Chrome 2026-os frissítései megmutatják, hogyan tervezik ezt támogatni a böngészők.

## Mi a WebMCP

A WebMCP egy javasolt nyílt webes szabvány. Lehetővé teszi, hogy a weboldal strukturált eszközként írja le az általa kínált műveleteket, például „termékkeresés", „elérhetőség ellenőrzése" vagy „érdeklődés beküldése", amelyeket a böngészőben futó ágens meghívhat. Enélkül az ágensnek úgy kell végigtalálgatnia a gombokat és az űrlapokat, mint egy embernek, ami lassú és gyakran hibás.

## Hol tart most

Korai szakaszban. A Chrome I/O 2026 összefoglalója javasolt szabványként írja le a WebMCP-t, a kísérleti origin trial a Chrome 149-ben indul. Az origin trial fejlesztőknek szóló tesztidőszak, nem kész funkció. A Gemini in Chrome támogatását „hamarosan" érkezőként említik, dátum nélkül. Más böngészők abban a bejelentésben nem köteleződtek el mellette.

Ez tehát olyan dolog, amit érdemes megérteni és betervezni, de ma még nem érdemes miatta átépíteni az oldalt.

## További böngészőváltozások, amelyeket érdemes ismerni

Ugyanez a Chrome-frissítés több kapcsolódó elemet is felsorolt:

- **Beépített MI.** A Prompt API már stabil a Chrome-ban, így egy oldal eszközön futó modellt használhat például szöveg összefoglalására vagy osztályozására, anélkül hogy adatot küldene a szerverre.
- **Alkalmazásszerű oldalak mérése.** Tervben van a Soft Navigations API, amely az egyoldalas alkalmazásokra is kiterjeszti a Core Web Vitals mérését.
- **Simább oldalváltások.** Az elemszintű nézetátmenetek elérhetők a Chrome 147-ben.
- **Egyszerűbb belépés.** Egységes, a böngésző által kezelt folyamat a jelszavakhoz és a passkey-ekhez.

## Hogyan készülhet fel várakozás nélkül

Ami egy oldalt alkalmassá tesz az ágensek számára, az többnyire az embereknek és a keresőknek is jobbá teszi:

1. **Használjon valódi HTML-elemeket.** A gomb legyen gomb, a hivatkozás legyen hivatkozás, az űrlapmezőknek pedig legyen rendes címkéjük.
2. **Az űrlapok legyenek egyszerűek.** Világos mezőnevek, értelmes hibaüzenetek, felesleges lépések nélkül.
3. **A fő műveletek legyenek URL-ről elérhetők.** Egy terméknek, egy foglalási oldalnak vagy egy ajánlatkérő űrlapnak legyen saját címe.
4. **Adjon hozzá strukturált adatokat** a termékekhez, a szolgáltatásokhoz, a GYIK-hez és az elérhetőségekhez.
5. **Az oldal legyen gyors.** Az ágensek, akárcsak az emberek, feladják az akadozó oldalakat.
6. **Ne csak CAPTCHA-ra támaszkodjon** minden lépésnél, és döntse el, mely műveleteket engedi elvégezni egy ágensnek.

## A mi véleményünk

A legtöbb kisvállalkozásnak 2026-ban az a helyes lépés, ha rendbe teszi az alapokat, és figyeli a szabványt. Ha az oldala tiszta, akadálymentes jelölésre épül, az ágenseszközök későbbi hozzáadása kis munka. Ha címke nélküli gombokból és szkriptekből áll, azzal már most is küzdenek az emberek és az ágensek egyaránt.

## Források

- [Chrome for Developers: 15 updates from Google I/O 2026](https://developer.chrome.com/blog/chrome-at-io26)
