---
title: 'Sådan gør du: Design i Think, kod i Claude'
date: '2026-10-07'
description: 'Lær, hvordan du forbinder Claude Code med Think4Ever, vælger arbejdsgang, bygger i skyen og holder design og kode synkroniseret.'
author: 'Sunil'
category: 'Udvikling'
readTime: '5 min læsning'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overblik</h2>
<p>Think4Ever rummer designet for dit projekt: koncepter, krav, flows, UI-skærmbilleder og opgaver. Claude Code skriver koden. Think MCP-serveren forbinder de to, så Claude Code læser dit design i Think og bygger op imod det.</p>

<p class="mt-4">Denne vejledning viser dig, hvordan du:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Forbinder et Claude Code-projekt til Think4Ever på cirka to minutter</li>
<li>Vælger hvordan og hvor koden skal bygges</li>
<li>Bygger, tester og kører appen på en offentlig Think4Ever-URL</li>
<li>Holder Think4Ever og din kode synkroniseret</li>
</ul>

<p class="mt-4">De samme trin fungerer med enhver kodningsagent, der understøtter MCP, såsom Cursor eller OpenAI Codex.</p>

<p class="mt-4"><strong>Hvem det er til.</strong> Hvis du arbejder alene på et lille projekt, kan Claude Code i sig selv være nok. Brug Think4Ever sammen med Claude Code, når flere udviklere deler et projekt, eller når du har brug for at se og styre forretningsflowsene bag det. Think4Ever bevarer den fælles "hjerne" for projektet, så teammedlemmer kan arbejde parallelt fra deres egne Claude Code-sessioner.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Sådan hænger delene sammen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Sådan hænger delene sammen</figcaption>
</figure>

<p>Claude Code læser designet fra dit Think4Ever-projekt og skriver kode direkte ind i dit Think4Ever-arbejdsområde, hvor appen kører.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Før du går i gang</h2>
<p>Du skal bruge:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>En Think4Ever-konto og et projekt, hvor konceptet er på plads (krav, flows og helst UI-skærmbilleder)</li>
<li>Claude Code installeret på Windows eller macOS</li>
<li>En tom mappe på din computer til dette projekt</li>
<li>Valgfrit: Git eller et andet versionsstyringssystem, hvis du vil have koden i dit eget repository</li>
</ul>

<p class="mt-4"><strong>Tip:</strong> Design UI-skærmbillederne i Think4Ever, før du begynder at kode. Demoappen sprang dette trin over, så Claude Code designede selv skærmbillederne. Når skærmbillederne er planlagt i Think4Ever først, bygges appen skærmbillede for skærmbillede op imod dem, og resultatet bliver langt bedre.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Trin 1: Forbind Claude Code til Think4Ever</h2>
<p>Du opretter forbindelsen én gang pr. projekt. Det tager cirka to minutter.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Opret en mappe til projektet på din computer, åbn en terminal, kør <code>cd</code> ind i den og start Claude Code.</li>
<li>Åbn dit projekt i Think4Ever, og vælg <strong>MCP & Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="Menuen MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Klik på <strong>Create token</strong> og kopiér tokenet med det samme. Det vises kun én gang. Du kan administrere eller tilbagekalde tokens senere under <strong>API → Access Tokens</strong>.</li>
<li>Kopiér kommandoen <strong>Add the server</strong> fra den samme side. Den ser således ud:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="Siden MCP Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>Indsæt kommandoen i din terminal, eller i Claude Code og lad den køre den. Claude Code bekræfter, at Think4Ever MCP-serveren er tilføjet og forbundet.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Opsætning af Claude Code i terminalen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Genstart Claude Code i den samme mappe. Værktøjer fra en ny MCP-server indlæses kun i en ny session. Du kan også køre <code>/mcp</code> for at bekræfte, at de er indlæst.</li>
<li>Kontrollér forbindelsen. Spørg Claude Code om noget i retning af <em>"Do you see my Think4Ever project?"</em> Den bør nævne dit projekt ved navn.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Kontrol af forbindelsen med Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">For at dele opsætningen med dit team tilbyder den samme side også <code>--scope user</code> (tilgængelig i alle projekter) samt en <code>.mcp.json</code>-fil, du kan committe til dit repository. Læg aldrig dit token i en fil, du committer. Lad den delte fil læse tokenet fra en miljøvariabel, og lad hver person oprette sit eget token.</p>

<p class="mt-4">Når forbindelsen er oprettet, kan Claude Code bruge Think MCP-værktøjerne til at læse og ændre dit projekt:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Område</th><th class="px-6 py-3 border border-gray-200">Hvad agenten kan gøre</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Projekter</td><td class="px-6 py-4 border border-gray-200">Vise liste over, hente, oprette og opdatere projekter</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Koncept</td><td class="px-6 py-4 border border-gray-200">Hente det aktive koncept, vise listen over teknologimuligheder</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Opgaver</td><td class="px-6 py-4 border border-gray-200">Vise opgaveliste, hente en opgave</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Filer</td><td class="px-6 py-4 border border-gray-200">Hente filtræet, søge i filer, søge i filindhold, finde og erstatte samt slette filer</td></tr>
</tbody>
</table>
</div>

<p>For at se alle værktøjer skal du åbne <strong>MCP & Tools → Tools & Test</strong> i dit Think4Ever-projekt og klikke på <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="Liste over MCP-værktøjer" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Trin 2: Vælg hvordan du vil bygge</h2>
<p>Spørg Claude Code, hvordan du kan udvikle dette projekt, for eksempel: <em>"Which development options do we have?"</em> Du behøver ikke sige lokalt eller sky. Think MCP-serveren fortæller allerede Claude Code om mulighederne, og den lister dem op for dig.</p>

<p class="mt-4">I hvert scenarie designer du i Think4Ever. Det, der ændrer sig, er hvem der bygger koden, og hvor den kører.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Scenarie</th>
<th class="px-6 py-3 border border-gray-200">Hvem bygger</th>
<th class="px-6 py-3 border border-gray-200">Hvor det kører</th>
<th class="px-6 py-3 border border-gray-200">AI-forbrug</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Design i Think4Ever, byg i Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever-agenter (Udvikler, Database, Sikkerhed, Testcases og andre) skriver koden ud fra dit design</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever Cloud</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever AI-credits</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Design i Think4Ever, byg lokalt med Claude Code</td>
<td class="px-6 py-4 border border-gray-200">Claude Code læser designet via MCP og bygger appen i din lokale mappe</td>
<td class="px-6 py-4 border border-gray-200">Din egen maskine. Du kører appserver, database og tjenester lokalt (for eksempel Node og MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Dit Claude Code-abonnement</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Design i Think4Ever, byg i Think4Ever Cloud via Claude Code (anbefalet)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code læser designet og skriver koden direkte ind i dit Think4Ever-arbejdsområde</td>
<td class="px-6 py-4 border border-gray-200">Think4Evers cloud-værktøjer: appserver, database, tjenester og en offentlig URL</td>
<td class="px-6 py-4 border border-gray-200">Dit Claude Code-abonnement</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code kan bruge sine egne navne for disse. I demoen kaldte den dem "Develop inside Think4Ever" (scenarie 1), "Develop locally with me" (scenarie 2) og "Hybrid" (scenarie 3).</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Udviklingsmuligheder i Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Anbefalet: scenarie 3.</strong> Claude Code udfører kodningen på dit eget abonnement, mens Think4Ever samler designet, den hostede app og databasen ét sted, som hele dit team deler.</p>

<p class="mt-4">Ved scenarie 3 spørger Claude Code derefter, <strong>hvordan koden skal bygges inde i Think4Ever</strong>. Vælg <strong>I write it into Think4Ever</strong>. Claude Code skriver så hver fil direkte ind i dit Think4Ever-arbejdsområde. De øvrige valg overdrager kodningen til Think4Ever-agenter, hvilket svarer til scenarie 1 og bruger Think4Ever AI-credits.</p>

<p class="mt-4">Hvis Claude Code alligevel begynder at skrive filer lokalt, så sig <em>"not locally"</em>. Den spørger så, om den lokale skabelon skal slettes, og skifter til at skrive ind i Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Valg af hvordan koden bygges" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Trin 3: Byg, test og kør appen</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Start udviklingen.</strong> Bed Claude Code om at begynde at bygge. Den skriver filer direkte ind i dit Think4Ever-projekt, og du kan se dem dukke op i projektets filoversigt, efterhånden som de skrives.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Følg med når filerne dukker op i Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Start tjenesten.</strong> Bed Claude Code om at starte tjenesten. Think4Ever hoster appen og giver dig en offentlig URL, som alle kan åbne. Del den URL med Claude Code.</li>
<li><strong>Lad Claude Code teste den.</strong> Claude Code åbner den offentlige URL i en browser, tjekker siderne og retter de fejl, den finder. Al fejlretning foregår i Claude Code.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code tester appen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Tilføj demodata.</strong> En ny app er tom. Bed Claude Code om <em>"also add demo data"</em>. I demoen tilføjede den et seed-script med demokunstnere og numre med coverbilleder.</li>
<li><strong>Lad også Think4Ever rette fejl.</strong> Think4Ever-agenten kan opdage problemer i den kode, Claude Code har leveret. Send dem til rettelse fra Think4Ever. Her arbejder to agenter på det samme projekt.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever og Claude Code samarbejder" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Gennemgå og iterér.</strong> Åbn den offentlige URL, tjek appen, og bed Claude Code om eventuelle ændringer i design eller funktioner.</li>
</ol>

<p class="mt-4"><strong>Styr, hvor grundigt Claude Code tænker.</strong> I Claude Code kan du indstille indsatsniveauet (for eksempel high, medium eller max). Højere indsats betyder længere ræsonnement ved hvert trin og et højere tokenforbrug.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tips og fejlfinding</h2>

<p class="mt-4"><strong>Claude Code bygger lokalt, selvom jeg bad den bygge i Think4Ever.</strong> Claude Code følger ikke altid instruktioner til punkt og prikke. Den kan finde på at bygge og teste på din maskine først og derefter skubbe til Think4Ever. Hvis du ikke ønsker det, så sig klart fra start: <em>"Do not run anything locally. Build and run only inside Think4Ever."</em> Mind den om det, hvis den afviger.</p>

<p class="mt-4"><strong>To agenter overskriver hinandens kode.</strong> Lad ikke Claude Code og Think4Ever-agenten ændre de samme filer samtidig. Vent på, at den ene er færdig, eller stop den ene, før den anden går i gang.</p>

<p class="mt-4"><strong>Appen i Think4Ever viser ikke mine seneste ændringer.</strong> Claude Code er muligvis stadig i gang med at udrulle, eller har bygget lokalt uden at skubbe koden endnu. Vent på, at udrulningen er færdig, og kør derefter appen igen i Think4Ever.</p>

<p class="mt-4"><strong>Links peger på en lokal database efter flytning af koden.</strong> Kode, der oprindeligt er skrevet til din maskine (databaselinks, forbindelsesstrenge), skal opdateres, før den kører i Think4Ever. Bed Claude Code om at tilpasse dem til Think4Ever-miljøet.</p>

<p class="mt-4"><strong>Think4Evers koncept er forældet efter kodningen.</strong> Bed Think4Ever om at starte en ny scanning af koden. Så opdateres projektets struktur og koncepter, så de matcher.</p>

<p class="mt-4"><strong>Versionsstyring.</strong> Du har to valg: behold koden lokalt og forbind Git eller SVN fra din maskine, eller brug Think4Evers versionsstyring. Vælg den løsning, der passer bedst til dit team.</p>

<p class="mt-4"><strong>Teamarbejde.</strong> Giv teammedlemmer adgang til Think4Ever-projektet. Hver person forbinder sin egen Claude Code-session (Trin 1) og arbejder parallelt uden at ødelægge hinandens arbejde.</p>

<p class="mt-4"><strong>Andre kodningsagenter.</strong> Cursor, OpenAI Codex og andre agenter, der understøtter MCP, forbinder på samme måde og får adgang til de samme Think MCP-værktøjer.</p>
</section>

</div>
