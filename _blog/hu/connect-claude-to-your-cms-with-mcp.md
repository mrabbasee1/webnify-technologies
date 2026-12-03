---
title: "Hogyan kapcsolja össze a Claude-ot a CMS-ével MCP-n keresztül: Shopify, WordPress, Webflow és Wix"
meta_title: "Claude és a CMS összekapcsolása MCP-vel | Webnify"
description: "Lépésről lépésre: a Claude összekapcsolása a Shopify, a WordPress, a Webflow és a Wix rendszerével MCP-n keresztül, és hogyan marad biztonságos."
date: 2026-12-03 12:00:00 +0100
categories: [Mesterséges intelligencia]
tags: [Claude, MCP, Shopify, WordPress, Webflow, Wix]
image: /assets/img/blog/cover-connect-claude-to-your-cms-with-mcp-hu.jpg
services: [website-builder-integration, ecommerce-store-development, website-maintenance-optimization]
image_alt: "Claude és a CMS összekapcsolása borító"
---
Hasznos az az MI-asszisztens, amely csak beszélni tud a weboldaláról. Még hasznosabb az, amely megnyitja az áruházat, elolvassa a rendeléseket, és megírja a termékoldal vázlatát. Ezt a Model Context Protocol, röviden MCP teszi lehetővé, és a fő weboldalplatformok már támogatják. Ez az útmutató megmutatja, hogyan kapcsolható össze a Claude mindegyikkel.

A menüpontok neve idővel változik, ezért a lépéseket tekintse térképnek, és a pontos megnevezésekért kövesse a hivatkozott hivatalos oldalakat.

## Mi az MCP, egy bekezdésben

Az MCP nyílt szabvány, amellyel egy MI-asszisztens meghatározott eszközökön keresztül használhat egy külső rendszert, például „termékek listázása" vagy „blogbejegyzés létrehozása". A platform közzétesz egy MCP-szervert. Ön ehhez kapcsolja az asszisztenst, és bejelentkezik. Ezután az asszisztens a megadott jogosultságokon belül meghívhatja ezeket az eszközöket, amikor Ön kéri.

## A két csatlakozási mód a Claude-ban

**1. Csatlakozó a Claude könyvtárából.** Egy beszélgetésben nyissa meg a plusz menüt, válassza a Connectors pontot, és adja hozzá a platformot. A platform oldalán jelentkezik be, és ott választja ki, mihez férhet hozzá a Claude.

**2. Egyedi csatlakozó.** Ha a platform távoli MCP-szervercímet ad, lépjen a Customize, majd a Connectors pontra, válassza az Add, majd az Add custom connector lehetőséget. Adjon meg egy nevet és a szerver URL-jét pontosan úgy, ahogy a platform dokumentálja, majd fejezze be a bejelentkezést. Egyedi csatlakozó minden Claude-csomagban elérhető. Az ingyenes csomag egyet engedélyez.

Mindkét esetben ugyanabból a plusz menüből kapcsolhatja be vagy ki a csatlakozókat beszélgetésenként.

## Shopify

A Shopify a támogatott MI-eszközei között sorolja fel a Claude-ot, a ChatGPT, a Gemini, a Copilot és a Perplexity mellett. Telepíti az integrációt, majd engedélyezi, mihez férhet hozzá az áruházában. A Shopify súgója szerint a Claude-csatlakozó kirakatot építhet, kezelheti az Ön áruházát, és segíthet a termékbeszerzésben.

Induljon a Shopify MI-eszközök csatlakoztatásáról szóló oldaláról, amely az engedélyezés lépéseihez és a megosztott adatokra vonatkozó tudnivalókhoz vezet.

## WordPress

Két eset van.

**WordPress.com oldalak:** a Claude könyvtárában szerepel WordPress.com csatlakozó. Adja hozzá, és jelentkezzen be.

**Saját tárhelyes WordPress:** használja a WordPress MI-csapatának hivatalos MCP Adapter bővítményét. Ez az oldalon regisztrált „képességeket" MCP-eszközökké alakítja. Az Abilities API-ra épül, amely a WordPress 6.9-ben érkezett.

1. Telepítse és aktiválja az MCP Adapter bővítményt.
2. A Claude Desktopban nyissa meg a Settings, majd a Developer pontot, és szerkessze a helyi MCP-szerverek konfigurációját.
3. Nyilvános weben lévő oldalhoz adjon hozzá egy bejegyzést, amely a távoli proxyt használja alkalmazásjelszóval:

```json
{
  "mcpServers": {
    "wordpress-mcp-server": {
      "command": "npx",
      "args": ["-y", "@automattic/mcp-wordpress-remote@latest"],
      "env": {
        "WP_API_URL": "https://yoursite.example/wp-json/mcp/mcp-adapter-default-server",
        "WP_API_USERNAME": "your-user",
        "WP_API_PASSWORD": "your-application-password"
      }
    }
  }
}
```

4. Indítsa újra a Claude Desktopot, és ellenőrizze, hogy a szerver futóként jelenik meg.

Helyi fejlesztői oldalnál az adapter WP-CLI-n keresztül, jelszó nélkül is futhat. Alapértelmezés szerint csak néhány eszköz érhető el. A többi képességet a fejlesztőnek kell nyilvánosnak jelölnie, ami észszerű biztonsági alapbeállítás.

Hozzon létre külön WordPress-felhasználót csak a munkához szükséges szerepkörrel, és ehhez a felhasználóhoz generáljon alkalmazásjelszót, ne a fő adminisztrátorhoz.

## Webflow

1. A Claude-ban nyissa meg a plusz menüt, válassza a Connectors, majd az Add connector pontot.
2. Keressen rá a Webflow-ra, és kattintson a Connect gombra.
3. Válassza ki, mely oldalakhoz vagy Workspace-ekhez férhet hozzá a Claude, és engedélyezze az alkalmazást.

Oldalhoz csak a Workspace tulajdonosai, adminisztrátorai és a Site managerek adhatnak hozzáférést. Ezután a Claude dolgozhat a CMS-tartalommal, például megírhat egy blogbejegyzést, létrehozhatja a Collection elemet, és ha Ön úgy dönt, közzé is teheti. Alapértelmezés szerint minden művelet előtt jóváhagyást kér.

## Wix

A Wixnek beépített csatlakozója van a Claude könyvtárában, ez a legegyszerűbb út. Más eszközökhöz a Wix távoli szervert dokumentál a `https://mcp.wix.com/mcp` címen, ahol a Wix-fiókjával jelentkezik be. Ezen keresztül az asszisztens kereshet a Wix dokumentációjában, API-hívásokat indíthat az oldalain, és kezelheti az oldalakat.

## Más platformok

Ha a platformja nem szerepel a Claude könyvtárában, keressen MCP-szervercímet a fejlesztői dokumentációjában, és adja hozzá egyedi csatlakozóként. Ha nincs ilyen, egyedi fejlesztés nélkül a kapcsolat egyelőre nem lehetséges.

## Hogyan maradjon biztonságos

A csatlakozó az Ön jogosultságaival jár el, ezért kezelje úgy, mint egy új munkatársi fiókot.

- **Adja a legkisebb hozzáférést, amely elég a feladathoz.** Egy oldalt, ne az egész munkaterületet. Szerkesztői szerepet, ne adminisztrátorit.
- **Hagyja bekapcsolva a jóváhagyást.** A Claude kérdezzen, mielőtt bármit módosít, legalább addig, amíg megbízik a folyamatban.
- **Dolgozzon vázlatokon.** Használjon közzé nem tett sablont, staging oldalt vagy vázlattartalmat, és a közzétételt végezze Ön.
- **Előbb készítsen mentést** azokon a platformokon, ahol a módosításokat nehéz visszavonni.
- **Csak megbízható szervert csatlakoztasson.** Az egyedi csatlakozókat az Anthropic nem ellenőrzi, és a csatlakoztatott rendszerből érkező tartalom az asszisztens félrevezetésére szánt utasításokat is tartalmazhat.
- **Ellenőrizzen és töröljön.** Néhány havonta nézze át a platform oldalán a csatlakoztatott alkalmazásokat, és távolítsa el, amit már nem használ.

## Mire jó

Tömeges tartalomfrissítésre, termékadatok rendbetételére, rendelésekből és analitikából készülő riportokra, oldalak és bejegyzések első vázlatára és a sablon hibáinak ellenőrzésére. Mindent, amit a vásárlók látnak, vagy ami árat és készletet módosít, továbbra is embernek kell átnéznie.

## Források

- [Claude Help Center: custom connectors using remote MCP](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
- [Shopify Help Center: connecting your store to AI tools](https://help.shopify.com/en/manual/apps/connecting-ai-tools)
- [WordPress Developer Blog: introducing the MCP Adapter](https://developer.wordpress.org/news/2026/02/from-abilities-to-ai-agents-introducing-the-wordpress-mcp-adapter/)
- [Webflow Help Center: connect Claude to Webflow](https://help.webflow.com/hc/en-us/articles/52637346869779-Connect-Claude-to-Webflow)
- [Wix Developers: about the Wix MCP](https://dev.wix.com/docs/api-reference/articles/wix-mcp/about-the-wix-mcp)
