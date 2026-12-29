---
title: 'Helyezze át Emergent-alkalmazását a Think4Everbe, és kérjen Production Hardening jelentést'
seoTitle: 'Emergent → Think4Ever: Production Hardening'
date: '2026-12-17'
description: 'Exportálja Emergent-alkalmazása kódját, importálja a Think4Everbe, és kapjon Production Hardening jelentést pontszámmal, megalapozott megállapításokkal és javításokkal.'
seoDescription: "Exportálja Emergent-alkalmazása kódját, importálja a Think4Everbe, és kapjon Production Hardening jelentést pontszámmal és javításokkal."
author: 'Sunil'
category: "Migráció"
readTime: "6 perc olvasás"
hideThumbnail: true
---

<section>
<p class="mt-4">Egyszer exportálja a kódot, egyszer importálja, és kilenc ellenőrző ügynök átvizsgálja. Készültségi pontszámot, minden ellenőrzéshez értékelést és a megállapítások mögötti fájlokat kapja meg.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="Egy mintajelentés éles üzemi készültségének összegzése: 33 pont, E osztályzat, 14 sikertelen, 20 figyelmeztetés, 2 sikeres és 3 nem alkalmazható" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mielőtt elkezdené</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Egy fizetős csomagban lévő Emergent-projekt. Az ingyenes csomagban az Emergent megmutatja a fájlokat, de nem adja ki őket.</li>
<li>Egy GitHub-fiók</li>
<li>Egy Think4Ever-fiók. <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Regisztráljon a think4ever.com oldalon</a>. Az ingyenes Think Free csomagnak nincs platformdíja, 500 kreditet és egy projektet tartalmaz, saját AI-kulccsal használva.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mi költözik át</h2>

<p class="mt-4">Csak a kód: a React webes rész és a Python-kiszolgáló. A jelentéshez nem kell MongoDB-adatbázist beállítani.</p>
<p class="mt-4">A rekordok, a feltöltött fájlok, az Emergent AI-kulcsa és bejelentkezési oldala az Emergentnél maradnak.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">1. lépés: Vigye ki a kódot innen: Emergent</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Az Emergentben nyissa meg a projektet.</li>
<li>Nyomja meg a <strong>+</strong> gombot az üzenetmező bal alsó sarkában, és válassza a <strong>Save to GitHub</strong> lehetőséget.</li>
<li>Engedélyezze az Emergent számára a GitHub-fiók használatát, válasszon vagy hozzon létre repositoryt, és nyomja meg a <strong>Save</strong> gombot. Ha kéri, jegyezze fel a branchet.</li>
<li>Nyissa meg a repositoryt a GitHubon. Ha <strong>nyilvános</strong>, másolja ki a címét. Ha <strong>privát</strong>, válassza a <strong>Code → Download ZIP</strong> lehetőséget.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Az Emergent üzenetmezőjének plusz menüje kiemelt Save to GitHub elemmel" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">A Save to GitHub az üzenetmező + menüjében található.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">2. lépés: Hozza be a kódot a Think4Everbe</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>A Think4Everben hozzon létre új projektet. Az első képernyőn keresse meg a <strong>Production hardening</strong> kártyát, és válassza a <strong>Harden a project</strong> lehetőséget.</li>
<li>Válassza ki, honnan érkezik a kód:
<ul class="list-disc pl-6 mt-2 space-y-2">
<li><strong>Public GitHub URL</strong> nyilvános repositoryhoz. Illessze be a címet, és válassza ki azt a branchet, ahová mentett.</li>
<li><strong>Upload a ZIP</strong> privát repositoryhoz. Válassza ki az 1. lépésben letöltött ZIP-fájlt.</li>
</ul>
</li>
<li>Nyomja meg az <strong>Import</strong> gombot.</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="A Think4Ever első képernyője kiemelt Production hardening kártyával" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">A Production hardening lehetőséget válassza, ne az Analyze existing code elemet.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="A megerősítendő kódbázis kiválasztása, kiemelt Upload a ZIP és Public GitHub URL lehetőséggel" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Válassza a ZIP-fájlt vagy a nyilvános GitHub-címet.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="A projekt feltöltése ZIP-ként, kiválasztott fájllal és kiemelt Import gombbal" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">ZIP esetén: válassza ki a fájlt, majd Import.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">3. lépés: Hagyja lefutni az átvizsgálást</h2>

<p class="mt-4">Az átvizsgálás az importálás után magától elindul. A Think4Ever először feltérképezi az alkalmazást: technológia (React, Python és MongoDB), üzleti folyamatok, szerepkörök, jogosultságok és adatobjektumok.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="Üzenet: a koncepció a kódbázisból épül fel, és rögtön utána indul a Production Hardening átvizsgálás" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ezután kilenc ellenőrző ügynök halad végig az ellenőrzőlistán, területenként egy: biztonság, konfiguráció és környezet, megbízhatóság és hibakezelés, adatok és adatbázis, megfigyelhetőség, teljesítmény és skálázhatóság, build, telepítés és üzemeltetés, tesztelés és minőség, valamint adatvédelem és megfelelőség.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="Az átvizsgálás 44 százaléknál tart, a kész területek kipipálva, az eredmények megjelennek a listán" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Az ellenőrzések a területek elkészültével jelennek meg. Az ablak bezárható, az átvizsgálás tovább fut.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>A .env-értékek kimaradnak az átvizsgálásból.</strong> Az ellenőrzők csak a változóneveket látják. A teljes repository soha nem kerül a modellhez.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">4. lépés: Olvassa el a jelentést</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Kezdje a felső összegzéssel. Itt látható a pontszám és az osztályzat, az ellenőrzések száma állapotonként és a legsürgősebb problémák.</li>
<li>Használja a lista feletti szűrőket. Először a <strong>Failed</strong>, majd a <strong>Warnings</strong> szűrőt nyissa meg.</li>
<li>Nyisson meg egy ellenőrzést a megállapítás, az érintett fájlok és sorok, valamint a javasolt javítás megtekintéséhez.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="A jelentés ellenőrzőlistája sikertelen, figyelmeztetés, sikeres és nem alkalmazható szűrőkkel, a biztonsági ellenőrzésekkel" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Egy másik alkalmazás mintajelentésének ellenőrzőlistája, felül a szűrőkkel.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Az egyes állapotok jelentése</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed (sikeres)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">A kód igazolja, hogy az ellenőrzés teljesül.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning (figyelmeztetés)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Részben teljesül, súlyossági szinttel.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed (sikertelen)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Nem teljesül, súlyossági szinttel.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable (nem alkalmazható)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Nem érinti az alkalmazást. Nem számít a pontszámba.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Az egyes osztályzatok jelentése</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">Osztályzat</th><th class="py-3 px-4 font-semibold text-gray-900">Pontszám</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90 vagy több</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75–89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60–74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40–59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">40 alatt</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">A pontszám kiszámítása</h3>

<p class="mt-4">A sikeres ellenőrzés egyet, a figyelmeztetés felet, a sikertelen nullát ér. A pontszám ez az összeg az összes értékelt ellenőrzés százalékában.</p>

<p class="mt-4">A mintajelentésben 2 sikeres, 20 figyelmeztetés és 14 sikertelen ellenőrzés van: (2 + 10) ÷ 36 = <strong>33</strong>. A súlyosság nem változtat a pontszámon. A javítási sorrend eldöntésére szolgál.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mire figyeljen különösen egy Emergent-alkalmazásnál</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Adatbázis-hozzáférés:</strong> kezelje sürgősként azokat a megállapításokat, amelyek a MongoDB kapcsolati karakterlánc vagy jelszó kezelésére vonatkoznak.</li>
<li><strong>Bejelentkezés:</strong> ha az alkalmazás az Emergent bejelentkezési oldalát használja, tervezzen sajátot. A biztonsági megállapítások megmutatják, védettek-e az oldalak és az adatok.</li>
<li><strong>Feltöltések és ütemezett feladatok:</strong> itt a megbízhatósági és adatmegállapítások általában fájltároló hozzáadását vagy a feladat áthelyezését jelentik.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">5. lépés: Javítsa a megállapításokat</h2>

<p class="mt-4">Egy megállapítást a megnyitott ellenőrzésben a <strong>Fix this check</strong> gombbal javíthat. Vagy nyomja meg a jelentés alján a <strong>Fix findings</strong> gombot az összes sikertelen ellenőrzés és a kritikus és magas figyelmeztetések elküldéséhez, egyszerre legfeljebb 12-t.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="Megnyitott ellenőrzés megállapítással, bizonyítékkal, javaslattal és kiemelt Fix this check gombbal" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Megnyitott ellenőrzés: megállapítás, bizonyíték, javaslat és Fix this check.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="A jelentés alsó sávja a javítható megállapítások számával és kiemelt Fix findings gombbal" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">A Fix findings együtt küldi el a legfontosabbakat.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Válassza ki, ki javítson</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Think4Ever-ügynökök (DEV mód)</th><th class="py-3 px-4 font-semibold text-gray-900">Saját kódolóeszköz MCP-n keresztül</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Az Ön teendője</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Olvassa el a tervezett módosításokat, majd nyomja meg a <strong>Confirm &amp; Apply</strong> vagy a <strong>Reject</strong> gombot.</td>
<td class="py-3 px-4 text-gray-800 align-top">Másolja a javítási kérést a Claude Code, Cursor, Codex vagy más MCP-eszközbe.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Hol változik a kód</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">A Think4Ever-munkaterületen</td>
<td class="py-3 px-4 text-gray-800 align-top">A helyi példányban</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Költség</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Think4Ever-kreditek</td>
<td class="py-3 px-4 text-gray-800 align-top">Saját előfizetés, kredit nélkül</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>A következő átvizsgálás előtt</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Nincs teendő</td>
<td class="py-3 px-4 text-gray-800 align-top">Importálja újra a módosított kódot, különben az átvizsgálás a régit értékeli.</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="Hogyan szeretné javítani: Claude Code, Cursor, Codex vagy Think4Ever-ügynökök DEV módban" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Válassza a saját eszközt vagy a Think4Ever-ügynököket.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="Tervezett módosítások fájlonként, Reject és Confirm and Apply gombokkal" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">A terv minden fájlt felsorol. Megerősítésig semmi nem változik.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>A javítások nem jelennek meg maguktól az Emergentben.</strong> Az ügynökök nem commitolnak Ön helyett. A mentéshez commitoljon és pusholjon a <strong>Version Control</strong> ablakból. Ha az Emergentben is tovább fejleszt, a Save to GitHub újbóli használata előtt ott húzza le a legfrissebb verziót a GitHubról, hogy a két példány ne ütközzön.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">6. lépés: Futtassa újra, és exportálja a jelentést</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Nyomja meg a <strong>Run again</strong> gombot. Az új átvizsgálás megmutatja, beváltak-e a javítások.</li>
<li>Hasonlítsa össze az új pontszámot az előzmények korábbi futásaival.</li>
<li>Ismételje az 5. és 6. lépést, amíg elégedett az eredménnyel.</li>
<li>Nyomja meg a <strong>PDF</strong> gombot a jelentés exportálásához és megosztásához.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="A jelentés teteje a Run again gombra mutató nyíllal és kiemelt PDF gombbal" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">A Run again és a PDF a jelentés jobb felső sarkában található.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">7. lépés: Tedd közzé az appot</h2>

<p class="mt-4">Az appod még nincs online. Nyisd meg a <strong>Publish App</strong> ablakot (Dev Mode-ban a <strong>Run</strong> menüben van; Design Mode-ban az <strong>MCP &amp; Tools</strong> alatt), válassz egy címet, és nyomd meg a <strong>Publish</strong> gombot. Egy-két percig tart, és az app HTTPS-sel fut. Ha az appod Supabase-t használ, kapcsold össze ugyanabban az ablakban. Minden megtartott projekt havonta 90 kreditet használ; a Think Free egy projektet díjmentesen tartalmaz.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Jó tudni</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Az átvizsgálás csak a kódot olvassa.</strong> Nem építi, nem futtatja és nem teszteli az alkalmazást, és nem látja az adatbázis beállításait. A 400 KB-nál nagyobb fájlokat nem olvassa be.</li>
<li><strong>Ez nem SOC 2 tanúsítás.</strong> Azt bizonyítja, mit ellenőriztek. A SEC-03, SEC-09, PRIV-01 és PRIV-02 olyan kontrollokat fed le, amelyeket a SOC 2 és GDPR felülvizsgálatok is vizsgálnak.</li>
<li><strong>Nem helyettesíti a biztonsági szkennelést vagy a behatolásos tesztet.</strong> Használja ezeket a jelentés mellett.</li>
<li><strong>Automatizálható.</strong> Hívja meg a <code>POST /v1/projects/{id}/hardening/run</code> végpontot <code>agents:submit</code> jogosultságú tokennel. Az eredmények olvasásához <code>projects:read</code> szükséges.</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Kérdések</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Meddig tart egy átvizsgálás?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>A kódtól függ. A mintajelentés 86 fájlnál 3 perc 45 másodpercig tartott.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Milyen gyakran érdemes futtatni?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Minden javítási kör után és minden kiadás előtt.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Megoldható az Emergent ingyenes csomagjával?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nem. A Save to GitHub fizetős Emergent-csomagot igényel.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Átkerülnek a rekordjaim és feltöltéseim?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nem. Csak a kód kerül importálásra.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kapcsolatban áll a Think4Ever ezzel: Emergent?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nem.</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">További olvasnivaló</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Production Hardening dokumentáció</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">Társfejlesztők és közreműködők hozzáadása a projekthez</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Alkalmazás készítése szándékból a Think4Everben</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Hasonlítsa össze a Think4Evert más MI-alkalmazásépítőkkel</a></li>
</ul>

</section>
