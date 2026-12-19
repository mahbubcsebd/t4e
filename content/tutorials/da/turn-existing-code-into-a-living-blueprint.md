---
title: "Sådan forvandler du kode til et levende blueprint"
date: '2026-10-10'
description: "Lær, hvordan Think4Ever analyserer dit eksisterende repository og skaber et komplet sæt designartefakter, der holder trit med koden i dit projekt."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overblik</h2>
<p>Udviklere skriver kode hurtigere end nogensinde før med AI-assistenter – ofte på bekostning af arkitektonisk kontekst og forretningsregler. Manuelle kodegennemgange og tests fanger nogle fejl, men de afhænger af designdokumenter, som nogen holder opdateret i hånden. Think4Ever analyserer dit eksisterende repository og skaber et <strong>levende blueprint</strong>: et komplet sæt designartefakter, der automatisk holder trit med koden.</p>

<p class="mt-4">Ud fra din kode opbygger Think4Ever:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Kravspecifikationer</strong></li>
<li><strong>Funktionel arkitektur:</strong> hvert skærmbillede og hvert flow fra start til slut</li>
<li><strong>Applikationens tekniske arkitektur:</strong> frontend-UI, backend-API'er og datamodel, hvor hver blok er kortlagt til sine filer</li>
<li><strong>Konceptkort:</strong> et systemkort over skærmbilleder og byggesten med letforståelige beskrivelser</li>
<li><strong>Forretningsflows</strong> og <strong>forretningsregler</strong></li>
<li><strong>UI-design</strong> og <strong>dataobjekter</strong></li>
<li><strong>Roller &amp; tilladelser</strong> samt integrationskort, API-endepunkter, tilstands- og livscyklushændelser, jobs, miljøer og konfiguration</li>
</ul>

<p class="mt-4">Brug det til at introducere nye udviklere, gennemgå et system før ændringer, eller bringe en eksisterende app ind i Think4Ever, så nyt arbejde forbliver tro mod designet.</p>

<p class="mt-4">Denne vejledning følger det offentlige eksempel <a href="https://github.com/OpenAPITools/openapi-petstore" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAPI Petstore</a>, et Spring Boot-API til kæledyr, ordrer og brugere. At analysere eksisterende kode er ét af to udgangspunkter. Det andet er at designe ud fra hensigt, som gennemgås i <a href="/da/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sådan gør du: Byg en applikation ud fra hensigt</a>. Begge fører til det samme levende blueprint.</p>

<p class="mt-4"><strong>Se det først:</strong> oplev hele forløbet i den to minutter lange <a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Kode &rarr; Design-video</a>, som også findes på forsiden af <a href="/da/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 1: Hent din kode ind</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Vælg Analyze existing code.</strong> Når du starter et projekt, spørger Think4Ever <em>"What do you need to understand or change?"</em> Vælg <strong>Analyze existing code &rarr; Analyze a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-1.jpg" alt="What do you need to understand or change?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>Peg Think4Ever på repositoriet.</strong> Denne vejledning importerer fra en offentlig GitHub-URL. Indtast <strong>Repository URL</strong>, for eksempel <code>https://github.com/OpenAPITools/openapi-petstore.git</code>, og <strong>Branch</strong>, for eksempel <code>main</code>.</li>
<li><strong>Klik på Import.</strong> Think4Ever downloader et øjebliksbillede af repositoriet ind i din projektmappe og begynder at kortlægge systemet.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-2.jpg" alt="Importér fra en offentlig GitHub-URL" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 2: Lad Think4Ever analysere koden</h2>
<p>Think4Ever læser kodebasen fil for fil og opbygger koncept, forretningsflows, dataobjekter og tilladelser undervejs. En bjælke øverst viser fremdriften, for eksempel <strong>0/26 files</strong>. Hold siden åben: konceptet synkroniseres automatisk, når analysen er færdig.</p>

<p class="mt-4">Mens den arbejder, udfyldes <strong>Project Structure Map</strong>. Beslægtet kode grupperes i domæner som Pet Inventory Management, Order Management og User Account Management. Hvert fund skrives i almindeligt sprog, mærkes med domæne, rolle og teknologi og linkes til de kildefiler, det stammer fra.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-3.jpg" alt="Kort over projektstruktur" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Når analysen er færdig, har du et komplet applikationsblueprint for kodebasen. Næste trin viser, hvordan du udforsker det.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 3: Udforsk blueprintet</h2>
<p>Blueprintet er organiseret i faner øverst i projektet: <strong>Requirements</strong>, <strong>Functional Architecture</strong>, <strong>Concept</strong>, <strong>Business Flows</strong>, <strong>Roles &amp; Permissions</strong>, <strong>Business Rules</strong>, <strong>UI Designs</strong> med flere. For Petstore fandt Think4Ever 10 skærmbilleder, 10 forretningsflows, 11 forretningsregler, 6 dataobjekter og 4 roller.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Skærmbilleder og byggesten</h3>
<p>Fanen <strong>Concept</strong> er et systemkort over hvert kodemodul, og hvordan blokkene hænger sammen. Start med den fulde visning for et hurtigt overblik, og zoom derefter ind på en vilkårlig node for at gå i dybden. Brug den til at forstå designet som helhed, kontrollere at det er funktionelt komplet, og kortlægge afhængigheder.</p>

<p class="mt-4">Hvert skærmbillede og hver blok viser sine felter, knapper og links. Petstore blev inddelt i fire moduler: API Portal &amp; Auth, Pet Management, Store &amp; Orders og User Management. Kunderejsen vises også: autorisation, browsing, visning af et kæledyr, bestilling og ordrehåndtering.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-4.jpg" alt="Systemkort i fanen Concept" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Åbn en hvilken som helst blok for at læse dens <strong>Summary</strong>: hvad du kan gøre på skærmbilledet, hvor det passer ind i appen, hvem der bruger det, og ting der er værd at vide. Du kan kopiere resuméet eller genopbygge det.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-5.jpg" alt="Resumé-modal" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Funktionel og teknisk arkitektur</h3>
<p>Fanen <strong>Functional Architecture</strong> kortlægger hele applikationskonceptet: alle skærmbilleder og flows fra ende til anden. Du behøver ikke længere læse koden for at forstå, hvad applikationen gør.</p>

<p class="mt-4"><strong>Applikationens tekniske arkitektur</strong> dækker hele stakken: frontend-UI, backend-API'er og datamodel. Komponenter er grupperet efter lag, for eksempel klient, web-/API-server, applikationstjenester, datalager, sikkerhed &amp; autorisation samt CI/CD &amp; udrulning. Hver blok viser sine teknologier og linker til de specifikke filer, scripts og konfigurationsmoduler bag den. Klik på en gruppe for at se dens runtime, komponenter, kildefiler og relationer.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-6.jpg" alt="Teknisk arkitektur" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Forretningsflows</h3>
<p>Fanen <strong>Business Flows</strong> kortlægger hver proces fra udløser til resultat, inklusive succes- og fejlveje samt de data, hvert trin berører. Klik på et flow for at se beskrivelse, udløser, aktører og nummererede trin. For eksempel Pet Search &amp; Discovery: validér statusværdier, spørg i repositoriet, og returnér derefter listen over kæledyr eller en 400-fejl.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-7.jpg" alt="Forretningsflows" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Brug flowsene til at kontrollere og udfylde UX-interaktioner, tilstandsændringer og forretningslogik, så designet bliver komplet.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Forretningsregler</h3>
<p>Fanen <strong>Business Rules</strong> lister de regler, der gemmer sig i koden – både i almindeligt sprog og som et kort udtryk. Hver regel viser sin type (begrænsning, validering eller automatisering), sin alvorlighedsgrad, den roadmap-fase den hører til, de objekter og flows den berører, og hvad der sker <strong>ved overtrædelse</strong> (on violation). For eksempel: "Username is the unique business key", som afvises med en 400-fejl, hvis brugernavnet allerede findes.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-8.jpg" alt="Forretningsregler" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Når applikationen, forretningen eller compliance-kravene ændrer sig, kan du tilføje nye regler her, så blueprintet fortsat dokumenterer, hvorfor koden opfører sig, som den gør.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Dataobjekter</h3>
<p>Visningen <strong>Data Objects</strong> viser hver entitets felter, typer og nøgler, samt hvordan entiteterne hænger sammen, såsom at et kæledyr tilhører en kategori, eller mange ordrer pr. kæledyr.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-9.jpg" alt="Dataobjekter" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 4: Ændr systemet med tryghed</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Forfin designet</h3>
<p>Blueprintet kan redigeres. Åbn en blok i fanen <strong>Concept</strong> og klik på redigér for at ændre:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>dens navn og beskrivelse</li>
<li>den <strong>roadmap-fase</strong>, den hører til, for eksempel Phase 2: Security &amp; Authorization</li>
<li>dens <strong>items</strong>: felterne, knapperne og afkrydsningsfelterne på skærmbilledet. Brug <strong>Add New Item</strong> eller <strong>Remove</strong>.</li>
<li>dens <strong>connections</strong> til andre skærmbilleder med den handling, der forbinder dem. Brug <strong>Add New Connection</strong> eller <strong>Remove</strong>.</li>
</ul>

<p class="mt-4">Klik derefter på <strong>Save</strong>. Du kan også bede ThinkBrain i chatten om at foretage ændringerne for dig.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-10.jpg" alt="Modalen Redigér blok" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Hold hver ændring tro mod hensigten</h3>
<p>Planlæg ændringer op imod blueprintet, før du rører koden. Sammenlign en foreslået implementering med de godkendte forretningsregler, og brug flows, dataobjekter og arkitektur til at se, hvad en ændring ellers påvirker.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Byg med de værktøjer, du allerede bruger</h3>
<p><strong>Think MCP Server</strong> gør det gennemgåede blueprint tilgængeligt for dine kodningsværktøjer gennem Model Context Protocol, herunder Claude Code, Codex, Cursor, VS Code, Gemini CLI, Devin og Windsurf. Uanset hvilket værktøj eller hvilken model der skriver koden, arbejder den ud fra det samme design. For hele opsætningen med Claude Code, se <a href="/da/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sådan gør du: Design i Think, kod i Claude</a>. Vil du hellere lade Think4Ever-agenter bygge eller udvide appen, så følg Trin 4 i <a href="/da/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sådan gør du: Byg en applikation ud fra hensigt</a>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-11.jpg" alt="Think MCP Server" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Klarhed, sammenhæng og kontrol</h3>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Klarhed</strong> om hvordan hele systemet fungerer – for hver rolle</li>
<li><strong>Sammenhæng</strong> om virkningerne af hver ændring, kontrolleret op imod godkendte forretningsregler</li>
<li><strong>Kontrol</strong> over arbejdet på tværs af dine kodningsværktøjer, modeller og miljøer</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tips og ofte stillede spørgsmål</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hold siden åben under analysen.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Konceptet synkroniseres automatisk, når analysen er færdig.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Start med resuméerne.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Når du introducerer nogen nye, så lad dem læse skærmresuméerne og forretningsflowsene først og derefter arkitekturen. Det er langt hurtigere end at læse koden.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kontrollér forretningsreglerne.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>De regler, Think4Ever finder, er ofte den logik, ingen skrev ned. Gennemgå dem med forretningsejeren og ret alt, der ikke stemmer overens med hensigten.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ændrer Think4Ever mit repository?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Importen tager et øjebliksbillede af repositoriet ind i din Think4Ever-projektmappe. Selve kilderepositoriet ændres ikke.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hvad hvis koden ændres senere?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Bed Think4Ever om en ny scanning af koden. Den opdaterer strukturen og koncepterne, så blueprintet matcher koden igen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kan jeg starte fra en idé i stedet?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Vælg <strong>Design from intent</strong>. Se <a href="/da/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sådan gør du: Byg en applikation ud fra hensigt</a>.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">Klar til at prøve det? Skab dit første levende blueprint gratis på <a href="/da/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> og vælg <strong>Analyze existing code</strong>.</p>
</section>
