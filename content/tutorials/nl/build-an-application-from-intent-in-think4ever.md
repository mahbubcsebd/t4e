---
title: "Handleiding: een applicatie bouwen vanuit intentie"
date: '2026-10-10'
description: "Leer hoe u start vanuit een bedrijfsdoel en Think4Ever dit laat omzetten in een levende blueprint om schermen te ontwerpen en te bouwen."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overzicht</h2>
<p>Een werkende app kan alsnog de zakelijke behoefte missen. Daarom loont het om vooraf overeenstemming te bereiken over gebruikers, bedrijfsregels en release-scope voordat u bouwt. In Think4Ever begint u bij het bedrijfsresultaat, niet bij een lege code-prompt. U beschrijft het doel in gewone taal en Think4Ever zet het om in een <strong>levende blueprint</strong>: één verbonden ontwerp van uw applicatie dat wordt gebruikt om de schermen te ontwerpen, de bouw te plannen en de app te draaien.</p>

<p class="mt-4">Er zijn twee startpunten: bedrijfsintentie of bestaande code. Beide leiden tot dezelfde levende blueprint. Deze handleiding start vanuit intentie.</p>

<p class="mt-4">De blueprint bevat alles waarover een team het voor het coderen eens moet zijn:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Specificaties van vereisten, gebruikersrollen, epics en user stories</li>
<li>Bedrijfsstromen en bedrijfsregels</li>
<li>Conceptkaart en data-objecten</li>
<li>Functionele architectuur, API-eindpunten en integratieschema's</li>
<li>Ontwerp van de gebruikersinterface</li>
</ul>

<p class="mt-4">Doordat de code vanuit de blueprint wordt opgebouwd, blijft het ontwerp de enige bron van waarheid naarmate de app groeit.</p>

<p class="mt-4">Deze handleiding volgt van begin tot eind een praktijkvoorbeeld: een AI-app voor pensioenplanning die werkt als een professionele investeringsbankier.</p>

<p class="mt-4"><strong>Bekijk eerst de video:</strong> zie de volledige flow in de twee minuten durende <a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Design &rarr; Code-video</a>, ook te zien op de homepage van <a href="/nl/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">De route in vogelvlucht</h2>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-1.jpg" alt="De route in vogelvlucht" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Van intentie naar werkende app &middot; 6 fasen</p>

<p class="mt-4">U verheldert de intentie totdat deze een levende blueprint vormt. Schermen, het bouwplan en de draaiende app komen allemaal uit die blueprint voort.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 1: Beschrijf uw intentie</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Kies Design from intent.</strong> Bij de start vraagt Think4Ever <em>"What do you need to understand or change?"</em> Kies <strong>Design from intent &rarr; Design a system</strong>. Kies in plaats daarvan <strong>Analyze existing code</strong> als u al een codebase hebt.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-2.jpg" alt="Wat wilt u begrijpen of aanpassen?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>Formuleer het bedrijfsdoel.</strong> Beschrijf in zakelijke termen wat de applicatie moet bereiken. Bijvoorbeeld: <em>"Customers can request refunds, managers can review exceptions, and every decision remains visible to the customer."</em> U kunt ook:
<ul class="list-disc pl-6 mt-2 space-y-1">
<li><strong>Bestanden bijvoegen</strong> zoals specificaties of mockups</li>
<li><strong>Importeren vanuit Jira &amp; andere tools</strong></li>
<li>starten vanuit een van de 299 kant-en-klare oplossingsontwerpen, zoals Teletherapy Session Hub of Class Scheduling System</li>
</ul>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-3.jpg" alt="Wat moet deze applicatie bereiken?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="3">
<li><strong>Klik op Continue.</strong> Uw intentie gaat naar ThinkBrain, de AI-assistent van Think4Ever. In het voorbeeld: <em>"This project is a personal retirement planning application that mimics the advice of a professional investment banker, powered by AI."</em></li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-4.jpg" alt="Chat met ThinkBrain" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>Beantwoord de vragen van ThinkBrain.</strong> ThinkBrain stelt in de chat enkele vragen, zoals of dit een persoonlijke tool is of dat elke gebruiker een eigen account krijgt, of u bestaande code of specs hebt, en hoe diepgaand het ontwerp voor het coderen moet zijn. Kies voor een belangrijk project de volledige gedetailleerde verkenning.</li>
<li><strong>Rond de Requirements Analysis af.</strong> ThinkBrain stelt vervolgens gerichte vragen over uw app. Vink de opties aan die van toepassing zijn, voeg uw eigen optie toe met <strong>Add new item</strong>, of vink <strong>Let AI decide</strong> aan. Klik daarna op <strong>Submit Answers</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-5.jpg" alt="Vragen van Requirements Analysis" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="6">
<li><strong>Controleer en keur de vereisten goed.</strong> ThinkBrain genereert doelen, gebruikersrollen, epics, functies en user stories. Bekijk de samenvatting, vink uit wat u niet wilt en bevestig de richting door op <strong>Approve &amp; Build</strong> te klikken.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-6.jpg" alt="Samenvatting Requirements Analysis" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 2: Controleer de applicatie-blueprint</h2>
<p>ThinkBrain bouwt het concept op basis van uw goedgekeurde vereisten. Zodra dit klaar is, toont een <strong>Concept Ready</strong>-overzicht wat er is aangemaakt. Voor de pensioenapp waren dat 75 onderdelen:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/2">Onderdeel van de blueprint</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/2">Aantal</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Conceptblokken</td>
<td class="py-3 px-4 text-gray-800">23</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Data-objecten</td>
<td class="py-3 px-4 text-gray-800">20</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Bedrijfsstromen</td>
<td class="py-3 px-4 text-gray-800">11</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Bedrijfsregels</td>
<td class="py-3 px-4 text-gray-800">9</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Integratietoewijzing</td>
<td class="py-3 px-4 text-gray-800">8</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Rollen &amp; machtigingen</td>
<td class="py-3 px-4 text-gray-800">4</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-7.jpg" alt="Concept Ready" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Controleer elk onderdeel via de tabbladen boven aan het project: <strong>Requirements</strong>, <strong>Functional Architecture</strong>, <strong>Concept</strong>, <strong>Business Flows</strong>, <strong>Roles &amp; Permissions</strong>, <strong>Business Rules</strong> en <strong>UI Designs</strong>. Bedrijfsstromen tonen bijvoorbeeld elk proces stap voor stap, inclusief beslissingen, succes- en foutpaden en de gegevens die elke stap raakt.</p>
</section>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-8.jpg" alt="Kaart met bedrijfsstromen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Samen geven deze artefacten uw team vóór de ontwikkeling een 360-gradenbeeld van de applicatie: bedrijfsintentie, technische specificaties, uitstraling en operationele workflows. Pas alles wat niet klopt aan voordat u verdergaat, door het ThinkBrain in de chat te vragen of rechtstreeks te bewerken. Het ontwerp nu corrigeren voorkomt later herstelwerk.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 3: Ontwerp de UI-schermen</h2>
<ol class="list-decimal pl-6 space-y-4">
<li>Klik in het overzicht <strong>Concept Ready</strong> op <strong>Start UI screens creation</strong>. U kunt ook de checklist <strong>What's next?</strong> volgen, die uw voortgang bijhoudt: Create the concept &rarr; Create the UI screens &rarr; Develop the app &rarr; Run the app &rarr; Improve &amp; maintain.</li>
<li>ThinkBrain ontwerpt één scherm per conceptblok en meldt elk scherm in de chat zodra het gereed is. De pensioenapp kreeg 23 schermen, van Login en Onboarding Wizard tot Portfolio Allocation, Scenario Modeling en Admin Console.</li>
<li>Open het tabblad <strong>UI Designs</strong> om elk scherm te bekijken. Klik op <strong>Preview Designs</strong> voor een interactieve mockup van alle schermen, of op <strong>Open</strong> bij een scherm voor een gedetailleerde weergave.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-9.jpg" alt="Tabblad UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vraag ThinkBrain om eventuele ontwerpwijzigingen. Wanneer u klaar bent, kiest u <strong>Develop the app</strong> in <strong>What's next?</strong>. De levende blueprint neemt het systeemontwerp en het gedrag achter elk scherm mee naar de ontwikkeling.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 4: Bouw en draai de app</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Kies hoe u wilt bouwen</h3>
<p>Uw ontwerp is een volledige, machinaal leesbare specificatie, zodat u deze in Think4Ever kunt bouwen of kunt overdragen aan de coding-tool die u al gebruikt:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">Optie</th>
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">Hoe het werkt</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/3">Gebruikt</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Think4Ever Agents</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Think4Ever-agents bouwen de volledige app op het platform (database, services en UI), en draaien en testen deze voor u</td>
<td class="py-3 px-4 text-gray-800">Think4Ever-credits</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Claude Code</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Leest het ontwerp via MCP en bouwt het op uw eigen machine</td>
<td class="py-3 px-4 text-gray-800">Uw Claude-abonnement</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cursor</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Verbind eenmaal via MCP en Cursor bouwt vanuit het ontwerp binnen uw IDE</td>
<td class="py-3 px-4 text-gray-800">Uw Cursor-abonnement</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Codex</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Haalt het ontwerp op via MCP en bouwt het lokaal</td>
<td class="py-3 px-4 text-gray-800">Uw OpenAI-abonnement</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Andere MCP-platformen werken eveneens, waaronder Claude Desktop, VS Code, Windsurf, Gemini CLI, Amazon Q en Kiro. Externe tools verbruiken geen Think4Ever-credits.</p>

<p class="mt-4"><strong>Bouwt u met Claude Code of een andere MCP-tool?</strong> Het ontwerp blijft in Think4Ever. U verbindt uw tool eenmaal per project: open <strong>MCP &amp; Tools &rarr; Claude Code</strong>, klik op <strong>Create token</strong>, voer de opdracht <strong>Add the server</strong> uit en herstart Claude Code. Claude Code kan de app vervolgens op uw machine bouwen, of de code rechtstreeks naar uw Think4Ever-werkruimte schrijven, waar deze draait op de applicatieserver en database van Think4Ever met een openbare URL. Zie voor de volledige handleiding <a href="/nl/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Handleiding: ontwerpen in Think, coderen in Claude</a>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-10.jpg" alt="Hoe wilt u bouwen?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">De rest van deze stap gebruikt <strong>Think4Ever Agents</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Plan de bouw</h3>
<ol class="list-decimal pl-6 space-y-4">
<li>Vink in <strong>From Design &mdash; audit and plan</strong> de fasen aan die u nu wilt bouwen. De roadmap-fasen komen uit uw ontwerp. De pensioenapp had er drie: MVP; AI Advice, Advisor Portal &amp; Monitoring; en Monetization, Documents &amp; Compliance Depth.</li>
<li>Geef desgewenst aan waar Think4Ever op moet focussen, zoals voorkeuren voor de tech-stack, onmisbare functies of onderdelen om over te slaan.</li>
<li>Klik op <strong>Draft plan</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-11.jpg" alt="From Design audit en plan" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>Controleer het plan.</strong> Elke stap vermeldt de pagina's, API's en gegevens die worden gebouwd, welke agent het uitvoert (zoals Developer of Database) en welk UI-scherm wordt geïmplementeerd. Vink elke stap uit die u niet wilt en klik vervolgens op <strong>Confirm and run</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-12.jpg" alt="Plan controleren" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Volg de bouw</h3>
<p>De agents werken het plan stap voor stap af. De voortgang wordt getoond in de chat, met een teller zoals <strong>22/22</strong>, en bestanden verschijnen in de <strong>Explorer</strong> zodra ze zijn geschreven. De checklist <strong>What's next?</strong> markeert <strong>Develop the app</strong> en <strong>Run the app</strong> als voltooid zodra de bouw klaar is en de app draait.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-13.jpg" alt="IDE voor codegeneratie" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Draaien en verbeteren</h3>
<p>Klik op <strong>Open App</strong> om de draaiende applicatie te gebruiken. De pensioenapp opende met een begeleide onboarding in vier stappen: About You, Assets &amp; Debts, Import &amp; Link en Your Goals.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-14.jpg" alt="Draaiende app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Een draaiende app is het resultaat van de bouw, nog geen bewijs dat aan elke vereiste is voldaan. Controleer de gegenereerde bestanden, doorloop de belangrijkste stromen en voer functionele en kwaliteitstests uit voordat u naar productie uitrolt.</p>

<p class="mt-4">Gebruik vanaf hier <strong>Improve &amp; maintain</strong> om problemen te melden en functies toe te voegen. Pas eerst het ontwerp aan, en Think4Ever houdt de code daarmee in lijn.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tips en veelgestelde vragen</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Formuleer het doel als een resultaat.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Beschrijf wat gebruikers moeten kunnen doen en wat altijd waar moet blijven, niet welk framework u wilt gebruiken. ThinkBrain vertaalt resultaten naar rollen, workflows, regels en acceptatiecriteria.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Gebruik Let AI decide wanneer u twijfelt.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>In Requirements Analysis kunt u ThinkBrain bij elke vraag laten kiezen en de gemaakte keuze achteraf controleren.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Controleer voordat u bouwt.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Elke fase wacht op u: u keurt de vereisten goed, bekijkt het concept, controleert de schermen en bevestigt het bouwplan. Er draait niets voordat u akkoord geeft.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ontwerp de schermen voordat u codeert.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Scherm voor scherm bouwen op basis van een doordachte UI geeft betere resultaten dan de coding-tool zelf schermen laten verzinnen. Dat geldt zowel voor Think4Ever-agents als voor externe tools.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Heb ik bestaande code of specificaties nodig?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nee. U kunt starten vanuit één zin. Voeg specificaties, mockups of Jira-items toe als u die hebt, dan gebruikt ThinkBrain ze als basis voor het ontwerp.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kan ik eerst maar een deel van de app bouwen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Wanneer u de bouw plant, vinkt u alleen de roadmap-fasen aan die u nu wilt en voegt u de rest later toe.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kan ik mijn eigen coding-tool gebruiken?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Claude Code, Cursor, Codex en andere MCP-tools bouwen vanuit dezelfde blueprint op uw eigen abonnement, zonder Think4Ever-credits te verbruiken. Zie <a href="/nl/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Handleiding: ontwerpen in Think, coderen in Claude</a>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Code buiten Think4Ever gewijzigd?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Vraag Think4Ever om een nieuwe scan van de code. Zo worden de projectstructuur en concepten bijgewerkt zodat de blueprint weer overeenkomt met de code.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hebt u al een codebase?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Kies bij de start voor <strong>Analyze existing code</strong>. Think4Ever zet uw project om in een visuele, toetsbare kaart van het systeem.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">Klaar om het te proberen? Start gratis op <a href="/nl/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> en kies <strong>Design from intent</strong>.</p>
</section>
