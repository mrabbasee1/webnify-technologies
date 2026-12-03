---
title: "Számlázás magyar webáruházban: NAV Online Számla és az áruház összekötése"
meta_title: "NAV Online Számla webáruházaknak: az összekötés | Webnify"
description: "A magyar webáruházaknak számlaadatokat kell küldeniük a NAV-nak. Hogyan működik az Online Számla, és hogyan köthető össze a Számlázz.hu vagy a Billingo."
date: 2026-12-03 14:00:00 +0100
categories: [E-kereskedelem]
tags: [Magyarország, Számlázás, NAV, WooCommerce, Shopify]
image: /assets/img/blog/cover-nav-online-invoice-for-webshops-hu.jpg
services: [ecommerce-store-development, website-builder-integration, website-maintenance-optimization]
image_alt: "NAV Online Számla webáruházaknak borító"
---
Egy Magyarországon értékesítő webáruháznak nem elég PDF-számlát küldenie e-mailben. A számlaadatoknak a NAV-hoz is el kell jutniuk az Online Számla rendszeren keresztül. Jól beállítva ez minden rendelésnél a háttérben megtörténik.

Ez a cikk a beállítást mutatja be. Nem adótanácsadás. A saját kötelezettségeit egyeztesse a könyvelőjével.

## Miről kell adatot szolgáltatni

A NAV szerint a vállalkozásnak adatot kell küldenie minden olyan számláról, módosító és érvénytelenítő számláról, amelyre az áfatörvény számlázási szabályai vonatkoznak. A Számlázz.hu útmutatója szerint ez 2021. január 4-től minden ilyen számlára kiterjed.

A NAV szerint ez akkor is érvényes, ha számlázóprogramot használ, és akkor is, ha kézzel állít ki számlát. Webáruháznál az áruházzal összekötött számlázóprogram a gyakorlati megoldás.

## Hogyan működik az összekötés

Három része van:

1. **Az áruház** (Shopify vagy WooCommerce) létrehozza a rendelést.
2. **Egy számlázószolgáltatás**, például a Számlázz.hu vagy a Billingo, a rendelés adataiból kiállítja a számlát.
3. **A számlázószolgáltatás elküldi az adatokat a NAV-nak** azokkal a hozzáférési adatokkal, amelyeket Ön az Online Számla rendszerben hoz létre.

## A NAV-hozzáférés beállítása

Az alábbi lépések a NAV és a Számlázz.hu útmutatóit követik.

1. Lépjen be az Online Számla oldalára elsődleges felhasználóként. Az azonosítás a központi állami belépésen keresztül történik.
2. Hozzon létre **technikai felhasználót**. Ezt a fiókot használja a szoftver, és csak elsődleges felhasználó hozhatja létre.
3. Generálja le a kulcsokat. Négy adata lesz: a technikai felhasználó neve, a jelszava, az XML aláírókulcs és az XML cserekulcs.
4. Adja meg ezt a négy adatot a számlázószolgáltatás NAV-beállításainál.
5. Ellenőrizze, hogy a kapcsolat aktívként jelenik meg.

A NAV külön tesztrendszert is működtet. A tesztrendszer kulcsai az éles rendszerben nem működnek, ez a sikertelen kapcsolat gyakori oka.

## Az áruház összekötése

- **WooCommerce:** a Számlázz.hu és a Billingo is kínál bővítményt a WordPress.org oldalon, amely a rendelésekből állít ki számlát.
- **Shopify:** a Számlázz.hu hivatalos alkalmazása elérhető a Shopify App Store-ban.

Bármelyiket használja, ezeket a beállításokat tudatosan döntse el:

- mikor készüljön a számla (fizetéskor vagy teljesítéskor)
- melyik termékre melyik áfakulcs vonatkozik
- a visszatérítés hogyan hoz létre érvénytelenítő vagy módosító számlát
- mi történik az utánvétes rendelésekkel

## Tesztelés indulás előtt

Adjon le egy tesztrendelést minden fizetési móddal, és ellenőrizzen három dolgot: a számlán helyes a vevő és az áfa adata, a vásárló megkapja, és a számlázószolgáltatás a NAV-adatszolgáltatást elfogadottként mutatja. Ezután térítsen vissza egy tesztrendelést, és nézze meg a helyesbítő számlát.

## Források

- [NAV: using the Online Számla system](https://nav.gov.hu/Elethelyzetek-adozasa/vallalkozas/Regisztracio-az-Online-Szamla-rendszerben)
- [Számlázz.hu: technical guide for NAV online invoicing data registration](https://tudastar.szamlazz.hu/en/gyik/technical-guide-for-nav-online-invoicing-data-registration)
- [WordPress.org: Számlázz.hu integration for WooCommerce](https://wordpress.org/plugins/integration-for-szamlazzhu-woocommerce/)
- [WordPress.org: Billingo Official for WooCommerce](https://wordpress.org/plugins/billingo/)
- [Shopify App Store: Számlázz.hu, official app](https://apps.shopify.com/szamlazz-hu-1)
