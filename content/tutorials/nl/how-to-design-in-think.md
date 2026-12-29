---
title: 'Handleiding: ontwerpen in Think, coderen in Claude'
date: '2026-10-07'
description: 'Leer stap voor stap hoe u Claude Code via MCP verbindt met Think4Ever om uw project vanuit een levende blueprint te bouwen en draaien.'
author: 'Sunil'
category: 'Ontwikkeling'
readTime: '5 min leestijd'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overzicht</h2>
<p>Think4Ever beheert het ontwerp van uw project: concepten, vereisten, stromen, UI-schermen en taken. Claude Code schrijft de code. De Think MCP-server verbindt beide, zodat Claude Code uw Think-ontwerp leest en daarop voortbouwt.</p>

<p class="mt-4">In deze handleiding leert u hoe u:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Een Claude Code-project in ongeveer twee minuten verbindt met Think4Ever</li>
<li>Kiest hoe en waar de code wordt gebouwd</li>
<li>De app bouwt, test en draait op een openbare Think4Ever-URL</li>
<li>Think4Ever en uw code synchroon houdt</li>
</ul>

<p class="mt-4">Dezelfde stappen werken met elke coding-agent die MCP ondersteunt, zoals Cursor of OpenAI Codex.</p>

<p class="mt-4"><strong>Voor wie het bedoeld is.</strong> Werkt u alleen aan een klein project, dan volstaat Claude Code op zichzelf wellicht. Gebruik Think4Ever samen met Claude Code wanneer meerdere ontwikkelaars aan één project werken, of wanneer u zicht en controle nodig hebt op de onderliggende bedrijfsstromen. Think4Ever bewaart het gedeelde "brein" van het project, zodat teamleden parallel vanuit hun eigen Claude Code-sessies kunnen werken.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Hoe de onderdelen met elkaar verbinden" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Hoe de onderdelen met elkaar verbinden</figcaption>
</figure>

<p>Claude Code leest het ontwerp uit uw Think4Ever-project en schrijft de code naar de Think4Ever-werkruimte, waar de app draait.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Voordat u begint</h2>
<p>U hebt nodig:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Een Think4Ever-account en een project waarvan het concept klaarstaat (vereisten, stromen en bij voorkeur UI-schermen)</li>
<li>Claude Code geïnstalleerd op Windows of macOS</li>
<li>Een lege map op uw computer voor dit project</li>
<li>Optioneel: Git of een ander versiebeheersysteem als u de code in uw eigen repository wilt opslaan</li>
</ul>

<p class="mt-4"><strong>Tip:</strong> ontwerp de UI-schermen in Think4Ever voordat u begint met coderen. De demo-app sloeg deze stap over, waardoor Claude Code de schermen zelf ontwierp. Wanneer de schermen vooraf in Think4Ever zijn uitgetekend, wordt de app scherm voor scherm daarop gebouwd en is het resultaat merkbaar beter.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Stap 1: Verbind Claude Code met Think4Ever</h2>
<p>U verbindt eenmalig per project. Het kost ongeveer twee minuten.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Maak een map voor het project aan op uw computer, open een terminal, navigeer met <code>cd</code> naar die map en start Claude Code.</li>
<li>Open in Think4Ever uw project en kies <strong>MCP & Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="Menu MCP en Tools" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Klik op <strong>Create token</strong> en kopieer het token direct. Het wordt slechts eenmaal getoond. U kunt tokens later beheren of intrekken onder <strong>API → Access Tokens</strong>.</li>
<li>Kopieer de opdracht <strong>Add the server</strong> van dezelfde pagina. Deze ziet er zo uit:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="MCP Claude Code-pagina" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>Plak de opdracht in uw terminal of in Claude Code en laat deze uitvoeren. Claude Code bevestigt dat de Think4Ever MCP-server is toegevoegd en verbonden.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Installatie van Claude Code in de terminal" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Herstart Claude Code in dezelfde map. Tools van een nieuwe MCP-server laden alleen in een nieuwe sessie. U kunt ook <code>/mcp</code> uitvoeren om te controleren of ze zijn geladen.</li>
<li>Controleer de verbinding. Vraag Claude Code bijvoorbeeld: <em>"Do you see my Think4Ever project?"</em> Het zou de naam van uw project moeten noemen.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Verbinding controleren met Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Om de configuratie met uw team te delen biedt dezelfde pagina ook <code>--scope user</code> (beschikbaar in elk project) en een <code>.mcp.json</code>-bestand dat u naar de repo kunt committen. Zet je token nooit in een bestand dat je commit. Laat het gedeelde bestand het token uit een omgevingsvariabele lezen en laat iedereen een eigen token aanmaken.</p>

<p class="mt-4">Eenmaal verbonden kan Claude Code de Think MCP-tools gebruiken om uw project te lezen en aan te passen:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Domein</th><th class="px-6 py-3 border border-gray-200">Wat de agent kan doen</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Projecten</td><td class="px-6 py-4 border border-gray-200">Projecten opsommen, ophalen, aanmaken en bijwerken</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Concept</td><td class="px-6 py-4 border border-gray-200">Het actieve concept ophalen, technologieopties opsommen</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Taken</td><td class="px-6 py-4 border border-gray-200">Taken opsommen, een taak ophalen</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Bestanden</td><td class="px-6 py-4 border border-gray-200">Bestandsstructuur ophalen, bestanden zoeken, binnen bestanden zoeken, zoeken en vervangen, bestanden verwijderen</td></tr>
</tbody>
</table>
</div>

<p>Om elke tool te zien opent u <strong>MCP & Tools → Tools & Test</strong> in uw Think4Ever-project en klikt u op <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="Lijst met MCP-tools" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Stap 2: Kies hoe u wilt bouwen</h2>
<p>Vraag Claude Code hoe u dit project kunt ontwikkelen, bijvoorbeeld: <em>"Which development options do we have?"</em> U hoeft niet lokaal of cloud te noemen. De Think MCP-server informeert Claude Code automatisch over de opties en geeft ze voor u weer.</p>

<p class="mt-4">In elk scenario ontwerpt u in Think4Ever. Wat verschilt is wie de code bouwt en waar deze draait.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Scenario</th>
<th class="px-6 py-3 border border-gray-200">Wie bouwt</th>
<th class="px-6 py-3 border border-gray-200">Waar het draait</th>
<th class="px-6 py-3 border border-gray-200">AI-verbruik</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Ontwerpen in Think4Ever, bouwen in Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever-agents (Developer, Database, Security, Test Cases en meer) schrijven de code vanuit uw ontwerp</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever-cloud</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever AI-credits</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Ontwerpen in Think4Ever, lokaal bouwen met Claude Code</td>
<td class="px-6 py-4 border border-gray-200">Claude Code leest het ontwerp via MCP en bouwt de app in uw lokale map</td>
<td class="px-6 py-4 border border-gray-200">Uw eigen machine. U draait applicatieserver, database en services lokaal (bijvoorbeeld Node en MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Uw Claude Code-abonnement</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Ontwerpen in Think4Ever, bouwen in Think4Ever-cloud via Claude Code (aanbevolen)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code leest het ontwerp en schrijft de code rechtstreeks naar uw Think4Ever-werkruimte</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever-cloudtools: applicatieserver, database, services en een openbare URL</td>
<td class="px-6 py-4 border border-gray-200">Uw Claude Code-abonnement</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code kan hier eigen namen voor gebruiken. In de demo noemde het deze "Develop inside Think4Ever" (scenario 1), "Develop locally with me" (scenario 2) en "Hybrid" (scenario 3).</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Ontwikkelopties in Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Aanbevolen: scenario 3.</strong> Claude Code verzorgt de code op uw eigen abonnement, en Think4Ever houdt het ontwerp, de gehoste app en de database op één plek die uw team deelt.</p>

<p class="mt-4">Bij scenario 3 vraagt Claude Code vervolgens <strong>hoe de code binnen Think4Ever moet worden gebouwd</strong>. Kies <strong>I write it into Think4Ever</strong>. Claude Code schrijft elk bestand daarna rechtstreeks naar uw Think4Ever-werkruimte. De overige keuzes dragen het coderen over aan Think4Ever-agents, wat scenario 1 is en Think4Ever AI-credits verbruikt.</p>

<p class="mt-4">Begint Claude Code toch lokaal bestanden te schrijven, zeg dan <em>"not locally"</em>. Het vraagt of de lokale opzet verwijderd mag worden en schakelt over naar schrijven in Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Kiezen hoe code wordt gebouwd" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Stap 3: Bouw, test en draai de app</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Start de ontwikkeling.</strong> Geef Claude Code opdracht te beginnen met bouwen. Het schrijft bestanden naar uw Think4Ever-project en u ziet ze verschijnen in de bestandsverkenner van het project zodra ze worden aangemaakt.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Bestanden bekijken terwijl ze in Think4Ever verschijnen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Start de service.</strong> Geef Claude Code opdracht de service te starten. Think4Ever host de app en geeft u een openbare URL die iedereen kan openen. Deel die URL met Claude Code.</li>
<li><strong>Laat Claude Code testen.</strong> Claude Code opent de openbare URL in een browser, controleert de pagina's en lost eventuele bugs op. Al het debuggen gebeurt in Claude Code.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code test de app" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Voeg demogegevens toe.</strong> Een nieuwe app is leeg. Vraag Claude Code om <em>"also add demo data"</em>. In de demo voegde het een seed-script toe met demo-artiesten en nummers met albumhoezen.</li>
<li><strong>Laat Think4Ever ook problemen oplossen.</strong> De Think4Ever-agent kan knelpunten signaleren in de code die Claude Code heeft ingediend. Dien ze vanuit Think4Ever in voor herstel. Hier werken twee agents aan hetzelfde project.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever en Claude Code werken samen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Beoordeel en itereer.</strong> Open de openbare URL, controleer de app en vraag Claude Code om eventuele aanpassingen aan ontwerp of functies.</li>
</ol>

<p class="mt-4"><strong>Bepaal hoe diep Claude Code nadenkt.</strong> In Claude Code kunt u het inspanningsniveau instellen (bijvoorbeeld high, medium of max). Een hoger niveau betekent langere redeneringen per stap en meer tokenverbruik.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tips en probleemoplossing</h2>

<p class="mt-4"><strong>Claude Code bouwt lokaal terwijl ik aangaf in Think4Ever te bouwen.</strong> Claude Code volgt instructies niet altijd strikt. Het kan eerst op uw machine bouwen en testen en daarna pushen naar Think4Ever. Wilt u dat niet, zeg dan vooraf duidelijk: <em>"Do not run anything locally. Build and run only inside Think4Ever."</em> Herinner het daaraan als het afwijkt.</p>

<p class="mt-4"><strong>Twee agents overschrijven elkaars code.</strong> Laat Claude Code en de Think4Ever-agent niet gelijktijdig dezelfde bestanden aanpassen. Wacht tot de ene klaar is of stop de ene voordat de andere start.</p>

<p class="mt-4"><strong>De app in Think4Ever toont mijn laatste wijzigingen niet.</strong> Claude Code is mogelijk nog aan het uitrollen, of heeft lokaal gebouwd en nog niet gepusht. Wacht tot de deployment klaar is en start de app daarna opnieuw in Think4Ever.</p>

<p class="mt-4"><strong>Koppelingen wijzen na verplaatsing van de code naar een lokale database.</strong> Code die eerst voor uw machine is geschreven (databaselinks, connection strings) moet worden bijgewerkt voordat deze in Think4Ever draait. Vraag Claude Code om deze voor de Think4Ever-omgeving aan te passen.</p>

<p class="mt-4"><strong>Het concept van Think4Ever loopt achter na het coderen.</strong> Vraag Think4Ever om een nieuwe scan van de code uit te voeren. De projectstructuur en concepten worden dan bijgewerkt zodat alles weer klopt.</p>

<p class="mt-4"><strong>Versiebeheer.</strong> U hebt twee keuzes: de code lokaal houden en Git of SVN vanaf uw machine koppelen, of het versiebeheer van Think4Ever gebruiken. Kies wat bij uw team past.</p>

<p class="mt-4"><strong>Samenwerken als team.</strong> Geef teamgenoten toegang tot het Think4Ever-project. Ieder verbindt zijn eigen Claude Code-sessie (Stap 1) en werkt parallel zonder elkaars werk te verstoren.</p>

<p class="mt-4"><strong>Andere coding-agents.</strong> Cursor, OpenAI Codex en andere agents met MCP-ondersteuning verbinden op dezelfde manier en krijgen dezelfde Think MCP-tools.</p>
</section>

</div>
