---
title: "Kontextus nem szándék: az Élő Terv mint nyilvántartási rendszer az MI-vel épített szoftverekhez"
seoTitle: "Kontextus nem szándék: Élő Terv MI-s szoftverekhez"
description: "Hogyan egészíti ki az élő, jóváhagyott terv az MI-kódolóügynököket, és miért más, mint a kódkeresés és a generált tárházwikik: élő dokumentáció MI-s szoftverekhez."
seoDescription: "Hogyan egészíti ki az élő, jóváhagyott terv az MI-kódolóügynököket, és miért más, mint a kódkeresés vagy az automatikusan generált wikik."
date: "2026. október 20."
readTime: "8 perc olvasás"
category: "Architektúra"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kontextus nem szándék: az Élő Terv mint nyilvántartási rendszer az MI-vel épített szoftverekhez</h2>
<p class="text-lg font-medium text-gray-700 mb-6">Hogyan egészíti ki egy élő, jóváhagyott terv az MI-kódolóügynököket, és miért más kategória, mint a kódkeresés és az automatikusan generált tárhelywikik. Tekintsen rá úgy, mint az MI-vel épített szoftverek élő dokumentációjára</p>

<p>Az MI olcsóvá tette a kódot. De nem tette helyessé.</p>

<p class="mt-4">Egy fejlesztő ma már kérhet Claude Code-tól vagy Cursortól kedvezményfunkciót a rendelésképernyőre, és egyetlen munkamenet alatt kap hozzá működő végpontot, felületet és teszteket. A nehéz rész máshová került. A kérdés már nem az, hogy &bdquo;meg tudjuk-e írni?&rdquo;, hanem az, hogy &bdquo;ezt egyeztük meg, hogy megépítjük, illeszkedik-e a rendszer többi részéhez, és be tudjuk-e bizonyítani, hogy biztonságosan élesíthető?&rdquo; A kódolóügynökök abból dolgoznak, ami a munkamenetükben van. Az emberek mind a rendszer egy-egy szeletét látják. Egyiküknek sincs közös, jóváhagyott nyilvántartása arról, hogy minek kellene lennie a rendszernek.</p>

<p class="mt-4">Ezt a nyilvántartást nevezi a Think4Ever <strong>Élő Tervnek</strong> (Living Blueprint). Ez a bejegyzés bemutatja, mi van benne, mit kezd vele egy szállítási csapat minden szerepköre, hogyan illeszkedik a csapatok által már használt kódolóügynökökhöz, és miért más kategória, mint a Sourcegraphhoz és a DeepWikihez hasonló kódintelligencia-eszközök, annak ellenére, hogy mindhárom képes kérdésekre válaszolni egy kódbázisról.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Mi az Élő Terv</h2>
<p>Minden Think4Ever-projekt ugyanazt az összekapcsolt, felülvizsgálható műtermékkészletet állítja elő, akár egyetlen mondatnyi üzleti szándékból indul (<strong>Tervezés szándékból</strong>), akár meglévő tárházból (<strong>Meglévő kód elemzése</strong>). Tizenhárom műtermék van öt családban:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Család</th>
<th class="px-6 py-3 border border-gray-200">Műtermékek</th>
<th class="px-6 py-3 border border-gray-200">Kérdés, amelyet eldönt</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Szándék</td>
<td class="px-6 py-4 border border-gray-200">Követelmények, Koncepciótérkép, Funkcionális architektúra</td>
<td class="px-6 py-4 border border-gray-200">Mit építünk, és kinek?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Viselkedés</td>
<td class="px-6 py-4 border border-gray-200">Üzleti folyamatok, Üzleti szabályok, Szerepkörök és jogosultságok</td>
<td class="px-6 py-4 border border-gray-200">Hogyan kell működnie, és minek kell mindig igaznak lennie?</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Szerkezet</td>
<td class="px-6 py-4 border border-gray-200">Adatobjektumok, Integrációs térképek és API-k, Műszaki architektúra és diagramok</td>
<td class="px-6 py-4 border border-gray-200">Miből áll, és merre mennek az adatok?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Élmény</td>
<td class="px-6 py-4 border border-gray-200">Felhasználói felületek tervei</td>
<td class="px-6 py-4 border border-gray-200">Mit fognak látni az emberek?</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Szállítás és biztosítás</td>
<td class="px-6 py-4 border border-gray-200">Követelménydokumentumok, Ütemterv és építési terv, Éles üzemi készenléti jelentés</td>
<td class="px-6 py-4 border border-gray-200">Mit szállítunk, milyen sorrendben, és készen áll?</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Három tulajdonság teszi többé a dokumentációnál:</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>Jóváhagyott, nem csak generált.</strong> A követelményeket a ThinkBrain állítja elő az Ön célkitűzéséből és válaszaiból, majd emberek nézik át, szűkítik és hagyják jóvá. Az üzleti szabályok közérthető nyelven és rövid kifejezésként is meg vannak fogalmazva, típussal, súlyossággal és a megsértés esetén követendő viselkedéssel. Egy olyan szabály, mint a &bdquo;A felhasználónév az egyedi üzleti kulcs&rdquo;, a <code>!exists(user, user.username)</code> kifejezést hordozza, kapcsolódik a regisztrációs és a profilfolyamathoz, és megszegése esetén 400-as elutasítást ír elő. Ezt az üzleti tulajdonos alá tudja írni, a tesztelő pedig le tudja futtatni.</li>
<li><strong>Összekapcsolt.</strong> A koncepcióblokkok képernyőkhöz, folyamatokhoz, adatobjektumokhoz és szabályokhoz kapcsolódnak. Ha módosít egy blokkot, még a kódolás előtt látja, mely folyamatokat, szabályokat és objektumokat érinti.</li>
<li><strong>Mindkét irányban élő.</strong> A kódból indulva helyreáll a terv azoknál a rendszereknél, amelyeknek soha nem volt. A szándékból indulva a terv a kód előtt jön létre. Mindkét esetben egy újraellenőrzés (rescan) a külső kódmódosítások után visszahozza a tervet a kóddal egy ütembe, a követelménydokumentumok pedig egyetlen Újraépítéssel (Rebuild) újragenerálódnak a jelenlegi állapotból.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="A Concept Ready összefoglaló: egyetlen bekezdésnyi szándékból 75 tervelem született egy MI-s nyugdíjtervezőhöz" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">A Concept Ready összefoglaló: egyetlen bekezdésnyi szándékból 75 tervelem született egy MI-s nyugdíjtervezőhöz.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Egy terv, hat szerepkör</h2>
<p>Ugyanazok a műtermékek nagyon különböző embereket szolgálnak ki. Az első kattintás különbözik.</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Fejlesztők: &bdquo;Ne magyarázza el újra a termékét minden ügynöknek.&rdquo;</h3>
<p>A fejlesztő fájdalompontja minden ügynökmunkamenet első húsz perce: újra leírni az adatmodellt, a szabályokat és a képernyőket, aztán elkapni az ügynököt, amikor sémát talál ki vagy elront egy hívót. Ha a terv MCP-n keresztül csatlakozik, az ügynök kihúzza a koncepciót, az adatobjektumokat, a szabályokat és a tervezett felületet ahelyett, hogy találgatna. Egy örökölt tárházon a fejlesztő a blokkösszefoglalókat és az üzleti folyamatokat olvassa el a kód előtt.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Először ezeket nyitja meg:</strong> Koncepciótérkép és összefoglalók, Adatobjektumok, Üzleti szabályok, Felhasználói felületek tervei. <strong>Eredmény:</strong> kevesebb újrapromptolás és újramunka, olyan ügynökök, amelyek nem találnak ki sémákat, és gyorsabb beilleszkedés abban a szerkesztőben, amelyet már használnak.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Építészek és műszaki vezetők: &bdquo;Az Ön architektúrája, minden ügynökkel betartatva.&rdquo;</h3>
<p>Amikor tíz ügynök ír kódot párhuzamosan, az architektúra munkamenetről munkamenetre sodródik, az egyszer megrajzolt diagramok pedig a következő sprintre elavulnak. A terv az ERD-t, az API-szerződéseket, az integrációs térképet és az elnevezett szabályokat teszi meg azzá az igazságforrássá, amelyet minden ügynök olvas. A változtatás jóváhagyása előtt a terven ellenőrizhető a hatás, az éles üzemi megerősítés (production hardening) pedig minden kiadás előtt lefut.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Először ezeket nyitja meg:</strong> Műszaki architektúra, Adatobjektumok, Integrációs térképek, Koncepciótérkép. <strong>Eredmény:</strong> dokumentálás helyett betartatott architektúra, valamint biztonságosabb refaktorálás és az örökölt rendszerek korszerűsítése.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Termék- és üzleti vezetők: &bdquo;Hagyja jóvá a szándékot. Tudja, hogy megépült.&rdquo;</h3>
<p>A követelmények elsodródnak a diák, a jegyek és a kód között, és ritkán van mód annak ellenőrzésére, hogy a leszállított megoldás megfelel-e a jóváhagyottnak. A vezetők közérthető nyelven dolgoznak: célkitűzések, sikeres és sikertelen ágakkal rendelkező folyamatok, súlyossággal ellátott szabályok és kattintható felületelőnézet. Fázisról fázisra hagyják jóvá az építési tervet, és minden szabály visszakövethető a kódhoz, amelyet szabályoz.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Először ezeket nyitja meg:</strong> Követelmények, Üzleti folyamatok, Üzleti szabályok, Felhasználói felületek tervei. <strong>Eredmény:</strong> ami élesedik, megfelel a jóváhagyottnak, kevesebb késői meglepetéssel.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA, biztonság, kockázat és megfelelőség: &bdquo;A rendszert vizsgálja felül, ne csak a diffet.&rdquo;</h3>
<p>A felülvizsgálóktól egyre gyakrabban várják el, hogy jóváhagyjanak olyan MI-vel épített kódot, amelyet senki nem dokumentált. A terv olyan üzleti folyamatokat ad nekik, amelyek hibaágai kész tesztvázlatok, olyan szabályokat, amelyek megsértésének viselkedése az elvárt eredmény, szerepkör-jogosultsági mátrixot az egyszerre egy szerepkör tesztelésére, adatfolyam- és biztonsági diagramokat, valamint súlyosság szerint rangsorolt megállapításokat tartalmazó készenléti jelentést.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Először ezeket nyitja meg:</strong> Üzleti folyamatok, Üzleti szabályok, Szerepkörök és jogosultságok, Készenléti jelentés. <strong>Eredmény:</strong> bizonyíték az átvizsgáláshoz és az audithoz, valamint rálátás a nem általuk írt kódra.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Üzleti vezetők: &bdquo;Skálázza az MI-fejlesztést az irányítás elvesztése nélkül.&rdquo;</h3>
<p>A CIO-k, CTO-k és CFO-k MI-eszközöket és kiszervezett szállítást finanszíroznak anélkül, hogy világos képük lenne arról, koherens vagy biztonságos-e az eredmény, miközben a rendszerismeret emberekben, beszállítókban és csevegési előzményekben van bezárva. A terv egyetlen irányított nyilvántartás csapatokon, beszállítókon és ügynökökön át. A vezetők minden kiadásjelöltnél ellenőrzik a készenléti pontszámot és az osztályzatot, elolvassák a Koncepcióösszefoglalót, és az ütemterv fázisait a költségvetés előtt kérik, nem utána.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Először ezeket nyitja meg:</strong> Éles üzemi készenléti jelentés, Követelménydokumentumok, Ütemterv-fázisok. <strong>Eredmény:</strong> az MI-befektetés megtérülése kontrollal, és tudás, amely a vállalatnál marad.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Tanácsadó és szállítási partnerek: &bdquo;Megérteni, kódolni, építeni, irányítani.&rdquo;</h3>
<p>A partnerek minden megbízásnál megismétlik a felderítést, és elvesztik a kontextust a tanácsadói és a szállítói csapatok között. A tervvel az első héten feltérképezik az ügyfél meglévő rendszerét, a hatókörben diák helyett a terven állapodnak meg, a tervet és az újraépített specifikációkat pedig a kóddal együtt adják át.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Először ezeket nyitja meg:</strong> Funkcionális architektúra, Követelménydokumentumok, Építési terv. <strong>Eredmény:</strong> megismételhető módszer, amelyet eredményként értékesítenek, a tudás pedig átkerül az ügyfélhez.</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">Egy változás, minden szerepkör bevonva</h3>
<p class="text-sm leading-relaxed text-gray-700">A szerepkörök egyetlen változtatásnál találkoznak. Egy értékesítési műveleti vezető jóváhagy egy szabályt: minden 15%-nál nagyobb kedvezménnyel kiadott rendeléshez értékesítési vezető jóváhagyása kell, és a jóváhagyás a rendelés mellett naplózódik. Hetekkel később egy fejlesztő megkéri Claude Code-ot, hogy adjon hozzá tömeges kedvezményeket az API-n keresztül leadott partnerrendelésekhez; az ügynök a szabályt Think MCP-n át olvassa. A javaslata az API-úton automatikusan akár 25%-os kedvezményeket alkalmazna, ezért a Think4Ever jelzi az ütközést, és megmutatja a hatását az árazási API-ra, a rendelésképernyőre, a jóváhagyási értesítésekre és a tesztekre. Az építész átnézi a hatást, kijavítja, és jóváhagyja. A vezetők és a biztonsági csapat látja a nyilvántartott döntést, a megerősítés pedig a kiadás előtt újra lefut. Semmit nem kell újra elmagyarázni, és semmi nem kerül élesbe jóváhagyás nélkül.</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hogyan egészíti ki a terv a Claude Code-ot és a Cursort</h2>
<p>A Think4Ever nem akarja leváltani a kódolóügynököt. A Claude Code arra válaszol, hogy &bdquo;hogyan írjam meg ezt a kódot?&rdquo;. A Think4Ever arra, hogy &bdquo;minek kellene lennie ennek a rendszernek?&rdquo;. A kettő a Model Context Protocolon keresztül kapcsolódik, azon a nyílt szabványon, amelyet a <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a> és a <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> is használ külső eszközökhöz és adatforrásokhoz csatlakozva [<a href="#source-1" aria-label="1 – Anthropic, „Connect Claude Code to tools via MCP" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor), „Model Context Protocol (MCP)" class="text-blue-600 hover:underline">2</a>].</p>

<p class="mt-4"><strong>A működés.</strong> Az ügynököt egyszer csatlakoztatja egy projekthez az <em>MCP &amp; Tools</em> menüpontban. A Think MCP ezután bármely MCP-kliensnek kiszolgálja a tervet: Claude Code-nak, Cursornak, Codexnek, Windsurfnek és másoknak. Az ügynök a koncepciókat, folyamatokat, szabályokat, adatobjektumokat és képernyőket strukturált adatként olvassa. A külső ügynökök az Ön saját előfizetésén futnak, és nem fogyasztanak Think4Ever-krediteket.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="A Think MCP bármely MCP-kliensnek kiszolgálja a tervet" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">A Think MCP bármely MCP-kliensnek kiszolgálja a tervet.</figcaption>
</figure>

<p><strong>Mi változik a gyakorlatban.</strong> Egy dokumentált Claude Code-munkamenetben a fejlesztő megkérte az ügynököt, hogy építse meg helyben a felületet. Az ügynök semmit nem tervezett: 21 kész képernyőt húzott le strukturált adatként, az oldalak jelölésével, egy globális stíluslappal és egy írott tervezési szerződéssel, és már egy bejárható alkalmazása volt a localhoston. Amikor ezután a szerveroldali metódusokat kérték tőle, lehúzott egy 23 entitásos ERD-t és az elnevezett üzleti szabályokat, és ezekhez kódolt, újramagyarázás nélkül. Ennek a munkamenetnek egy rövidített, szimulált változata itt olvasható: <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">Egy specifikáció, minden ügynök: az ügynökalapú fejlesztői ökoszisztéma egyesítése a Think4Ever és az MCP segítségével</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">Hol erősebb az egyes eszköz</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Szempont</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Élő Terv</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kód írása, refaktorálása és tesztelése</td>
<td class="px-6 py-4 border border-gray-200">Elsődleges</td>
<td class="px-6 py-4 border border-gray-200">Biztosítja a specifikációt, amelyhez építeni kell</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">A termék emlékezete</td>
<td class="px-6 py-4 border border-gray-200">Minden munkamenet friss kontextussal indul, plusz a fejlesztő által írt utasításfájlok: <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a> a Claude Code-hoz, <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> a Cursorhoz [<a href="#source-3" aria-label="3 – Anthropic, „How Claude remembers your project (CLAUDE.md and auto memory)" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor), „Rules" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">Tartós, felülvizsgált modell, amelyet minden ügynök és ember közösen használ</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ki olvashatja és módosíthatja</td>
<td class="px-6 py-4 border border-gray-200">Fejlesztők</td>
<td class="px-6 py-4 border border-gray-200">Fejlesztők, építészek, vezetők, QA, biztonság, vezetőség, partnerek</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Üzleti szabályok és elfogadási kritériumok</td>
<td class="px-6 py-4 border border-gray-200">Ami a promptban vagy a kódban van</td>
<td class="px-6 py-4 border border-gray-200">Elnevezett, jóváhagyott szabályok súlyossággal és a megsértés esetén követendő viselkedéssel</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">A munka tervezése</td>
<td class="px-6 py-4 border border-gray-200">Az ügynök feladatonként tervez</td>
<td class="px-6 py-4 border border-gray-200">Ütemtervi fázisonkénti építési terv, minden lépése megnevezi az oldalakat, API-kat, adatokat, ügynököt és a célképernyőt; megerősítés nélkül semmi nem fut</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kiadási készenlét</td>
<td class="px-6 py-4 border border-gray-200">Az ügynök által írt tesztek</td>
<td class="px-6 py-4 border border-gray-200">39 ellenőrzés 9 pillér mentén, A-tól E-ig pontozva, a Megállapítások javítása (Fix findings) pedig MCP-n át visszaadja őket az ügynöknek</td>
</tr>
</tbody>
</table>
</div>

<p>A hurok mindkét irányban fut. A megerősítési megállapítások a <em>Megállapítások javítása</em> funkción keresztül kerülnek a Claude Code-hoz vagy a Cursorhoz. A Think4Ever-en kívül módosított kódot újraellenőrzi a rendszer, hogy a terv naprakész maradjon. A csapatok megtartják a számukra kedves szerkesztőt, ügynököt és modellt; a terv az, ami állandó marad, amikor ezek változnak.</p>

<p class="mt-4"><strong>Gyakorlati tipp az útmutatóból:</strong> képernyőről képernyőre építsen a tervezett felület alapján. Azok a csapatok, amelyek kihagyják a felülettervezést, a kódolóeszközre bízzák a képernyők kitalálását, és ez meg is látszik.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Miben tér el a kódkeresésektől és a tárhelywikiktől</h2>
<p>A Sourcegraph és a DeepWiki jó termékek, és valódi kérdésekre válaszolnak. Érdemes pontosan megmondani, melyekre.</p>

<p class="mt-4">A <strong>Sourcegraph</strong> vállalati kódkereső és kódintelligencia-platform. <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Enterprise csomagja</a> lefedi a &bdquo;keresést és navigációt a teljes kódbázison&rdquo;, a <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Searchöt</a> (&bdquo;ágensalapú kódkereső eszköz, amely megérti a kódbázisról szóló természetes nyelvű kérdéseket&rdquo;), a <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changest</a> a &bdquo;nagy léptékű kódmódosításokhoz sok tárházon és kódtárhelyen&rdquo;, valamint egy <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP-szervert</a>, amely az olyan ügynököket, mint a <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>, a Codex és a <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a>, összeköti a példány kódkeresésével, egybérlős felhős vagy saját üzemeltetésű telepítéssel, évi 16 000 dollártól [<a href="#source-5" aria-label="5 – Sourcegraph, „Pricing (Enterprise plan)" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph, „Sourcegraph MCP Server" class="text-blue-600 hover:underline">8</a>]. Ha a kérdés az, hogy &bdquo;hol hívják ezt a függvényt 4000 tárházban?&rdquo;, vagy hogy &bdquo;módosítsuk ezt az API-hívást mindenhol&rdquo;, a Sourcegraph erre készült.</p>

<p class="mt-4">A <strong>DeepWiki</strong>, a Cognition (a Devin mögötti csapat) terméke, <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">2025 májusában indult</a>, hogy &bdquo;bármely nyilvános GitHub-tárházból naprakész, beszélgethető dokumentációt készítsen, ingyen&rdquo; [<a href="#source-9" aria-label="9 – Cognition, „DeepWiki (announcement, May 2025)" class="text-blue-600 hover:underline">9</a>]. A <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Devin dokumentációja</a> szerint &bdquo;automatikusan generál architektúradiagramokat, dokumentációt és hivatkozásokat a forráskódra&rdquo; [<a href="#source-10" aria-label="10 – Devin Docs, „DeepWiki" class="text-blue-600 hover:underline">10</a>]. <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP-szervere</a> három eszközt ad az ügynököknek (<code>read_wiki_structure</code>, <code>read_wiki_contents</code> és <code>ask_question</code>), és nyilvános tárházakhoz ingyenes; a privát tárházak Devin-fiókon keresztül érhetők el [<a href="#source-11" aria-label="11 – Devin Docs, „DeepWiki MCP" class="text-blue-600 hover:underline">11</a>]. Ha a kérdés az, hogy &bdquo;segítsen gyorsan megérteni ezt a tárházat&rdquo;, a DeepWikit nehéz überelni.</p>

<p class="mt-6">Mindkettő <strong>kontextusmotor</strong>. Azt a kódot olvassák, amely létezik, és lekérik vagy összefoglalják. Az Élő Terv a <strong>szándék nyilvántartási rendszere</strong>. A különbség öt helyen mutatkozik meg.</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>Leíró és normatív.</strong> A kontextusmotor megmondja, mit csinál a kód. A terv azt is megmondja, mit kellene csinálnia a rendszernek, a felelős emberek jóváhagyásával. Amikor a kód automatikusan jóváhagyja a partnerkedvezményeket 25%-ig, a jóváhagyott szabály viszont vezetői jóváhagyás nélkül 15%-nál korlátozza, a kontextusmotor hűségesen 25%-ot jelent. A terv jelzi az ütközést.</li>
<li><strong>Származtatott és birtokolt.</strong> A kódból generált wiki a kódból generálódik újra; nem tud olyan döntést tárolni, amelyet a kód még nem tükröz. A terv műtermékeit az üzleti tulajdonosok, építészek és a biztonsági csapat nézi át, szerkeszti és hagyja jóvá, és megmaradnak, amikor a kód változik.</li>
<li><strong>Csak meglévő rendszer és mindkét irány.</strong> A kódintelligenciának kód kell. A terv indulhat egyetlen bekezdésnyi szándékból, még mielőtt egyetlen sor létezne (a nyugdíjtervező példájában: 23 koncepcióblokk, 20 adatobjektum, 11 üzleti folyamat, 9 üzleti szabály, 8 integráció és 4 szerepkör), vagy egy meglévő tárházból. Mindkettő ugyanabban a modellben köt ki.</li>
<li><strong>Fejlesztői közönség és minden szerepkör.</strong> A keresési találatok és a kódhoz kötött wikik mérnököknek készülnek. A terv ugyanazt a rendszert folyamatként mutatja az elemzőnek, szabályokként az üzleti tulajdonosnak, jogosultsági mátrixként a biztonságnak, ERD-ként a mérnöknek és készenléti osztályzatként a vezetőnek.</li>
<li><strong>Válaszok és irányítás.</strong> A kontextusmotorok segítenek megválaszolni egy kérdést vagy végrehajtani egy módosítást. A terv a módosítás körüli lépéseket adja hozzá: a végrehajtás előtt bemutatott hatást, az ügynökök futása előtt jóváhagyott építési tervet, és kiadás előtt egy exportálható bizonyítékkal rendelkező éles üzemi készenléti kaput.</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">A Sourcegraph és DeepWiki oszlopok a fent hivatkozott gyártói oldalak tartalmát foglalják össze [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>], 2026. október 19-i ellenőrzéssel. A &bdquo;Nem&rdquo; azt jelenti, hogy ezek az oldalak nem írnak le ilyen képességet.</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Szempont</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Élő Terv</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kiindulópont</td>
<td class="px-6 py-4 border border-gray-200">Meglévő kód, vállalati léptékben</td>
<td class="px-6 py-4 border border-gray-200">Egy meglévő tárház</td>
<td class="px-6 py-4 border border-gray-200">Üzleti szándék vagy meglévő kód</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Fő kimenet</td>
<td class="px-6 py-4 border border-gray-200">Keresési találatok, kódgráf, nagy léptékű módosítások</td>
<td class="px-6 py-4 border border-gray-200">Generált wiki, diagramok, forráshoz kötött Q&amp;A</td>
<td class="px-6 py-4 border border-gray-200">13 összekapcsolt műtermék: követelmények, folyamatok, szabályok, szerepkörök, adatok, architektúra, felület, tervek, készenlét</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Igazságforrás</td>
<td class="px-6 py-4 border border-gray-200">A kód</td>
<td class="px-6 py-4 border border-gray-200">A kód</td>
<td class="px-6 py-4 border border-gray-200">Jóváhagyott szándék, a kóddal szinkronban tartva</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Üzleti szabályok</td>
<td class="px-6 py-4 border border-gray-200">Megtalálhatók a kódban, ha rákeres</td>
<td class="px-6 py-4 border border-gray-200">Magyarázza, ha szerepel a kódban</td>
<td class="px-6 py-4 border border-gray-200">Elsőrangú, jóváhagyott, súlyossággal és a megsértés esetén követendő viselkedéssel</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Fő felhasználók</td>
<td class="px-6 py-4 border border-gray-200">Fejlesztők, platformcsapatok</td>
<td class="px-6 py-4 border border-gray-200">Fejlesztők</td>
<td class="px-6 py-4 border border-gray-200">Minden szállítási szerepkör</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kiszolgál ügynököket MCP-n át</td>
<td class="px-6 py-4 border border-gray-200">Igen</td>
<td class="px-6 py-4 border border-gray-200">Igen</td>
<td class="px-6 py-4 border border-gray-200">Igen</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Jóváhagyás és hatás a módosítás előtt</td>
<td class="px-6 py-4 border border-gray-200">Nem</td>
<td class="px-6 py-4 border border-gray-200">Nem</td>
<td class="px-6 py-4 border border-gray-200">Igen</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kiadási készenléti kapu</td>
<td class="px-6 py-4 border border-gray-200">Nem</td>
<td class="px-6 py-4 border border-gray-200">Nem</td>
<td class="px-6 py-4 border border-gray-200">39 ellenőrzés, 9 pillér, A–E osztályzat</td>
</tr>
</tbody>
</table>
</div>

<p>Az ügynökök kontextussal való ellátása MCP-n keresztül ma már általános, és a terv nem állítja magáról, hogy ebben egyedülálló. Az a pluszja, hogy az ügynök által kapott kontextus az, amelyet az üzlet jóváhagyott.</p>

<p class="mt-4">Ezek az eszközök egymást is kiegészítik. Egy vállalat használhatja a Sourcegraphot egy nagy kódállomány átkeresésére, a DeepWikit egy nyílt forráskódú függőségben való eligazodásra, az Élő Tervet pedig az általa épített és módosított termékek irányított specifikációjaként. A keresés megmondja, mi van ott. A terv megmondja, minek kellene ott lennie, és a kiadás előtt ellenőrzi a különbséget.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hogyan néz ki az életciklus mentén</h2>
<p>A terv nem olyan tervezési fázisbeli leszállítandó, amely a fiókban végzi. A legtöbb műtermék az építés, a tesztelés és a változtatások során is dolgozik.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Pillanat</th>
<th class="px-6 py-3 border border-gray-200">Élő terv nélkül</th>
<th class="px-6 py-3 border border-gray-200">A Think4Ever műtermékeivel</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Indítás</td>
<td class="px-6 py-4 border border-gray-200">Követelmények diákban és jegyekben, amelyeket minden csapat másképp értelmez</td>
<td class="px-6 py-4 border border-gray-200">Jóváhagyott célok, szerepkörök, epikek és történetek, amelyekből minden későbbi műtermék származik</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Tervezési átvizsgálás</td>
<td class="px-6 py-4 border border-gray-200">Egyszer megrajzolt diagram, amely a következő sprintre elavul</td>
<td class="px-6 py-4 border border-gray-200">Koncepció, folyamatok, adatok és képernyők együtt generálva és összekapcsolva tartva</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ügynökmunkamenet</td>
<td class="px-6 py-4 border border-gray-200">Minden munkamenet első része az adatmodell és a szabályok újraleírásával telik</td>
<td class="px-6 py-4 border border-gray-200">Az ügynök MCP-n át húzza le a sémát, a szabályokat és a képernyőket, és ezekhez építi a kódot</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Tesztelés</td>
<td class="px-6 py-4 border border-gray-200">A megírt kódból visszafejtett tesztesetek</td>
<td class="px-6 py-4 border border-gray-200">A jóváhagyott folyamatokból és a szabálysértési ágakból átvett tesztesetek</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kiadás</td>
<td class="px-6 py-4 border border-gray-200">Go/no-go megérzés alapján</td>
<td class="px-6 py-4 border border-gray-200">Készenléti pontszám, osztályzat és rangsorolt megállapítások, a javításokat az ügynököknek átadva</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Változás és beilleszkedés</td>
<td class="px-6 py-4 border border-gray-200">Olvassa a kódot, kérdezze, aki még megmaradt</td>
<td class="px-6 py-4 border border-gray-200">Olvassa az összefoglalókat és folyamatokat, ellenőrizze a hatást a terven, újraellenőrzéssel maradjon szinkronban</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">A tervezési műtermékek útmutatójának két példája ezt kézzelfoghatóvá teszi:</p>

<div class="space-y-4">
<p><strong>Terv visszanyerése a kódból.</strong> A nyilvános OpenAPI Petstore-t, egy tervezési dokumentum nélküli Spring Boot API-t importálták a GitHubról (26 fájl). A Think4Ever 10 képernyőt, 10 üzleti folyamatot, 11 üzleti szabályt, 6 adatobjektumot, 4 szerepkört és 4 modult állított vissza. Az olyan szabályok, mint a &bdquo;A munkamenet-token a kiállítás után egy órával lejár&rdquo;, közérthető nyelven jöttek ki, készen arra, hogy az üzleti tulajdonos megerősítse vagy kijavítsa őket. A forrástárházon semmi nem változott.</p>

<p><strong>A kiadás bizonyítékhoz kötése.</strong> A Natter, egy Lovable-lel épített React üzenetküldő alkalmazás, késznek látszott. A készenléti felülvizsgálat 86 fájlt olvasott el hat percnél rövidebb idő alatt, és 57 pontot, D osztályzatot adott. A legfontosabb megállapítás a hiányzó szerveroldali jogosultságkezelés volt: az identitást a kliens adta meg, így bármely felhasználó bárkinek kiadhatta magát. A megállapítás a Megállapítások javítása (Fix findings) útján egy ügynökhöz került, nem az éles üzembe.</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="A Natter éles üzemi készenléti jelentése: 86 fájl, 57 pont, D osztályzat" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">A Natter éles üzemi készenléti jelentése: 86 fájl, 57 pont, D osztályzat.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Első lépések</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>Válassza ki a belépési pontot.</strong> Új termékhez induljon a szándékból, meglévőhöz pedig irányítsa a <em>Meglévő kód elemzése</em> funkciót egy tárházra és ágra.</li>
<li><strong>Nézze át és hagyja jóvá.</strong> Járja végig a követelményeket, folyamatokat és szabályokat az értük felelős emberekkel. Olvassa fel a szabályokat az üzleti tulajdonosnak; ezek azok a döntések, amelyek a leggyakrabban maradnak kimondatlanul.</li>
<li><strong>Csatlakoztassa az ügynökét.</strong> Adja hozzá egyszer a Think MCP-t a Claude Code-hoz, a Cursorhoz vagy a Codexhez, és kérje meg az ügynököt, hogy kód írása előtt húzza le a koncepciót, a sémát és a szabályokat.</li>
<li><strong>Kapuzza a kiadást.</strong> Futtassa a Production Hardeninget, küldje vissza a sikertelen ellenőrzéseket az ügynökének, és építse újra a követelménydokumentumokat, hogy a specifikációk megfeleljenek annak, ami élesedik.</li>
</ol>

<p class="mt-6">A teljes bemutató, képernyőképekkel minden fázishoz és szerepkörhöz, a <a href="/hu/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">tervezési műtermékek útmutatójában</a> található.</p>

<p class="mt-4 font-semibold text-gray-800">Az MI-ügynökök írják a kódot. Az Élő Terv koherensen és irányítva tartja.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Források</h2>
<p class="text-xs text-gray-400 mb-4">A gyártói oldalakat 2026. október 19-én ellenőriztük.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic, &bdquo;<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Connect Claude Code to tools via MCP</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor), &bdquo;<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic, &bdquo;<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How Claude remembers your project (CLAUDE.md and auto memory)</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor), &bdquo;<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rules</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph, &bdquo;<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pricing (Enterprise plan)</a>&rdquo; &mdash; <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph, &bdquo;<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph, &bdquo;<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph, &bdquo;<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition, &bdquo;<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (announcement, May 2025)</a>&rdquo; &mdash; <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Devin Docs, &bdquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Devin Docs, &bdquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever, &bdquo;<a href="/hu/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">A terv munkába állítása (tervezési műtermékek útmutatója)</a>&rdquo; &mdash; <a href="/hu/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>
