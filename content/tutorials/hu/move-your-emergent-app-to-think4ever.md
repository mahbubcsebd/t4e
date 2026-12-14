---
unlisted: true
title: "Útmutató: Az Emergent-alkalmazás áthelyezése a Think4Ever-be, és Production Hardening jelentés készítése"
seoTitle: "Emergent-alkalmazás áthelyezése: Production Hardening"
date: "2026-12-09"
description: "Hozza át az Emergenttel épített alkalmazását a Think4Ever-be. Csatlakoztassa saját MongoDB-adatbázisát, tegye közzé HTTPS-sel, majd futtasson Production Hardening átvizsgálást."
author: 'Sunil'
category: "Migráció"
readTime: "11 perc olvasás"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Áttekintés</h2>

<p class="mt-4">Mostantól áthozhatja a Think4Ever-be az Emergenttel épített alkalmazását. Ez egy webalkalmazás saját szerverrel és MongoDB-adatbázissal. <strong>Behozza a kódot, megadja egy saját adatbázis címét, és megnyomja a Publish gombot.</strong> Nagyjából egy perc múlva az alkalmazás online van a saját címén, az oldalaival és a szerverével együtt, és innentől itt módosítja.</p>

<p class="mt-4">Ez az útmutató egy példát követ: egy csapat feladattábláját.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Amire szüksége van:</strong> az alkalmazása kódja egy GitHub-tárházban (az Emergent oda menti), és egy saját MongoDB-adatbázis. Egy ingyenes a MongoDB Atlasnál elég.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mit csinál magától a Think4Ever</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Felismeri, hogy az alkalmazás Emergenttel készült, webes és szerveroldali résszel.</li>
<li>Megkeresi, mely csomagokat használja valójában a szerveroldali rész, és ezeket telepíti.</li>
<li>A szerveroldali részt ugyanazon a címen futtatja, mint az oldalakat, ahogyan az Emergentben futott.</li>
<li>Kiválasztja az adatbázis nevét, és létrehozza azt a titkot, amellyel az alkalmazás aláírja a bejelentkezését.</li>
<li>Ellenőrzi az adatbázisa címét, mielőtt bármit felépítene.</li>
<li>Felépíti az alkalmazást, HTTPS-es címet ad neki, és online teszi.</li>
<li>Megkérdezi a közzétett alkalmazást, elindult-e a szerveroldali része, és válaszol-e az adatbázis, majd tájékoztatja Önt.</li>
</ul>

<p class="mt-4">Mielőtt elkezdi, regisztráljon a Think4Ever-be a <a href="/hu/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> oldalon.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mi költözik, és mi marad</h2>

<p class="mt-4">Az alkalmazás egyes részei a kóddal együtt költöznek. Mások az Emergentben maradnak, és Ön helyettesíti őket valami sajáttal.</p>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Az alkalmazás kódja, webes és szerveroldali rész</td>
<td class="py-3 px-4 text-gray-800">A Think4Ever-projektjében. Innentől itt módosítja.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Az adatbázis</td>
<td class="py-3 px-4 text-gray-800">Saját MongoDB-adatbázis. Az alkalmazás magától beállítja ott, amire szüksége van.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Az Emergentben lévő rekordok és feltöltött fájlok</td>
<td class="py-3 px-4 text-gray-800">Ott maradnak: az Emergent nem engedi, hogy az adatbázisát kívülről elérjék. Az új adatbázis üresen indul.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Az Emergent MI-kulcsa</td>
<td class="py-3 px-4 text-gray-800">Csak az Emergenten belül működik. Az alkalmazása által használt MI-szolgáltatás saját kulcsát adja meg; az ablak megmondja, melyikét.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Bejelentkezés az Emergent saját oldalán keresztül</td>
<td class="py-3 px-4 text-gray-800">Ez az oldal az Emergenté, és nem költözik. Kérje az itteni ügynököt, hogy adjon hozzá saját bejelentkezést.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">1. lépés: Vigye ki a kódot az Emergentből</h2>

<p class="mt-4">Az Emergent a teljes projektet a GitHubon keresztül adja át. Ezt egyszer kell megtennie.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Az Emergentben nyissa meg a projektjét. Nyomja meg a <strong>+</strong> gombot az üzenetmező bal alsó sarkában, és válassza a <strong>Save to GitHub</strong> lehetőséget.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="The + menu in Emergent with Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Engedélyezze az Emergentnek a GitHub-fiókja használatát, válasszon vagy hozzon létre egy tárházat, és nyomja meg a <strong>Save</strong> gombot.</li>
</ol>

<p class="mt-4">A tárház ezután a GitHub-fiókjában van. A címére a 3. lépésben lesz szüksége. Ha inkább fájlt szeretne, nyissa meg a tárházat a GitHubon, és válassza a <strong>Code</strong>, majd a <strong>Download ZIP</strong> lehetőséget.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p>A <strong>Save to GitHub</strong> az Emergent fizetős csomagjainak része. Az ingyenes csomagon az Emergent megmutatja a fájlokat, de nem adja át őket.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">2. lépés: Szerezzen adatbázist</h2>

<p class="mt-4">Az Emergenten belül az alkalmazás adatbázisát az Emergent tartja. Itt az alkalmazás az Ön saját MongoDB-adatbázisát használja. Ha már van egy, vegye a kapcsolati karakterláncát, és lépjen a 3. lépésre. Ha nincs, egy ingyenes néhány perc alatt megvan:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>A <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> oldalon hozzon létre egy fiókot és egy klasztert, és válassza a <strong>Free</strong> lehetőséget. A MongoDB Atlas létrehoz Önnek egy adatbázis-felhasználót, és egyszer megmutatja a jelszavát: őrizze meg.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Nyissa meg a <strong>Network Access</strong> oldalt, nyomja meg az <strong>Add IP Address</strong> gombot, írja be a <code>0.0.0.0/0</code> címet, és nyomja meg a <strong>Confirm</strong> gombot. Az alkalmazása olyan hoszton fut, amelynek nincsenek fix címei, ezért az adatbázisnak bárhonnan el kell fogadnia a kapcsolatokat; a felhasználónév és a jelszó védi.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Add IP Access List Entry in MongoDB Atlas with 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Nyissa meg a klaszterét, nyomja meg a <strong>Connect</strong> gombot, válassza a <strong>Drivers</strong> lehetőséget, és másolja ki a kapcsolati karakterláncot. Az adatbázis-felhasználó jelszavát írja a <code>&lt;db_password&gt;</code> helyére.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Connecting to the cluster with the Drivers connection string" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">3. lépés: Hozza be a kódot a Think4Ever-be</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>A Think4Ever-ben nyomja meg a <strong>Create New Project</strong> gombot. Az első képernyőn válassza az <strong>Analyze existing code</strong> lehetőséget.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Choose Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Válassza ki, honnan jön a kód: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> privát tárházhoz, vagy <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Choose where the code comes from" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Illessze be a tárház címét, vagy válassza ki a ZIP-et, és nyomja meg az <strong>Import</strong> gombot. Az importálás néhány másodpercet vesz igénybe.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Upload your project as a ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">4. lépés: Tegye közzé</h2>

<p class="mt-4">Amikor a kód bekerült, a <strong>Publish App</strong> ablak magától megnyílik. Az első sor megmondja, mit talált: egy React-alkalmazást Python-szerverrel, Emergenttel készítve, MongoDB-vel. Alatta az ablak megmondja, mi nem jön át. Egyetlen dolgot kér.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="The Publish App window before the connection string is entered" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Válassza ki a címet. Egy név már ki van töltve; módosítsa, ha szeretné. A mező alatti sor azonnal megmondja, hogy a cím szabad-e.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Illessze be a 2. lépés kapcsolati karakterláncát a <strong>MongoDB connection string</strong> mezőbe. Közvetlenül oda kerül, ahol az alkalmazása fut; a Think4Ever nem tárolja.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Nyomja meg a <strong>Publish</strong> gombot.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="The Publish App window with the connection string entered" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A kapcsolati karakterláncot megvizsgálja, mielőtt bármit felépítene. Ha a jelszó helyőrzője még benne van, vagy az a cím, amelyet az Emergent a saját gépén belül használt, az ablak azonnal jelzi, és semmi nem kerül közzétételre.</p>

<p class="mt-4">Az ablak minden lépést megmutat. Nagyjából egy percet vesz igénybe. Bezárhatja az ablakot; a közzététel folytatódik.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Publishing progress: preparing, reading, sending, building, online" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">5. lépés: Az alkalmazása online van</h2>

<p class="mt-4">Az ablak megmutatja a címet. Alatta a Think4Ever közli, mit talált, amikor megkérdezte a közzétett alkalmazást: a szerveroldali rész válaszol, és az adatbázisa is.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="The app is online and its server and database answer" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ha az adatbázis nem válaszol, ugyanott megmondja, miért, és mit kell módosítani, leggyakrabban a 2. lépés szabályát a <strong>Network Access</strong> alatt, vagy a kapcsolati karakterlánc jelszavát.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="The task board at its new address" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Az alkalmazás az új címén.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">6. lépés: Módosítsa az alkalmazást</h2>

<p class="mt-4">Nyomja meg a <strong>Dev Mode</strong> gombot. Az alkalmazás fájljai jobb oldalon vannak, a fejlesztői ügynökkel folytatott csevegés bal oldalon, az oldal teteje pedig megmutatja, hol van online az alkalmazás.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode with the chat of the developer agent and the files of the app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kérjen módosítást a saját szavaival, ahogyan az Emergentben tette. Mondja el a módosítást, és hogy online szeretné, egyetlen üzenetben:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Adj prioritást a feladatokhoz: Low, Normal vagy High. Feladat hozzáadásakor lehessen kiválasztani (alapértelmezés szerint Normal), mentődjön a feladattal, és a listában a felelős mellett jelenjen meg. Utána frissítsd az éles alkalmazást.</p>
</blockquote>

<p class="mt-4">Az ügynök először megmutatja, mit fog tenni. <strong>Semmi nem változik, amíg meg nem nyomja a Confirm &amp; Apply gombot.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="The plan of the agent, with Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ezután módosítja a kódot, és frissíti az éles alkalmazást. Ez a módosítás az alkalmazás mindkét részét érintette: a szerveroldali rész most minden feladattal együtt tárolja a prioritást, a webes rész pedig kéri és megjeleníti. Ebben a példában körülbelül két percet vett igénybe.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="The agent reports the changes to the server part and the web part" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="The task board with the new priority field" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Az alkalmazás a címén, a módosítással.</figcaption>
</figure>

<p class="mt-4">Ha úgy kér módosítást, hogy nem kéri az online tételét, az ügynök csak a kódot módosítja. Később tegye online az <strong>Update the app</strong> gombbal.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">7. lépés: Tesztelje az alkalmazást</h2>

<p class="mt-4">Kérdezzen ugyanabban a csevegőben:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Teszteld az éles alkalmazást: adj hozzá egy feladatot „Call the supplier” címmel, „Anna” felelőssel, tetszőleges határidővel és High prioritással. Ellenőrizd, hogy megjelenik a listában a prioritásával, majd jelöld késznek, és ellenőrizd, hogy a Done alatt számolja.</p>
</blockquote>

<p class="mt-4">A tesztelő ügynök saját böngészőben megnyitja a közzétett alkalmazását, úgy kattint végig rajta, ahogyan egy ember tenné, és jelenti, mi működik, és mi nem. A talált problémát hibajegyként menti, amelyet átadhat a fejlesztői ügynöknek.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="The tester agent clicks through the live app and reports the result" class="w-full h-auto" />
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
<td class="py-3 px-4 text-gray-800">Illessze be újra a kapcsolati karakterláncot, és nyomja meg a <strong>Publish</strong> gombot. A cím és az adatbázis neve megmarad, így a rekordjai ott vannak</td>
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
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="The Take the app offline? confirmation" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Az alkalmazás újraindításához illessze be a kapcsolati karakterláncot, és nyomja meg a <strong>Publish</strong> gombot. A Think4Ever nem tárolja a kapcsolati karakterláncot, ezért még egyszer elkéri; a cím megmarad.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App after the app was taken offline" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">9. lépés: Mi működik itt másképp</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Az alkalmazás szerveroldali része addig működik, amíg egy kérésre válaszol. Az a feladat, amelyet saját időzítőn futtatott, vagy az a nyitva tartott élő kapcsolat itt nem fut; az ablak ezt a közzététel előtt jelzi, ha az alkalmazásának van ilyen.</li>
<li>A fájlok, amelyeket az alkalmazás a szervere lemezére ment, itt ideiglenesek. A megmaradó feltöltésekhez tárolási szolgáltatás kell; az ügynök hozzáadhat egyet.</li>
<li>Azt a kulcsot, amelyet a szerveroldali rész induláskor olvas, az ablak külön mezőként mutatja. Adja meg a közzététel előtt: nélküle a szerveroldali rész esetleg nem indul el, és az ablak ekkor megnevezi a kulcsot.</li>
</ul>

<p class="mt-4">Az a szerveroldali rész, amely nagyon nehéz könyvtárakat hordoz (gépi tanulás, böngésző), túl nagy lehet ahhoz, hogy itt fusson. Az ablak ezt jelzi, a mérettel együtt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">10. lépés: Erősítse meg az alkalmazást az éles üzemhez</h2>

<p class="mt-4">Az alkalmazása online van, és kipróbálta. Mielőtt a címet valódi felhasználóknak adja, ellenőrizze, hogy a kód készen áll-e rájuk. Az Emergent gyorsan működő alkalmazást adott Önnek; a Production Hardening megmondja, mi kell ahhoz, hogy biztonságosan és megbízhatóan fusson.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Mit csinál a Production Hardening</h3>

<p class="mt-4">A kódját kilenc pillért lefedő éles üzemi készenléti ellenőrzőlistához méri: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; és Privacy &amp; Compliance. Három dolgot kap vissza:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Production Readiness Score és osztályzat,</li>
<li>ítélet minden ellenőrzéshez, a kódjában talált bizonyítékkal,</li>
<li>javítási kérések, amelyeket átadhat a Think4Ever fejlesztői ügynökének vagy a saját kódolóügynökének.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="The Production Hardening report: readiness score, detected technology and the first checks of the Security pillar" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A jelentésről, a pilléreiről és az ellenőrzéseiről többet olvashat a <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening dokumentációban</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Indítson átvizsgálást</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>A Think4Ever kezdőképernyőjén válassza a <strong>Production Hardening</strong> lehetőséget.</li>
<li>Importálja ugyanazt a kódot, amelyet korábban áthelyezett: illessze be a nyilvános GitHub-URL-t (kiválaszthat egy ágat), vagy töltsön fel egy ZIP-et. Ha az Emergent által Önnek létrehozott tárház privát, töltse le ZIP-ként a GitHubról (<strong>Code → Download ZIP</strong>), és azt töltse fel. A privát tárházakat ZIP-ként kell importálni.</li>
<li>A Think4Ever felismeri a technológiai vermet (ennél az alkalmazásnál egy React-webrészt Python-szerverrel és MongoDB-vel), és elemzi a kódot, hogy feltérképezze az üzleti folyamatokat, a szerepköröket és jogosultságokat, valamint az adatobjektumokat. Az átvizsgálás akkor indul, amikor ez a térkép elkészült.</li>
<li>Pillérenként egy felülvizsgáló ügynök dolgozza végig az ellenőrzéseit, és pillérről pillérre nézheti az előrehaladást. Bezárhatja az ablakot; az átvizsgálás tovább fut.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mit néznek a felülvizsgálók</h3>

<p class="mt-4">Minden felülvizsgáló megkapja a koncepcióösszefoglalót, a technológiai profilt, a munkaterület fájlfáját és a kulcsfájlokat, például a függőségi jegyzékeket, a Dockerfile-t, a CI-konfigurációt, a README-t és a belépési pontokat. További fájlokat kérhet, legfeljebb három, nyolc fájlos körben. A <code>.env</code> fájlok értékeit csak a változónevekkel helyettesítik, a 400 KB-nál nagyobb fájlokat soha nem olvassák el, és a teljes tárházat soha nem küldik el a modellnek.</p>

<p class="mt-4">Az átvizsgálás csak a kód Think4Ever-munkaterületén lévő másolatán dolgozik. Soha nem csatlakozik a számítógépéhez vagy az eredeti tárházhoz. A futtatás összefoglalója és minden ítélet, a bizonyítékával és az ajánlásával együtt, a projektjével együtt tárolódik.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>A titkai kimaradnak az átvizsgálásból.</strong> A MongoDB kapcsolati karakterláncát a Think4Ever soha nem tárolja, a <code>.env</code> fájlokban lévő kulcsok pedig a nevükre redukálódnak, mielőtt bármit elküldenének a modellnek.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Olvassa el a jelentést</h3>

<p class="mt-4">Minden ellenőrzés a négy állapot egyikében végződik:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Állapot</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Mit jelent</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">A felülvizsgáló bizonyítékot talált arra, hogy az ellenőrzés teljesül.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Részben teljesül. Súlyossággal jár, amely megmondja, mennyire sürgős foglalkozni vele.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Nem teljesül. Súlyossággal jár (az ellenőrzés alapértelmezett súlyossága, amelyet a felülvizsgáló az adott megállapításra módosíthat).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Az ellenőrzés nem alkalmazható a felismert technológiai veremre, ezért kimarad, mielőtt bármelyik felülvizsgáló futna. A verdikt nélkül végződő ellenőrzés hibaként kerül rögzítésre, és szintén itt szerepel.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Minden eredmény elmagyarázza az indoklást, és idézi a pontos fájlokat és sortartományokat, amelyekre épül, így megnyithatja a kódot, és maga is láthatja a problémát. Az ellenőrzőlista feletti szűrőkkel csak a sikertelen, figyelmeztetéses, sikeres vagy nem alkalmazható ellenőrzéseket jelenítheti meg. Kezdje a <strong>Failed</strong> eredményekkel.</p>

<p class="mt-4">A jelentés fejléce összefoglalja a futtatást: pontszám és osztályzat, állapotonkénti darabszámok, a legsürgősebb problémák közérthető összefoglalója, mikor indult a futtatás és meddig tartott, a felismert technológiai verem, a beolvasott fájlok száma, valamint a használt modell és a modellhívások száma.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Hogyan számolódik a pontszám</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Pontszám = 100 × (Passed + 0,5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Az eredmény egész számra kerekítődik. A nem alkalmazható ellenőrzések és a verdikt nélküli ellenőrzések kimaradnak, így a kis alkalmazást nem bünteti a funkciókért, amelyekkel nem rendelkezik. A súlyosság nem változtatja meg a pontszámot; csak azt határozza meg, milyen sorrendben javít. Például 25 sikeres, 6 figyelmeztetés és 4 sikertelen eredmény: 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Javítsa a megállapításokat</h3>

<p class="mt-4">Egyszerre mindent vagy egyenként is javíthat:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>A <strong>Fix findings</strong> átadja az összes sikertelen ellenőrzést, valamint a kritikus és magas súlyosságú figyelmeztetéseket, egyszerre legfeljebb 12-t.</li>
<li>A <strong>Fix this check</strong>, bármely eredmény mellett, csak az adott megállapítást adja át.</li>
</ul>

<p class="mt-4">Mindkét esetben ezután kiválasztja, ki végezze a javítást.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">1. lehetőség: a Think4Ever fejlesztői ügynöke</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Az ügynök elolvassa a bizonyítékként idézett fájlokat.</li>
<li>Mielőtt bármit módosítana, tervet mutat: minden fájlt, amelyet létrehoz, frissít vagy töröl, azt, hogy az egyes módosítások mit tesznek, és hogy a módosítás mely ellenőrzésekkel foglalkozik.</li>
<li>A folytatáshoz nyomja meg a <strong>Confirm &amp; Apply</strong> gombot, vagy a <strong>Reject</strong> gombot a terv elvetéséhez. Semmi nem változik, amíg nem erősíti meg.</li>
</ol>

<p class="mt-4">Ez a lehetőség platformkrediteket használ. Az ügynök közvetlenül a Think4Ever-munkaterülete fájljaiba ír, és utána lefuttatja a projekt meglévő teszteit vagy lintjét, ha vannak. Nem nyit pull requestet, és nem commitol Ön helyett; commitoljon és küldjön fel a Version Control ablakból (GitHub, GitLab vagy Bitbucket). Ezután nyomja meg az <strong>Update the app</strong> gombot a <strong>Publish App</strong> ablakban (vagy kérje az ügynököt, hogy tegye online a módosítást), hogy a javítások elérjék az éles címét.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">2. lehetőség: a saját kódolóügynöke (MCP)</h3>

<p class="mt-4">Másolja a javítási kérést a Claude Code-ba, a Cursorba vagy a Codexbe. Tartalmazza a megállapításokat, a bizonyítékot, az ajánlott javításokat, és a thinkMCP-hívásokat, amelyekkel az eszköze lekérheti a teljes eredményeket és az értékelési szabályokat. Az eszköze a kód helyi másolatát szerkeszti a saját előfizetésén, így nem használ Think4Ever-krediteket.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Fontos:</strong> az átvizsgálás mindig a kód Think4Ever-munkaterületén lévő másolatát auditálja. Ha helyben javít, importálja újra a kódot, vagy írja vissza a fájl-API-n keresztül, mielőtt újra lefuttatja az átvizsgálást. Különben a következő futtatás a régi kódot fogja értékelni.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Ellenőrizze és tartsa megerősítve</h3>

<p class="mt-4">Nincs külön ellenőrzési lépés: a következő átvizsgálás az ellenőrzés. Nyomja meg a <strong>Run again</strong> gombot minden javítási kör után és minden kiadás előtt. Ez elkapja a regressziókat, például a kódba visszacsúszott titkot vagy az eltávolított jogosultság-ellenőrzést. A korábbi futtatások megmaradnak az átvizsgálási előzményekben, így az idő múlásával összehasonlíthatja a pontszámokat, a <strong>PDF</strong> pedig bármely jelentést exportál a csapatával vagy egy ügyféllel való megosztáshoz.</p>

<p class="mt-4">A Production Hardening olvassa a kódot, de nem építi, futtatja vagy teszteli az alkalmazást. Két dolog egészíti ki:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>A tesztelő ügynök (lásd: Tesztelje az alkalmazást) a javítások közzététele után kipróbálja az éles alkalmazást.</li>
<li>Penetrációs teszt egy nagyobb kiadás előtt, mert a penetrációs teszt a futó alkalmazást támadja, amit a statikus átvizsgálás nem tud.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mire figyeljen különösen egy Emergent-alkalmazásnál</h3>

<p class="mt-4">Az áthelyezés egyes részei külön figyelmet érdemelnek a jelentés olvasásakor:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Az adatbázis.</strong> A MongoDB hálózati szabálya nyitva van a <code>0.0.0.0/0</code> felé, ezért az adatbázis felhasználóneve és jelszava védi. Minden olyan megállapítást, amely a kapcsolati karakterlánc vagy a hitelesítő adatok kezelését érinti, kezeljen sürgősként.</li>
<li><strong>A bejelentkezés.</strong> Az Emergent bejelentkezési oldala nem költözött az alkalmazásával. Ha kérte a fejlesztői ügynököt, hogy adjon hozzá sajátot, a Security megállapításai megmutatják, ténylegesen védi-e az útvonalakat és az adatokat.</li>
<li><strong>Feltöltések és háttérmunka.</strong> A szerver lemezére mentett fájlok ideiglenesek, az időzítőalapú feladatok pedig nem futnak (9. lépés). A Reliability és Data megállapítások ezeken a területeken általában tárolási szolgáltatás hozzáadását vagy a munka áthelyezését jelentik.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Jó tudni</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Nem helyettesíti a platformja saját biztonsági vizsgálatát. Használja tovább; a Production Hardening hozzáadja a másik nyolc pillért, és bármilyen forrásból származó kódon működik.</li>
<li>A jelentés nem SOC 2 tanúsítvány. Bizonyíték arra, hogy mit ellenőriztek, és mit találtak. A SOC 2 független auditor igazolása. A SEC-03, SEC-09, PRIV-01 és PRIV-02 ellenőrzések olyan kontrollokat fednek le, amelyeket a SOC 2- és GDPR-felülvizsgálatok vizsgálnak.</li>
<li>Automatizálja. Indítson futtatást a <code>POST /v1/projects/{id}/hardening/run</code> hívással, az <code>agents:submit</code> hatókörű hozzáférési tokent használva (az átvizsgálás olvasásához <code>projects:read</code> kell). A tokenek korlátozhatók meghatározott projektekre. A <code>get_hardening_checklist</code> az <code>include_instructions</code> paraméterrel az API-n vagy az MCP-n át adja vissza az ellenőrzőlistát és az értékelési szabályokat.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tippek és GYIK</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Áthelyezhetem az Emergent-alkalmazásomat az ingyenes csomagon?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Az Emergent <strong>Save to GitHub</strong> funkciója a fizetős csomagjainak része. Az ingyenes csomagon az Emergent megmutatja a fájlokat, de nem adja át őket, így a kódot nem tudja a GitHubon keresztül kivinni.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Jönnek a rekordjaim és a feltöltött fájljaim?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nem. Az Emergent nem engedi, hogy az adatbázisát kívülről elérjék, ezért a rekordok és a feltöltött fájlok ott maradnak. Az új MongoDB-adatbázis üresen indul, és az alkalmazás magától beállítja benne, amire szüksége van.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Miért fogad el az adatbázis kapcsolatokat a 0.0.0.0/0 felől?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Az alkalmazása olyan hoszton fut, amelynek nincsenek fix címei, ezért az adatbázisnak bárhonnan el kell fogadnia a kapcsolatokat. Az adatbázis felhasználóneve és jelszava védi.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Megtartja a Think4Ever a kapcsolati karakterláncomat?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nem. Közvetlenül oda kerül, ahol az alkalmazása fut. Ezért kéri el újra a Think4Ever, amikor leállítás után elindítja az alkalmazást.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>A bejelentkezésem az Emergenttől jött. Mi most a teendő?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Az Emergent bejelentkezési oldala az Emergenté, és nem költözik. Kérje a Think4Ever fejlesztői ügynökét, hogy adjon hozzá saját bejelentkezést.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Készen áll az alkalmazása áthozatalára?</strong> Kezdje ingyen a <a href="/hu/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> oldalon, válassza az <strong>Analyze existing code</strong> lehetőséget, és hozza át az Emergent-projektjét.</p>
</section>
