---
title: 'Sådan gør du vibe-kodede apps produktionsklare'
date: '2026-10-15'
seoTitle: "Gør en vibe-kodet app produktionsklar (tjekliste)"
description: 'Gennemgå en AI-bygget app for sikkerhed, konfiguration, stabilitet, data og udrulning, og ret alle mangler før lancering med Produktionshærdning.'
category: 'Udvikling'
readTime: '6 min læsning'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">Ved du allerede hvorfor? Hop direkte til trin-for-trin-vejledningen &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">Hvorfor vibe-kodede apps ikke er klar til virksomhedsbrug</h2>

<p>AI-appbyggere som Lovable og Emergent kan forvandle en idé til en fungerende app på få timer. Den hastighed kommer af at bygge den <strong>glade sti</strong> (happy path): forløbet hvor hver bruger opfører sig pænt, hver tjeneste svarer og trafikken forbliver lav. Virksomhedsapplikationer skal derimod kunne modstå misbrug, fejlende afhængigheder og trafikspidser – og være til at vedligeholde for de ingeniører, der overtager dem.</p>

<p class="mt-4">For hurtigt at få en demo til at virke tager vibe-kodede apps ofte genveje, der ikke hører hjemme i et virksomhedssystem:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Frontenden taler direkte med databasen.</strong> Browseren læser og skriver data direkte, kun beskyttet af rækkeniveau-regler i databasen. Der findes ikke et serverlag til at håndhæve forretningslogik, kontrollere tilladelser eller validere input.</li>
<li><strong>Tilliden bor i browseren.</strong> Identitet, roller eller priser leveres af klienten, så en bruger kan manipulere dem.</li>
<li><strong>Hemmeligheder og indstillinger er hardkodet.</strong> API-nøgler ligger i koden, og konfigurationen er ikke adskilt pr. miljø.</li>
<li><strong>Fejl håndteres ikke.</strong> Ingen retries, fallbacks eller brugervenlige fejlmeddelelser, og stack traces lækker ud til brugerne.</li>
<li><strong>Ingen kan se, hvad der sker.</strong> Ingen struktureret logning, fejlsporing eller metrikker.</li>
<li><strong>Den er bygget til én bruger.</strong> Tilstand i hukommelsen bryder sammen, når appen kører på mere end én server, og lister er ikke pagineret.</li>
<li><strong>Der er ingen vej til produktion.</strong> Ingen versionerede databasemigreringer, CI-pipeline, sikkerhedskopier, tests eller driftsvejledning.</li>
</ul>

<p class="mt-4">Appbyggernes egne scanninger før udgivelse hjælper, men de tjekker kun én platforms sikkerhedsindstillinger. De dækker ikke de bredere virksomhedskrav: konfiguration, stabilitet, data, observerbarhed, ydeevne, udrulning, test og databeskyttelse.</p>

<p class="mt-4"><strong>Think4Ever Production Hardening</strong> lukker det hul. Funktionen auditerer enhver kodebase – uanset om den kommer fra Lovable, Emergent, en kodningsagent eller et traditionelt team – op imod en tjekliste for produktionsparathed. Du får en score, dokumenteret evidens for hvert fund samt rettelser, du godkender, før noget ændres.</p>

<p class="mt-4">Læs mere: <a href="/da/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">Fra prototype til produktion</a> og <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">dokumentationen for Produktionshærdning</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hvad Produktionshærdning kontrollerer</h2>

<p>Gennemgangen dækker ni søjler. Hver søjle har sin egen gennemgangsagent og et sæt kontroller.</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Søjle</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Kontroller</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Typiske mangler i vibe-kodede apps</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Sikkerhed</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">For åben rækkeniveau-sikkerhed, ingen server-side autorisation, svage sessioner, eksponerede hemmeligheder, ingen rate limiting eller sikkerhedsheadere</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Data &amp; Database</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Ingen versionerede migreringer, ubegrænsede forbindelser, manglende begrænsninger og indekser, ingen sikkerhedskopier</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Observerbarhed</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Ingen struktureret logning, korrelations-ID'er, fejlsporing eller metrikker</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Stabilitet &amp; Fejlhåndtering</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Uhåndterede undtagelser, lækkede stack traces, ingen fallback når en afhængighed fejler</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Ydeevne &amp; Skalerbarhed</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Tilstand i hukommelsen der fejler på tværs af instanser, upaginerede lister, N+1-forespørgsler, tungt arbejde i forespørgslen</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Build, Udrulning &amp; Drift</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Ikke-fastlåste runtimes, ingen CI-pipeline, containere der kører som root med indbagte hemmeligheder, ingen driftsvejledning</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Konfiguration &amp; Miljø</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Hardkodede parametre, uvaliderede miljøvariabler, konfigurationsdrift</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Test &amp; Kvalitet</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Meget lidt eller ingen automatiseret testdækning</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Privatliv &amp; Compliance</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">Persondata er ikke minimeret eller krypteret, ingen mulighed for sletning, intet revisionsspor ved følsomme handlinger</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Hver søjle har sin egen tjekliste med et ID, kravet for kontrollen og en standardalvorlighedsgrad. Sikkerhedssøjlen er den største:</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="Tjekliste for sikkerhedssøjlen (SEC-01 til SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tjeklisterne for alle ni søjler findes på fanen <strong>Full checklist</strong>.</p>

<p class="mt-4">Hver kontrol får ét af fire resultater med begrundelse samt de filer og linjeintervaller, den bygger på:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed:</strong> Kontrollen er opfyldt.</li>
<li><strong>Warning:</strong> En delvis mangel med en alvorlighedsgrad.</li>
<li><strong>Failed:</strong> En klar mangel med en alvorlighedsgrad.</li>
<li><strong>Not applicable:</strong> Kontrollen gælder ikke for din teknologistak, for eksempel rækkeniveau-sikkerhed når der ikke er nogen klienteksponeret database.</li>
</ul>

<p class="mt-6"><strong>Production Readiness Score</strong> er andelen af relevante kontroller, der består, hvor advarsler tæller halvt, med karakterer fra A til E:</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">Alvorlighedsgraden ændrer ikke scoren. Den fastlægger rækkefølgen, som tingene bør rettes i.</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="Karakterskala for produktionsparathed (A til E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>Eksempel fra bloggen:</strong> En React-beskedapp bygget i Lovable, <strong>Natter</strong> (86 filer), blev gennemgået på under seks minutter og fik scoren <strong>57, karakter D</strong>. Det mest akutte fund var, at brugeridentiteten blev leveret fuldt ud af browseren, så enhver bruger kunne udgive sig for en anden. Da appen ikke havde nogen database, ville en scanning fokuseret på rækkeniveau-sikkerhed intet have fundet.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Produktionshærdning-gennemgang af Natter" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">Trin for trin</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">Trin 1: Start et hærdningsprojekt</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>På Think4Evers introduktionsskærm (<em>"What do you need to understand or change?"</em>) vælger du <strong>Production hardening &rarr; Harden a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="Vælg Production hardening på introduktionsskærmen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>Indlæs kodebasen på én af tre måder:</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP:</strong> brug et lokalt projekt uden at forbinde en kildekodekonto</li>
<li><strong>Public GitHub URL:</strong> indsæt et offentligt repository-link og vælg gren (branch)</li>
<li><strong>Connect a repository:</strong> godkend et GitHub-, GitLab-, Bitbucket-, Git- eller SVN-repository med legitimationsoplysninger</li>
</ul>
<p class="mt-2">For en app fra Lovable eller Emergent kan du forbinde det GitHub-repository, den synkroniserer med, eller eksportére koden som en ZIP-fil.</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="Indlæs kodebasen til hærdning" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Trin 2: Lad Think4Ever kortlægge systemet</h3>

<p>Think4Ever registrerer teknologistakken og opbygger projektets koncept: forretningsflows (med rolle, skærmbillede og data for hvert trin), roller og tilladelser samt dataobjekter. Kontrollerne bedømmes op imod denne kortlægning, så gennemgangen forstår, hvad appen er beregnet til at gøre, og ikke kun hvordan koden ser ud. Gennemgangen venter, til kortlægningen er færdig.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="Opbygger koncept fra din kodebase" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Trin 3: Kør gennemgangen</h3>

<p>Én gennemgangsagent pr. søjle arbejder sig igennem sine kontroller. Hver agent læser konceptoversigten, filtræet og nøglefiler såsom afhængighedslister, Dockerfile, CI-konfiguration, README og indgangspunkter, og kan bede om flere kildefiler. Status opdateres live, og du kan lukke vinduet, mens den kører.</p>

<p class="mt-4">Gennemgangen er en <strong>statisk gennemlæsning af kildekoden</strong>. Den hverken bygger, kører eller tester din app. Værdier i <code>.env</code>-filer er skjult for gennemgangsagenterne, som kun ser variabelnavnene.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="Gennemgang af kodebasen for produktionsparathed" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Trin 4: Læs rapporten</h3>

<p>Rapportens top viser score og karakter, antal kontroller i hver status, et letforståeligt sammendrag af de mest akutte problemer, den registrerede stak, antallet af scannede filer samt den anvendte model. Brug <strong>Report Filters</strong> til at vise fejlede, advarsels-, beståede eller ikke-relevante kontroller. Hvert resultat henviser til de filer og linjer, det bygger på.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="Score for produktionsparathed og sammendrag af fund" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Brug <strong>PDF</strong> til at eksportere rapporten til dit team eller revisorer. Tidligere kørsler gemmes i gennemgangshistorikken.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="Fuld gennemgangsrapport og knappen Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Trin 5: Ret fundene</h3>

<p>Klik på <strong>Fix findings</strong> for at rette alle fejlede kontroller samt kritiske og alvorlige advarsler – op til 12 ad gangen – eller <strong>Fix this check</strong> for et enkelt fund. Vælg derefter, hvem der udfører arbejdet:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Klik på Fix findings" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="Vælg hvordan du vil rette fundene" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Think4Evers udvikleragent</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Din egen kodningsagent</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Hvordan</td>
<td class="p-3 border border-gray-200">Kører i DEV-tilstand inde i Think4Ever</td>
<td class="p-3 border border-gray-200">Kopiér rettelsesanmodningen ind i Claude Code, Cursor eller Codex</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Kontrol</td>
<td class="p-3 border border-gray-200">Viser en plan med hver fil, den vil oprette, ændre eller slette, og hvilke kontroller hver ændring retter. Intet ændres, før du klikker på <strong>Confirm &amp; Apply</strong></td>
<td class="p-3 border border-gray-200">Dit værktøj redigerer din lokale kopi under sine egne godkendelsesregler</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Pris</td>
<td class="p-3 border border-gray-200">Bruger Think4Ever-credits</td>
<td class="p-3 border border-gray-200">Bruger dit eget abonnement, ingen Think4Ever-credits</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Gem resultatet</td>
<td class="p-3 border border-gray-200">Skriver til arbejdsområdets filer. Commit og push fra <strong>Version Control</strong></td>
<td class="p-3 border border-gray-200">Genimportér den rettede kode til Think4Ever, før du kører gennemgangen igen</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="Gennemgå planlagte ændringer og Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Rettelsesanmodningen til eksterne værktøjer indeholder fundene, evidensen, anbefalingerne og de Think MCP-kald, som henter de fulde resultater og bedømmelsesregler.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Trin 6: Kør igen før hver udgivelse</h3>

<p>Klik på <strong>Run again</strong> efter hver runde af rettelser og før hver udgivelse. Den nye kørsel verificerer dine rettelser og fanger regressioner, såsom en hemmelighed der sneg sig tilbage, eller en autorisationskontrol der blev fjernet. Du kan også starte kørsler fra REST API'et (<code>POST /v1/projects/{id}/hardening/run</code>) eller via MCP, for eksempel fra en CI-pipeline.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Anbefalet vej til produktion</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>Kør din appbyggers egen sikkerhedsscanning, for eksempel Lovables kontroller før udgivelse.</li>
<li>Hærd appen med Think4Ever på tværs af alle ni søjler.</li>
<li>Kør Think4Ever-gennemgangen igen før hver udgivelse.</li>
<li>Få udført en penetrationstest før større udgivelser.</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ofte stillede spørgsmål</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Erstatter dette min appbyggers indbyggede scanning?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Bliv ved med at bruge den. Produktionshærdning dækker alle ni søjler, ikke kun sikkerhed, og fungerer på kode fra enhver kilde.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Er rapporten en SOC 2-certificering?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Den udgør dokumentation for, hvad der blev kontrolleret og fundet, hvilket hjælper ved SOC 2- og GDPR-gennemgange, men den er ikke en erklæring fra en uafhængig revisor.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Erstatter den en penetrationstest?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Den læser kildekoden uden at køre appen. Få lavet en penetrationstest før større udgivelser.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hvad sker der med min kode?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Gennemgangen læser kun den kopi, der er importeret til dit Think4Ever-arbejdsområde. Den opretter aldrig forbindelse til din computer eller dit oprindelige repository. Gennemgangsagenterne ser et sammendrag, filtræet og et begrænset sæt filer med <code>.env</code>-værdier skjult. Filer over 400 KB læses aldrig.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Skal jeg rette alt inde i Think4Ever?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Du kan sende fundene til Claude Code, Cursor eller Codex og rette dem i dit eget miljø uden at bruge Think4Ever-credits. Se <a href="/da/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Sådan gør du: Design i Think, kod i Claude</a> for at forbinde dit værktøj.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Stiger scoren, når jeg har rettet tingene?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Kør gennemgangen igen. Hver kørsel gemmes med sin egen score og sine egne vurderinger, så du kan følge fremskridt og opdage regressioner.</p>
</div>
</details>
</div>
</section>

</div>