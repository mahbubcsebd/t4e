---
title: "Handleiding: bestaande code omzetten in een blueprint"
date: '2026-10-10'
description: "Leer hoe Think4Ever uw bestaande repository analyseert en een complete set ontwerpartefacten opbouwt die synchroon blijft met de code."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overzicht</h2>
<p>Ontwikkelaars schrijven met AI-assistenten sneller code dan ooit, vaak ten koste van architectuurcontext en bedrijfsregels. Handmatige codereviews en tests vangen een deel op, maar zijn afhankelijk van ontwerpdocumenten die iemand handmatig actueel houdt. Think4Ever analyseert uw bestaande repository en creëert een <strong>levende blueprint</strong>: een complete set ontwerpartefacten die synchroon blijft met de code.</p>

<p class="mt-4">Vanuit uw code bouwt Think4Ever:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Specificaties van vereisten</strong></li>
<li><strong>Functionele architectuur:</strong> elk scherm en elke stroom, end-to-end</li>
<li><strong>Technische applicatiearchitectuur:</strong> frontend-UI, backend-API's en datamodel, waarbij elk blok is gekoppeld aan de bijbehorende bestanden</li>
<li><strong>Conceptkaart:</strong> een systeemkaart van de schermen en bouwblokken, met samenvattingen in gewone taal</li>
<li><strong>Bedrijfsstromen</strong> en <strong>bedrijfsregels</strong></li>
<li><strong>UI-ontwerpen</strong> en <strong>data-objecten</strong></li>
<li><strong>Rollen &amp; machtigingen</strong>, plus integratiekaarten, API-eindpunten, status- en levenscyclusgebeurtenissen, taken, omgevingen en configuratie</li>
</ul>

<p class="mt-4">Gebruik dit om ontwikkelaars in te werken, een systeem te beoordelen voordat u het aanpast of een bestaande app naar Think4Ever te halen zodat nieuw werk trouw blijft aan het ontwerp.</p>

<p class="mt-4">Deze handleiding volgt het openbare <a href="https://github.com/OpenAPITools/openapi-petstore" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAPI Petstore</a>-voorbeeld, een Spring Boot-API voor huisdieren, bestellingen en gebruikers. Bestaande code analyseren is een van de twee startpunten. Het andere is ontwerpen vanuit intentie, behandeld in <a href="/nl/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Handleiding: een applicatie bouwen vanuit intentie</a>. Beide leiden tot dezelfde levende blueprint.</p>

<p class="mt-4"><strong>Bekijk eerst de video:</strong> zie de volledige flow in de twee minuten durende <a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Code &rarr; Design-video</a>, ook te vinden op de homepage van <a href="/nl/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 1: Breng uw code binnen</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Kies Analyze existing code.</strong> Bij de start van een project vraagt Think4Ever <em>"What do you need to understand or change?"</em> Kies <strong>Analyze existing code &rarr; Analyze a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-1.jpg" alt="Wat wilt u begrijpen of aanpassen?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>Verwijs Think4Ever naar de repository.</strong> Deze handleiding importeert vanaf een openbare GitHub-URL. Vul de <strong>Repository URL</strong> in, bijvoorbeeld <code>https://github.com/OpenAPITools/openapi-petstore.git</code>, en de <strong>Branch</strong>, bijvoorbeeld <code>main</code>.</li>
<li><strong>Klik op Import.</strong> Think4Ever downloadt een momentopname van de repository naar uw projectmap en begint het systeem in kaart te brengen.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-2.jpg" alt="Importeren vanaf een openbare GitHub-URL" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 2: Laat Think4Ever de code analyseren</h2>
<p>Think4Ever leest de codebase bestand voor bestand en bouwt onderweg het concept, de bedrijfsstromen, de data-objecten en de machtigingen op. Een balk bovenaan toont de voortgang, bijvoorbeeld <strong>0/26 bestanden</strong>. Houd de pagina open: het concept synchroniseert automatisch zodra de analyse gereed is.</p>

<p class="mt-4">Terwijl het proces loopt, wordt de <strong>Project Structure Map</strong> gevuld. Gerelateerde code wordt gegroepeerd in domeinen, zoals Pet Inventory Management, Order Management en User Account Management. Elke bevinding is geschreven in begrijpelijke taal, gelabeld op domein, rol en technologie, en gekoppeld aan de bronbestanden waaruit deze afkomstig is.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-3.jpg" alt="Project Structure Map" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Zodra de analyse gereed is, hebt u een volledige applicatie-blueprint van de codebase. De volgende stap laat zien hoe u deze verkent.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 3: Verken de blueprint</h2>
<p>De blueprint is geordend in tabbladen boven aan het project: <strong>Requirements</strong>, <strong>Functional Architecture</strong>, <strong>Concept</strong>, <strong>Business Flows</strong>, <strong>Roles &amp; Permissions</strong>, <strong>Business Rules</strong>, <strong>UI Designs</strong> en meer. Voor Petstore vond Think4Ever 10 schermen, 10 bedrijfsstromen, 11 bedrijfsregels, 6 data-objecten en 4 rollen.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Schermen en bouwblokken</h3>
<p>Het tabblad <strong>Concept</strong> is een systeemkaart van elke codemodule en hoe de blokken samenhangen. Begin met het volledige overzicht en zoom daarna in op een willekeurig knooppunt voor details. Gebruik het om het ontwerp als geheel te begrijpen, functionele volledigheid te toetsen en afhankelijkheden in kaart te brengen.</p>

<p class="mt-4">Elk scherm en bouwblok toont de velden, knoppen en koppelingen die het bevat. Petstore leverde vier modules op: API Portal &amp; Auth, Pet Management, Store &amp; Orders en User Management. Ook de klantreis is zichtbaar: autoriseren, bladeren, een huisdier bekijken, een bestelling plaatsen en beheren.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-4.jpg" alt="Systeemkaart op het tabblad Concept" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Open elk gewenst blok om de <strong>Summary</strong> te lezen: wat u op het scherm kunt doen, waar het in de app past, wie het gebruikt en aandachtspunten. U kunt de samenvatting kopiëren of opnieuw laten opbouwen.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-5.jpg" alt="Dialoogvenster Summary" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Functionele en technische architectuur</h3>
<p>Het tabblad <strong>Functional Architecture</strong> brengt het complete applicatieconcept in kaart: alle schermen en stromen, end-to-end. U hoeft de code niet langer zelf te lezen om te begrijpen wat de applicatie doet.</p>

<p class="mt-4">De <strong>technische applicatiearchitectuur</strong> bestrijkt de volledige stack: frontend-UI, backend-API's en het datamodel. Componenten worden gegroepeerd per laag, bijvoorbeeld client, web/API-server, applicatieservices, gegevensopslag, beveiliging &amp; autorisatie en CI/CD &amp; deployment. Elk blok vermeldt de gebruikte technologieën en linkt naar de specifieke bestanden, scripts en configuratiemodules erachter. Klik op een groep om de runtime, componenten, bronbestanden en relaties te bekijken.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-6.jpg" alt="Technische architectuur" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bedrijfsstromen</h3>
<p>Het tabblad <strong>Business Flows</strong> brengt elk proces van trigger tot uitkomst in kaart, inclusief succes- en foutpaden en de data die elke stap raakt. Klik op een stroom om de beschrijving, trigger, actoren en genummerde stappen te zien. Bijvoorbeeld Pet Search &amp; Discovery: statuswaarden valideren, de repository bevragen en vervolgens de lijst met huisdieren of een 400-fout teruggeven.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-7.jpg" alt="Bedrijfsstromen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Gebruik de stromen om UX-interacties, statuswijzigingen en bedrijfslogica te controleren en aan te vullen zodat het ontwerp volledig is.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bedrijfsregels</h3>
<p>Het tabblad <strong>Business Rules</strong> toont de regels die in de code verborgen zitten, in gewone taal en als korte expressie. Elke regel laat het type zien (constraint, validation of automation), het ernstniveau, de roadmap-fase waartoe deze behoort, de objecten en stromen die geraakt worden en wat er gebeurt <strong>on violation</strong>. Bijvoorbeeld: "Username is the unique business key", die bij een al bestaande gebruikersnaam wordt geweigerd met een 400-fout.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-8.jpg" alt="Bedrijfsregels" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Wanneer de applicatie, de bedrijfsvoering of compliance-eisen veranderen, voegt u hier nieuwe regels toe zodat de blueprint blijft vastleggen waarom de code zich gedraagt zoals zij doet.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Data-objecten</h3>
<p>De weergave <strong>Data Objects</strong> toont de velden, typen en sleutels van elke entiteit en hoe de entiteiten zich tot elkaar verhouden, zoals een huisdier dat bij een categorie hoort of meerdere bestellingen per huisdier.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-9.jpg" alt="Data-objecten" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 4: Wijzig het systeem met vertrouwen</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Verfijn het ontwerp</h3>
<p>De blueprint is bewerkbaar. Open op het tabblad <strong>Concept</strong> een blok en klik op bewerken om aan te passen:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>de naam en beschrijving</li>
<li>de <strong>roadmap-fase</strong> waartoe het behoort, bijvoorbeeld Phase 2: Security &amp; Authorization</li>
<li>de <strong>onderdelen</strong>: de velden, knoppen en selectievakjes op het scherm. Gebruik <strong>Add New Item</strong> of <strong>Remove</strong>.</li>
<li>de <strong>verbindingen</strong> met andere schermen, met de actie die ze koppelt. Gebruik <strong>Add New Connection</strong> of <strong>Remove</strong>.</li>
</ul>

<p class="mt-4">Klik daarna op <strong>Save</strong>. U kunt ThinkBrain ook in de chat vragen om wijzigingen voor u door te voeren.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-10.jpg" alt="Dialoogvenster Edit Block" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Houd elke wijziging trouw aan de intentie</h3>
<p>Plan wijzigingen eerst tegen de blueprint voordat u de code aanraakt. Vergelijk een voorgestelde implementatie met de goedgekeurde bedrijfsregels en gebruik de stromen, data-objecten en architectuur om te zien wat een wijziging nog meer raakt.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bouw met de tools die u al gebruikt</h3>
<p>De <strong>Think MCP Server</strong> maakt de geverifieerde blueprint via het Model Context Protocol beschikbaar voor uw coding-tools, waaronder Claude Code, Codex, Cursor, VS Code, Gemini CLI, Devin en Windsurf. Welke tool of welk model de code ook schrijft, het werkt vanuit hetzelfde ontwerp. Zie voor de volledige configuratie met Claude Code <a href="/nl/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Handleiding: ontwerpen in Think, coderen in Claude</a>. Wilt u dat Think4Ever-agents de app bouwen of uitbreiden, volg dan Stap 4 van <a href="/nl/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Handleiding: een applicatie bouwen vanuit intentie</a>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-11.jpg" alt="Think MCP Server" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Helderheid, samenhang en controle</h3>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Helderheid</strong> over hoe het hele systeem werkt, voor elke rol</li>
<li><strong>Samenhang</strong> rond de impact van elke wijziging, getoetst aan goedgekeurde bedrijfsregels</li>
<li><strong>Controle</strong> over het werk verspreid over uw coding-tools, modellen en omgevingen</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tips en veelgestelde vragen</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Houd de pagina open tijdens de analyse.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Het concept synchroniseert automatisch zodra de analyse is voltooid.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Begin met de samenvattingen.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Laat iemand bij onboarding eerst de schermsamenvattingen en bedrijfsstromen lezen, en daarna de architectuur. Dat gaat veel sneller dan de code doorlezen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Controleer de bedrijfsregels.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>De regels die Think4Ever ontdekt zijn vaak logica die niemand ooit heeft opgeschreven. Loop ze door met de producteigenaar en corrigeer alles wat niet bij de intentie past.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Wijzigt Think4Ever mijn repository?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>De import maakt een momentopname van de repository in uw Think4Ever-projectmap. De bronrepository zelf wordt niet gewijzigd.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Wat als de code later verandert?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Vraag Think4Ever om een nieuwe scan van de code. Zo worden structuur en concepten bijgewerkt zodat de blueprint weer klopt met de code.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kan ik in plaats daarvan vanuit een idee starten?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Kies <strong>Design from intent</strong>. Zie <a href="/nl/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Handleiding: een applicatie bouwen vanuit intentie</a>.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">Klaar om het te proberen? Maak gratis uw eerste levende blueprint aan op <a href="/nl/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> en kies <strong>Analyze existing code</strong>.</p>
</section>
