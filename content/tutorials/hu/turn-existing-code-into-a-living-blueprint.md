---
title: "Útmutató: Meglévő kód átalakítása Living Blueprinttá"
date: '2026-10-10'
description: "Ismerje meg, hogyan elemzi a Think4Ever a meglévő tárházát, és hoz létre tervezési műtermékek teljes készletét, amely a kóddal együtt naprakész marad."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Áttekintés</h2>
<p>A fejlesztők az MI-asszisztensekkel gyorsabban írnak kódot, mint valaha, gyakran az architekturális kontextus és az üzleti szabályok rovására. A kézi kódellenőrzés és tesztelés néhány hibát elkap, de olyan tervdokumentumokra támaszkodik, amelyeket valaki kézzel tart naprakészen. A Think4Ever elemzi a meglévő tárházát, és létrehoz egy <strong>Living Blueprintet</strong>: tervezési műtermékek teljes készletét, amely a kóddal együtt naprakész marad.</p>

<p class="mt-4">A kódjából a Think4Ever a következőket építi fel:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Követelményspecifikációk</strong></li>
<li><strong>Funkcionális architektúra:</strong> minden képernyő és folyamat, az elejétől a végéig</li>
<li><strong>Az alkalmazás műszaki architektúrája:</strong> frontend felület, backend API-k és adatmodell, minden blokk a fájljaihoz rendelve</li>
<li><strong>Koncepciótérkép:</strong> a képernyők és építőelemek rendszertérképe, közérthető összefoglalókkal</li>
<li><strong>Üzleti folyamatok</strong> és <strong>üzleti szabályok</strong></li>
<li><strong>Felhasználói felületek tervei</strong> és <strong>adatobjektumok</strong></li>
<li><strong>Szerepkörök és jogosultságok</strong>, valamint integrációs térképek, API-végpontok, állapot- és életciklus-események, feladatok, környezetek és konfiguráció</li>
</ul>

<p class="mt-4">Használja fejlesztők beilleszkedéséhez, egy rendszer módosítás előtti átvizsgálásához, vagy egy meglévő alkalmazás Think4Ever-be hozásához, hogy az új munka hű maradjon a tervhez.</p>

<p class="mt-4">Ez az útmutató a nyilvános <a href="https://github.com/OpenAPITools/openapi-petstore" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAPI Petstore</a> mintát követi, amely egy Spring Boot API háziállatokhoz, rendelésekhez és felhasználókhoz. A meglévő kód elemzése a két kiindulópont egyike. A másik a szándékból való tervezés, amelyet a <a href="/hu/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Útmutató: Alkalmazás építése szándékból a Think4Ever-ben</a> mutat be. Mindkettő ugyanahhoz a Living Blueprinthez vezet.</p>

<p class="mt-4"><strong>Nézze meg előbb:</strong> a teljes folyamatot megtekintheti a kétperces <a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Code &rarr; Design videóban</a>, amely a <a href="/hu/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> főoldalán is megtalálható.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">1. lépés: Hozza be a kódját</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Válassza az Analyze existing code lehetőséget.</strong> Egy projekt indításakor a Think4Ever megkérdezi: <em>„What do you need to understand or change?”</em> Válassza az <strong>Analyze existing code &rarr; Analyze a project</strong> lehetőséget.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-1.jpg" alt="Mit kell megértenie vagy megváltoztatnia?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>Mutasson a Think4Ever-nek a tárházra.</strong> Ez az útmutató nyilvános GitHub-URL-ről importál. Adja meg a <strong>Repository URL</strong> mezőt, például <code>https://github.com/OpenAPITools/openapi-petstore.git</code>, és a <strong>Branch</strong> mezőt, például <code>main</code>.</li>
<li><strong>Kattintson az Import gombra.</strong> A Think4Ever letölti a tárház pillanatképét a projektmappájába, és megkezdi a rendszer feltérképezését.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-2.jpg" alt="Importálás nyilvános GitHub URL-ről" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">2. lépés: Hagyja, hogy a Think4Ever elemezze a kódot</h2>
<p>A Think4Ever fájlról fájlra olvassa a kódbázist, és menet közben építi fel a koncepciót, az üzleti folyamatokat, az adatobjektumokat és a jogosultságokat. A felső sáv mutatja az előrehaladást, például <strong>0/26 files</strong>. Tartsa nyitva az oldalt: az elemzés végeztével a koncepció automatikusan szinkronizálódik.</p>

<p class="mt-4">Munka közben kitöltődik a <strong>Project Structure Map</strong>. Az összetartozó kód tartományokba csoportosul, például Pet Inventory Management, Order Management és User Account Management. Minden megállapítás közérthető nyelven van megfogalmazva, tartomány, szerepkör és technológia szerint megjelölve, és a forrásfájlokhoz kapcsolva, amelyekből származik.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-3.jpg" alt="A projekt szerkezeti térképe" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Az elemzés végeztével a kódbázishoz teljes Application Blueprint áll rendelkezésére. A következő lépés megmutatja, hogyan fedezheti fel.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">3. lépés: Fedezze fel a tervet</h2>
<p>A terv fülekbe van szervezve a projekt tetején: <strong>Requirements</strong>, <strong>Functional Architecture</strong>, <strong>Concept</strong>, <strong>Business Flows</strong>, <strong>Roles &amp; Permissions</strong>, <strong>Business Rules</strong>, <strong>UI Designs</strong> és továbbiak. A Petstore-nál a Think4Ever 10 képernyőt, 10 üzleti folyamatot, 11 üzleti szabályt, 6 adatobjektumot és 4 szerepkört talált.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Képernyők és építőelemek</h3>
<p>A <strong>Concept</strong> fül minden kódmodul rendszertérképe, és megmutatja, hogyan kapcsolódnak a blokkok. Kezdje a teljes nézettel a gyors áttekintéshez, majd nagyítson bármely csomópontra a részletekért. Használja a terv egészének megértésére, annak ellenőrzésére, hogy funkcionálisan teljes-e, és a függőségek feltérképezésére.</p>

<p class="mt-4">Minden képernyő és blokk megmutatja a benne lévő mezőket, gombokat és hivatkozásokat. A Petstore négy modulként jelent meg: API Portal &amp; Auth, Pet Management, Store &amp; Orders és User Management. Az ügyfélút is látható: bejelentkezés, böngészés, háziállat megtekintése, rendelés leadása és kezelése.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-4.jpg" alt="A Concept fül rendszertérképe" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Nyisson meg bármely blokkot a <strong>Summary</strong> elolvasásához: mit tehet a képernyőn, hová illeszkedik az alkalmazásban, ki használja, és mit érdemes tudni róla. Az összefoglalót kimásolhatja vagy újraépítheti.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-5.jpg" alt="Összefoglaló ablak" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Funkcionális és műszaki architektúra</h3>
<p>A <strong>Functional Architecture</strong> fül feltérképezi a teljes alkalmazáskoncepciót: az összes képernyőt és folyamatot, az elejétől a végéig. Már nem kell elolvasnia a kódot ahhoz, hogy megértse, mit csinál az alkalmazás.</p>

<p class="mt-4">Az <strong>alkalmazás műszaki architektúrája</strong> a teljes vermet lefedi: frontend felület, backend API-k és adatmodell. Az összetevők rétegek szerint csoportosulnak, például kliens, web/API-szerver, alkalmazásszolgáltatások, adattár, biztonság és jogosultságkezelés, valamint CI/CD és telepítés. Minden blokk felsorolja a technológiáit, és a mögötte álló konkrét fájlokra, szkriptekre és konfigurációs modulokra hivatkozik. Kattintson egy csoportra a futtatókörnyezetének, összetevőinek, forrásfájljainak és kapcsolatainak megtekintéséhez.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-6.jpg" alt="Műszaki architektúra" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Üzleti folyamatok</h3>
<p>A <strong>Business Flows</strong> fül minden folyamatot az indítótól az eredményig feltérképez, a sikeres és sikertelen ágakkal, valamint az egyes lépések által érintett adatokkal együtt. Kattintson egy folyamatra a leírásának, indítójának, szereplőinek és számozott lépéseinek megtekintéséhez. Például Pet Search &amp; Discovery: az állapotértékek validálása, a tárház lekérdezése, majd a háziállat-lista vagy egy 400-as hiba visszaadása.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-7.jpg" alt="Üzleti folyamatok" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A folyamatokkal ellenőrizheti és kiegészítheti a UX-interakciókat, az állapotváltozásokat és az üzleti logikát, hogy a terv teljes legyen.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Üzleti szabályok</h3>
<p>A <strong>Business Rules</strong> fül a kódban rejtőző szabályokat sorolja fel, közérthető nyelven és rövid kifejezésként. Minden szabály megmutatja a típusát (megszorítás, validáció vagy automatizálás), a súlyosságát, az ütemterv-fázist, amelyhez tartozik, az érintett objektumokat és folyamatokat, valamint azt, hogy mi történik <strong>megsértés esetén</strong>. Például: „A felhasználónév az egyedi üzleti kulcs”, amelyet 400-as hibával utasít el a rendszer, ha a felhasználónév már létezik.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-8.jpg" alt="Üzleti szabályok" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ahogy az alkalmazás, az üzleti vagy megfelelőségi követelmények változnak, vegyen fel itt új szabályokat, hogy a terv továbbra is rögzítse, miért viselkedik úgy a kód, ahogy.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Adatobjektumok</h3>
<p>A <strong>Data Objects</strong> nézet minden entitás mezőit, típusait és kulcsait mutatja, valamint azt, hogyan kapcsolódnak az entitások, például hogy egy háziállat egy kategóriához tartozik, vagy hogy egy háziállathoz több rendelés is tartozhat.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-9.jpg" alt="Adatobjektumok" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">4. lépés: Módosítsa magabiztosan a rendszert</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Finomítsa a tervet</h3>
<p>A terv szerkeszthető. A <strong>Concept</strong> fülön nyisson meg egy blokkot, és kattintson a szerkesztésre a következők módosításához:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>a neve és leírása</li>
<li>az <strong>ütemterv-fázis</strong>, amelyhez tartozik, például Phase 2: Security &amp; Authorization</li>
<li>az <strong>elemei</strong>: a képernyőn lévő mezők, gombok és jelölőnégyzetek. Használja az <strong>Add New Item</strong> vagy a <strong>Remove</strong> lehetőséget.</li>
<li>a más képernyőkhöz fűződő <strong>kapcsolatai</strong>, az őket összekötő művelettel. Használja az <strong>Add New Connection</strong> vagy a <strong>Remove</strong> lehetőséget.</li>
</ul>

<p class="mt-4">Ezután kattintson a <strong>Save</strong> gombra. A ThinkBrainnek a csevegőben is megkérheti, hogy végezze el helyette a módosításokat.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-10.jpg" alt="Edit Block ablak" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Tartson minden változtatást hű a szándékhoz</h3>
<p>A változtatásokat a terven tervezze meg, mielőtt a kódhoz nyúlna. Vessen össze egy javasolt megvalósítást a jóváhagyott üzleti szabályokkal, és a folyamatok, adatobjektumok és az architektúra segítségével nézze meg, mi mást érint a módosítás.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Építsen a már használt eszközeivel</h3>
<p>A <strong>Think MCP Server</strong> a Model Context Protocolon keresztül elérhetővé teszi az átnézett tervet a kódolóeszközei számára, ideértve a Claude Code-ot, a Codexet, a Cursort, a VS Code-ot, a Gemini CLI-t, a Devint és a Windsurfot. Bármelyik eszköz vagy modell írja a kódot, ugyanabból a tervből dolgozik. A Claude Code-dal való teljes beállításhoz lásd a <a href="/hu/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Útmutató: Tervezés Thinkben, kódolás Claude-dal</a> című útmutatót. Ha inkább Think4Ever-ügynökökkel építtetné vagy bővítené az alkalmazást, kövesse a <a href="/hu/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Útmutató: Alkalmazás építése szándékból a Think4Ever-ben</a> 4. lépését.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-11.jpg" alt="Think MCP Server" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Átláthatóság, koherencia és kontroll</h3>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Átláthatóság</strong> abban, hogyan működik az egész rendszer, minden szerepkör számára</li>
<li><strong>Koherencia</strong> az egyes változtatások hatásaiban, a jóváhagyott üzleti szabályokhoz ellenőrizve</li>
<li><strong>Kontroll</strong> a munka felett a kódolóeszközökön, modelleken és környezeteken át</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tippek és GYIK</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Tartsa nyitva az oldalt az elemzés alatt.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>A koncepció automatikusan szinkronizálódik, amikor az elemzés befejeződik.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kezdje az összefoglalókkal.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Valaki beilleszkedéséhez olvastassa el vele először a képernyőösszefoglalókat és az üzleti folyamatokat, aztán az architektúrát. Ez sokkal gyorsabb, mint a kód olvasása.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ellenőrizze az üzleti szabályokat.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>A Think4Ever által talált szabályok gyakran olyan logikát jelentenek, amelyet senki nem írt le. Nézze át őket az üzleti tulajdonossal, és javítson mindent, ami nem felel meg a szándéknak.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Módosítja a Think4Ever a tárházamat?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Az importálás pillanatképet készít a tárházról a Think4Ever projektmappájába. Maga a forrástárház nem változik.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mi van, ha a kód később megváltozik?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Kérjen a Think4Ever-től új ellenőrzést a kódról. Frissíti a szerkezetet és a koncepciókat, hogy a terv újra egyezzen a kóddal.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Elindulhatok ötletből is?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Igen. Válassza a <strong>Design from intent</strong> lehetőséget. Lásd: <a href="/hu/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Útmutató: Alkalmazás építése szándékból a Think4Ever-ben</a>.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">Készen áll a kipróbálásra? Hozza létre az első Living Blueprintjét ingyen a <a href="/hu/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> oldalon, és válassza az <strong>Analyze existing code</strong> lehetőséget.</p>
</section>
