---
title: "Context is geen doel: De levende blueprint als system of record voor AI-software"
seoTitle: "Context is geen doel: Levende blueprint voor AI-software"
description: "Hoe een levende, goedgekeurde blueprint AI coding-agents aanvult en verschilt van codezoekmachines en wiki's: levende documentatie voor AI-software."
date: "20 oktober 2026"
readTime: "8 min leestijd"
category: "Architectuur"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Context is geen doel: De levende blueprint als system of record voor AI-software</h2>
<p class="text-lg font-medium text-gray-700 mb-6">Hoe een levende, goedgekeurde blueprint AI coding-agents aanvult en waarom het een andere categorie vormt dan codezoekmachines en automatisch gegenereerde repository-wiki's. Zie het als levende documentatie voor met AI gebouwde software</p>

<p>AI maakte code goedkoop. Het maakte code nog niet juist.</p>

<p class="mt-4">Een ontwikkelaar kan Claude Code of Cursor nu vragen om een kortingsfunctie op het bestelscherm en in één sessie een werkend endpoint, UI en tests ontvangen. De uitdaging is verschoven. De vraag is niet langer &ldquo;kunnen we dit schrijven?&rdquo; maar &ldquo;is dit wat we hebben afgesproken te bouwen, past het in de rest van het systeem en kunnen we aantonen dat het veilig live kan?&rdquo; Coding-agents werken vanuit wat er in hun sessie staat. Teamleden zien elk hun eigen deel van het systeem. Geen van beiden beschikt over een gedeeld, goedgekeurd dossier van hoe het systeem moet werken.</p>

<p class="mt-4">Dat dossier is wat Think4Ever de <strong>Levende Blueprint</strong> noemt. Dit artikel legt uit wat erin staat, wat elke rol in een leveringsteam ermee doet, hoe het aansluit op de coding-agents die teams al gebruiken en waarin het verschilt van code-intelligencetools zoals Sourcegraph en DeepWiki.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Wat de Levende Blueprint is</h2>
<p>Elk Think4Ever-project levert dezelfde set verbonden, beoordeelbare artefacten op, ongeacht of u start vanuit een zin aan bedrijfsdoel (<strong>Design from intent</strong>) of vanuit een bestaande repository (<strong>Analyze existing code</strong>). Het gaat om dertien artefacten in vijf families:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Familie</th>
<th class="px-6 py-3 border border-gray-200">Artefacten</th>
<th class="px-6 py-3 border border-gray-200">De vraag die het beantwoordt</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Doel</td>
<td class="px-6 py-4 border border-gray-200">Vereisten, Conceptkaart, Functionele architectuur</td>
<td class="px-6 py-4 border border-gray-200">Wat bouwen we en voor wie?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Gedrag</td>
<td class="px-6 py-4 border border-gray-200">Bedrijfsstromen, Bedrijfsregels, Rollen en machtigingen</td>
<td class="px-6 py-4 border border-gray-200">Hoe moet het werken en wat moet altijd kloppen?</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Structuur</td>
<td class="px-6 py-4 border border-gray-200">Gegevensobjecten, Integratiekaarten en API's, Technische architectuur en diagrammen</td>
<td class="px-6 py-4 border border-gray-200">Waaruit bestaat het en waar gaan gegevens naartoe?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ervaring</td>
<td class="px-6 py-4 border border-gray-200">UI-ontwerpen</td>
<td class="px-6 py-4 border border-gray-200">Wat krijgen mensen te zien?</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Oplevering en borging</td>
<td class="px-6 py-4 border border-gray-200">Vereistendocumenten, Roadmap en bouwplan, Productiegereedheidsrapport</td>
<td class="px-6 py-4 border border-gray-200">Wat leveren we op, in welke volgorde en is het klaar?</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Drie eigenschappen maken het meer dan documentatie:</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>Het wordt goedgekeurd, niet alleen gegenereerd.</strong> Vereisten worden door ThinkBrain opgesteld vanuit uw doel en antwoorden, maar door mensen beoordeeld, bijgeschaafd en goedgekeurd. Bedrijfsregels worden zowel in gewone taal als in een korte expressie vastgelegd, met type, ernst en gedrag bij overtreding. Zo draagt een regel als &ldquo;Gebruikersnaam is de unieke bedrijfssleutel&rdquo; de expressie <code>!exists(user, user.username)</code>, verwijst naar registratie- en profielstromen en schrijft een 400-afwijzing voor bij schending. Dat kan een bedrijfseigenaar ondertekenen en een tester direct uitvoeren.</li>
<li><strong>Het is verbonden.</strong> Conceptblokken koppelen direct aan schermen, stromen, gegevensobjecten en regels. Past u een blok aan, dan ziet u welke stromen, regels en objecten geraakt worden voordat er één regel code wordt geschreven.</li>
<li><strong>Het leeft in beide richtingen.</strong> Starten vanuit code herstelt de blueprint voor systemen die er nooit een hadden. Starten vanuit doel maakt de blueprint vóórdat de code bestaat. In beide gevallen brengt een nieuwe scan na externe wijzigingen de blueprint weer synchroon, en genereert één druk op Rebuild actuele vereistendocumenten.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="Concept Ready-samenvatting: één alinea bedrijfsdoel leverde 75 blueprint-items op voor een AI-pensioenplanner" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Concept Ready-samenvatting: één alinea bedrijfsdoel leverde 75 blueprint-items op voor een AI-pensioenplanner.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Eén blueprint, zes rollen</h2>
<p>Dezelfde artefacten dienen heel verschillende rollen. Wat verschilt is de eerste klik.</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Ontwikkelaars: &ldquo;Stop met het herhaaldelijk uitleggen van uw product aan elke agent.&rdquo;</h3>
<p>De frustratie van de ontwikkelaar zit in de eerste twintig minuten van elke agentsessie: het datamodel, de regels en de schermen opnieuw uitleggen, om vervolgens de agent te betrappen op zelfverzonnen schema's of verbroken aanroepen. Met de blueprint over MCP haalt de agent het concept, de gegevensobjecten, de regels en de geplande UI op in plaats van te gokken. Bij een overgenomen repository leest de ontwikkelaar eerst de bloksamenvattingen en stromen.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Opent als eerste:</strong> Conceptkaart en samenvattingen, Gegevensobjecten, Bedrijfsregels, UI-ontwerpen. <strong>Resultaat:</strong> minder herhaalprompts en herstelwerk, agents die geen schema's verzinnen en sneller inwerken in de eigen editor.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Architecten en tech leads: &ldquo;Uw architectuur, afgedwongen bij elke agent.&rdquo;</h3>
<p>Wanneer tien agents parallel code schrijven, verschuift de architectuur sessie voor sessie, en diagrammen uit de startfase zijn in de volgende sprint verouderd. De blueprint maakt het ERD, API-contracten, de integratiekaart en benoemde regels de vaste bron van waarheid voor elke agent. Impact wordt in de blueprint getoetst vóór goedkeuring, en production hardening draait vóór elke release.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Opent als eerste:</strong> Technische architectuur, Gegevensobjecten, Integratiekaarten, Conceptkaart. <strong>Resultaat:</strong> architectuur die wordt afgedwongen in plaats van alleen gedocumenteerd, en veiligere refactoring en modernisering.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Product- en bedrijfsmanagers: &ldquo;Keur het doel goed. Weet dat het gebouwd is.&rdquo;</h3>
<p>Vereisten drijven uiteen tussen presentaties, tickets en code, zonder directe controle of wat live gaat overeenkomt met wat is afgesproken. Managers werken in gewone taal: doelen, stromen met succes- en foutpaden, regels met ernstgradaties en een klikbaar UI-voorbeeld. Zij keuren het bouwplan per fase goed en elke regel is herleidbaar naar de code.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Opent als eerste:</strong> Vereisten, Bedrijfsstromen, Bedrijfsregels, UI-ontwerpen. <strong>Resultaat:</strong> wat wordt uitgerold klopt met de afspraken, met minder late verrassingen.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA, beveiliging, risico en compliance: &ldquo;Beoordeel het systeem, niet alleen de diff.&rdquo;</h3>
<p>Reviewers moeten steeds vaker akkoord geven op ongedocumenteerde AI-code. De blueprint biedt hen bedrijfsstromen waarvan de foutpaden kant-en-klare testschema's zijn, regels met verwacht gedrag bij overtreding, een machtigingenmatrix per rol, gegevensstroom- en beveiligingsdiagrammen en een productiegereedheidsrapport op ernst gerangschikt.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Opent als eerste:</strong> Bedrijfsstromen, Bedrijfsregels, Rollen en machtigingen, Readiness-rapport. <strong>Resultaat:</strong> aantoonbaar bewijs voor review en audit, en zicht op code die zij niet zelf schreven.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Directie &amp; bedrijfsleiders: &ldquo;Schaal AI-ontwikkeling zonder regieverlies.&rdquo;</h3>
<p>CIO's, CTO's en CFO's financieren AI-tools en externe ontwikkeling zonder scherp zicht op coherentie en veiligheid, terwijl kennis blijft hangen bij leveranciers of in chatgeschiedenis. De blueprint vormt één beheerd dossier over teams, leveranciers en agents heen. Bestuurders bekijken readiness-score en cijfer per releasekandidaat, lezen de Concept Summary en sturen op roadmapfasen vóór het budget.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Opent als eerste:</strong> Productiegereedheidsrapport, Vereistendocumenten, Roadmapfasen. <strong>Resultaat:</strong> rendement op AI-investering met controle, en kennis die in het bedrijf blijft.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Advies- en leveringspartners: &ldquo;Begrijpen, vastleggen, bouwen, beheren.&rdquo;</h3>
<p>Partners doen de verkenning vaak bij elke opdracht opnieuw en verliezen context tussen advies en levering. Met de blueprint brengen zij het bestaande systeem van de klant al in week één in kaart, bepalen de scope op de blueprint en dragen code samen met blueprint en herbouwde specificaties over.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Opent als eerste:</strong> Functionele architectuur, Vereistendocumenten, Bouwplan. <strong>Resultaat:</strong> een herhaalbare werkwijze verkocht als resultaat, met blijvende kennisoverdracht naar de klant.</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">Eén wijziging, elke rol direct aangehaakt</h3>
<p class="text-sm leading-relaxed text-gray-700">Alle rollen komen samen op één enkele aanpassing. Een sales-operationsmanager keurt een regel goed: elke bestelling met meer dan 15% korting vereist goedkeuring van een verkoopmanager en die goedkeuring wordt vastgelegd. Weken later vraagt een ontwikkelaar aan Claude Code om staffelkorting toe te voegen op partnerorders via de API; de agent leest de regel via Think MCP. Zijn voorstel past tot 25% automatisch toe op het API-pad, waarop Think4Ever het conflict meldt en de impact toont op de prijs-API, het orderscherm, goedkeuringsmeldingen en tests. De architect bekijkt de impact, corrigeert en keurt goed. Directie en beveiliging zien het besluit in het dossier en hardening draait vóór uitrol. Niets hoeft opnieuw uitgelegd te worden en niets gaat ongekeurd live.</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hoe de blueprint Claude Code en Cursor aanvult</h2>
<p>Think4Ever probeert de coding-agent niet te vervangen. Claude Code beantwoordt &ldquo;hoe schrijf ik deze code?&rdquo; Think4Ever beantwoordt &ldquo;wat moet dit systeem zijn?&rdquo; Beide koppelen via het Model Context Protocol, de open standaard die zowel <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a> als <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> gebruiken voor externe tools en databronnen [<a href="#source-1" aria-label="1 – Anthropic: Connect Claude Code to tools via MCP" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor): Model Context Protocol (MCP)" class="text-blue-600 hover:underline">2</a>].</p>

<p class="mt-4"><strong>De techniek.</strong> U verbindt uw agent eenmalig via <em>MCP &amp; Tools</em> met het project. Think MCP serveert de blueprint vervolgens aan elke MCP-client: Claude Code, Cursor, Codex, Windsurf en anderen. De agent leest concepten, stromen, regels, objecten en schermen als gestructureerde data. Externe agents draaien op uw eigen abonnement en verbruiken geen Think4Ever-credits.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCP levert de blueprint aan elke MCP-client" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCP levert de blueprint aan elke MCP-client.</figcaption>
</figure>

<p><strong>Wat er in de praktijk verandert.</strong> In een gedocumenteerde Claude Code-sessie vroeg de ontwikkelaar de agent lokaal de UI te bouwen. De agent hoefde niets zelf te bedenken: hij haalde 21 voltooide schermen als gestructureerde data op, compleet met paginamarkup, globale stylesheet en geschreven ontwerpcontract, en had binnen korte tijd een navigeerbare app op localhost. Toen vervolgens om de servermethoden werd gevraagd, haalde de agent een ERD met 23 entiteiten en alle benoemde bedrijfsregels op zonder enige extra uitleg. Een ingekorte, gesimuleerde versie van deze sessie staat in <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">Eén specificatie, elke agent: het agentic ecosysteem verbinden via Think4Ever en MCP</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">Waar elke tool het sterkst in is</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Onderwerp</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Levende Blueprint</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Code schrijven, refactoren en testen</td>
<td class="px-6 py-4 border border-gray-200">Primair</td>
<td class="px-6 py-4 border border-gray-200">Levert de specificatie om tegen te bouwen</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Geheugen van het product</td>
<td class="px-6 py-4 border border-gray-200">Elke sessie een verse context, plus zelfgeschreven instructiebestanden: <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a> voor Claude Code, <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> voor Cursor [<a href="#source-3" aria-label="3 – Anthropic: How Claude remembers your project (CLAUDE.md and auto memory)" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor): Rules" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">Een blijvend, beoordeeld model gedeeld door elke agent en persoon</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Wie het kan lezen en aanpassen</td>
<td class="px-6 py-4 border border-gray-200">Ontwikkelaars</td>
<td class="px-6 py-4 border border-gray-200">Ontwikkelaars, architecten, managers, QA, security, directie, partners</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Bedrijfsregels en acceptatiecriteria</td>
<td class="px-6 py-4 border border-gray-200">Wat er toevallig in de prompt of code staat</td>
<td class="px-6 py-4 border border-gray-200">Benoemde, goedgekeurde regels met ernst en overtredingsgedrag</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Het werk plannen</td>
<td class="px-6 py-4 border border-gray-200">Agent plant per losse taak</td>
<td class="px-6 py-4 border border-gray-200">Een bouwplan per roadmapfase met pagina's, API's, data, agent en doelscherm; niets draait zonder akkoord</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Releasegereedheid</td>
<td class="px-6 py-4 border border-gray-200">Tests die de agent zelf schrijft</td>
<td class="px-6 py-4 border border-gray-200">39 controles over 9 pijlers, score A t/m E, met bevindingen via MCP terug naar uw agent</td>
</tr>
</tbody>
</table>
</div>

<p>De cirkel werkt in beide richtingen. Hardening-bevindingen gaan naar Claude Code of Cursor via <em>Fix findings</em>. Code die buiten Think4Ever verandert wordt opnieuw gescand zodat de blueprint actueel blijft. Teams behouden hun favoriete editor, agent en model; de blueprint blijft de constante factor.</p>

<p class="mt-4"><strong>Praktische tip uit de handleiding:</strong> bouw scherm voor scherm tegen de geplande UI. Teams die UI-ontwerp overslaan laten de codeertool zelf schermen verzinnen, en dat zie je terug.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hoe dit verschilt van codezoekmachines en repository-wiki's</h2>
<p>Sourcegraph en DeepWiki zijn sterke producten en beantwoorden echte vragen. Het is wel waardevol om scherp aan te geven welke vragen dat zijn.</p>

<p class="mt-4"><strong>Sourcegraph</strong> is een enterprise-platform voor codezoeken en code-intelligentie. Het <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Enterprise-plan</a> biedt &ldquo;zoeken en navigeren door uw volledige codebase,&rdquo; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a> (&ldquo;een agentische codezoektool die natuurlijke taalvragen over uw codebase begrijpt&rdquo;), <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a> voor &ldquo;grootschalige codewijzigingen over veel repositories,&rdquo; en een <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP-server</a> die agents als <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>, Codex en <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> koppelt aan codezoekacties, vanaf $16K per jaar [<a href="#source-5" aria-label="5 – Sourcegraph: Pricing (Enterprise plan)" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph: Sourcegraph MCP Server" class="text-blue-600 hover:underline">8</a>]. Is de vraag &ldquo;waar wordt deze functie aangeroepen over 4.000 repositories?&rdquo;, dan is Sourcegraph daarvoor gebouwd.</p>

<p class="mt-4"><strong>DeepWiki</strong>, van Cognition (het team achter Devin), werd <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">gelanceerd in mei 2025</a> om &ldquo;elke openbare GitHub-repo gratis om te zetten in actuele documentatie waarmee u kunt chatten&rdquo; [<a href="#source-9" aria-label="9 – Cognition: DeepWiki (announcement, May 2025)" class="text-blue-600 hover:underline">9</a>]. Volgens <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Devin-documentatie</a> genereert het &ldquo;automatisch architectuurdiagrammen, documentatie en links naar broncode&rdquo; [<a href="#source-10" aria-label="10 – Devin Docs: DeepWiki" class="text-blue-600 hover:underline">10</a>]. De <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP-server</a> biedt drie tools (<code>read_wiki_structure</code>, <code>read_wiki_contents</code> en <code>ask_question</code>) en is gratis voor openbare repositories; privé-repositories verlopen via een Devin-account [<a href="#source-11" aria-label="11 – Devin Docs: DeepWiki MCP" class="text-blue-600 hover:underline">11</a>]. Wilt u een onbekende repo snel begrijpen, dan is DeepWiki moeilijk te verslaan.</p>

<p class="mt-6">Beide zijn <strong>context-engines</strong>. Zij lezen bestaande code en halen daar antwoorden uit op. De Levende Blueprint is een <strong>system of record voor doel</strong>. Het verschil blijkt op vijf punten:</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>Beschrijvend versus normatief.</strong> Een context-engine vertelt wat de code doet. De blueprint zegt ook wat het systeem hoort te doen volgens de eindverantwoordelijken. Als de code partnerkortingen automatisch goedkeurt tot 25% terwijl de goedgekeurde regel ze aftopt op 15% zonder managerakkoord, rapporteert een context-engine keurig 25%. De blueprint signaleert het conflict.</li>
<li><strong>Afgeleid versus beheerd eigendom.</strong> Een vanuit code gegenereerde wiki verdwijnt zodra code ontbreekt en kan geen besluit bewaren dat nog niet is gecodeerd. Blueprint-artefacten worden beoordeeld, bewerkt en goedgekeurd door bedrijfseigenaren, architecten en security en blijven bestaan wanneer code verandert.</li>
<li><strong>Alleen brownfield versus beide richtingen.</strong> Code-intelligentie heeft bestaande code nodig. De blueprint kan starten vanuit één alinea aan doel voordat er één regel code bestaat (in de pensioenplanner: 23 conceptblokken, 20 gegevensobjecten, 11 bedrijfsstromen, 9 regels, 8 integraties en 4 rollen), of vanuit een bestaande repository.</li>
<li><strong>Ontwikkelaarsdoelgroep versus elke rol.</strong> Zoekresultaten en wiki's zijn geschreven voor engineers. De blueprint toont hetzelfde systeem als stroom voor de analist, regels voor de bedrijfseigenaar, rechtenmatrix voor security, ERD voor de engineer en readiness-score voor de directie.</li>
<li><strong>Antwoorden versus governance.</strong> Context-engines helpen een vraag beantwoorden of code aanpassen. De blueprint voegt het bestuur eromheen toe: impact vóór uitvoering, een vooraf goedgekeurd bouwplan en een kwaliteitspoort met exporteerbaar bewijs vóór release.</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">De kolommen Sourcegraph en DeepWiki vatten de hierboven aangehaalde leverancierspagina's samen [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>], gecontroleerd op 19 oktober 2026. &ldquo;Nee&rdquo; betekent dat die pagina's geen dergelijke functie beschrijven.</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Dimensie</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Levende Blueprint</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Startpunt</td>
<td class="px-6 py-4 border border-gray-200">Bestaande code op enterprise-schaal</td>
<td class="px-6 py-4 border border-gray-200">Een bestaande repository</td>
<td class="px-6 py-4 border border-gray-200">Bedrijfsdoel of bestaande code</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kernresultaat</td>
<td class="px-6 py-4 border border-gray-200">Zoekresultaten, codegraaf, grootschalige bewerkingen</td>
<td class="px-6 py-4 border border-gray-200">Gegenereerde wiki, diagrammen, brongekoppelde Q&amp;A</td>
<td class="px-6 py-4 border border-gray-200">13 verbonden artefacten: vereisten, stromen, regels, rollen, data, architectuur, UI, plannen, readiness</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Bron van waarheid</td>
<td class="px-6 py-4 border border-gray-200">De code</td>
<td class="px-6 py-4 border border-gray-200">De code</td>
<td class="px-6 py-4 border border-gray-200">Goedgekeurd doel, synchroon gehouden met de code</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Bedrijfsregels</td>
<td class="px-6 py-4 border border-gray-200">Alleen in code te vinden als u ernaar zoekt</td>
<td class="px-6 py-4 border border-gray-200">Uitgelegd voor zover aanwezig in code</td>
<td class="px-6 py-4 border border-gray-200">Eersterangs, goedgekeurd, met ernst en overtredingsgedrag</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Primaire gebruikers</td>
<td class="px-6 py-4 border border-gray-200">Ontwikkelaars, platformteams</td>
<td class="px-6 py-4 border border-gray-200">Ontwikkelaars</td>
<td class="px-6 py-4 border border-gray-200">Elke rol in de levering</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Bedient agents via MCP</td>
<td class="px-6 py-4 border border-gray-200">Ja</td>
<td class="px-6 py-4 border border-gray-200">Ja</td>
<td class="px-6 py-4 border border-gray-200">Ja</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Goedkeuring en impact vóór wijziging</td>
<td class="px-6 py-4 border border-gray-200">Nee</td>
<td class="px-6 py-4 border border-gray-200">Nee</td>
<td class="px-6 py-4 border border-gray-200">Ja</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Releasegereedheidspoort</td>
<td class="px-6 py-4 border border-gray-200">Nee</td>
<td class="px-6 py-4 border border-gray-200">Nee</td>
<td class="px-6 py-4 border border-gray-200">39 controles, 9 pijlers, cijfer A t/m E</td>
</tr>
</tbody>
</table>
</div>

<p>Context aan agents aanbieden via MCP is intussen gebruikelijk, en de blueprint claimt dat niet als uniek. Wat zij toevoegt, is dat de context die de agent ontvangt ook werkelijk door de organisatie is goedgekeurd.</p>

<p class="mt-4">Deze tools vullen elkaar bovendien aan. Een onderneming kan Sourcegraph gebruiken om duizenden repositories te doorzoeken, DeepWiki om wegwijs te worden in een open-source afhankelijkheid en de Levende Blueprint als beheerde specificatie voor haar eigen kernproducten. Zoeken vertelt wat er staat; de blueprint vertelt wat er hoort te staan en controleert het verschil vóór livegang.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hoe dit eruitziet door de hele levenscyclus heen</h2>
<p>De blueprint is geen ontwerprapport dat in een la belandt. De meeste artefacten blijven meewerken tijdens bouw, testen en wijzigingen.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Moment</th>
<th class="px-6 py-3 border border-gray-200">Zonder levende blueprint</th>
<th class="px-6 py-3 border border-gray-200">Met Think4Ever-artefacten</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kick-off</td>
<td class="px-6 py-4 border border-gray-200">Vereisten in slides en tickets, door elk team anders uitgelegd</td>
<td class="px-6 py-4 border border-gray-200">Goedgekeurde doelen, rollen, epics en stories waar elk later artefact op voortbouwt</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ontwerpreview</td>
<td class="px-6 py-4 border border-gray-200">Eén keer getekend diagram, verouderd in de volgende sprint</td>
<td class="px-6 py-4 border border-gray-200">Concept, stromen, data en schermen samen gegenereerd en verbonden gehouden</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Agentsessie</td>
<td class="px-6 py-4 border border-gray-200">Eerste deel van elke sessie gaat op aan het opnieuw uitleggen van datamodel en regels</td>
<td class="px-6 py-4 border border-gray-200">De agent haalt schema, regels en schermen op via MCP en bouwt daartegen aan</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Testen</td>
<td class="px-6 py-4 border border-gray-200">Testgevallen achteraf afgeleid uit geschreven code</td>
<td class="px-6 py-4 border border-gray-200">Testgevallen rechtstreeks uit goedgekeurde stromen en regelovertredingspaden</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Release</td>
<td class="px-6 py-4 border border-gray-200">Go/no-go op onderbuikgevoel</td>
<td class="px-6 py-4 border border-gray-200">Readiness-score, cijfer en gerangschikte bevindingen, met fixes naar agents gestuurd</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Wijziging en onboarding</td>
<td class="px-6 py-4 border border-gray-200">Code lezen en vragen aan wie er nog werkt</td>
<td class="px-6 py-4 border border-gray-200">Samenvattingen en stromen lezen, impact toetsen en opnieuw scannen om synchroon te blijven</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Twee voorbeelden uit de gids voor ontwerpartefacten maken dit concreet:</p>

<div class="space-y-4">
<p><strong>Een blueprint terughalen uit code.</strong> De openbare OpenAPI Petstore, een Spring Boot-API zonder ontwerpdocumentatie, werd geïmporteerd vanuit GitHub (26 bestanden). Think4Ever reconstrueerde 10 schermen, 10 bedrijfsstromen, 11 bedrijfsregels, 6 gegevensobjecten, 4 rollen en 4 modules. Regels zoals &ldquo;Sessietoken verloopt één uur na uitgifte&rdquo; verschenen in begrijpelijke taal, klaar ter bevestiging door de bedrijfseigenaar. De bronrepository bleef onaangeroerd.</p>

<p><strong>Een release toetsen op bewijs.</strong> Natter, een met Lovable gebouwde React-berichtenapp, oogde gereed. De productiegereedheidsreview las 86 bestanden in minder dan zes minuten en gaf score 57, cijfer D. De urgentste bevinding was ontbrekende serverautorisatie: de identiteit kwam volledig uit de browser, waardoor elke gebruiker zich als iemand anders kon voordoen. De bevinding ging via Fix findings naar een agent in plaats van naar productie.</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Productiegereedheidsrapport voor Natter: 86 bestanden, score 57, cijfer D" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Productiegereedheidsrapport voor Natter: 86 bestanden, score 57, cijfer D.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Aan de slag</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>Kies uw startpunt.</strong> Start vanuit doel voor een nieuw product of richt <em>Analyze existing code</em> op een repository en branch voor een bestaand systeem.</li>
<li><strong>Beoordeel en keur goed.</strong> Loop vereisten, stromen en regels door met de eindverantwoordelijken. Lees de regels hardop met de bedrijfseigenaar; juist dat zijn vaak de onuitgesproken keuzes.</li>
<li><strong>Koppel uw agent.</strong> Voeg Think MCP eenmalig toe aan Claude Code, Cursor of Codex en laat de agent eerst concept, schema en regels ophalen.</li>
<li><strong>Bewaak de release.</strong> Draai Production Hardening, geef mislukte controles terug aan uw agent en herbouw de vereistendocumenten zodat de specs kloppen met wat live gaat.</li>
</ol>

<p class="mt-6">De volledige handleiding met schermafbeeldingen per fase en rol vindt u in de <a href="/nl/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">gids voor ontwerpartefacten</a>.</p>

<p class="mt-4 font-semibold text-gray-800">AI-agents schrijven de code. De Levende Blueprint houdt haar coherent en beheerst.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Bronnen</h2>
<p class="text-xs text-gray-400 mb-4">Leverancierspagina's zijn gecontroleerd op 19 oktober 2026.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Connect Claude Code to tools via MCP</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How Claude remembers your project (CLAUDE.md and auto memory)</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rules</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pricing (Enterprise plan)</a>&rdquo; &mdash; <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition, &ldquo;<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (announcement, May 2025)</a>&rdquo; &mdash; <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever, &ldquo;<a href="/nl/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">De blueprint aan het werk zetten (gids voor ontwerpartefacten)</a>&rdquo; &mdash; <a href="/nl/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>