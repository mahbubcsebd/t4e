---
title: "Útmutató: Tervezés Thinkben, kódolás Claude-dal"
date: "2026-10-07"
description: "Ismerje meg, hogyan csatlakoztathatja a Claude Code-ot a Think4Ever-hez, és hogyan építheti meg a projektjét."
author: 'Sunil'
category: "Fejlesztés"
readTime: "5 perc olvasás"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Áttekintés</h2>
<p>A Think4Ever tárolja a projektje tervét: a koncepciókat, követelményeket, folyamatokat, felületképernyőket és feladatokat. A Claude Code írja a kódot. A Think MCP szerver összeköti a kettőt, így a Claude Code elolvassa a Think-tervét, és ahhoz igazodva épít.</p>

<p class="mt-4">Ez az útmutató megmutatja, hogyan:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Csatlakoztasson egy Claude Code-projektet a Think4Ever-hez nagyjából két perc alatt</li>
<li>Válassza ki, hogyan és hol épüljön a kód</li>
<li>Építse, tesztelje és futtassa az alkalmazást nyilvános Think4Ever-URL-en</li>
<li>Tartsa szinkronban a Think4Ever-t és a kódját</li>
</ul>

<p class="mt-4">Ugyanezek a lépések működnek minden MCP-t támogató kódolóügynökkel, például a Cursorral vagy az OpenAI Codexszel.</p>

<p class="mt-4"><strong>Kinek szól.</strong> Ha egyedül dolgozik egy kis projekten, a Claude Code önmagában is elég lehet. Használja a Think4Ever-t a Claude Code-dal, ha több fejlesztő oszt meg egy projektet, vagy ha látnia és kontrollálnia kell a mögötte álló üzleti folyamatokat. A Think4Ever őrzi a projekt közös „agyát”, így a csapattagok párhuzamosan dolgozhatnak a saját Claude Code-munkameneteikből.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Hogyan kapcsolódnak az elemek" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Hogyan kapcsolódnak az elemek</figcaption>
</figure>

<p>A Claude Code a Think4Ever-projektjéből olvassa a tervet, és a Think4Ever-munkaterületre írja a kódot, ahol az alkalmazás fut.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Mielőtt elkezdi</h2>
<p>A következőkre van szüksége:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Think4Ever-fiók és egy projekt kész koncepcióval (követelmények, folyamatok és lehetőleg felületképernyők)</li>
<li>Windowsra vagy macOS-re telepített Claude Code</li>
<li>Üres mappa a számítógépén ehhez a projekthez</li>
<li>Opcionális: Git vagy más verziókezelő rendszer, ha a kódot a saját tárházában szeretné tartani</li>
</ul>

<p class="mt-4"><strong>Tipp:</strong> a kódolás megkezdése előtt tervezze meg a felületképernyőket a Think4Ever-ben. A demóalkalmazás kihagyta ezt a lépést, ezért a Claude Code maga tervezte meg a képernyőket. Amikor a képernyőket előbb a Think4Ever-ben tervezik meg, az alkalmazás képernyőről képernyőre ezekhez igazodva épül, és az eredmény sokkal jobban néz ki.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">1. lépés: Csatlakoztassa a Claude Code-ot a Think4Ever-hez</h2>
<p>Projektenként egyszer kell csatlakoznia. Nagyjából két percet vesz igénybe.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Hozzon létre egy mappát a projektnek a számítógépén, nyisson meg egy terminált, lépjen bele a <code>cd</code> paranccsal, és indítsa el a Claude Code-ot.</li>
<li>A Think4Ever-ben nyissa meg a projektjét, és válassza az <strong>MCP & Tools → Claude Code</strong> lehetőséget.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="Az MCP and Tools menü" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Kattintson a <strong>Create token</strong> gombra, és azonnal másolja ki a tokent. Csak egyszer jelenik meg. A tokeneket később az <strong>API → Access Tokens</strong> alatt kezelheti vagy vonhatja vissza.</li>
<li>Másolja ki az <strong>Add the server</strong> parancsot ugyanarról az oldalról. Így néz ki:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="Az MCP Claude Code oldal" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>Illessze be a parancsot a terminálba, vagy a Claude Code-ba, és hagyja, hogy lefuttassa. A Claude Code megerősíti, hogy a Think4Ever MCP-szerver hozzáadva és csatlakoztatva.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="A Claude Code beállítása a terminálban" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Indítsa újra a Claude Code-ot ugyanabban a mappában. Az új MCP-szerver eszközei csak új munkamenetben töltődnek be. A betöltésüket a <code>/mcp</code> futtatásával is ellenőrizheti.</li>
<li>Ellenőrizze a kapcsolatot. Kérdezzen a Claude Code-tól valami ilyesmit: <em>„Látod a Think4Ever-projektemet?”</em> Meg kell neveznie a projektjét.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="A kapcsolat ellenőrzése a Claude Code-dal" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A beállítás csapattal való megosztásához ugyanez az oldal a <code>--scope user</code> kapcsolót (minden projektben elérhető) és egy <code>.mcp.json</code> fájlt is kínál, amelyet commitolhat a tárházba. Soha ne tedd a tokenedet olyan fájlba, amelyet commitolsz. A megosztott fájl egy környezeti változóból olvassa a tokent, és mindenki hozza létre a saját tokenjét.</p>

<p class="mt-4">Csatlakozás után a Claude Code a Think MCP eszközeivel olvashatja és módosíthatja a projektjét:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Terület</th><th class="px-6 py-3 border border-gray-200">Mit tehet az ügynök</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Projektek</td><td class="px-6 py-4 border border-gray-200">Projektek listázása, lekérése, létrehozása és frissítése</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Koncepció</td><td class="px-6 py-4 border border-gray-200">Az aktív koncepció lekérése, technológiai lehetőségek listázása</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Feladatok</td><td class="px-6 py-4 border border-gray-200">Feladatok listázása, feladat lekérése</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Fájlok</td><td class="px-6 py-4 border border-gray-200">Fájlfa lekérése, fájlok keresése, keresés a fájlokon belül, keresés és csere, fájlok törlése</td></tr>
</tbody>
</table>
</div>

<p>Az összes eszköz megtekintéséhez nyissa meg a Think4Ever-projektjében az <strong>MCP & Tools → Tools & Test</strong> menüpontot, és kattintson a <strong>List MCP tools</strong> gombra.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="Az MCP-eszközök listája" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">2. lépés: Válassza ki az építés módját</h2>
<p>Kérdezze meg a Claude Code-ot, hogyan fejlesztheti ezt a projektet, például: <em>„Milyen fejlesztési lehetőségeink vannak?”</em> Nem kell megmondania, hogy helyben vagy a felhőben. A Think MCP szerver már tájékoztatja a Claude Code-ot a lehetőségekről, és felsorolja Önnek őket.</p>

<p class="mt-4">Minden forgatókönyvben a Think4Ever-ben tervez. Az változik, hogy ki építi a kódot, és hol fut.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Forgatókönyv</th>
<th class="px-6 py-3 border border-gray-200">Ki építi</th>
<th class="px-6 py-3 border border-gray-200">Hol fut</th>
<th class="px-6 py-3 border border-gray-200">MI-használat</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Tervezés a Think4Ever-ben, építés a Think4Ever-ben</td>
<td class="px-6 py-4 border border-gray-200">A Think4Ever-ügynökök (Developer, Database, Security, Test Cases és mások) írják a kódot az Ön terve alapján</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever-felhő</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever MI-kreditek</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Tervezés a Think4Ever-ben, helyi építés a Claude Code-dal</td>
<td class="px-6 py-4 border border-gray-200">A Claude Code MCP-n át olvassa a tervet, és a helyi mappájában építi az alkalmazást</td>
<td class="px-6 py-4 border border-gray-200">Az Ön gépe. Az alkalmazásszervert, az adatbázist és a szolgáltatásokat helyben futtatja (például Node és MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Az Ön Claude Code-csomagja</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Tervezés a Think4Ever-ben, építés a Think4Ever-felhőben a Claude Code-dal (ajánlott)</td>
<td class="px-6 py-4 border border-gray-200">A Claude Code olvassa a tervet, és közvetlenül a Think4Ever-munkaterületére írja a kódot</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever-felhőeszközök: alkalmazásszerver, adatbázis, szolgáltatások és nyilvános URL</td>
<td class="px-6 py-4 border border-gray-200">Az Ön Claude Code-csomagja</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">A Claude Code saját neveket is használhat ezekre. A demóban „Develop inside Think4Ever” (1. forgatókönyv), „Develop locally with me” (2. forgatókönyv) és „Hybrid” (3. forgatókönyv) néven nevezte őket.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="A Claude Code fejlesztési lehetőségei" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Ajánlott: a 3. forgatókönyv.</strong> A Claude Code a saját csomagjából végzi a kódolást, a Think4Ever pedig egy közös helyen tartja a tervet, a hosztolt alkalmazást és az adatbázisát, amelyet a csapata megoszt.</p>

<p class="mt-4">A 3. forgatókönyvnél a Claude Code ezután megkérdezi, <strong>hogyan épüljön a kód a Think4Ever-en belül</strong>. Válassza az <strong>I write it into Think4Ever</strong> lehetőséget. A Claude Code ekkor minden fájlt közvetlenül a Think4Ever-munkaterületére ír. A többi választás a kódolást a Think4Ever-ügynökökre bízza, ami az 1. forgatókönyv, és Think4Ever MI-krediteket használ.</p>

<p class="mt-4">Ha a Claude Code ennek ellenére helyben kezd fájlokat írni, mondja neki: <em>„not locally”</em>. Megkérdezi, hogy törölje-e a helyi vázat, és átvált a Think4Ever-be írásra.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Annak kiválasztása, hogyan készüljön a kód" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">3. lépés: Építse, tesztelje és futtassa az alkalmazást</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Indítsa el a fejlesztést.</strong> Mondja meg a Claude Code-nak, hogy kezdje az építést. Fájlokat ír a Think4Ever-projektjébe, és megírásukkor nézheti, ahogy megjelennek a projekt fájlkezelőjében.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="A megjelenő fájlok követése a Think4Everben" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Indítsa el a szolgáltatást.</strong> Mondja meg a Claude Code-nak, hogy indítsa el a szolgáltatást. A Think4Ever hosztolja az alkalmazást, és nyilvános URL-t ad, amelyet bárki megnyithat. Ossza meg ezt az URL-t a Claude Code-dal.</li>
<li><strong>Hagyja, hogy a Claude Code tesztelje.</strong> A Claude Code böngészőben megnyitja a nyilvános URL-t, ellenőrzi az oldalakat, és javítja a talált hibákat. Minden hibakeresés a Claude Code-ban történik.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="A Claude Code teszteli az alkalmazást" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Adjon hozzá demoadatokat.</strong> Egy új alkalmazás üres. Kérje meg a Claude Code-ot, hogy <em>„adjon hozzá demoadatokat is”</em>. A demóban egy seed szkriptet adott hozzá demóelőadókkal és borítóképes számokkal.</li>
<li><strong>Hagyja, hogy a Think4Ever is javítson.</strong> A Think4Ever-ügynök észrevehet hibákat a Claude Code által beküldött kódban. Küldje be őket javításra a Think4Ever-ből. Itt két ügynök dolgozik ugyanazon a projekten.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="A Think4Ever és a Claude Code együttműködése" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Nézze át és iteráljon.</strong> Nyissa meg a nyilvános URL-t, ellenőrizze az alkalmazást, és kérjen a Claude Code-tól bármilyen terv- vagy funkciómódosítást.</li>
</ol>

<p class="mt-4"><strong>Szabályozza, mennyire gondolkodik a Claude Code.</strong> A Claude Code-ban beállíthatja az erőfeszítési szintet (például high, medium vagy max). A magasabb szint hosszabb érvelést jelent minden lépésnél, és több tokent használ.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tippek és hibaelhárítás</h2>

<p class="mt-4"><strong>A Claude Code helyben épít, pedig azt mondtam, hogy a Think4Ever-ben.</strong> A Claude Code nem mindig követi az utasításokat. Előfordulhat, hogy előbb a gépén épít és tesztel, majd továbbítja a Think4Ever-be. Ha ezt nem szeretné, mondja ki világosan az elején: <em>„Do not run anything locally. Build and run only inside Think4Ever.”</em> Figyelmeztesse, ha eltér.</p>

<p class="mt-4"><strong>Két ügynök felülírja egymás kódját.</strong> Ne engedje, hogy a Claude Code és a Think4Ever-ügynök egyszerre módosítsa ugyanazokat a fájlokat. Várja meg, amíg az egyik végez, vagy állítsa le az egyiket, mielőtt a másik elindul.</p>

<p class="mt-4"><strong>A Think4Ever-ben lévő alkalmazás nem mutatja a legújabb módosításaimat.</strong> A Claude Code még telepíthet, vagy helyben épített, és még nem küldte át. Várja meg, amíg a telepítés befejeződik, majd futtassa újra az alkalmazást a Think4Ever-ben.</p>

<p class="mt-4"><strong>A hivatkozások helyi adatbázisra mutatnak a kód áthelyezése után.</strong> A kezdetben a gépére írt kódot (adatbázis-hivatkozások, kapcsolati karakterláncok) frissíteni kell, mielőtt a Think4Ever-ben futna. Kérje meg a Claude Code-ot, hogy javítsa őket a Think4Ever-környezethez.</p>

<p class="mt-4"><strong>A Think4Ever koncepciója elavult a kódolás után.</strong> Kérje meg a Think4Ever-t, hogy indítson új ellenőrzést a kódon. Frissíti a projektszerkezetet és a koncepciókat, hogy egyezzenek.</p>

<p class="mt-4"><strong>Verziókezelés.</strong> Két lehetősége van: a kódot helyben tartja, és a gépéről csatlakoztatja a Gitet vagy az SVN-t, vagy a Think4Ever verziókezelését használja. Válassza a csapatának megfelelőt.</p>

<p class="mt-4"><strong>Csapatmunka.</strong> Adjon hozzáférést a csapattársaknak a Think4Ever-projekthez. Mindenki a saját Claude Code-munkamenetét csatlakoztatja (1. lépés), és párhuzamosan dolgoznak anélkül, hogy tönkretennék egymás munkáját.</p>

<p class="mt-4"><strong>Más kódolóügynökök.</strong> A Cursor, az OpenAI Codex és más, MCP-t támogató ügynökök ugyanígy csatlakoznak, és ugyanazokat a Think MCP eszközöket kapják.</p>
</section>

</div>