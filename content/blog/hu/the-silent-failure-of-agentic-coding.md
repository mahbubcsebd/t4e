---
title: "Spec drift: az ügynökalapú kódolás csendes kudarca"
description: "A kontextus nem megfelelőség: miért van szüksége a kódolóügynököknek tervre mint védőkeretre, és hogyan hozza vissza a Gap Analysis a kódot ahhoz, amit szánt."
date: "2026. november 23."
readTime: "6 perc olvasás"
category: "Termék"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Ha egy kódolóügynöknek részletes kontextust, sőt teljes tervet adunk, az még nem jelenti, hogy azt az alkalmazást építi meg, amelyet szántunk. Valamit építeni fog, ami fut, miközben csendben eltér a specifikációtól. Ezt hívjuk spec drift-nek, és nem az ügynök fogja elmondani Önnek.</p>
<p class="mt-4">A think4ever Gap Analysist, legújabb funkciónkat azért építettük, hogy ezt elkapjuk. Íme, mit talált egy valódi projekten.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Amit találtunk</h2>
<p>Egy valódi ügyfélprojektet csatlakoztattunk a Claude Code-hoz a Think MCP szerveren keresztül. A teljes terv ott volt az ügynök számára: több mint 100 képernyő, 34 üzleti folyamat, 92 üzleti szabály, 26 szerep és 126 adatobjektum. A Claude Code elolvasta, és fázisról fázisra megépítette az alkalmazást.</p>
<p class="mt-4">Aztán megmértük a kódot a tervhez képest. Az egyik fázis első elemzése a terv 72%-át találta meg a kódban. A következő fázis első elemzése 8%-ot.</p>
<p class="mt-4">Ez nem gyenge prompt vagy hiányzó specifikáció miatt történt. Az ügynöknek mindene megvolt. A hiányosságok olyanok, amelyek késznek látszanak, pedig nem azok:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Hiányzó képernyők és mezők, miközben a fő képernyők működtek.</li>
<li>Folyamatok, amelyek az ideális útvonalnál megálltak, a kivételek, jóváhagyások és későbbi lépések sosem épültek meg.</li>
<li>Nem érvényesített üzleti szabályok, annak ellenére, hogy benne voltak az ügynök által olvasott tervben.</li>
<li>Megfelelő nevű, üres törzsű függvények, amelyek egy összefoglalóban késznek tűnnek.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Miért történik ez</h2>
<p>Ez nem egyetlen eszköz hibája. Így működnek a mai kódolóügynökök:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>A „fut” állapotra optimalizálnak.</strong> A fordítók, a tesztek és a böngésző jelzik az ügynöknek, hogy a kód működik. Semmi nem jelzi neki, hogy a kód teljes.</li>
<li><strong>A kontextus sodródik, ezért a kód elsodródik a specifikációtól.</strong> A valódi terv nagy. Hosszú munkamenet során egyes részei kiesnek az ügynök munkamemóriájából, és hihető feltételezések töltik ki a réseket. A kontextussodródás az ok; a spec drift az eredmény.</li>
<li><strong>A „kész” önbevallás.</strong> Az ügynök dönti el, mikor áll le, és maga értékeli a saját munkáját.</li>
</ul>
<p class="mt-4">A sebesség és a kontextus nem megfelelőség. A spec drift csendes: a tervvel szembeni független ellenőrzés nélkül a „fut” és a „ez az, amit szántunk” közötti szakadék láthatatlan marad, amíg a felhasználók rá nem jönnek.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">A terv a védőkeret</h2>
<p>Ez a legerősebb érv a tervezés-első megközelítés mellett. Terv nélkül az ügynökalapú kódolás ad hoc: az ügynök menet közben találja ki a képernyőket, az adatokat és a folyamatokat, és senki sem tudja megmondani, mi hiányzik, mert semmi sem határozza meg, minek kellene ott lennie.</p>
<p class="mt-4">A think4everben készült tervvel a „kész”-nek van definíciója. De a terv átadása az ügynöknek csak kontextust ad neki. A védőkerethez visszacsatolási hurok is kell, amely méri a kódot a tervhez képest, és visszaküldi a hiányosságokat. Ezt adja hozzá a Gap Analysis.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bemutatjuk a think4ever Gap Analysist</h2>
<p>A Gap Analysis a legújabb think4ever-funkciónk. Megmutatja, mi épült meg, és mi hiányzik még: összeveti a think4ever tervét a projekt kódjával, és minden részére százalékot tesz.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>A terv minden része pontszámot kap:</strong> a képernyők egészen az egyes mezőkig és gombokig, az üzleti folyamatok lépésenként, az adatobjektumok, üzleti szabályok, API-végpontok, szerepek és más. A piros főleg hiányzik, a narancs részben megépült, a zöld megépült.</li>
<li><strong>Minden pontszámnak oka van:</strong> mit találtunk, mi hiányzik, és maga a kód, a hiányosság megjelölésével.</li>
<li><strong>A megállapításokból feladatok lesznek:</strong> a „Feladatok létrehozása a megállapításokból” minden hiányosságot a feladattáblára tesz, minden hiányzó ponthoz részfeladattal.</li>
<li><strong>A kódolóügynökből is működik:</strong> a Claude Code, a Cursor vagy a Codex elindíthat egy elemzést, elolvashatja a hiányosságokat, és kijavíthatja őket MCP-n keresztül, például: „Zárd be ennek a feladatnak a hiányosságait, és ellenőrizd újra.”</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">A zárt hurok</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">Terv &rarr; Építés &rarr; A kód visszahozása &rarr; Gap Analysis &rarr; Feladatok &rarr; Javítás &rarr; Újraellenőrzés</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>Tervezés a think4everben:</strong> koncepció, folyamatok, adatok, szabályok és UI-képernyők.</li>
<li><strong>Építés</strong> a Claude Code-dal MCP-n keresztül, vagy a Cursorral, a Codexszel vagy a think4ever ügynökeivel.</li>
<li><strong>A kód visszahozása</strong> a think4everbe, és a Gap Analysis futtatása a tervvel szemben.</li>
<li><strong>A feladatlista létrehozása</strong> a megállapításokból.</li>
<li><strong>A feladatok átadása a Claude Code-nak</strong> javításra, majd a javított kód visszahozása.</li>
<li><strong>Újraellenőrzés</strong>, és ismétlés, amíg a fontos részek zöldek nem lesznek.</li>
</ol>
<p class="mt-4">A kódolóügynök végzi a munkát. A terv dönti el, mikor kész.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">A gyakorlatban: egy valódi projekt a cikluson keresztül</h2>
<p>Az alábbi képernyők egy valós ügyfélprojektből származnak: egy gyártási ERP-ből, amelyet a think4everben terveztek, és a Claude Code kódolt MCP-n keresztül, és ezen a cikluson megy át. Az azonosító részletek elmosva.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Fázis</th><th class="py-3 px-4 font-bold border-b border-gray-200">Első elemzés</th><th class="py-3 px-4 font-bold border-b border-gray-200">A hiányosságok bezárása után</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">2. fázis</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">94% egy nappal később</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">3. fázis</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%, majd 95% két nappal később</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Gap Analysis a think4everben: minden elemzés dátum és fázis szerint megőrizve, a terv minden részének pontszámával." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Minden elemzés dátum és fázis szerint megmarad: a 3. fázis 8%-ról 87%-ra, majd 95%-ra, a 2. fázis 72%-ról 94%-ra emelkedett.</figcaption>
</figure>
<p class="mt-4">95%-nál a fázis mind a 90 eleme megépült. Az elemzés mégis megtalálta, ami a legfontosabb: az üzleti szabályokat. Egy vágási terv megerősítése nem zárolta azt a tervezett módon, és a „nincs színkeverés egy rétegben” szabálynak nem volt elutasítási útvonala a kódban. Ezek azok a hiányosságok, amelyek átmennek egy demón, és megbuknak éles üzemben, az ügynök saját „kész”-érzete pedig nem jelezte őket.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="A 95%-os Gap Analysis eredmény: 90 ellenőrzött elem, a fennmaradó szabályhiányosságok az összefoglalóban kiemelve." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">A 95%-os elemzés: 90 elem ellenőrizve több mint 1100 fájlhoz képest, a fennmaradó szabályhiányosságok az összefoglalóban kiemelve.</figcaption>
</figure>
<p class="mt-4">A fennmaradó 65 nyitott pontból 65 feladat lett 53 részfeladattal, ügynök futtatása vagy kreditek használata nélkül. A feladatokat átadják a Claude Code-nak javításra, a kód visszajön, és a Gap Analysis újra ellenőrzi.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="A „Feladatok létrehozása a megállapításokból” párbeszédablak, amely 65 nyitott pontot 65 feladattá alakít 53 részfeladattal." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Feladatok létrehozása a megállapításokból: minden hiányosság feladattá válik a csapat vagy a kódolóügynök számára.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">A tanulság</h2>
<p>Ne kérje egy kódolóügynöktől, hogy ítélje meg, azt építette-e meg, amit Ön szánt. Adjon neki tervet, majd mérje a kódot ahhoz a tervhez, minden alkalommal.</p>
<p class="mt-4">A kódolóügynökök gyorsak és képesek, és az MCP-n át kapott terv sokkal jobbá teszi őket. De még teljes kontextussal sem állítják elő megbízhatóan a szándékolt alkalmazást. A terv határozza meg, mit jelent a „kész”. A Gap Analysis méri, a hiányosságokat feladatokká alakítja, és addig zárja a hurkot, amíg a kód meg nem felel a tervnek.</p>
<p class="mt-4">Próbálja ki a think4ever Gap Analysist a saját projektjén: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">További információ</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Gap Analysis dokumentáció</a>: hogyan futtasson elemzést, olvassa az eredményeket, és zárja be a hiányosságokat</li>
<li><a href="/hu/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Oktatóanyag: Tervezés a Thinkben, kódolás a Claude-ban</a>: a Claude Code csatlakoztatása a think4ever-tervhez MCP-n keresztül</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP a Claude Code-dal</a>: beállítás és eszközök</li>
<li><a href="/hu/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">Tanulmány: Think Design, az AI-kódolási keretrendszer újradefiniálása</a>: miért a terv a védőkeret</li>
<li><a href="/hu/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Architektúra-első ágensalapú fejlesztés a think4everrel</a></li>
<li><a href="/hu/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">A blueprint munkába állítása</a>: a think4ever tervezési artefaktumainak használata az SDLC során</li>
</ul>
</section>
</div>
