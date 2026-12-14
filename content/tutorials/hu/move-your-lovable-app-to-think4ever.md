---
unlisted: true
title: "Útmutató: A Lovable-alkalmazás áthelyezése a Think4Ever-be, és Production Hardening jelentés készítése"
seoTitle: "Lovable-alkalmazás áthelyezése: Production Hardening"
date: "2026-12-04"
description: "Hozza át a Lovable-alkalmazását a Think4Ever-be. Tegye közzé HTTPS-sel, adatbázissal vagy anélkül, szerverfüggvényekkel és MI-vel, majd módosítsa tovább itt."
author: 'Sunil'
category: "Migráció"
readTime: "13 perc olvasás"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Áttekintés</h2>

<p class="mt-4">Mostantól áthozhatja a Think4Ever-be a Lovable-lel épített projektjét, és a Think4Ever hosztolja. <strong>Behozza a kódot, és megnyomja a Publish gombot. A Think4Ever mindent beállít, és az alkalmazását a mi oldalunkon futtatja</strong>, saját címen, HTTPS-sel. Innentől a Think4Ever-ben dolgozik rajta tovább: a saját szavaival kér módosításokat, ahogyan a Lovable-ben, az ügynökök pedig módosítják a kódot, és frissítik az éles alkalmazást.</p>

<p class="mt-4">A Lovable-alkalmazások áthelyezésének két módja van. Hogy melyik az Öné, attól függ, mit csinál az alkalmazás:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">A út</span>
<p class="mt-3 text-lg font-bold text-gray-900">Adatbázis nélküli alkalmazás</p>
<p class="mt-2 text-sm text-gray-600">Nem tart adatot szerveren: számológép, eszköz, weboldal, nyitóoldal.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Amire szüksége van:</strong> csak a kód. Nincs csatlakoztatandó fiók, és semmit nem kell megadni.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online ennyi idő alatt:</strong> nagyjából egy perc.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">B út</span>
<p class="mt-3 text-lg font-bold text-gray-900">Adatbázissal, szerverfüggvényekkel vagy MI-vel rendelkező alkalmazás</p>
<p class="mt-2 text-sm text-gray-600">Adatot tart, embereket léptet be, szerverfüggvényeket futtat, vagy a Lovable MI-jét használja.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Amire szüksége van:</strong> a kód és egy saját Supabase-projekt, egy kattintással csatlakoztatva.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online ennyi idő alatt:</strong> nagyjából egy perc. A táblák és a függvények be vannak állítva Ön helyett.</p>
</div>
</div>

<p class="mt-6">Mindkét út ugyanúgy kezdődik: kiviszi a kódot a Lovable-ből, és behozza a Think4Ever-be. Ezt a részt egyszer írjuk le. Utána kövesse az alkalmazásához illő utat. Mindkettő ugyanoda vezet: egy online alkalmazáshoz, amelyet egyetlen ablakból módosíthat, tesztelhet, állíthat le és indíthat el.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mit csinál magától a Think4Ever</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Felismeri, hogy az alkalmazás Lovable-lel készült, milyen fajta Lovable-projekt, és mire van szüksége.</li>
<li>Telepíti és felépíti úgy, ahogyan a Lovable tette.</li>
<li>Címet javasol, és ellenőrzi, hogy szabad-e.</li>
<li><strong>Csak a B útnál:</strong> kitölti a Supabase-projektje címét és kulcsát, létrehozza ott az alkalmazás tábláit, és a helyükre teszi a szerverfüggvényeit. Megkeresi, mely kulcsokat olvassák a függvények, és csak ezeket kéri Öntől.</li>
<li><strong>Csak a B útnál:</strong> elintézi, hogy a függvényei által a Lovable MI-jének küldött kérésekre a Claude válaszoljon.</li>
<li>Felépíti az alkalmazást, HTTPS-es címet ad neki, és online teszi.</li>
</ul>

<p class="mt-4">Mielőtt elkezdi, regisztráljon a Think4Ever-be a <a href="/hu/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> oldalon. Az ingyenes csomag, a Think Free, nem jár platformdíjjal, és 500 kreditet tartalmaz.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">1. lépés: Vigye ki a kódot a Lovable-ből</h2>

<p class="mt-4">A Lovable a teljes projektet Gitten keresztül adja át. Ezt egyszer kell megtennie, mindkét útnál.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>A Lovable-ben nyissa meg a projektjét. Nyissa meg a projekt nevével ellátott menüt, és válassza a <strong>Settings</strong> lehetőséget.</li>
<li>Nyissa meg a <strong>Developer</strong>, majd a <strong>Git</strong> részt, és válassza a <strong>GitHub</strong> lehetőséget.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Lovable settings: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Nyomja meg az <strong>Add connection</strong> gombot, és engedélyezze a Lovable-nek a GitHub-fiókja használatát. A Lovable létrehoz egy tárházat a projektje kódjával.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Add connection to GitHub in Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A tárház ezután a GitHub-fiókjában van. A címére a következő lépésben lesz szüksége. Ha inkább fájlt szeretne, nyissa meg a tárházat a GitHubon, és válassza a <strong>Code → Download ZIP</strong> lehetőséget.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">2. lépés: Hozza be a kódot a Think4Ever-be</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>A Think4Ever-ben nyomja meg a <strong>Create New Project</strong> gombot. Az első képernyőn válassza az <strong>Analyze existing code</strong> lehetőséget.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Choose Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Válassza ki, honnan jön a kód: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> privát tárházhoz, vagy <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Choose where the code comes from" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Illessze be a tárház címét, vagy válassza ki a ZIP-et, és nyomja meg az <strong>Import</strong> gombot. Az importálás néhány másodpercet vesz igénybe.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Upload the project as a ZIP and import it" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Amikor a kód bekerült, a <strong>Publish App</strong> ablak magától megnyílik. Hogy mit kér ezután, az az alkalmazásától függ: folytassa az <strong>A úttal</strong>, ha az alkalmazás nem tart adatot, vagy a <strong>B úttal</strong>, ha adatbázisa, szerverfüggvényei vagy MI-je van.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">A út: adatbázis nélküli Lovable-alkalmazás</h2>

<p class="mt-4">Ez a példa egy tápanyag-számológépet költöztet.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publish</h3>

<p class="mt-4">A <strong>Publish App</strong> ablak első sora megmondja, mit talált: egy React-alkalmazást, Lovable-lel készítve. A cím neve már ki van töltve; módosítsa, ha szeretné. A mező alatti sor azonnal megmondja, hogy a cím szabad-e. Nyomja meg a <strong>Publish</strong> gombot.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Publish App window with a name for the address" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Az ablak minden lépést megmutat. Nagyjából egy percet vesz igénybe. Bezárhatja az ablakot; a közzététel folytatódik.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Publishing progress, step by step" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Az alkalmazása online van</h3>

<p class="mt-4">Az ablak megmutatja a címet. Az <strong>Open</strong> megnyitja az alkalmazást, a <strong>Copy</strong> kimásolja a címet.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="The app is online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="The nutrition calculator at its new address" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">A Lovable-ből áthelyezett tápanyag-számológép az új címén.</figcaption>
</figure>

<p class="mt-4">Az alkalmazása áthelyezve. Módosításához, teszteléséhez, leállításához és elindításához lépjen lejjebb az <strong>After the move</strong> részhez.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">B út: adatbázissal, szerverfüggvényekkel és MI-vel rendelkező Lovable-alkalmazás</h2>

<p class="mt-4">Ez a példa egy fejlesztőknek szóló eseménylistázó oldalt költöztet. Négy táblája, négy szerverfüggvénye és bejelentkezése van, és három függvénye a Lovable MI-jét használja.</p>

<p class="mt-4"><strong>Amire szüksége van:</strong> egy Supabase-fiók benne egy új, üres projekttel. Egy ingyenes is elég. Egyszer jelentkezik be. Nincs mit másolni belőle, és nem kell SQL-t futtatni.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mi költözik, és mi marad</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Az alkalmazás kódja</td>
<td class="py-3 px-4 text-gray-800">A Think4Ever-projektjében. Innentől itt módosítja.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Táblák, szabályok és bejelentkezés</td>
<td class="py-3 px-4 text-gray-800">A saját Supabase-projektjében létrehozva, ugyanúgy, ahogyan voltak.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Szerverfüggvények</td>
<td class="py-3 px-4 text-gray-800">A saját Supabase-projektjében futnak.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">A Lovable MI-je</td>
<td class="py-3 px-4 text-gray-800">Csak a Lovable-en belül válaszol. Ugyanezekre a kérésekre a Claude válaszol, az Ön saját Anthropic-kulcsával.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Sorok és felhasználói fiókok a Lovable adatbázisában</td>
<td class="py-3 px-4 text-gray-800">Ott maradnak; az új adatbázis üresen indul. Az emberek újra regisztrálnak az áthelyezett alkalmazásban.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Csatlakoztassa a Supabase-projektjét</h3>

<p class="mt-4">A <strong>Publish App</strong> ablak első sora megmondja, mit talált: egy React-alkalmazást, Lovable-lel készítve, Supabase-szel. Az ablak felsorolja az alkalmazás szerverfüggvényeit és az általuk olvasott kulcsokat is.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Válassza ki a címet.</strong> Egy név már ki van töltve; módosítsa, ha szeretné. A mező alatti sor azonnal megmondja, hogy a cím szabad-e.</li>
<li><strong>Nyomja meg a Connect Supabase gombot.</strong> Megnyílik egy Supabase-ablak. Jelentkezzen be, ha kéri, válassza ki a szervezetét, és nyomja meg az <strong>Authorize</strong> gombot. Az ablak magától bezárul.</li>
<li><strong>Válassza ki az alkalmazáshoz tartozó Supabase-projektet:</strong> az újat, az üreset. Az ablak felsorolja a szervezet projektjeit.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Choose the Supabase project of the app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Válassza ki azt a szervezetet, amelyben a projektje van. A Supabase egyszerre egy szervezethez ad hozzáférést. Ha másikat választott, nyomja meg a <strong>Connect again</strong> gombot, és ott válassza ki azt a szervezetet. A Supabase-t egyszer csatlakoztatja: a következő alkalmazása csak azt kérdezi, melyik Supabase-projektet használja.</p>

<p class="mt-4">Az ablak most megmutatja a Supabase-projektjét. A címe és a kulcsa ki van töltve Ön helyett. A táblák és a szerverfüggvények a közzétételkor kerülnek beállításra.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Supabase project connected, server functions listed" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Adja meg a függvényei kulcsait</h3>

<p class="mt-4">A szerverfüggvények gyakran más szolgáltatások kulcsait olvassák. A Think4Ever megtalálja a függvényei által olvasott kulcsok neveit, így csak ezeket kéri Öntől. Nyomja meg az <strong>Enter the keys</strong> gombot.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Keys of your functions" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>A megadott kulcs közvetlenül a Supabase-projektjébe kerül.</strong> A Think4Ever nem tárolja.</li>
<li><strong>Az Anthropic-kulcsát</strong> akkor kéri, ha egy függvény a Lovable MI-jét használja. A Lovable MI-je csak a Lovable-en belül válaszol; az Ön kulcsával ugyanezekre a kérésekre a Claude válaszol. A függvényeit nem írja át.</li>
<li><strong>A többi kulcs</strong> azok, amelyek az alkalmazásának már megvoltak a Lovable-ben. Ebben a példában ez egy weboldalakat olvasó szolgáltatás kulcsa. Adja meg azokat, amelyeket az alkalmazása használ; az a függvény, amelynek hiányzik a kulcsa, addig nem működik, amíg meg nem adja.</li>
</ul>

<p class="mt-4">Előbb közzéteheti, és a kulcsokat később is megadhatja: az ablak megtartja a listát, és megmondja, mely kulcsok nincsenek még megadva.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publish</h3>

<p class="mt-4">Nyomja meg a <strong>Publish</strong> gombot. A Think4Ever létrehozza a táblákat a Supabase-projektjében, a helyükre teszi a függvényeket, felépíti az alkalmazást, és online teszi. Ebben a példában egy percnél kevesebb ideig tartott. Bezárhatja az ablakot; a közzététel folytatódik.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Publishing: tables and functions in your Supabase project" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Az alkalmazása online van</h3>

<p class="mt-4">Az ablak megmutatja a címet, a Supabase-projektet, és hogy az összes függvény a helyén van.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="The app is online with its Supabase project and functions" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Bejelentkeznek az emberek az alkalmazásába? Mondja meg a Supabase-nek az új címet.</strong> Az ablak megmutatja, mit kell megadnia a <strong>Left for you to do</strong> alatt: a Supabase-ben nyissa meg az <strong>Authentication → URL Configuration</strong> oldalt, és állítsa be ott a két címet. Enélkül a bejelentkezés a régi címre küldi az embereket.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="The events site at its new address" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">A Lovable-ből áthelyezett eseményoldal az új címén.</figcaption>
</figure>

<p class="mt-4">A Supabase-projektjében láthatja, mi lett beállítva. Az alkalmazás táblái:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="The tables of the app in Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">És a szerverfüggvényei:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="The server functions of the app in Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Az áthelyezés után: módosítsa, tesztelje és futtassa az alkalmazást</h2>

<p class="mt-4">Innentől minden alkalmazás ugyanúgy működik, bármelyik út hozta be.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Módosítsa az alkalmazást</h3>

<p class="mt-4">Nyomja meg a <strong>Dev Mode</strong> gombot. Az alkalmazás fájljai jobb oldalon vannak, a fejlesztői ügynökkel folytatott csevegés bal oldalon, az oldal teteje pedig megmutatja, hol van online az alkalmazás.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode with the developer agent chat" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kérjen módosítást a saját szavaival, ahogyan a Lovable-ben tette. Mondja el a módosítást, és hogy online szeretné, egyetlen üzenetben. Az A út tápanyag-számológépéhez:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Adj egy rövid sort a cím alá a fejlécben: „Free for everyone. No sign-up needed.” Utána frissítsd az éles alkalmazást.</p>
</blockquote>

<p class="mt-4">Az ügynök először megmutatja, mit fog tenni. <strong>Semmi nem változik, amíg meg nem nyomja a Confirm &amp; Apply gombot.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="The developer agent shows the change before applying it" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ezután módosítja a kódot, és frissíti az éles alkalmazást. Ebben a példában körülbelül két percet vett igénybe.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="The agent reports the change is online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="The calculator with the new line under the title" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Az alkalmazás a címén, a módosítással.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ha a módosításhoz adatbázis kell</h3>

<p class="mt-4">A B út alkalmazásánál ugyanígy működik. Az eseményoldalnál:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Adj az eseményekhez egy opcionális „Organizer” szöveget: mentődjön az eseménnyel, és ha meg van adva, jelenjen meg az eseménykártyán. Utána frissítsd az éles alkalmazást.</p>
</blockquote>

<p class="mt-4">Ehhez a módosításhoz új oszlop kell az adatbázisban, ezért a tervben van hozzá egy fájl. Semmi nem változik, amíg meg nem nyomja a <strong>Confirm &amp; Apply</strong> gombot.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="The plan includes a database change" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ezután módosítja a kódot, és frissíti az éles alkalmazást. Ebben a példában valamivel több mint egy percet vett igénybe.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="The change is complete and published" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A Think4Ever a frissítés során hozzáadta az oszlopot a Supabase-projektjében: az események táblájában eggyel több oszlop van. <strong>Semmit nem kell kézzel futtatnia.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="The events table has one column more" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ha egy módosítás érint egy szerverfüggvényt, azt a függvényt a frissítés során újra a helyére teszi. A többit úgy hagyja, ahogy van. Az adatot eltávolító módosítást előbb megmutatja Önnek, és csak azután fut le, hogy igent mond.</p>

<p class="mt-4">Ha úgy kér módosítást, hogy nem kéri az online tételét, az ügynök csak a kódot módosítja. Később tegye online az <strong>Update the app</strong> gombbal.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Tesztelje az alkalmazást</h3>

<p class="mt-4">Kérdezzen ugyanabban a csevegőben, és mondja meg, mit ellenőrizzen:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Teszteld az éles alkalmazást: ellenőrizd, hogy a „Free for everyone. No sign-up needed.” sor látszik a cím alatt, majd add meg a 35-ös életkort, a 70-es magasságot és a 180-as súlyt, és ellenőrizd, hogy az eredmények kiszámolódnak.</p>
</blockquote>

<p class="mt-4">A tesztelő ügynök saját böngészőben megnyitja a közzétett alkalmazását, úgy kattint végig rajta, ahogyan egy ember tenné, és jelenti, mi működik, és mi nem. A talált problémát hibajegyként menti, amelyet átadhat a fejlesztői ügynöknek.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Report from the tester agent" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">A tesztelő az online lévő alkalmazáson dolgozik, ezért a teszt kérése előtt tegye közzé a módosítást. Adatbázissal rendelkező alkalmazásnál olvashatja az adatbázist, de nem módosíthatja.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Indítás, leállítás és frissítés</h3>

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
<td class="py-3 px-4 text-gray-800">Nyomja meg a <strong>Publish</strong> gombot. A cím ugyanaz, és a B útnál a Supabase továbbra is csatlakoztatva van; semmit nem kell újra megadni</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Egy másik szolgáltatás kulcsának módosítása</td>
<td class="py-3 px-4 text-gray-800">A szerverfüggvényei kulcsai: <strong>Enter the keys</strong>. Más kulcsok: <strong>Settings</strong>, majd <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">A <strong>Take offline</strong> előbb rákérdez. A cím nagyjából fél percen belül nem válaszol többé. A projektje és a kódja érintetlen marad, és a B útnál a Supabase-ben lévő táblák, függvények és adatok is.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Take offline confirmation" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Az alkalmazás újraindításához nyomja meg a <strong>Publish</strong> gombot. A cím megmarad, és a Supabase-projekt is.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Publish again at the same address" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Értse meg az alkalmazását</h3>

<p class="mt-4">A Think4Ever elolvassa a behozott kódot, és felépíti belőle az alkalmazás <strong>Living Blueprintjét</strong>: a képernyőit, üzleti folyamatait, adatait, szerepköreit és szabályait. Nyissa meg a projektet, és nyomja meg az <strong>Analyze my codebase</strong> gombot. A teljes bemutatóhoz lásd: <a href="/hu/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Útmutató: Meglévő kód átalakítása Living Blueprinttá</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening jelentés készítése</h2>

<p class="mt-4">A Lovable-alkalmazása most él a Think4Ever-en, és egyetlen ablakból módosíthatja és tesztelheti. A valódi felhasználók meghívása előtti utolsó lépés annak kiderítése, hogy a kód készen áll-e az éles üzemre. Erre való a Production Hardening jelentés.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mit csinál a Production Hardening</h3>

<p class="mt-4">A kódját kilenc pillért lefedő éles üzemi készenléti ellenőrzőlistához méri: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; és Privacy &amp; Compliance. Bármilyen forrásból származó kódon működik: vibe-kódolási platformokról, mint a Lovable, kódolóügynököktől vagy hagyományos csapatoktól. Három dolgot kap vissza:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Indítson átvizsgálást</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>A Think4Ever kezdőképernyőjén válassza a <strong>Production Hardening</strong> lehetőséget.</li>
<li>Importálja ugyanazt a kódot, amelyet korábban áthelyezett: illessze be a nyilvános GitHub-URL-t (kiválaszthat egy ágat), vagy töltsön fel egy ZIP-et. Használja az 1. lépésben a Lovable által létrehozott tárházat. Ha privát, töltse le ZIP-ként a GitHubról (<strong>Code → Download ZIP</strong>), és azt töltse fel. A privát tárházakat ZIP-ként kell importálni.</li>
<li>A Think4Ever felismeri a technológiai vermet (például egy React-alkalmazást, a B útnál Supabase-szel), és elemzi a kódot, hogy feltérképezze az üzleti folyamatokat, a szerepköröket és jogosultságokat, valamint az adatobjektumokat. Az átvizsgálás akkor indul, amikor ez a térkép elkészült.</li>
<li>Pillérenként egy felülvizsgáló ügynök dolgozza végig az ellenőrzéseit, és pillérről pillérre nézheti az előrehaladást. Bezárhatja az ablakot; az átvizsgálás tovább fut.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mit néznek a felülvizsgálók</h3>

<p class="mt-4">Minden felülvizsgáló megkapja a koncepcióösszefoglalót, a technológiai profilt, a munkaterület fájlfáját és a kulcsfájlokat, például a függőségi jegyzékeket, a Dockerfile-t, a CI-konfigurációt, a README-t és a belépési pontokat. További fájlokat kérhet, legfeljebb három, nyolc fájlos körben. A <code>.env</code> fájlok értékeit csak a változónevekkel helyettesítik, a 400 KB-nál nagyobb fájlokat soha nem olvassák el, és a teljes tárházat soha nem küldik el a modellnek.</p>

<p class="mt-4">Az átvizsgálás csak a kód Think4Ever-munkaterületén lévő másolatán dolgozik. Soha nem csatlakozik a számítógépéhez vagy az eredeti tárházhoz. A futtatás összefoglalója és minden ítélet, a bizonyítékával és az ajánlásával együtt, a projektjével együtt tárolódik.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>A kulcsai kimaradnak az átvizsgálásból.</strong> A szerverfüggvényeihez megadott kulcsok közvetlenül a Supabase-projektjébe kerültek, és a Think4Ever nem tárolja őket, a <code>.env</code> fájlokban lévő értékek pedig a nevükre redukálódnak, mielőtt bármit elküldenének a modellnek.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Olvassa el a jelentést</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Javítsa a megállapításokat</h3>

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

<p class="mt-4">Ez a lehetőség platformkrediteket használ. Az ügynök közvetlenül a Think4Ever-munkaterülete fájljaiba ír, és utána lefuttatja a projekt meglévő teszteit vagy lintjét, ha vannak. Nem nyit pull requestet, és nem commitol Ön helyett; commitoljon és küldjön fel a Version Control ablakból (GitHub, GitLab vagy Bitbucket). Ezután nyomja meg az <strong>Update the app</strong> gombot (vagy kérje az ügynököt, hogy tegye online a módosítást), hogy a javítások elérjék az éles címét. A B útnál a tervben szereplő bármely adatbázis-módosítás a frissítés során lép életbe, és az adatot törlő módosítást előbb megmutatja Önnek.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">2. lehetőség: a saját kódolóügynöke (MCP)</h3>

<p class="mt-4">Másolja a javítási kérést a Claude Code-ba, a Cursorba vagy a Codexbe. Tartalmazza a megállapításokat, a bizonyítékot, az ajánlott javításokat, és a thinkMCP-hívásokat, amelyekkel az eszköze lekérheti a teljes eredményeket és az értékelési szabályokat. Az eszköze a kód helyi másolatát szerkeszti a saját előfizetésén, így nem használ Think4Ever-krediteket.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Fontos:</strong> az átvizsgálás mindig a kód Think4Ever-munkaterületén lévő másolatát auditálja. Ha helyben javít, importálja újra a kódot, vagy írja vissza a fájl-API-n keresztül, mielőtt újra lefuttatja az átvizsgálást. Különben a következő futtatás a régi kódot fogja értékelni.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ellenőrizze és tartsa megerősítve</h3>

<p class="mt-4">Nincs külön ellenőrzési lépés: a következő átvizsgálás az ellenőrzés. Nyomja meg a <strong>Run again</strong> gombot minden javítási kör után és minden kiadás előtt. Ez elkapja a regressziókat, például a kódba visszacsúszott titkot vagy az eltávolított jogosultság-ellenőrzést. A korábbi futtatások megmaradnak az átvizsgálási előzményekben, így az idő múlásával összehasonlíthatja a pontszámokat, a <strong>PDF</strong> pedig bármely jelentést exportál a csapatával vagy egy ügyféllel való megosztáshoz.</p>

<p class="mt-4">A Production Hardening olvassa a kódot, de nem építi, futtatja vagy teszteli az alkalmazást. Két dolog egészíti ki:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>A tesztelő ügynök (lásd: Tesztelje az alkalmazást) a javítások közzététele után kipróbálja az éles alkalmazást.</li>
<li>Penetrációs teszt egy nagyobb kiadás előtt, mert a penetrációs teszt a futó alkalmazást támadja, amit a statikus átvizsgálás nem tud.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mire számítson az egyes utaknál</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Út</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Mire összpontosít általában a jelentés</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>A út</strong>: nincs adatbázis</td>
<td class="py-3 px-4 text-gray-800">Azok az ellenőrzések, amelyekhez adatbázis vagy szerver kell, például a Row Level Security, Not applicable jelölést kapnak, és kimaradnak a pontszámból. Számítson arra, hogy a hangsúly a konfiguráción, a buildelésen és telepítésen, a teljesítményen és a frontend biztonságán lesz.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>B út</strong>: Supabase, függvények, MI</td>
<td class="py-3 px-4 text-gray-800">A teljes ellenőrzőlista érvényes. Az alkalmazása a böngészőből beszél a Supabase-szel, ezért az ügyfélnek kitett adatbázisra vonatkozó ellenőrzések, például a Row Level Security, alkalmazandók. Először a Security és a Data &amp; Database megállapításokat olvassa, és alaposan nézze meg, hogyan védi a bejelentkezés az egyes táblákat és szerverfüggvényeket.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Tipp:</strong> a bejelentkezéssel kapcsolatos megállapítások javítása után győződjön meg arról, hogy a <strong>Left for you to do</strong> alatti kézi lépést is elvégezte: a két cím beállítását a Supabase <strong>Authentication → URL Configuration</strong> oldalán. Az átvizsgálás a kódját olvassa, nem a Supabase-beállításait.</p>
</blockquote>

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
<span>Melyik út az enyém?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nem kell előre döntenie. Az importálás után a Publish App ablak megmondja, mit talált. Ha említi a Supabase-t, vagy szerverfüggvényeket sorol fel, kövesse a B utat; különben az A utat.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Költöznek a Lovable-alkalmazásom adatai is?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nem. A táblák, szabályok és a bejelentkezés újra létrejönnek a saját Supabase-projektjében, de a sorok és a felhasználói fiókok a Lovable adatbázisában maradnak. Az új adatbázis üresen indul, és az emberek újra regisztrálnak az áthelyezett alkalmazásban.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Miért kell Anthropic-kulcs?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Csak akkor, ha az alkalmazása függvényei a Lovable MI-jét használják. Ez az MI csak a Lovable-en belül válaszol. A saját Anthropic-kulcsával ugyanezekre a kérésekre a Claude válaszol, és a függvényeit nem írja át.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Megtartja a Think4Ever a kulcsaimat?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nem. A függvényeihez megadott kulcs közvetlenül a Supabase-projektjébe kerül. A Think4Ever nem tárolja.</p>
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
<p>Tegye a módosítást és a közzétételre vonatkozó kérést egyetlen üzenetbe, és az ügynök mindkettőt elvégzi. Tegye közzé, mielőtt tesztet kér: a tesztelő ügynök mindig az online lévő alkalmazáson dolgozik.</p>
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
<p>Igen. Válassza a <strong>Connect a repository</strong> lehetőséget, vagy töltse le a tárházat ZIP-ként, és válassza az <strong>Upload a ZIP</strong> lehetőséget.</p>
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
<p>Egy Ön által választott nevet a thinkapp.ai címen, HTTPS-sel, például <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. A saját domainjét is csatlakoztathatja a <strong>Your own domain</strong> alatt.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kapcsolatban áll a Think4Ever a Lovable-lel?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nem. Ezt az útmutatót azért írtuk, hogy segítsünk a Lovable-építőknek áthozni az alkalmazásaikat a Think4Ever-be, és itt dolgozni rajtuk tovább.</p>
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
<p>Nincs platformdíj. A Think Free 0 dollár, 500 kreditet és egy projektet tartalmaz, és saját MI-kulcsot hoz. Ha egynél több alkalmazást költöztet, a Think New kreditcsomagok 25 dollártól indulnak 500 kreditért, korlátlan projekttel, és csak azért fizet, amit használ.</p>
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

<p class="mt-8 text-gray-600"><strong>Készen áll az alkalmazása áthelyezésére?</strong> Kezdje ingyen a <a href="/hu/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> oldalon, válassza az <strong>Analyze existing code</strong> lehetőséget, és hozza át a Lovable-projektjét.</p>
</section>
