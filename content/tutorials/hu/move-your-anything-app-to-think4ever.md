---
title: "Útmutató: Az Anything-alkalmazás áthelyezése a Think4Ever-be"
seoTitle: "Az Anything leáll: alkalmazás áthelyezése a Think4Ever-be"
date: "2026-12-10"
description: "Az Anything (korábbi nevén Create) leáll. Exportálja az alkalmazását, csatlakoztassa saját Neon Postgres-adatbázisát, tegye közzé HTTPS-sel, és módosítsa tovább itt."
seoDescription: "Az Anything (korábban Create) leáll. Exportálja alkalmazását, csatlakoztassa saját Neon Postgres-adatbázisát, és tegye közzé HTTPS-sel."
author: 'Sunil'
category: "Migráció"
readTime: "10 perc olvasás"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Áttekintés</h2>

<p class="mt-4">Mostantól áthozhatja a Think4Ever-be az Anythinggel (anything.com) épített alkalmazását. Ez egy webalkalmazás oldalakkal, saját függvényekkel és Postgres-adatbázissal. <strong>Behozza az alkalmazása exportját, megadja egy saját adatbázis címét, és megnyomja a Publish gombot.</strong> Nagyjából egy perc múlva az alkalmazás online van a saját címén, az oldalaival, a függvényeivel és a rekordjaival, és innentől itt módosítja.</p>
<p class="mt-4">Ez az útmutató egy példát követ: egy közösségi alap oldalát projektekkel, adományokkal és önkéntesekkel.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Amire szüksége van:</strong> az alkalmazása exportja az Anythingből (egy ZIP-fájl), és egy saját Postgres-adatbázis a Neonnál. Egy ingyenes is elég. Az Anything 2027. január 4-én kikapcsolja a tárhelyét, és 2027. március 4-én törli azt, amit nem exportáltak.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mit csinál magától a Think4Ever</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Felismeri, hogy az alkalmazás Anythinggel készült, bárhová is tette az export a fájljait.</li>
<li>Felépíti az alkalmazás oldalait és függvényeit, és együtt futtatja őket egyetlen címen, ahogyan az Anythingben futottak.</li>
<li>Ellenőrzi az adatbázisa címét, mielőtt bármit felépítene.</li>
<li>Az alkalmazás rekordjait az Anything adatbázis-exportjából beteszi az adatbázisába.</li>
<li>Létrehozza a bejelentkezés tábláit, ha az alkalmazásnak vannak fiókjai, valamint a titkot, amellyel a bejelentkezést aláírják.</li>
<li>HTTPS-es címet ad az alkalmazásnak, és online teszi.</li>
<li>Megkérdezi a közzétett alkalmazást, elindult-e, és válaszol-e az adatbázisa, majd tájékoztatja Önt.</li>
<li>Lefuttatja az ügynök által később írt adatbázis-módosításokat az alkalmazás minden frissítésekor.</li>
</ul>
<p class="mt-4">Mielőtt elkezdi, regisztráljon a Think4Ever-be a <a href="/hu/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> oldalon.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mi költözik, és mi marad</h2>

<p class="mt-4">Az alkalmazás egyes részei a kóddal együtt költöznek. Mások az Anythingben maradnak, és Ön helyettesíti őket valami sajáttal.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Az alkalmazás része</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Költözés után</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Az alkalmazás kódja, oldalak és függvények</td>
<td class="py-3 px-4 text-gray-800">A Think4Ever-projektjében. Innentől itt módosítja.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Az adatbázis</td>
<td class="py-3 px-4 text-gray-800">Saját Postgres-adatbázis a Neonnál. Az Anything ugyanilyet használt, így az alkalmazás változtatás nélkül működik vele.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">A rekordok</td>
<td class="py-3 px-4 text-gray-800">Velük együtt jönnek: az export <code>production.sql</code> fájlja az első közzétételkor bekerül az adatbázisába.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">A felhasználók fiókjai</td>
<td class="py-3 px-4 text-gray-800">Ők is rekordok, és velük jönnek. Az emberek ugyanazzal az e-mail-címmel és jelszóval jelentkeznek be, mint korábban.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Az Anything beépített szolgáltatásai (az MI-je és más integrációk)</td>
<td class="py-3 px-4 text-gray-800">Az Anything saját szerverei szolgálják ki őket, és leállnak, amikor az Anything kikapcsolja őket. Az ablak megnevezi azokat, amelyeket az alkalmazása használ; az itteni ügynök lecserélheti őket egy saját szolgáltatásra.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">A felhasználók által feltöltött fájlok</td>
<td class="py-3 px-4 text-gray-800">A korábban feltöltött fájlok ott maradnak, ahová a hivatkozásaik mutatnak. Az új feltöltésekhez saját tárhely kell; az ügynök hozzáadhat egyet.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Fizetések</td>
<td class="py-3 px-4 text-gray-800">Adja meg a saját Stripe-fiókja titkos kulcsát a beállításokban. Az Anythingnél csak azután szüntesse meg a Stripe-fiókot, hogy az alkalmazás itt már él.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">A mobilalkalmazás</td>
<td class="py-3 px-4 text-gray-800">A Publish App a webalkalmazást teszi online. A mobilalkalmazást nem építi meg.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">1. lépés: Vigye ki az alkalmazását az Anythingből</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Jelentkezzen be az <strong>anything.com/migrate</strong> oldalon, válassza az <strong>Export</strong> lehetőséget, és nyomja meg a <strong>Continue to export</strong> gombot.</li>
<li>Válassza ki a projektjét, és nyomja meg az <strong>Export selected</strong> gombot. Az Anything e-mailben küld egy hivatkozást egyetlen ZIP-fájlra, amely az alkalmazás kódját, adatbázisát, eszközeit és titkait tartalmazza.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Ha csak az alkalmazás kódja van meg</strong> (<strong>Code → Download Project</strong>), a rekordokat külön vigye ki: nyissa meg az Anythingben az adatbázis-megjelenítőt, és nyomja meg az <strong>Export database</strong> gombot. A kapott ZIP két fájlt tartalmaz; a <code>production.sql</code> az, amelyben az éles alkalmazás rekordjai vannak. A 4. lépés megmutatja, hová adja hozzá.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">2. lépés: Szerezzen adatbázist</h2>

<p class="mt-4">Az Anythingen belül az alkalmazás adatbázisát az Anything tartja. Itt az alkalmazás az Ön saját Postgres-adatbázisát használja. Ha már van egy a Neonnál, vegye a kapcsolati karakterláncát, és lépjen a 3. lépésre. Ha nincs, egy ingyenes két perc alatt megvan:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>A <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a> oldalon hozzon létre egy fiókot és egy projektet. Bármelyik régió megfelel; a legjobb a felhasználóihoz legközelebbi.</li>
<li>A projekt oldalán nyomja meg a <strong>Connect</strong> gombot, majd a <strong>Show password</strong> gombot, és másolja ki a kapcsolati karakterláncot. Így néz ki: <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Használjon új, üres adatbázist.</strong> Az export rekordjai olyan adatbázisba kerülnek, amelyben még nincsenek az alkalmazás táblái.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">3. lépés: Hozza be az exportot</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>A Think4Ever-ben nyomja meg a <strong>Create New Project</strong> gombot. Az első képernyőn válassza az <strong>Analyze existing code</strong> lehetőséget.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="A Think4Ever kezdőképernyője az Analyze existing code lehetőséggel" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Válassza az <strong>Upload a ZIP</strong> lehetőséget. Ha a kódot GitHub-tárházban tartja, válassza inkább a <strong>Public GitHub URL</strong> vagy a <strong>Connect a repository</strong> lehetőséget.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Upload a ZIP, Public GitHub URL vagy Connect a repository választása" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Válassza ki az export ZIP-fájlját, és nyomja meg az <strong>Import</strong> gombot.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="A projekt feltöltése ZIP-ként, kiválasztott exportfájllal" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">4. lépés: Tegye közzé</h2>

<p class="mt-4">Amikor az export bekerült, a <strong>Publish App</strong> ablak magától megnyílik. Az első sor megmondja, mit talált: egy React-alkalmazást saját függvényekkel, Anythinggel készítve, PostgreSQL-adatbázissal. Alatta az ablak megmondja, mi jön át, és mi nem. Egyetlen dolgot kér.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="A Publish App ablak a kapcsolati karakterlánc megadása előtt" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Válassza ki a címet. Egy név már ki van töltve; módosítsa, ha szeretné. A mező alatti sor azonnal megmondja, hogy a cím szabad-e.</li>
<li>Illessze be a 2. lépés kapcsolati karakterláncát a <strong>Database connection string</strong> mezőbe. Közvetlenül oda kerül, ahol az alkalmazása fut; a Think4Ever nem tárolja.</li>
<li>Nyomja meg a <strong>Publish</strong> gombot.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="A Publish App ablak kitöltött címmel és kapcsolati karakterlánccal" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A kapcsolati karakterláncot kipróbálja, mielőtt bármit felépítene. Ha a jelszó hibás, még helyőrző van benne, vagy az adatbázis nem a Neonnál van, az ablak azonnal jelzi, és semmi nem kerül közzétételre.</p>
<p class="mt-4">Az ablak minden lépést megmutat. Nagyjából egy percet vesz igénybe. Bezárhatja az ablakot; a közzététel folytatódik.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="A Publish App ablak a közzététel minden lépésével" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ha a ZIP-fájlja csak a kódot tartalmazza</h3>

<p class="mt-4">Az ablak ekkor jelzi, hogy a rekordok nem jöttek át a projekttel. Nyomja meg az <strong>Add the database export (.sql)</strong> gombot, és válassza ki az 1. lépés <code>production.sql</code> fájlját. A közzétételkor bekerül az adatbázisába.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="A Publish App ablak az adatbázis-exportot kéri, ha a ZIP csak a kódot tartalmazza" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">5. lépés: Az alkalmazása online van</h2>

<p class="mt-4">Az ablak megmutatja a címet. Alatta a Think4Ever közli, mit talált, amikor megkérdezte a közzétett alkalmazást: az alkalmazás válaszol, és az adatbázisa is. A következő sor megmondja, hány tábla és rekord került be.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="Az alkalmazás online, és az adatbázisa válaszol" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ha az adatbázis nem válaszol, ugyanott megmondja, miért, és mit kell módosítani.</p>
<p class="mt-4">Az alkalmazás az új címén, a rekordjaival:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="A közzétett közösségi alap oldala az új címén, az adataival" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">6. lépés: Módosítsa az alkalmazást</h2>

<p class="mt-4">Nyomja meg a <strong>Dev Mode</strong> gombot. Az alkalmazás fájljai jobb oldalon vannak, a fejlesztői ügynökkel folytatott csevegés bal oldalon, az oldal teteje pedig megmutatja, hol van online az alkalmazás.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode a fejlesztői ügynök csevegésével és az alkalmazás fájljaival" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kérjen módosítást a saját szavaival, ahogyan az Anythingben tette. Mondja el a módosítást, és hogy online szeretné, egyetlen üzenetben:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Adj hozzá helyszínt a projektekhez: egy új szöveges „location” oszlopot az adatbázisban „Riverside district” alapértelmezett értékkel. Add vissza a projekteket olvasó függvényekből, és jelenítsd meg a főoldal minden projektkártyáján, a cím alatt, „Location: ...” formában. Utána frissítsd az éles alkalmazást.</p>
</blockquote>

<p class="mt-4">Az ügynök először megmutatja, mit fog tenni. <strong>Semmi nem változik, amíg meg nem nyomja a Confirm &amp; Apply gombot.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="A tervezett módosítások listája a Confirm & Apply gombbal" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ezután módosítja a kódot, és frissíti az éles alkalmazást. Ehhez a módosításhoz új oszlopra volt szükség az adatbázisban: az ügynök kis SQL-fájlként írta meg a projektben, és a Think4Ever lefuttatta ezt a fájlt az adatbázisában, mielőtt az új verzió online lett volna. Semmit nem kell hozzá begépelni vagy beilleszteni. Ebben a példában valamivel több mint két percet vett igénybe.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="A fejlesztői ügynök jelzi, hogy a módosítás kész és élesben fut" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Az alkalmazás a címén, a módosítással:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="Az élő alkalmazás minden projektkártyán mutatja a helyszínt" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ha úgy kér módosítást, hogy nem kéri az online tételét, az ügynök csak a kódot módosítja. Később tegye online az <strong>Update the app</strong> gombbal.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">7. lépés: Tesztelje az alkalmazást</h2>

<p class="mt-4">Kérdezzen ugyanabban a csevegőben:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Teszteld az éles alkalmazást: nyisd meg a főoldalt, és ellenőrizd, hogy a három projektkártya mindegyike „Location: Riverside district” szöveget mutat. Utána nyisd meg a /admin oldalt, és ellenőrizd, hogy az irányítópult mutatja az összes összegyűjtött összeget és a legutóbbi adományokat.</p>
</blockquote>

<p class="mt-4">A tesztelő ügynök saját böngészőben megnyitja a közzétett alkalmazását, úgy kattint végig rajta, ahogyan egy ember tenné, és jelenti, mi működik, és mi nem. A talált problémát hibajegyként menti, amelyet átadhat a fejlesztői ügynöknek.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="A tesztelő ügynök végigkattintja az élő alkalmazást, és jelenti az eredményt" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A tesztelő az online lévő alkalmazáson dolgozik, ezért a teszt kérése előtt tegye közzé a módosítást.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">8. lépés: Indítás, leállítás és frissítés</h2>

<p class="mt-4">Minden egyetlen ablakban van, a <strong>Publish App</strong> ablakban. A Dev Mode-ban a <strong>Run</strong> menüben található; a Design Mode-ban az <strong>MCP &amp; Tools</strong> alatt.</p>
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
<td class="py-3 px-4 text-gray-800">Illessze be újra a kapcsolati karakterláncot, és nyomja meg a <strong>Publish</strong> gombot. A cím megmarad, és a rekordjai az adatbázisában vannak</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Visszatérés a fájlok korábbi állapotához</td>
<td class="py-3 px-4 text-gray-800">Nyomja meg a <strong>Versions</strong> gombot, és válassza ki a kívántat</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Az adatbázis vagy egy másik szolgáltatás kulcsának módosítása</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, majd <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">A <strong>Take offline</strong> előbb rákérdez. A cím nagyjából fél percen belül nem válaszol többé. A projektje, a kódja és az adatbázisában lévő rekordok érintetlenek maradnak.</p>
<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-15.jpg" alt="A Take the app offline párbeszédablak" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Az alkalmazás újraindításához illessze be a kapcsolati karakterláncot, és nyomja meg a <strong>Publish</strong> gombot. A Think4Ever nem tárolja a kapcsolati karakterláncot, ezért még egyszer elkéri; a cím megmarad.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="A Publish App ablak a Versions gombbal, újbóli közzétételre készen" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">Olvassa el, hogyan működik, a <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening dokumentációban</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Gyakran ismételt kérdések</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mikor áll le az Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Az Anything (korábbi nevén Create) 2027. január 4-én kikapcsolja a tárhelyét, és 2027. március 4-én törli azt, amit nem exportáltak. Addig exportálja az alkalmazását.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mire van szükségem az Anything-alkalmazásom áthelyezéséhez?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Az alkalmazása exportjára az Anythingből (egy ZIP-fájl), egy saját Postgres-adatbázisra a Neonnál (egy ingyenes is elég), és egy Think4Ever-fiókra.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Az alkalmazással együtt jönnek a rekordjaim?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Igen. A Think4Ever az alkalmazás rekordjait az Anything adatbázis-exportjából beteszi a saját adatbázisába. Ha az alkalmazásnak vannak fiókjai, a bejelentkezés tábláit is létrehozza.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mennyi ideig tart egy Anything-alkalmazás közzététele?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>A Publish megnyomása után nagyjából egy percig. A Think4Ever először ellenőrzi az adatbázisa címét, felépíti az oldalakat és a függvényeket, HTTPS-es címet ad az alkalmazásnak, és megkérdezi a közzétett alkalmazást, elindult-e, és válaszol-e az adatbázisa.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Hasonlítsa össze a Think4Evert más MI-alkalmazásépítőkkel</a></p>
</section>
