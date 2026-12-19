---
title: 'Handleiding: "vibe-coded" applicaties productieklaar maken'
date: '2026-10-15'
seoTitle: "Een vibe-coded app productieklaar maken (checklist)"
description: 'Audit een met AI gebouwde app op beveiliging, configuratie, betrouwbaarheid, data en deployment, en herstel knelpunten vóór livegang.'
category: 'Ontwikkeling'
readTime: '6 min leestijd'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">Weet u al waarom? Ga direct naar de stapsgewijze instructies &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">Waarom "vibe-coded" apps niet klaar zijn voor enterprise-gebruik</h2>

<p>AI-appbouwers zoals Lovable en Emergent zetten een idee in enkele uren om in een werkende app. Die snelheid komt voort uit het bouwen van de <strong>happy path</strong>: het scenario waarin elke gebruiker meewerkt, elke service antwoordt en het verkeer laag blijft. Enterprise-applicaties moeten bestand zijn tegen misbruik, uitvallende afhankelijkheden en verkeerspieken, en onderhoudbaar blijven voor de engineers die ze overnemen.</p>

<p class="mt-4">Om snel een werkende demo neer te zetten nemen vibe-coded apps vaak sluiproutes die niet thuishoren in een enterprise-systeem:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>De front-end praat rechtstreeks met de database.</strong> De browser leest en schrijft data direct, uitsluitend afgeschermd door database-regels op rijniveau. Er is geen serverlaag die bedrijfslogica afdwingt, rechten controleert of invoer valideert.</li>
<li><strong>Vertrouwen ligt in de browser.</strong> Identiteit, rollen of prijzen worden door de client aangeleverd, zodat een gebruiker ze kan manipuleren.</li>
<li><strong>Secrets en instellingen zijn hardcoded.</strong> API-sleutels staan in de code en configuratie is niet per omgeving gescheiden.</li>
<li><strong>Fouten worden niet afgehandeld.</strong> Geen retries, fallbacks of gebruiksvriendelijke foutmeldingen, en stacktraces lekken naar gebruikers.</li>
<li><strong>Niemand ziet wat er gebeurt.</strong> Geen gestructureerde logging, fouttracering of statistieken.</li>
<li><strong>Gebouwd voor één gebruiker.</strong> In-memory status breekt zodra de app op meer dan één server draait en lijsten worden niet gepagineerd.</li>
<li><strong>Geen route naar productie.</strong> Geen geversioneerde databasemigraties, CI-pipeline, back-ups, tests of runbook.</li>
</ul>

<p class="mt-4">De eigen pre-publish-scans van appbouwers helpen, maar controleren alleen de beveiligingsinstellingen van één platform. Ze dekken niet de bredere enterprise-vereisten: configuratie, betrouwbaarheid, data, observability, prestaties, deployment, testen en privacy.</p>

<p class="mt-4"><strong>Think4Ever Production Hardening</strong> dicht die kloof. Het audit elke codebase — of die nu komt uit Lovable, Emergent, een coding-agent of een traditioneel team — aan de hand van een checklist voor productiegereedheid. U krijgt een score, onderbouwd bewijs voor elke bevinding en oplossingen die u goedkeurt voordat er iets wijzigt.</p>

<p class="mt-4">Verder lezen: <a href="/nl/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">Van prototype naar productie</a> en de <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">documentatie voor Production Hardening</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Wat Production Hardening controleert</h2>

<p>De review bestrijkt negen pijlers. Elke pijler heeft een eigen reviewer-agent en een reeks controles.</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Pijler</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Controles</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Typische tekortkomingen in vibe-coded apps</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Security</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">Te ruime row-level security, geen autorisatie aan de serverzijde, zwakke sessies, blootgestelde secrets, geen rate limiting of security headers</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Data &amp; Database</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Geen geversioneerde migraties, ongelimiteerde verbindingen, ontbrekende constraints en indexen, geen back-ups</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Observability</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Geen gestructureerde logging, correlatie-ID's, fouttracering of metrics</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Reliability &amp; Error Handling</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Niet-afgehandelde uitzonderingen, gelekte stacktraces, geen fallback wanneer een afhankelijkheid uitvalt</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Performance &amp; Scalability</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">In-memory status die over meerdere instanties breekt, niet-gepagineerde lijsten, N+1-query's, traag werk binnen het request</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Build, Deploy &amp; Operations</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Niet-vastgepinde runtimes, geen CI-pipeline, containers die als root draaien met ingebakken secrets, geen runbook</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Configuration &amp; Environment</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Hardcoded parameters, niet-gevalideerde omgevingsvariabelen, configuratiedrift</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Testing &amp; Quality</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Weinig of geen geautomatiseerde testdekking</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Privacy &amp; Compliance</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">Persoonsgegevens niet geminimaliseerd of versleuteld, geen verwijderroute, geen audittrail voor gevoelige acties</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Elke pijler heeft een eigen checklist met een ID, de vereiste van de controle en een standaardernstniveau. De pijler Security is de omvangrijkste:</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="Checklist voor de pijler Security (SEC-01 t/m SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">De checklists voor alle negen pijlers staan op het tabblad <strong>Full checklist</strong>.</p>

<p class="mt-4">Elke controle krijgt een van vier uitkomsten, inclusief onderbouwing en de bestanden en regelbereiken waarop het oordeel steunt:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed:</strong> aan de controle is voldaan.</li>
<li><strong>Warning:</strong> een gedeeltelijke tekortkoming, met een ernstniveau.</li>
<li><strong>Failed:</strong> een duidelijke tekortkoming, met een ernstniveau.</li>
<li><strong>Not applicable:</strong> de controle is niet van toepassing op uw stack, bijvoorbeeld row-level security wanneer er geen aan de client blootgestelde database is.</li>
</ul>

<p class="mt-6">De <strong>Production Readiness Score</strong> is het aandeel geslaagde toepasselijke controles, waarbij waarschuwingen voor de helft meetellen, ingedeeld van A tot E:</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">Het ernstniveau verandert de score niet, maar bepaalt de volgorde waarin u zaken oplost.</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="Beoordelingsschaal voor productiegereedheid (A t/m E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>Voorbeeld uit de blog:</strong> een met Lovable gebouwde React-berichtenapp, <strong>Natter</strong> (86 bestanden), werd in minder dan zes minuten doorgelicht en scoorde <strong>57, niveau D</strong>. De urgentste bevinding was dat gebruikersidentiteit volledig door de browser werd aangeleverd, waardoor elke gebruiker zich als een ander kon voordoen. Omdat de app geen database had, zou een scan die alleen naar row-level security kijkt niets hebben gevonden.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Production Hardening-review van Natter" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">Stap voor stap</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">Stap 1: Start een hardening-project</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Kies op het startscherm van Think4Ever (<em>"What do you need to understand or change?"</em>) voor <strong>Production hardening &rarr; Harden a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="Kies Production hardening op het startscherm" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>Breng de codebase op een van drie manieren binnen:</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP:</strong> gebruik een lokaal project zonder een account voor versiebeheer te koppelen</li>
<li><strong>Public GitHub URL:</strong> plak een openbare repository-link en kies de branch</li>
<li><strong>Connect a repository:</strong> autoriseer een GitHub-, GitLab-, Bitbucket-, Git- of SVN-repository met inloggegevens</li>
</ul>
<p class="mt-2">Koppel voor een app uit Lovable of Emergent de GitHub-repository waarmee deze synchroniseert, of exporteer de code als ZIP.</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="De codebase importeren voor hardening" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Stap 2: Laat Think4Ever het systeem in kaart brengen</h3>

<p>Think4Ever detecteert de tech-stack en bouwt het concept van het project op: bedrijfsstromen (met de rol, het scherm en de data voor elke stap), rollen en machtigingen, en data-objecten. De controles worden tegen deze kaart beoordeeld, zodat de review begrijpt wat de app moet doen en niet alleen hoe de code eruitziet. De review wacht totdat de kaart compleet is.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="Uw concept opbouwen vanuit uw codebase" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Stap 3: Voer de review uit</h3>

<p>Per pijler werkt één reviewer-agent alle controles af. Elke agent leest de conceptsamenvatting, de bestandsboom en kernbestanden zoals afhankelijkheidslijsten, de Dockerfile, CI-configuratie, README en startpunten, en kan zo nodig aanvullende bronbestanden opvragen. De voortgang wordt live bijgewerkt en u kunt het venster gerust sluiten terwijl de scan draait.</p>

<p class="mt-4">De review is een <strong>statische inspectie van de broncode</strong>. Uw app wordt niet gebouwd, gestart of uitgevoerd. Waarden in <code>.env</code>-bestanden blijven verborgen voor de reviewers; zij zien alleen de namen van de variabelen.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="Uw codebase doorlichten voor productie" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Stap 4: Lees het rapport</h3>

<p>De kop van het rapport toont de score en het cijfer, het aantal controles per status, een begrijpelijke samenvatting van de urgentste problemen, de herkende stack, het aantal gescande bestanden en het gebruikte model. Gebruik <strong>Report Filters</strong> om mislukte, waarschuwings-, geslaagde of niet-toepasselijke controles te tonen. Elk resultaat vermeldt de bestanden en regels waarop het gebaseerd is.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="Score voor productiegereedheid en overzicht van bevindingen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Gebruik <strong>PDF</strong> om het rapport voor uw team of auditors te exporteren. Eerdere runs blijven bewaard in de reviewgeschiedenis.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="Volledig reviewrapport en Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Stap 5: Herstel de bevindingen</h3>

<p>Klik op <strong>Fix findings</strong> om elke mislukte controle plus kritieke en hoge waarschuwingen op te lossen — tot 12 tegelijk — of kies <strong>Fix this check</strong> voor één specifieke bevinding. Kies daarna wie het werk uitvoert:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Klik op Fix findings" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="Kies hoe u bevindingen wilt oplossen" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Think4Ever developer-agent</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Uw eigen coding-agent</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Hoe</td>
<td class="p-3 border border-gray-200">Draait in DEV-modus binnen Think4Ever</td>
<td class="p-3 border border-gray-200">Kopieer het herstelverzoek naar Claude Code, Cursor of Codex</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Controle</td>
<td class="p-3 border border-gray-200">Toont een plan met elk bestand dat wordt aangemaakt, gewijzigd of verwijderd en welke controles elke wijziging verhelpt. Er verandert niets totdat u op <strong>Confirm &amp; Apply</strong> klikt</td>
<td class="p-3 border border-gray-200">Uw tool bewerkt uw lokale kopie volgens de eigen goedkeuringsregels</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Kosten</td>
<td class="p-3 border border-gray-200">Verbruikt Think4Ever-credits</td>
<td class="p-3 border border-gray-200">Gebruikt uw eigen abonnement, geen Think4Ever-credits</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Resultaat opslaan</td>
<td class="p-3 border border-gray-200">Schrijft naar de bestanden in de werkruimte. Commit en push via <strong>Version Control</strong></td>
<td class="p-3 border border-gray-200">Importeer de gecorrigeerde code opnieuw in Think4Ever voordat u de review opnieuw draait</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="Geplande wijzigingen beoordelen en Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Het herstelverzoek voor externe tools bevat de bevindingen, het bewijs, de aanbevelingen en de Think MCP-aanroepen waarmee de volledige resultaten en beoordelingsregels worden opgehaald.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Stap 6: Voer voor elke release opnieuw uit</h3>

<p>Klik na elke ronde van verbeteringen en voor elke release op <strong>Run again</strong>. De nieuwe scan controleert uw oplossingen en vangt regressies op, zoals een secret dat weer in de code sloop of een autorisatiecontrole die werd verwijderd. U kunt runs ook starten via de REST API (<code>POST /v1/projects/{id}/hardening/run</code>) of via MCP, bijvoorbeeld vanuit een CI-pipeline.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Aanbevolen route naar productie</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>Voer de eigen beveiligingsscan van uw appbouwer uit, zoals de pre-publish-controles van Lovable.</li>
<li>Voer hardening uit op de app met Think4Ever over alle negen pijlers.</li>
<li>Draai de Think4Ever-review voor elke release opnieuw.</li>
<li>Laat vóór grote releases een penetratietest uitvoeren.</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Veelgestelde vragen</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Vervangt dit de ingebouwde scan van mijn appbouwer?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nee. Blijf die vooral gebruiken. Production Hardening bestrijkt alle negen pijlers, niet alleen beveiliging, en werkt op code uit elke bron.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Is het rapport een SOC 2-certificering?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nee. Het levert bewijs van wat is gecontroleerd en aangetroffen, wat helpt bij SOC 2- en AVG-audits, maar het is geen verklaring van een onafhankelijke auditor.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Vervangt het een penetratietest?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nee. Het leest de broncode zonder de app uit te voeren. Laat vóór grote releases een penetratietest uitvoeren.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Wat gebeurt er met mijn code?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>De review leest alleen de kopie die in uw Think4Ever-werkruimte is geïmporteerd. Er wordt nooit verbinding gemaakt met uw computer of uw oorspronkelijke repository. Reviewers zien een samenvatting, de bestandsboom en een beperkte set bestanden, met <code>.env</code>-waarden verborgen. Bestanden groter dan 400 KB worden nooit gelezen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Moet ik alles binnen Think4Ever oplossen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nee. U kunt de bevindingen naar Claude Code, Cursor of Codex sturen en ze in uw eigen omgeving oplossen zonder Think4Ever-credits te gebruiken. Zie <a href="/nl/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Handleiding: ontwerpen in Think, coderen in Claude</a> om uw tool te verbinden.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Stijgt de score nadat ik zaken heb opgelost?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Draai de review opnieuw. Elke run wordt opgeslagen met een eigen score en oordelen, zodat u de voortgang kunt volgen en regressies direct opmerkt.</p>
</div>
</details>
</div>
</section>

</div>
