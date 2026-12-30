---
title: "Útmutató: A Rocket.new-alkalmazás áthelyezése a Think4Ever-be"
seoTitle: "A Rocket.new bezár: alkalmazás áthelyezése a Think4Ever-be"
date: "2026-12-03"
description: "A Rocket.new 2026. december 31-én bezár. Exportálja a kódját, tegye közzé HTTPS-sel a Think4Ever-en, tartsa meg a Supabase-adatait, majd módosítsa és tesztelje."
author: 'Sunil'
category: "Migráció"
readTime: "10 perc olvasás"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Áttekintés</h2>

<p class="mt-4">A Rocket.new 2026. december 31-én bezár. Arra kérte a felhasználóit, hogy addig töltsék le a kódjukat és az adataikat, és már nem árul új csomagokat (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Ne számítson arra, hogy az alkalmazása december 31. után is elérhető marad a Rocketen. Ha alkalmazást épített a Rocketen, addig új otthont kell találnia neki.</p>

<p class="mt-4">A Think4Ever átveszi a már meglévő kódját, és újra online teszi, általában egy-két perc alatt. Semmi nem generálódik újra a nulláról: <strong>behozza a kódját, megnyomja a Publish gombot, és az alkalmazása HTTPS-sel fut az új címén</strong>. Ha az alkalmazása az adatait Supabase-ben tartja, azok a saját Supabase-projektjében maradnak, és ugyanazokkal az adatokkal működik tovább.</p>

<p class="mt-4">Amint az alkalmazása online van, közérthető szavakkal kérve építheti tovább. A fejlesztői ügynök módosítja a kódot, és frissíti az éles alkalmazást, a tesztelő ügynök úgy ellenőrzi, ahogyan egy látogató tenné, a Think4Ever pedig a kódját <strong>Living Blueprintté</strong> alakíthatja: az alkalmazás minden képernyőjének, üzleti folyamatának, szabályának és adatobjektumának térképévé.</p>

<p class="mt-4">Ez az útmutató három utat fed le. Válassza azt, amelyik az alkalmazásához illik:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>1. út: A Rocket-alkalmazásának nincs adatbázisa.</strong> Egy weboldal, webáruház vagy nyitóoldal. Behozza a kódot, és megnyomja a Publish gombot. Nincs csatlakoztatandó fiók, és semmit nem kell megadni.</li>
<li><strong>2. út: A Rocket-alkalmazása Supabase-adatbázist használ.</strong> Behozza a kódot, egy kattintással csatlakoztatja a Supabase-fiókját, és megnyomja a Publish gombot. Az adatai nem költöznek.</li>
<li><strong>3. út: Nincs kódja, amit behozhatna, vagy tiszta lappal szeretne kezdeni.</strong> Írja le az alkalmazást a saját szavaival. A Think4Ever megtervezi, Next.js-re és Supabase-re építi, és online teszi.</li>
</ul>

<p class="mt-4">Mindhárom út ugyanoda vezet: egy online alkalmazáshoz, amelyet egyetlen ablakból módosíthat, tesztelhet, állíthat le és indíthat el. Ezt a részt a három út után egyszer írjuk le.</p>

<p class="mt-4"><strong>Ne várjon az utolsó hétig.</strong> Exportálja a kódját a Rocketből most, még ha később költözteti is. A Think4Ever nem áll kapcsolatban a Rocketkel; ezt az útmutatót azért írtuk, hogy segítsünk a Rocket-építőknek működésben tartani az alkalmazásaikat.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mielőtt elkezdi: vigye ki a kódját a Rocketből</h2>

<p class="mt-4">A Think4Ever az alkalmazása kódját két formában importálja:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>ZIP</strong>, amelyet a Rocket-projektjéből tölt le.</li>
<li><strong>GitHub-tárház</strong>, ha bekapcsolta a GitHub-szinkront a Rocketben. A nyilvános és a privát tárház egyaránt működik.</li>
</ul>

<p class="mt-4">Használja valamelyiket december 31. előtt. Ha tudja, használja a GitHub-szinkront: a Rocket ZIP-je kihagyhatja az adatbázis-beállítás egy részét, és a feltöltött fájlnak .zip-nek kell lennie. Ha valami hiányzik, a Think4Ever megmondja, mi, és ha javítható, javaslatot tesz rá. A Rocketen a kódletöltés és a GitHub-szinkron fizetős csomagok funkciói. Ha a Rocket ingyenes csomagján volt, és nem tud exportálni, kövesse a <strong>3. utat</strong>, és írja le helyette az alkalmazását.</p>

<p class="mt-4">Ha az alkalmazása Supabase-t használ, az adatbázisból nem kell semmit exportálnia. Az adatbázis, a felhasználói és a fájljai már a saját Supabase-projektjében vannak, és az alkalmazás a Think4Ever-ből újra csatlakozik hozzá.</p>

<p class="mt-4">Ezután regisztráljon a Think4Ever-be a <a href="/hu/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> oldalon. Az ingyenes csomag, a Think Free, nem jár platformdíjjal, és 500 kreditet tartalmaz. Minden megtartott projekt havonta 90 kreditet használ. A Think Free egy projektet díjmentesen tartalmaz.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">1. út: Adatbázis nélküli Rocket-alkalmazás</h2>

<p class="mt-4">Olyan alkalmazáshoz, amely nem tart adatot szerveren: weboldalhoz, webáruházhoz, nyitóoldalhoz. Ez a példa egy tortaüzlet oldalát költözteti. Az importálástól az online állapotig néhány perc telik el, és nincs csatlakoztatandó fiók.</p>

<p class="mt-4"><strong>Mit csinál magától a Think4Ever:</strong> felismeri a Rocket-exportot, címet javasol, és ellenőrzi, hogy szabad-e, felépíti az alkalmazást, HTTPS-es címet ad neki, és online teszi.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">1. lépés: Hozza be a kódot</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Válassza az Analyze existing code lehetőséget.</strong> Nyomja meg a <strong>Create New Project</strong> gombot. Az első képernyőn válassza az <strong>Analyze existing code</strong> lehetőséget.</li>
<li><strong>Válassza ki, honnan jön a kód:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, vagy <strong>Connect a repository</strong> privát tárházhoz.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Annak kiválasztása, honnan származik a kód" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Illessze be a tárház címét, vagy válassza ki a ZIP-et, és nyomja meg az Import gombot.</strong> Az importálás néhány másodpercet vesz igénybe.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="A repository vagy a ZIP importálása" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">2. lépés: Tegye közzé</h3>

<p class="mt-4">Amikor a kód bekerült, a <strong>Publish App</strong> ablak magától megnyílik. Már tudja, mit talált: egy Next.js-alkalmazást, a Rocketből. A cím neve ki van töltve; módosítsa, ha szeretné. A mező alatti sor azonnal megmondja, hogy a cím szabad-e.</p>

<p class="mt-4">Az <strong>Other settings</strong> az alkalmazás által esetleg használt szolgáltatások kulcsaihoz való, például az analitikához. Hagyja üresen a mezőt, ha az alkalmazása nem használja. Nyomja meg a <strong>Publish</strong> gombot.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="A Publish App ablak a cím nevével" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Az ablak minden lépést megmutat. Egy-két percet vesz igénybe. Bezárhatja az ablakot; a közzététel folytatódik.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="A közzététel lépésről lépésre" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">3. lépés: Az alkalmazása online van</h3>

<p class="mt-4">Az ablak megmutatja a címet. Az <strong>Open</strong> megnyitja az alkalmazást, a <strong>Copy</strong> kimásolja a címet.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="Az alkalmazás online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="A cukrászda az új címén" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">A Rocketből áthelyezett tortaüzlet az új címén.</figcaption>
</figure>

<p class="mt-4">Az alkalmazása áthelyezve. Módosításához, teszteléséhez, leállításához és elindításához lépjen lejjebb az <strong>After the move</strong> részhez. Ha az alkalmazásnak később adatot kell mentenie, például egy kapcsolatfelvételi űrlapnál, kérje a fejlesztői ügynöktől: Supabase-t fog ajánlani, és innentől az alkalmazás úgy működik, mint a 2. úton.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">2. út: Supabase-adatbázissal rendelkező Rocket-alkalmazás</h2>

<p class="mt-4">Olyan Rocketben épített alkalmazáshoz, amely az adatait Supabase-ben tartja. Ugyanazokkal az adatokkal működik tovább egy új címről. Ez a példa egy feladatkezelőt költöztet.</p>

<p class="mt-4"><strong>Az adatai nem költöznek.</strong> Az adatbázisa, a felhasználói és a fájljai a saját Supabase-projektjében maradnak. A költözés semmit nem módosít bennük.</p>

<p class="mt-4"><strong>Mit csinál magától a Think4Ever:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Felismeri a Rocket-exportot és azt, amire az alkalmazásnak szüksége van.</li>
<li>Kitölti a Supabase-projektje címét és kulcsát. Nincs mit másolni, és nem kell SQL-t futtatni.</li>
<li>Az ott lévő táblákat és adatokat úgy hagyja, ahogy vannak.</li>
<li>Felépíti az alkalmazást, HTTPS-es címet ad neki, és online teszi.</li>
<li>Később, ha egy módosításhoz új tábla vagy oszlop kell, a frissítés során hozzáadja a Supabase-projektjében.</li>
</ul>

<p class="mt-4"><strong>Amire szüksége van:</strong> az alkalmazása kódja (a Rocket ZIP-je vagy a GitHub-tárháza) és a Supabase-fiók, amelyet az alkalmazása már használ. Egyszer jelentkezik be a Supabase-be.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">1. lépés: Hozza be a kódot</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Nyomja meg a <strong>Create New Project</strong> gombot. Az első képernyőn válassza az <strong>Analyze existing code</strong> lehetőséget.</li>
<li>Válassza ki, honnan jön a kód: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, vagy <strong>Connect a repository</strong> privát tárházhoz.</li>
<li>Válassza ki a fájlt, és nyomja meg az <strong>Import</strong> gombot. Az importálás néhány másodpercet vesz igénybe.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Az alkalmazás kódjának importálása" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">2. lépés: Csatlakoztassa a Supabase-t, és tegye közzé</h3>

<p class="mt-4">Amikor a kód bekerült, a <strong>Publish App</strong> ablak magától megnyílik. Az első sor megmondja, mit talált: egy Next.js-alkalmazást, a Rocketből, Supabase-szel.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Válassza ki a címet.</strong> Egy név már ki van töltve; módosítsa, ha szeretné. A mező alatti sor azonnal megmondja, hogy a cím szabad-e.</li>
<li><strong>Nyomja meg a Connect Supabase gombot.</strong> Megnyílik egy Supabase-ablak. Jelentkezzen be, ha kéri, válassza ki a szervezetét, és nyomja meg az <strong>Authorize</strong> gombot. Az ablak magától bezárul.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="A Supabase csatlakoztatása a Publish App ablakból" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Válassza ki azt a szervezetet, amelyben az alkalmazása projektje van. A Supabase egyszerre egy szervezethez ad hozzáférést. Ha másikat választott, az ablak jelzi, és felajánlja a <strong>Connect again</strong> gombot.</p>

<p class="mt-4">Az ablak most megmutatja a Supabase-projektjét. A címe és a kulcsa ki van töltve Ön helyett, és az alkalmazás táblái a helyükön megtalálhatók. Ha a szervezetnek több Supabase-projektje van, válassza azt, amelyet ez az alkalmazás használ.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="A Supabase-projekt csatlakoztatva, a táblák megvannak" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Az <strong>Other settings</strong> az alkalmazás által esetleg használt más szolgáltatások kulcsaihoz való. Hagyja üresen a mezőt, ha az alkalmazása nem használja.</li>
<li><strong>Nyomja meg a Publish gombot.</strong> Az ablak minden lépést megmutat. Egy-két percet vesz igénybe. Bezárhatja az ablakot; a közzététel folytatódik.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Az alkalmazás közzététele Supabase-zel" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">3. lépés: Az alkalmazása online van</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="A feladatkezelő online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="A feladatkezelő az új címén" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">A feladatkezelő az új címén, a korábbi adataival.</figcaption>
</figure>

<p class="mt-4">A Supabase-t egyszer csatlakoztatja. A következő alkalmazás, amelyet behoz, csak azt kérdezi, melyik Supabase-projektet használja.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">3. út: Kezdjen tiszta lappal egy leírásból</h2>

<p class="mt-4">Rocket-építőknek, akiknek nincs exportálható kódjuk, vagy inkább tisztán újraépítenék az alkalmazásukat. Ön leírja az alkalmazást; a Think4Ever megtervezi, Next.js-ben és Supabase-ben megírja, beállítja az adatbázisát, és online teszi. Ez a példa egy vállalati műhelynap jelentkezési oldala.</p>

<p class="mt-4"><strong>Amire szüksége van:</strong> egy Supabase-fiók benne egy projekttel. Egy ingyenes is elég. Egyszer jelentkezik be; nincs mit másolni belőle, és nem kell SQL-t futtatni.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">1. lépés: Írja le az alkalmazást</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Nyomja meg a <strong>Create New Project</strong> gombot. Az első képernyőn válassza a <strong>Design from intent</strong> lehetőséget.</li>
<li>Írja le a saját szavaival, mit kell tennie az alkalmazásnak. Ha a Rocket-alkalmazását építi újra, írja le, mit csinál: az oldalait, mit tehetnek a látogatók, és mit ment.</li>
<li>A <strong>Where the app will run</strong> alatt válassza a <strong>Next.js + Supabase</strong> lehetőséget, és nyomja meg a <strong>Continue</strong> gombot.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Az alkalmazás leírása és a futtatás helyének kiválasztása" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A példában használt leírás:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Jelentkezési alkalmazás egy vállalati műhelynapra. A látogató megnyitja az oldalt, látja az eseményt (a nevét, dátumát és helyét), és űrlappal jelentkezik: név, e-mail, melyik szekcióhoz csatlakozik (délelőtt, délután vagy mindkettő) és egy rövid megjegyzés. Az űrlap alatt mindenki látja a jelentkezők listáját, a legújabbal kezdve. Egy második oldal, az Összesítés, megmutatja, hányan csatlakoznak az egyes szekciókhoz, és a jelentkezések teljes számát. Senki nem jelentkezik be.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">2. lépés: Válaszoljon néhány kérdésre</h3>

<p class="mt-4">Az asszisztens elolvassa a leírást, és megkérdezi azt, amit nyitva hagyott. Válasszon egy választ, adja meg a sajátját, vagy jelölje be a <strong>Let AI decide</strong> lehetőséget. Nyomja meg a <strong>Submit Answers</strong> gombot.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Az asszisztens kérdései" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ezután megmutatja a követelményeket, amelyekből építeni fog. Vegye ki a jelölést, ami nem kell, és nyomja meg az <strong>Approve &amp; Build</strong> gombot.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">3. lépés: A terv és a képernyőtervek</h3>

<p class="mt-4">A Think4Ever felépíti az alkalmazás tervét: a képernyőit, üzleti folyamatait, adatait, szerepköreit és szabályait. Nézheti, ahogy épül; ebben a példában három percnél kevesebb ideig tartott. Minden képernyő egy kártya a szövegeivel, mezőivel és gombjaival.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="Az alkalmazás terve" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Nyissa meg a <strong>UI Designs</strong> fület, és nyomja meg a <strong>Build UI screens</strong> gombot.</li>
<li>Válasszon témát, és nyomja meg a <strong>Create Design</strong> gombot. A képernyők a fülön jelennek meg, ahogy elkészülnek.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Képernyőtervek a UI Designs lapon" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A <strong>Preview Designs</strong> egyetlen, végigkattintható alkalmazásként nyitja meg őket, asztali gépen, tableten vagy telefonon.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">4. lépés: Építse meg az alkalmazást</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Nyomja meg a <strong>Dev Mode</strong> gombot.</li>
<li>A <strong>What's next?</strong> ablakban nyomja meg a <strong>Develop the app</strong> gombot, és válassza a <strong>Think4Ever Agents</strong> lehetőséget. A tervet átadhatja a Claude Code-nak, a Cursornak vagy a Codexnek is a Think MCP Serveren keresztül.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Az alkalmazás építési módjának kiválasztása" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Nyomja meg a <strong>Draft plan</strong> gombot. Nézze át a tervet, és nyomja meg a <strong>Confirm and run</strong> gombot.</li>
</ol>

<p class="mt-4">Az ügynökök lépésről lépésre megírják a teljes alkalmazást a tervből és a képernyőtervekből. Ebben a példában nyolc percig tartott.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">5. lépés: Tegye közzé</h3>

<p class="mt-4">Amikor az alkalmazás elkészült, a <strong>Publish App</strong> ablak magától megnyílik. Két dolgot kér Öntől: az alkalmazása címét és a Supabase-projektjét. Nyomja meg a <strong>Connect Supabase</strong> gombot, jelentkezzen be, válassza ki a szervezetét, és nyomja meg az <strong>Authorize</strong> gombot, ahogyan a 2. úton.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="A Publish App ablak Supabase-zel" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Nyomja meg a <strong>Publish</strong> gombot. A Think4Ever létrehozza az alkalmazás tábláit a Supabase-projektjében, felépíti az alkalmazást, és online teszi. Egy-két percet vesz igénybe.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="A workshop-jelentkezési alkalmazás a címén" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">A műhelynap-jelentkezési alkalmazás a címén. Amit a látogatók az űrlappal küldenek, a Supabase-projektjében mentődik.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Az áthelyezés után: módosítsa, tesztelje és futtassa az alkalmazást</h2>

<p class="mt-4">Innentől minden alkalmazás ugyanúgy működik, bármelyik út hozta be.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Módosítsa az alkalmazást</h3>

<p class="mt-4">Nyomja meg a <strong>Dev Mode</strong> gombot. Az alkalmazás fájljai jobb oldalon vannak, a fejlesztői ügynökkel folytatott csevegés bal oldalon, az oldal teteje pedig megmutatja, hol van online az alkalmazás.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode a fejlesztői ügynök csevegésével" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kérjen módosítást a saját szavaival. Mondja el a módosítást, és hogy online szeretné, egyetlen üzenetben:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Adj hozzá opcionális határidőt a feladatokhoz: egy „Due date” feliratú dátummezőt az új feladat űrlapján, amely a feladattal együtt mentődik, és a listában a feladat mellett jelenik meg. Utána frissítsd az éles alkalmazást.</p>
</blockquote>

<p class="mt-4">Az ügynök először megmutatja, mit fog tenni. <strong>Semmi nem változik, amíg meg nem nyomja a Confirm &amp; Apply gombot.</strong> Ezután módosítja a kódot, és frissíti az éles alkalmazást. Egy kis módosítás általában körülbelül két perc alatt kerül online.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="A fejlesztői ügynök az alkalmazás előtt megmutatja a módosítást" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ha egy módosításhoz új oszlop kell az adatbázisban, a Think4Ever a frissítés során hozzáadja a Supabase-projektjében. Semmit nem kell kézzel futtatnia. Az alkalmazás már meglévő táblái és adatai soha nem érintettek egy frissítésben, és az adatot eltávolító módosítást előbb megmutatja Önnek, és csak azután fut le, hogy igent mond.</p>

<p class="mt-4">Ha úgy kér módosítást, hogy nem kéri az online tételét, az ügynök csak a kódot módosítja. Később tegye online az <strong>Update the app</strong> gombbal.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Tesztelje az alkalmazást</h3>

<p class="mt-4">Kérdezzen ugyanabban a csevegőben:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Teszteld az éles alkalmazást: adj hozzá egy feladatot határidővel, ellenőrizd, hogy a listában megjelenik a határidejével, és ellenőrizd az adatbázisban, hogy elmentődött.</p>
</blockquote>

<p class="mt-4">A tesztelő ügynök saját böngészőben megnyitja a közzétett alkalmazását, úgy használja, ahogyan egy ember tenné, belenéz az adatbázisba, és jelenti, mi működik, és mi nem. A talált problémát hibajegyként menti, amelyet átadhat a fejlesztői ügynöknek.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="A tesztelő ügynök jelentése" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A tesztelő az online lévő alkalmazáson dolgozik, ezért a teszt kérése előtt tegye közzé a módosítást. Csak az Ön alkalmazását nyitja meg, és az adatbázist olvashatja, de nem módosíthatja.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Indítás, leállítás és frissítés</h3>

<p class="mt-4">Minden egyetlen ablakban van, a <strong>Publish App</strong> ablakban. A Dev Mode-ban a <strong>Run</strong> menüben található; a Design Mode-ban az <strong>MCP &amp; Tools</strong> alatt.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App a Run menüben" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Ezt szeretné</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Ezt tegye</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Az alkalmazás elindítása (online tétele)</td>
<td class="py-3 px-4 text-gray-800">Nyomja meg a <strong>Publish</strong> gombot</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">A kód módosításának online tétele</td>
<td class="py-3 px-4 text-gray-800">Nyomja meg az <strong>Update the app</strong> gombot, vagy kérje az ügynököt: „update the live app”</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Az alkalmazás leállítása</td>
<td class="py-3 px-4 text-gray-800">Nyomja meg a <strong>Take offline</strong> gombot</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Újraindítás leállítás után</td>
<td class="py-3 px-4 text-gray-800">Nyomja meg a <strong>Publish</strong> gombot. A cím ugyanaz, és a Supabase továbbra is csatlakoztatva van; semmit nem kell újra megadni</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Egy futó közzététel leállítása</td>
<td class="py-3 px-4 text-gray-800">Nyomja meg a <strong>Stop</strong> gombot az előrehaladás nézetében</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Megnézni, hogy az alkalmazás online van-e</td>
<td class="py-3 px-4 text-gray-800">Nézze meg a Dev Mode tetejét, vagy kérdezze az ügynököt: „is my app online?”</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Megtudni, miért nem fejeződött be egy frissítés</td>
<td class="py-3 px-4 text-gray-800">Az ablak megmutatja az okot. A <strong>Show the build log</strong> megnyitja a teljes naplót</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Saját domain használata</td>
<td class="py-3 px-4 text-gray-800">Írja be a <strong>Your own domain</strong> alatt, és nyomja meg a <strong>Connect</strong> gombot</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Egy másik szolgáltatás kulcsának módosítása</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, majd <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">A <strong>Take offline</strong> előbb rákérdez. A cím nagyjából fél percen belül nem válaszol többé. A projektje, a kódja és a Supabase-ben lévő adatai érintetlenek maradnak. Az alkalmazás újraindításához nyomja meg a <strong>Publish</strong> gombot; a cím és a Supabase-projekt megmarad.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Az offline állapotba helyezés megerősítése" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Értse meg az alkalmazását</h3>

<p class="mt-4">A Think4Ever elolvassa a behozott kódot, és felépíti belőle az alkalmazás <strong>Living Blueprintjét</strong>: a képernyőit, üzleti folyamatait, adatait, szerepköreit és szabályait. Nyissa meg a projektet, és nyomja meg az <strong>Analyze my codebase</strong> gombot. A tervből minden képernyő tervét is megkaphatja: nyissa meg a <strong>UI Designs</strong> fület, és nyomja meg a <strong>Build UI screens</strong> gombot. A teljes bemutatóhoz lásd: <a href="/hu/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Útmutató: Meglévő kód átalakítása Living Blueprinttá</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tippek és GYIK</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Exportáljon most.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>A Rocket arra kérte a felhasználóit, hogy december 31. előtt töltsék le a kódjukat és az adataikat. Vigye ki a kódját most, még ha később költözteti is.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mondja: „update the live app”.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tegye a módosítást és a közzétételre vonatkozó kérést egyetlen üzenetbe, és az ügynök mindkettőt elvégzi.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Tegye közzé, mielőtt tesztel.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>A tesztelő ügynök mindig az online lévő alkalmazáson dolgozik.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kapcsolatban áll a Think4Ever a Rocketkel?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nem. A Rocket bejelentette, hogy 2026. december 31-én bezár, és ezt az útmutatót azért írtuk, hogy segítsünk az építőinek áthelyezni az alkalmazásaikat.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Költöznek az adataim?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nem. Ha az alkalmazása Supabase-t használ, az adatbázisa, a felhasználói és a fájljai a saját Supabase-projektjében maradnak. A Think4Ever csatlakoztatja hozzá az alkalmazást, és a meglévő táblákat és adatokat úgy hagyja, ahogy vannak.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Importálhatok privát tárházat?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Igen. Válassza a <strong>Connect a repository</strong> lehetőséget, vagy töltse fel a Rocketből letöltött ZIP-et.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Milyen címet kap az alkalmazásom?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Egy Ön által választott nevet a thinkapp.ai címen, HTTPS-sel, például <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. A saját domainjét is csatlakoztathatja a <strong>Your own domain</strong> alatt.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mi van, ha a Rocket-alkalmazásomnak nem volt adatbázisa, és később szeretnék hozzáadni egyet?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Kérje a fejlesztői ügynöktől, amire szüksége van, például egy kapcsolatfelvételi űrlapot, amely menti az üzeneteket. Supabase-t fog ajánlani, és innentől az alkalmazás úgy működik, mint a 2. úton.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>A Rocket ingyenes csomagján voltam, és nem tudom exportálni a kódomat. Költözhetek mégis?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Igen. Kövesse a 3. utat: írja le, mit csinál az alkalmazása, és a Think4Ever újra megtervezi és felépíti Next.js-ben és Supabase-ben.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mennyibe kerül?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nincs platformdíj. A Think Free 0 dollár, 500 kreditet és egy projektet tartalmaz, és saját MI-kulcsot hoz. Ha egynél több alkalmazást költöztet, a Think New kreditcsomagok 25 dollártól indulnak 500 kreditért, legfeljebb 10 projekttel, és csak azért fizet, amit használ. Minden megtartott projekt havonta 90 kreditet használ.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Építhetek tovább Claude Code-dal vagy Cursorral?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Igen. Csatlakoztassa őket a projektjéhez a Think MCP Serveren keresztül. A külső eszközök az Ön saját előfizetésén futnak, és nem használnak Think4Ever-krediteket.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Készen áll az alkalmazása áthelyezésére?</strong> Kezdje ingyen a <a href="/hu/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> oldalon, válassza az <strong>Analyze existing code</strong> lehetőséget, és hozza át a Rocket-alkalmazását december 31. előtt.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Gyakran ismételt kérdések</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mikor zár be a Rocket.new, és mit tehetek még?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>A Rocket.new 2026. december 31-én bezár. Arra kérte a felhasználóit, hogy addig töltsék le a kódjukat és az adataikat, és már nem árul új csomagokat. December 31-ig még exportálhatja a kódját, de ne számítson arra, hogy az alkalmazása ezután is elérhető marad a Rocketen.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hogyan vihetem ki a kódomat a Rocket.new-ból?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Töltsön le ZIP-et a Rocket-projektjéből, vagy használja a GitHub-szinkront, és importálja a tárházat, nyilvánosat vagy privátot. A GitHub-szinkron a biztonságosabb választás, mert a Rocket ZIP-je kihagyhatja az adatbázis-beállítás egy részét. A Rocketen a kódletöltés és a GitHub-szinkron fizetős csomagok funkciói; az ingyenes csomagon írja le helyette az alkalmazását (3. út).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Elveszítem a Supabase-adataimat, ha költözöm?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nem. Az adatbázis, a felhasználói és a fájljai már a saját Supabase-projektjében vannak. Az alkalmazás a Think4Ever-ből újra csatlakozik hozzá, így az adatai nem költöznek, és ugyanazokkal az adatokkal működik tovább.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mennyi ideig tart a költözés, és újraépül az alkalmazásom?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Általában egy-két percig. Semmi nem generálódik újra a nulláról: behozza a kódját, megnyomja a Publish gombot, és az alkalmazása HTTPS-sel fut az új címén.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Hasonlítsa össze a Think4Evert más MI-alkalmazásépítőkkel</a></p>
</section>
