---
title: "Vejledning: Byg en applikation ud fra hensigt i Think4Ever"
date: '2026-10-10'
description: "Lær at starte fra et forretningsmål og lade Think4Ever omdanne det til et levende blueprint til at designe skærme, planlægge byg og køre appen."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Oversigt</h2>
<p>En fungerende app kan stadig ramme ved siden af forretningsbehovet. Derfor betaler det sig at blive enige om brugere, forretningsregler og udgivelsesomfang, før du bygger. I Think4Ever starter du fra forretningsmålet, ikke fra en tom kodeprompt. Du beskriver det i klart sprog, og Think4Ever omdanner det til et <strong>levende blueprint</strong>: ét samlet design af din applikation, som platformen bruger til at designe skærme, planlægge byggeriet og køre appen.</p>

<p class="mt-4">Der er to udgangspunkter: forretningshensigt eller eksisterende kode. Begge fører til det samme levende blueprint. Denne vejledning starter fra hensigt.</p>

<p class="mt-4">Blueprintet rummer alt, et team skal nå til enighed om før kodning:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Kravspecifikationer, brugerroller, epics og brugerhistorier</li>
<li>Forretningsflows og forretningsregler</li>
<li>Konceptkort og dataobjekter</li>
<li>Funktionel arkitektur, API-endpoints og integrationskort</li>
<li>Brugergrænsefladedesign</li>
</ul>

<p class="mt-4">Fordi koden bygges ud fra blueprintet, forbliver designet den eneste sandhedskilde, mens appen vokser.</p>

<p class="mt-4">Denne vejledning følger et rigtigt eksempel fra start til slut: en AI-pensionsplanlægningsapp, der fungerer som en professionel investeringsrådgiver.</p>

<p class="mt-4"><strong>Se den først:</strong> se hele forløbet i den to minutter lange <a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Design &rarr; Kode-video</a>, også på <a href="/da/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>-forsiden.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Rejsen i korte træk</h2>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-1.jpg" alt="Rejsen i korte træk" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Fra hensigt til kørende app &middot; 6 faser</p>

<p class="mt-4">Du afklarer hensigten, indtil den bliver et levende blueprint. Skærme, byggeplanen og den kørende app stammer alle fra det blueprint.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 1: Beskriv din hensigt</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Vælg Design from intent.</strong> Når du starter, spørger Think4Ever <em>"What do you need to understand or change?"</em> Vælg <strong>Design from intent &rarr; Design a system</strong>. Vælg <strong>Analyze existing code</strong> i stedet, hvis du allerede har en kodebase.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-2.jpg" alt="Hvad har du brug for at forstå eller ændre?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>Beskriv forretningsmålet.</strong> Beskriv hvad applikationen skal udrette i forretningstermer. For eksempel: <em>"Customers can request refunds, managers can review exceptions, and every decision remains visible to the customer."</em> Du kan også:
<ul class="list-disc pl-6 mt-2 space-y-1">
<li><strong>Vedhæfte filer</strong> som specifikationer eller mockups</li>
<li><strong>Importere fra Jira &amp; andre værktøjer</strong></li>
<li>starte fra ét af 299 færdiglavede løsningsdesign, såsom Teletherapy Session Hub eller Class Scheduling System</li>
</ul>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-3.jpg" alt="Hvad skal denne applikation udrette?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="3">
<li><strong>Klik på Continue.</strong> Din hensigt sendes til ThinkBrain, Think4Evers AI-assistent. I eksemplet: <em>"This project is a personal retirement planning application that mimics the advice of a professional investment banker, powered by AI."</em></li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-4.jpg" alt="Chat med ThinkBrain" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>Besvar ThinkBrains spørgsmål.</strong> ThinkBrain stiller et par spørgsmål i chatten, såsom om dette er et personligt værktøj eller om hver bruger får sin egen konto, om du har eksisterende kode eller specifikationer, og hvor dybt vi skal gå før kodning. Til et vigtigt projekt vælger du fuld detaljeret afdækning.</li>
<li><strong>Gennemfør Requirements Analysis.</strong> ThinkBrain stiller derefter målrettede spørgsmål om din app. Sæt flueben ved de muligheder der passer, tilføj dine egne med <strong>Add new item</strong>, eller vælg <strong>Let AI decide</strong>. Klik derefter på <strong>Submit Answers</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-5.jpg" alt="Spørgsmål i Requirements Analysis" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="6">
<li><strong>Gennemgå og godkend kravene.</strong> ThinkBrain producerer mål, brugerroller, epics, funktioner og brugerhistorier. Gennemgå oversigten, fjern flueben ved alt, du ikke ønsker, og bekræft retningen ved at klikke på <strong>Approve &amp; Build</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-6.jpg" alt="Resumé af Requirements Analysis" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 2: Gennemgå applikationens blueprint</h2>
<p>ThinkBrain bygger konceptet ud fra dine godkendte krav. Når det er færdigt, viser et <strong>Concept Ready</strong>-resumé, hvad der blev skabt. For pensionsappen var det 75 elementer:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/2">Del af blueprintet</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/2">Elementer</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Konceptblokke</td>
<td class="py-3 px-4 text-gray-800">23</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Dataobjekter</td>
<td class="py-3 px-4 text-gray-800">20</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Forretningsflows</td>
<td class="py-3 px-4 text-gray-800">11</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Forretningsregler</td>
<td class="py-3 px-4 text-gray-800">9</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Integrationskortlægning</td>
<td class="py-3 px-4 text-gray-800">8</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Roller &amp; rettigheder</td>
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

<p class="mt-4">Gennemgå hver del i fanerne øverst i projektet: <strong>Requirements</strong>, <strong>Functional Architecture</strong>, <strong>Concept</strong>, <strong>Business Flows</strong>, <strong>Roles &amp; Permissions</strong>, <strong>Business Rules</strong> og <strong>UI Designs</strong>. Forretningsflows viser for eksempel hver proces trin for trin, inklusive beslutninger, succes- og fejlspor samt de data, hvert trin berører.</p>
</section>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-8.jpg" alt="Kort over Business Flows" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sammen giver disse artefakter dit team et 360-graders overblik over applikationen før udvikling: forretningshensigt, tekniske specifikationer, udseende og driftsarbejdsgange. Ændr alt det, der ikke er rigtigt, før du går videre — enten ved at bede ThinkBrain i chatten eller ved at redigere direkte. At rette designet nu sparer omarbejde senere.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 3: Design UI-skærmene</h2>
<ol class="list-decimal pl-6 space-y-4">
<li>I oversigten <strong>Concept Ready</strong> klikker du på <strong>Start UI screens creation</strong>. Du kan også følge tjeklisten <strong>What's next?</strong>, som sporer din fremdrift: Create the concept &rarr; Create the UI screens &rarr; Develop the app &rarr; Run the app &rarr; Improve &amp; maintain.</li>
<li>ThinkBrain designer én skærm for hver konceptblok og rapporterer hver skærm i chatten, efterhånden som den oprettes. Pensionsappen fik 23 skærme, fra Login og Onboarding Wizard til Portfolio Allocation, Scenario Modeling og Admin Console.</li>
<li>Åbn fanen <strong>UI Designs</strong> for at se alle skærme. Klik på <strong>Preview Designs</strong> for en interaktiv prototype af alle skærme, eller <strong>Open</strong> på en hvilken som helst skærm for at se den i detaljer.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-9.jpg" alt="Fanen UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bed ThinkBrain om eventuelle designændringer. Når du er klar, vælger du <strong>Develop the app</strong> i <strong>What's next?</strong>. Det levende blueprint bringer systemdesignet — og adfærden bag hver skærm — med ind i udviklingen.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 4: Byg og kør appen</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vælg hvordan du vil bygge</h3>
<p>Dit design er en komplet, maskinlæsbar specifikation, så du kan bygge den i Think4Ever eller give den til det kodningsværktøj, du allerede bruger:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">Valgmulighed</th>
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">Sådan virker det</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/3">Bruger</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Think4Ever Agents</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Think4Ever-agenter bygger hele appen på platformen (database, tjenester og UI) og kører og tester den derefter for dig</td>
<td class="py-3 px-4 text-gray-800">Think4Ever-credits</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Claude Code</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Læser designet over MCP og bygger det på din maskine</td>
<td class="py-3 px-4 text-gray-800">Din Claude-plan</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cursor</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Forbind én gang over MCP, så bygger Cursor ud fra designet inde i dit IDE</td>
<td class="py-3 px-4 text-gray-800">Dit Cursor-abonnement</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Codex</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Henter designet over MCP og bygger det lokalt</td>
<td class="py-3 px-4 text-gray-800">Dit OpenAI-abonnement</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Andre MCP-platforme virker også, herunder Claude Desktop, VS Code, Windsurf, Gemini CLI, Amazon Q og Kiro. Eksterne værktøjer bruger ikke Think4Ever-credits.</p>

<p class="mt-4"><strong>Bygger du med Claude Code eller et andet MCP-værktøj?</strong> Designet bliver i Think4Ever. Du forbinder dit værktøj én gang pr. projekt: åbn <strong>MCP &amp; Tools &rarr; Claude Code</strong>, klik på <strong>Create token</strong>, kør kommandoen <strong>Add the server</strong> og genstart Claude Code. Claude Code kan derefter bygge appen på din computer eller skrive koden direkte ind i dit Think4Ever-arbejdsområde, hvor den kører på Think4Evers appserver og database med en offentlig URL. For hele gennemgangen, se <a href="/da/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Vejledning: Design i Think, kod i Claude</a>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-10.jpg" alt="Hvordan vil du bygge den?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Resten af dette trin bruger <strong>Think4Ever Agents</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Planlæg byggeriet</h3>
<ol class="list-decimal pl-6 space-y-4">
<li>I <strong>From Design &mdash; audit and plan</strong> sætter du flueben ved de faser, der skal bygges nu. Køreplanens faser stammer fra dit design. Pensionsappen havde tre: MVP; AI Advice, Advisor Portal &amp; Monitoring; samt Monetization, Documents &amp; Compliance Depth.</li>
<li>Valgfrit kan du fortælle Think4Ever, hvad der skal fokuseres på — f.eks. valg af teknologistack, uundværlige funktioner eller hvad der skal springes over.</li>
<li>Klik på <strong>Draft plan</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-11.jpg" alt="From Design revision og plan" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>Gennemgå planen.</strong> Hvert trin angiver de sider, API'er og data, det vil bygge, hvilken agent der udfører det (for eksempel Developer eller Database) og den UI-skærm, det implementerer. Fjern fluebenet ved ethvert trin, du ikke ønsker, og klik derefter på <strong>Confirm and run</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-12.jpg" alt="Gennemgå plan" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Følg byggeriet</h3>
<p>Agenterne arbejder sig gennem planen trin for trin. Fremdrift vises i chatten med en tæller såsom <strong>22/22</strong>, og filer dukker op i <strong>Explorer</strong>, efterhånden som de skrives. Tjeklisten <strong>What's next?</strong> markerer <strong>Develop the app</strong> og <strong>Run the app</strong> som udført, så snart byggeriet er færdigt, og appen kører.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-13.jpg" alt="Kodegenererings-IDE" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Kør og forbedr</h3>
<p>Klik på <strong>Open App</strong> for at bruge den kørende applikation. Pensionsappen åbnede med en guidet firetrins onboarding: About You, Assets &amp; Debts, Import &amp; Link og Your Goals.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-14.jpg" alt="Kørende app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">En kørende app er byggeriet resultat — ikke bevis for, at hvert eneste krav er opfyldt. Inspicer de genererede filer, afprøv de vigtigste flows, og kør funktionelle tests samt kvalitetstests, før du udruller til produktion.</p>

<p class="mt-4">Herfra bruger du <strong>Improve &amp; maintain</strong> til at rapportere fejl og tilføje funktioner. Ændr designet først, så holder Think4Ever koden på linje med det.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tips og ofte stillede spørgsmål</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Skriv målet som et resultat.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sig hvad brugerne skal kunne gøre, og hvad der skal forblive sandt — ikke hvilket framework der skal bruges. ThinkBrain omdanner resultater til roller, arbejdsgange, regler og acceptkriterier.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Brug Let AI decide, når du er i tvivl.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>I Requirements Analysis kan du lade ThinkBrain vælge ved ethvert spørgsmål og gennemgå dens valg bagefter.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Gennemgå før du bygger.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hver fase venter på dig: du godkender kravene, gennemgår konceptet, tjekker skærmene og bekræfter byggeplanen. Intet kører, før du siger til.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Design skærmene før du koder.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>At bygge skærm for skærm op imod et planlagt UI giver langt bedre resultater end at lade kodningsværktøjet opfinde skærmene. Dette gælder, uanset om Think4Ever-agenter eller et eksternt værktøj skriver koden.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Har jeg brug for eksisterende kode eller specifikationer?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Du kan starte fra én enkelt sætning. Vedhæft specifikationer, mockups eller Jira-sager, hvis du har dem, så bruger ThinkBrain dem til at forankre designet.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kan jeg nøjes med at bygge en del af appen først?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Når du planlægger byggeriet, sætter du kun flueben ved de faser i køreplanen, du ønsker nu, og tilføjer resten senere.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kan jeg bruge mit eget kodningsværktøj?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Claude Code, Cursor, Codex og andre MCP-værktøjer bygger ud fra det samme blueprint på dit eget abonnement uden at bruge Think4Ever-credits. Se <a href="/da/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Vejledning: Design i Think, kod i Claude</a>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kode ændret uden for Think4Ever?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Bed Think4Ever om en ny scanning af koden. Den opdaterer projektstrukturen og koncepterne, så blueprintet matcher koden igen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Har du allerede en kodebase?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Vælg <strong>Analyze existing code</strong> fra starten. Think4Ever omdanner dit projekt til et visuelt, gennemgåeligt kort over systemet.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">Klar til at prøve? Start gratis på <a href="/da/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> og vælg <strong>Design from intent</strong>.</p>
</section>
