---
title: "Útmutató: Tervezés Thinkben, kódolás Codexben"
date: '2026-10-15'
description: "Ismerje meg, hogyan csatlakoztathatja az OpenAI Codexet a Think4Ever-hez MCP-n keresztül, és hogyan építheti meg a projektjét."
category: "Fejlesztés"
readTime: "5 perc olvasás"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Áttekintés</h2>
<p>Az alkalmazást a Think4Ever-ben tervezi meg, az üzleti szándéktól a jóváhagyott terven át a felületképernyőkig. Ezután az OpenAI Codex a számítógépén építi meg, a tervet MCP-n át a Think4Ever-ből olvasva. A Think4Ever marad a tervezési igazságforrás, miközben a Codex a saját OpenAI-előfizetésén írja és teszteli a kódot.</p>

<p class="mt-4">Ez az útmutató egy valós példát követ, az <strong>AppointFlow</strong>-t: egy időpontfoglaló rendszert, amely összeköti az ügyfeleket a szolgáltatókkal, külön irányítópultokkal az ügyfeleknek, a szolgáltatóknak és az adminisztrátoroknak. A következőket tárgyalja:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Az alkalmazás megtervezése szándékból és a terv jóváhagyása</li>
<li>Téma kiválasztása és a felületképernyők generálása</li>
<li>A Codex csatlakoztatása a Think4Ever-hez</li>
<li>Építési brief átadása a Codexnek és az elkészült alkalmazás ellenőrzése</li>
</ul>

<p class="mt-4">Ugyanez a megközelítés a Claude Code-dal is működik. Lásd: <a href="/hu/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Útmutató: Tervezés Thinkben, kódolás Claude-dal</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Mielőtt elkezdi</h2>
<p>A következőkre van szüksége:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Think4Ever-fiók</li>
<li>Telepített Codex, az OpenAI-fiókjával bejelentkezve</li>
<li>Node.js, hogy a Codex futtathassa az npx hidat, amely a Think4Ever-hez csatlakoztatja</li>
<li>Üres mappa a számítógépén az alkalmazás számára</li>
</ul>

<p class="mt-4">A hozzáférési tokeneket tartsa távol a képernyőképektől és a verziókezeléstől.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">1. lépés: Tervezze meg az alkalmazást a Think4Ever-ben</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Válassza a Design from intent lehetőséget.</strong> Hozzon létre egy projektet, és válassza a <strong>Design from intent &rarr; Design a system</strong> lehetőséget. Ez az út az üzleti eredményt átnézhető rendszertervvé alakítja, még mielőtt bármilyen kód megíródna.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="A Design from intent választása a Think4Everben" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Írja le az üzleti célt.</strong> Mondja el, mit kell elérnie az alkalmazásnak: a felhasználókat, a fő munkafolyamatokat, az üzleti korlátozásokat, a kívánt technológiai vermet, az integrációkat és a siker ismérveit. Csatoljon specifikációkat vagy látványterveket, ha fontosak. Ezután kattintson a <strong>Continue</strong> gombra.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="Az üzleti cél leírása" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Döntse el az első kérdéseket.</strong> A Think4Ever jelzi a leírásában található ellentmondásokat és nyitott választásokat, például a technológiai verem eltérését, az ORM-et, a fizetési modellt és az értesítési csatornákat. Mindegyiknél válassza ki a szándékolt lehetőséget, hogy a terv ne rejtett feltételezésekre épüljön, majd kattintson a <strong>Submit</strong> gombra.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="Az első döntések meghozatala" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Haladjon végig a Requirements Analysis köreiben.</strong> Minden kör konkrétabb kérdéseket tesz fel, például hogyan generálódnak a foglalási időpontok, hogyan működnek az előlegek, vagy foglalhatnak-e az ügyfelek vendégként. Válassza a megfelelő lehetőséget, adja meg a saját válaszát az <strong>Add new item</strong> gombbal, vagy jelölje be a <strong>Let AI decide</strong> lehetőséget csak akkor, ha a döntés valóban nem számít. Minden kör után kattintson a <strong>Submit Answers</strong> gombra.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="Requirements Analysis, 1. kör" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="Requirements Analysis, 2. kör" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>Hagyja jóvá a tervet.</strong> Nézze át az összeállított célokat, szerepköröket, szabályokat, munkafolyamatokat és műszaki döntéseket. Javítson mindent, ami hiányos vagy ellentmondásos, majd kattintson az <strong>Approve &amp; Build</strong> gombra. Ez az átadás a termékmeghatározásból a generált tervbe.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="A terv jóváhagyása" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Válasszon témát.</strong> Válassza ki a termékhez illő vizuális témát. Kattintson a <strong>Full Demo</strong> gombra egy téma megismeréséhez, majd a <strong>Select Theme</strong> gombra.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="Téma kiválasztása" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>Generálja a felületet.</strong> Indítsa el a felület építését, és várja meg a végét. A képernyők a befejezésükkor jelennek meg. Az AppointFlow 21 képernyőt kapott, amelyek az ügyfél-, szolgáltatói és admin-folyamatokat fedik le.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="A felhasználói felület képernyőinek generálása" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>Nézze át a képernyőket.</strong> Nyissa meg a <strong>UI Designs</strong> fület, és ellenőrizze a galériát és az interaktív <strong>Preview Designs</strong> látványtervet az összes fő folyamaton. A hiányzó képernyőket vagy termékdöntéseket a Think4Ever-ben javítsa, mielőtt elkezdené a kódolást.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="A felhasználói felület képernyőinek áttekintése" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">2. lépés: Csatlakoztassa a Codexet a Think4Ever-hez</h2>

<p>Egyszer kell csatlakoznia. Ezután a számítógépén minden Codex-munkamenet olvashatja a Think4Ever-terveit.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>A Think4Ever-projektjében nyissa meg az <strong>MCP &amp; Tools &rarr; Codex</strong> menüpontot.</li>
<li>Kattintson a <strong>Create token</strong> gombra, és azonnal másolja ki. Csak egyszer jelenik meg. A tokeneket később az <strong>API &rarr; Access Tokens</strong> alatt kezelheti vagy vonhatja vissza.</li>
<li>Másolja a generált konfigurációs blokkot a Codex konfigurációs fájljába, a <code>~/.codex/config.toml</code> fájlba. A Codex az mcp-remote hídon keresztül éri el a Think4Ever HTTP-szerverét. A blokk így néz ki, a saját szervercímével és tokenjével:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>[mcp_servers.think4ever]
command = "npx"
args = [
  "-y", "mcp-remote",
  "https://YOUR_THINK_CELL/mcp",
  "--header", "Authorization: Bearer tf_YOUR_TOKEN"
]</code></pre>
</div>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li>Mentse a fájlt, és indítsa újra a Codexet. A Think4Ever eszközök az új munkamenetben töltődnek be.</li>
<li>Ellenőrizze a kapcsolatot: kérje meg a Codexet, hogy sorolja fel a Think4Ever eszközeit, vagy nevezze meg az aktív projektjét.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="MCP and Tools – a Codex panel a Think4Everben" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Soha ne commitolja a tokent a tárházába.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">3. lépés: Adja át a Codexnek az építési briefet</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Válassza a Build with Codex lehetőséget.</strong> A UI Designs részben kattintson a <strong>Build UI</strong> gombra. A <strong>How do you want to build it?</strong> kérdésnél válassza a <strong>Codex</strong> lehetőséget. A Codex a számítógépén, az OpenAI-előfizetésével épít, így nem használ Think4Ever-krediteket.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="A Build with Codex választása a UI Designs lapon" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Másolja ki a briefet.</strong> A Codex panel összefoglalja az egyszeri csatlakozást (az <strong>Open the connection guide</strong> hivatkozással), és megmutat egy projektspecifikus építési briefet. Kattintson a <strong>Copy the brief</strong> gombra. A brief megnevezi a projektjét és a koncepcióját, és utasítja a Codexet, hogy kódírás előtt töltse be az aktív koncepciót, a műszaki követelményeket, minden koncepcióblokkot és minden felülettervet. Másolja ki újra, valahányszor projektet vált vagy újraépíti a koncepciót.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Az építési leírás másolása a Codex panelről" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Nyisson meg egy üres projektmappát.</strong> A Codexben hozzon létre vagy válasszon egy üres mappát, és nyissa meg projektgyökérként. A Codex ide írja az alkalmazást és a projektutasításait.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Üres projektmappa megnyitása a Codexben" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Illessze be a briefet, és küldje el.</strong> Indítson új feladatot, illessze be a teljes briefet, és küldje el. Hagyja, hogy a Codex betöltse a tervet a Think4Ever-ből, mielőtt bármilyen fájlt létrehozna. A brief azt is előírja a Codexnek, hogy találgatás helyett kérdezzen, ha a specifikáció nem egyértelmű, és hogy az építés késznek nyilvánítása előtt ellenőrizze a kódját a Think4Ever megerősítési ellenőrzőlistájával.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="A leírás beillesztése és elküldése a Codexnek" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">4. lépés: Építse meg és ellenőrizze az alkalmazást</h2>

<p>A Codex felépíti az alkalmazás vázát, telepíti a függőségeket, lefuttatja az ellenőrzéseit, és összeveti az eredményt a Think4Ever-tervvel. Csak akkor hagyja jóvá az egyes parancsokat, ha illenek a projektjéhez és a környezetéhez.</p>

<p class="mt-4">Ha elkészült, ellenőrizze, hogy:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>A technológiai verem megfelel a Think4Ever műszaki követelményeinek</li>
<li>A Think4Ever minden fontos képernyőjének van útvonala vagy alkalmazásállapota</li>
<li>A szerepköröket, jogosultságokat, validációt, hibaállapotokat és üzleti szabályokat a kód érvényesíti</li>
<li>Az elrendezés, az űrlapok, a navigáció és a reszponzív viselkedés megfelel a felülettervnek</li>
<li>A tesztek és az éles build sikeresek, és az alkalmazás tiszta checkoutból elindul</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">Hasznos folytató promptok</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>„Hasonlítsd össze a jelenlegi alkalmazást minden Think UI-tervvel, és sorold fel a megmaradt eltéréseket, mielőtt módosítod a kódot.”</em></li>
<li><em>„Futtasd le a teszteket és az éles buildet, javítsd a hibákat, majd foglald össze a parancsokat és az eredményeket.”</em></li>
<li><em>„Töltsd be újra a Think szerepkördefinícióit, és ellenőrizz minden útvonalat a hiányzó jogosultságérvényesítés szempontjából.”</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hibaelhárítás</h2>

<p class="mt-4"><strong>A Codex nem látja a Think4Ever eszközöket.</strong> A <code>config.toml</code> módosítása után indítsa újra a Codexet. Ha a híd nem indul el, ellenőrizze, hogy a Node.js és az npx telepítve van-e.</p>

<p class="mt-4"><strong>Hitelesítési hibák.</strong> Hozzon létre új tokent a Think4Ever-ben, cserélje le a régit a <code>config.toml</code> fájlban, és indítsa újra a Codexet. Vonjon vissza minden kiszivárgott tokent.</p>

<p class="mt-4"><strong>A Codex rossz tervet nyit meg.</strong> Másoljon ki friss építési briefet, és ellenőrizze a projekt- és koncepcióazonosítóit.</p>

<p class="mt-4"><strong>Az alkalmazás eltávolodik a tervtől.</strong> Kérje meg a Codexet, hogy további kódszerkesztés előtt töltse be újra a vonatkozó Think4Ever-képernyőket és üzleti szabályokat.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hivatkozások</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/hu/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Útmutató: Tervezés Thinkben, kódolás Claude-dal</a>, ugyanez a munkafolyamat a Claude Code-dal</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAI Codex MCP-dokumentáció</a></li>
</ul>
</section>

</div>
