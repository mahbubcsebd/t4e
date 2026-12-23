---
title: "Hogyan építettük fel a növekedési mérőszám-irányítópultunkat a think4everrel és a Cursorral"
seoTitle: "Növekedési irányítópultunk a Think4Everrel és a Cursorral"
description: "Tervezze meg a rendszert a think4everben, adjon át építési tájékoztatót a Cursornak, és ellenőrizze az eredményt a tervvel szemben. Így építettük belső irányítópultunkat két nap alatt."
seoDescription: "Tervezés a Think4Everben, építési tájékoztató a Cursornak, majd ellenőrzés a tervvel szemben. Így készült el irányítópultunk két nap alatt."
date: "2026. november 17."
readTime: "8 perc olvasás"
category: "Termék"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>A Think4Ever minden belső eszköze a think4everben készült tervként indul, és AI-kódolóügynök által írt kódként végződik. A rendszert a think4everben tervezzük meg, majd építési tájékoztatót adunk annak az ügynöknek, amelyik az adott munkához illik: a Codexnek, a Claude-nak, vagy ebben a bejegyzésben a Cursornak.</p>
<p class="mt-4">Íme egy valódi példa: az az irányítópult, amelyet a vezetőségünk használ annak követésére, hogyan nő a Think4Ever. Ugyanazt a mintát követi, mint a <a href="/hu/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Tervezés a Thinkben, kódolás a Codexben</a> oktatóanyagunk, a kódot a Cursor írta.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="A kész irányítópult: minden adatforrás egy helyen." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">A kész irányítópult: minden adatforrás egy helyen.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">A probléma: a számaink nyolc helyen éltek</h2>
<p>A növekedési adataink nyolc eszközben szóródtak szét, amelyek mindegyike a tölcsér más részét mérte, átfedő számokkal és anélkül, hogy könnyen deduplikálni lehetett volna őket. A vezetőség egyetlen nézetet akart arról, hogyan alakul a felhasználószerzés és a konverzió, és hol van a legnagyobb súrlódás attól a pillanattól, hogy valaki meglát egy hirdetést, addig, amíg projektet nem hoz létre.</p>
<p class="mt-4">Ezért egyetlen irányítópult építésébe fogtunk, amely:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Követi az új fiókokat havonta és a teljes tölcsért a hirdetésmegjelenítéstől a projektlétrehozásig</li>
<li>Megmutatja a hirdetési költést platformonként és a céloldal-látogatásokat csatornánként</li>
<li>Adatokat húz a HubSpotból, a Google Analytics 4-ből, a Google Tag Managerből, a PostHogból, a Microsoft Clarityből, a Metából, a LinkedInből és a Google Adsből</li>
<li>Csak a csapatunk jelentkezhet be, céges egyszeri bejelentkezéssel</li>
</ul>
<p class="mt-4">Belül mindenkinek a három szerep egyike van:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Szerep</th><th class="py-3 px-4 font-bold border-b border-gray-200">Ki</th><th class="py-3 px-4 font-bold border-b border-gray-200">Mit tehet</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">Az irányítópultot építő csapat</td><td class="py-3 px-4">Mindent: adatforrások csatlakoztatása és szinkronizálása, adatok szerkesztése és a mérőszámok előkészítése a vezetőség számára</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Olvasó</td><td class="py-3 px-4">A vezetőség és bárki, akinek szüksége van a számokra</td><td class="py-3 px-4">Minden mérőszám megtekintése</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Hirdetések</td><td class="py-3 px-4">A marketingcsapat</td><td class="py-3 px-4">Mindent, amit egy olvasó, plusz a hirdetésfeltöltő: egyszer feltölt egy hirdetést, és közzéteszi a Metán, a LinkedInen és a Google Adsben</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">1. lépés: Tervezze meg a think4everben</h2>
<p>Nem kódszerkesztőben kezdtük. A think4everben kezdtük, a Tervezés szándékból móddal.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Írja le a célt.</strong> Leírtuk a kívánt mérőszámokat, hogyan bontsuk őket szakaszokra, ki fogja használni az irányítópultot, és hogyan néz ki a „kész”.</li>
<li><strong>Előbb a nagy döntések.</strong> A Think4Ever előre felvetette a nyitott kérdéseket: milyen gyakran frissülnek az adatok, melyik adatbázist használjuk, hogyan definiáljuk az aktív felhasználót, és hogyan csatlakoztassuk az egyes adatforrásokat.</li>
<li><strong>Válaszoljon a követelménykérdésekre.</strong> Három körben rögzítettük a mérőszám-definíciókat, a dátumtartományokat és a hozzáférési szabályokat. Csak ott hagytuk az AI-ra a döntést, ahol a választás nem számított.</li>
<li><strong>Hagyja jóvá a blueprintet.</strong> Átnéztük a célokat, szerepeket, szabályokat, munkafolyamatokat és műszaki döntéseket, majd rákattintottunk a Jóváhagyás és építés gombra.</li>
<li><strong>Tekintse át a képernyőket.</strong> A Think4Ever mind a kilenc képernyőt legenerálta, a bejelentkezéstől az idővonal-jegyzetekig. Ellenőriztük őket a Tervek előnézetében, és kijavítottuk a hiányosságokat, mielőtt bármilyen kód létezett volna.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Követelmények: célok, szerepek és funkciók, megegyezve minden kód előtt." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Követelmények: célok, szerepek és funkciók, megegyezve minden kód előtt.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="A blueprint a think4everben: az irányítópult minden képernyője és blokkja." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">A blueprint a think4everben: az irányítópult minden képernyője és blokkja.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="A kilenc generált képernyő, áttekintésre készen." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">A kilenc generált képernyő, áttekintésre készen.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Az Adatforrások képernyő, ahogy a think4everben megtervezték." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Az Adatforrások képernyő, ahogy a think4everben megtervezték.</figcaption>
</figure>
<p class="mt-4">Az eredmény egyetlen igazságforrás lett: minden mérőszám meghatározva, minden képernyő egyeztetve. Ettől lett gyors a következő lépés.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">2. lépés: Adja át a tervet a Cursornak</h2>
<p>A jóváhagyott tervvel hagytuk, hogy a Cursor megírja a kódot. A Cursor MCP-n keresztül közvetlenül a think4everből olvassa a tervet, így semmi sem vész el egy copy-paste specifikációban. A <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP dokumentációnk</a> elmagyarázza, hogyan csatlakoztassa a Claude-ot, a Codexet és a Cursort.</p>
<p class="mt-4"><strong>Csatlakoztassa a Cursort egyszer.</strong> A projektben nyissa meg az MCP és eszközök menüpontot, és hozzon létre hozzáférési tokent. Adja hozzá a Think4Ever szervert a Cursor MCP-beállításaihoz, indítsa újra a Cursort, és ellenőrizze, hogy a Think4Ever eszközei betöltődnek. A lépések megegyeznek a <a href="/hu/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Tervezés a Thinkben, kódolás a Codexben</a> oktatóanyagunkban leírtakkal.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="A Think4Ever megadja a Cursor beállítási kódrészletét. A tokenje csak egyszer jelenik meg." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">A Think4Ever megadja a Cursor beállítási kódrészletét. A tokenje csak egyszer jelenik meg.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="A Think4Ever csatlakoztatva a Cursorban." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">A Think4Ever csatlakoztatva a Cursorban.</figcaption>
</figure>
<p class="mt-4"><strong>Másolja ki az építési tájékoztatót.</strong> A UI-tervekben kattintson a UI építése gombra, és másolja ki a tájékoztatót. Ez azt mondja az ügynöknek, hogy a kód írása előtt töltse be a koncepciót, a műszaki követelményeket és a képernyőterveket.</p>
<p class="mt-4"><strong>Induljon üres mappából.</strong> Új mappát nyitottunk a Cursorban, beillesztettük a tájékoztatót, és hagytuk, hogy a Cursor lehúzza a tervet.</p>
<p class="mt-4">Innen a Cursor Node.js- és Express-alkalmazást épített MySQL-adatbázissal és egyszerű JavaScript-frontenddel. Bekötötte az adatforrásokat, és minden képernyőt a jóváhagyott tervek alapján épített meg. Az építés a Cursorban fut, így nem használ think4ever-krediteket.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="A Cursor építi az irányítópultot a think4ever-tervből." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">A Cursor építi az irányítópultot a think4ever-tervből.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">A kód visszahozása</h3>
<p>Hogy a terv és a kód összhangban maradjon, a Think4Ever verziókezelésén keresztül csatlakoztattuk a projektet a GitHubhoz. Egy push a Cursorból és egy pull a think4everben, és a Think4Ever beolvasta a kódot, és feltérképezte, mit épített a Cursor.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Az irányítópult kódja a GitHubon." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Az irányítópult kódja a GitHubon.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="A Think4Ever visszaolvassa a kódot, és hozzárendeli a tervhez." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">A Think4Ever visszaolvassa a kódot, és hozzárendeli a tervhez.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Hogyan illeszkednek az elemek: minden forrás egyetlen adatbázisba kerül, mielőtt az irányítópult beolvassa." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Hogyan illeszkednek az elemek: minden forrás egyetlen adatbázisba kerül, mielőtt az irányítópult beolvassa.</figcaption>
</figure>
<p class="mt-4">A Think4Ever a kódot a saját építési szabályainkhoz is ellenőrizte. Jelezte, hogy az API-útvonalak mind egyetlen szerverfájlban vannak külön mappák helyett. Ez egyelőre rendben van egy belső eszköznél, és a production hardening felülvizsgálatunk megmondja majd, kell-e szétbontani, mielőtt megnő.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">3. lépés: Ellenőrizze a tervvel szemben</h2>
<p>Mivel a terv a think4everben él, a „kész van?” kérdésre egyértelmű a válasz. Megkértük a Cursort, hogy ellenőrizze a munkáját a blueprinttel szemben:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>A tervek minden képernyőjének van oldala</li>
<li>A kódban lévő mérőszám-definíciók megegyeznek a megállapodottakkal</li>
<li>A szerepek érvényesülnek: az olvasók nem szerkeszthetnek adatokat és nem szinkronizálhatnak forrásokat</li>
<li>Minden diagramnak van üres, betöltési és hibaállapota</li>
<li>A tesztek és a build tiszta checkoutról átmennek</li>
</ul>
<p class="mt-4">Amikor a kód elsodródott, nem vitatkoztunk az ügynökkel. Megmondtuk neki, hogy töltse újra a vonatkozó képernyőket és szabályokat a think4everből, és javítsa a hiányosságot. Ha változtatást akartunk, először a tervben végeztük el, majd a Cursorral újraépíttettük a frissített tájékoztatóból.</p>
<p class="mt-4">Az első prompttól a csapat által naponta használt irányítópultig két nap telt el, beleértve a csapattagok által párhuzamosan végzett módosításokat is.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Egy terv, sok kódolóügynök</h2>
<p>Az irányítópult nem egyedi eset. Minden belső eszközünk ugyanazt a ciklust követi: tervezés a think4everben, építés azzal az AI-kódolóügynökkel, amelyik az adott munkához illik, és az eredmény ellenőrzése a tervvel szemben.</p>
<p class="mt-4">Ez lehetővé teszi, hogy projektenként válasszunk ügynököt anélkül, hogy változtatnánk a munkamódszerünkön: a Cursort, ha a szerkesztőben akarunk maradni, a Codexet hosszú autonóm futásokhoz, a Claude-ot pedig egy eszköz felülvizsgálatához és a logikai hiányosságok megtalálásához. Ha a Claude Code-ot szeretné építőként használni, lásd a <a href="/hu/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Tervezés a Thinkben, kódolás a Claude-ban</a> oktatóanyagunkat. A terv, a szabályok és az ellenőrzőlista ugyanaz marad.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Egyetlen terv a think4everben minden kódolóügynököt ellát." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Egyetlen terv a think4everben minden kódolóügynököt ellát.</figcaption>
</figure>
<p class="mt-4">További, ilyen módon épített eszközeink közé tartozik a korai építőprogramunk eszköze és a Research Hub, amely követi, mit tettünk meg, és mi hiányzik még.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Amit tanultunk</h2>
<p><strong>Definiálja a mérőszámokat a kód előtt.</strong> Az irányítópult-hibák többsége definíciós hiba. Az, hogy a követelmények során rögzítettük, mi számít aktív felhasználónak, utómunkát spórolt meg nekünk.</p>
<p class="mt-4"><strong>A tervet módosítsa, ne a promptot.</strong> Ha valamit változtatni kell, frissítse a think4everben, és építse újra. A terv marad az igazság forrása.</p>
<p class="mt-4"><strong>Tartsa frissen a tájékoztatót.</strong> Másolja ki újra, valahányszor módosítja a tervet vagy projektet vált, különben az ügynök egy régi verzióból dolgozik.</p>
<p class="mt-4"><strong>Kezelje a tokeneket jelszóként.</strong> Tartsa őket távol a kódtól és a képernyőképektől, és vonja vissza azokat, amelyek kiszivárognak.</p>
<p class="mt-4"><strong>Minden eszközt arra használjon, amiben a legjobb.</strong> Soha nem volt ennyi AI-ügynök. A munka abból áll, hogy tudjuk, melyik illik az egyes feladatokhoz, és összekapcsoljuk őket. A Think4Ever ezt a kapcsolatot egyszerűvé teszi, és megakadályozza, hogy a kontextus elvesszen.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Próbálja ki maga</h2>
<p>Válasszon egy belső eszközt, amelyet halogatott. Tervezze meg a think4everben, csatlakoztassa a kedvenc kódolóügynökét, és hagyja, hogy a tájékoztatóból építsen. <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Ingyen kezdheti</a>, 500 krediddel.</p>
<p class="mt-4">Szeretne lépésről lépésre útmutatót a beállításhoz? Lásd az oktatóanyagunkat: <a href="/hu/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Tervezés a Thinkben, kódolás a Codexben</a>. Ugyanazok a lépések a Cursornál is működnek.</p>
</section>
</div>
