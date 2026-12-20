---
title: 'Sådan flytter du din Anything-app til Think4Ever'
seoTitle: 'Flyt din Anything-app (Create) til Think4Ever før lukning'
date: '2026-12-10'
description: 'Anything lukker ned. Flyt din Anything-app til Think4Ever: eksportér koden, forbind din Neon Postgres-database, udgiv med HTTPS og arbejd videre.'
author: 'Sunil'
category: 'Migrering'
readTime: '10 min læsning'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overblik</h2>

<p class="mt-4">Du kan nu flytte en app, du har bygget med Anything (anything.com), til Think4Ever. Det er en webapp med egne sider, egne funktioner og en Postgres-database. <strong>Du medbringer eksporten af din app, angiver adressen på din egen database og trykker på Publish.</strong> Cirka et minut senere er appen online på sin egen adresse med sine sider, funktioner og poster – og derfra videreudvikler du den her.</p>
<p class="mt-4">Denne vejledning følger ét eksempel: websitet for en lokalsamfundsfond med projekter, donationer og frivillige.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Hvad du skal bruge:</strong> eksporten af din app fra Anything (én ZIP-fil) og din egen Postgres-database hos Neon. En gratis er nok. Anything lukker sin hosting den 4. januar 2027 og sletter alt, der ikke er eksporteret, den 4. marts 2027.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hvad Think4Ever gør af sig selv</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Genkender, at appen er bygget med Anything, uanset hvor eksporten har placeret filerne.</li>
<li>Bygger appens sider og funktioner og kører dem samlet på én adresse, præcis som de kørte i Anything.</li>
<li>Kontrollerer adressen på din database, før noget bliver bygget.</li>
<li>Indlæser appens poster i din database fra Anythings databaseeksport.</li>
<li>Opretter tabellerne til login, når appen har brugerkonti, samt den hemmelighed som login signeres med.</li>
<li>Giver appen en adresse med HTTPS og lægger den online.</li>
<li>Kontrollerer, om den udgivne app er startet, og om databasen svarer, og giver dig besked.</li>
<li>Kører de databaseændringer, som agenten skriver senere, hver gang du opdaterer appen.</li>
</ul>
<p class="mt-4">Opret en konto hos Think4Ever på <a href="/da/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, før du går i gang.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hvad flytter med, og hvad bliver tilbage</h2>

<p class="mt-4">Nogle dele af din app flytter med koden. Andre bliver i Anything, og dem erstatter du med noget af dit eget.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Del af din app</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Efter flytningen</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Appens kode, sider og funktioner</td>
<td class="py-3 px-4 text-gray-800">I dit Think4Ever-projekt. Herfra ændrer du den her.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Databasen</td>
<td class="py-3 px-4 text-gray-800">Din egen Postgres-database hos Neon. Anything brugte samme type, så appen fungerer med den, som den er.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Poster og data</td>
<td class="py-3 px-4 text-gray-800">De følger med: filen <code>production.sql</code> fra eksporten indlæses i din database ved første udgivelse.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Dine brugeres konti</td>
<td class="py-3 px-4 text-gray-800">De er også poster og følger med. Folk logger ind med den e-mail og adgangskode, de allerede havde.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Indbyggede tjenester i Anything (AI og andre integrationer)</td>
<td class="py-3 px-4 text-gray-800">De besvares af Anythings egne servere og stopper, når Anything lukker dem. Vinduet viser navnene på dem, din app bruger; agenten her kan erstatte dem med din egen tjeneste.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Filer uploadet af dine brugere</td>
<td class="py-3 px-4 text-gray-800">Tidligere uploadede filer bliver liggende dér, hvor deres links peger. Nye uploads kræver dit eget fil-lager; agenten kan tilføje ét.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Betalinger</td>
<td class="py-3 px-4 text-gray-800">Indtast den hemmelige nøgle fra din egen Stripe-konto i indstillingerne. Frigiv først Stripe-kontoen hos Anything, når appen er live her.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mobilappen</td>
<td class="py-3 px-4 text-gray-800">Publish App lægger webappen online. Mobilappen bliver ikke bygget af den.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 1: Hent din app ud af Anything</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Log ind på <strong>anything.com/migrate</strong>, vælg <strong>Export</strong> og tryk på <strong>Continue to export</strong>.</li>
<li>Vælg dit projekt og tryk på <strong>Export selected</strong>. Anything sender dig en e-mail med et link til én ZIP-fil med appens kode, database, aktiver og hemmeligheder.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Hvis du kun har appens kode</strong> (<strong>Code → Download Project</strong>), skal du hente posterne særskilt: åbn databasevisningen i Anything og tryk på <strong>Export database</strong>. Den ZIP-fil, du modtager, indeholder to filer; <code>production.sql</code> er filen med posterne fra din live-app. Trin 4 viser, hvor den skal tilføjes.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 2: Opret en database</h2>

<p class="mt-4">Inde i Anything opbevares din apps database af Anything. Her bruger appen en Postgres-database, der er din egen. Hvis du allerede har én hos Neon, så tag forbindelsesstrengen og gå videre til trin 3. Hvis ikke, tager en gratis database to minutter:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Opret en konto og et projekt på <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a>. Enhver region fungerer; den tættest på dine brugere er bedst.</li>
<li>Tryk på <strong>Connect</strong> på projektsiden, tryk på <strong>Show password</strong> og kopiér forbindelsesstrengen. Den ser ud som <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Brug en ny, tom database.</strong> Posterne fra eksporten lægges ind i en database, der endnu ikke har appens tabeller.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 3: Importér eksporten</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tryk på <strong>Create New Project</strong> i Think4Ever. På den første skærm vælger du <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Think4Evers startskærm med Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Vælg <strong>Upload a ZIP</strong>. Hvis du har koden liggende i et GitHub-repository, vælger du i stedet <strong>Public GitHub URL</strong> eller <strong>Connect a repository</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Vælg Upload a ZIP, Public GitHub URL eller Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Vælg ZIP-filen med eksporten og tryk på <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Upload projektet som ZIP med eksportfilen valgt" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 4: Udgiv</h2>

<p class="mt-4">Når eksporten er indlæst, åbner vinduet <strong>Publish App</strong> automatisk. Den første linje viser, hvad der blev fundet: en React-app med egne funktioner, bygget med Anything, med en PostgreSQL-database. Herunder viser vinduet, hvad der følger med, og hvad der ikke gør. Det beder om én ting.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="Vinduet Publish App før forbindelsesstrengen er indtastet" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Vælg adressen. Et navn er allerede udfyldt; ret det, hvis du vil. Linjen under feltet viser med det samme, om adressen er ledig.</li>
<li>Indsæt forbindelsesstrengen fra trin 2 i <strong>Database connection string</strong>. Den sendes direkte til det sted, hvor din app kører; Think4Ever gemmer den ikke.</li>
<li>Tryk på <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="Vinduet Publish App med adresse og forbindelsesstreng udfyldt" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Forbindelsesstrengen testes, før noget bygges. Hvis adgangskoden er forkert, der stadig står en pladsholder i den, eller databasen ikke ligger hos Neon, giver vinduet besked med det samme, og intet udgives.</p>
<p class="mt-4">Vinduet viser hvert trin. Det tager cirka et minut. Du kan lukke vinduet; udgivelsen fortsætter i baggrunden.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="Vinduet Publish App viser hvert trin i udgivelsen" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Hvis din ZIP kun indeholder koden</h3>

<p class="mt-4">Vinduet fortæller i så fald, at posterne ikke fulgte med projektet. Tryk på <strong>Add the database export (.sql)</strong> og vælg filen <code>production.sql</code> fra trin 1. Den indlæses i din database, når du udgiver.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="Vinduet Publish App beder om databaseeksport når ZIP kun indeholder kode" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 5: Din app er online</h2>

<p class="mt-4">Vinduet viser adressen. Nedenunder fortæller Think4Ever, hvad kontrollen af den udgivne app viste: appen svarer, og det samme gør databasen. Næste linje viser, hvor mange tabeller og poster der blev importeret.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="Appen er online, og databasen svarer" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Hvis databasen ikke svarer, viser samme sted hvorfor og hvad der skal ændres.</p>
<p class="mt-4">Appen på sin nye adresse med sine poster:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="Den udgivne fondsside på sin nye adresse med alle poster" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 6: Redigér appen</h2>

<p class="mt-4">Tryk på knappen <strong>Dev Mode</strong>. Din apps filer vises til højre, chatten med udvikleragenten ligger til venstre, og toppen af siden viser, hvor appen er online.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode med udvikleragentens chat og appens filer" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bed om en ændring med dine egne ord, ligesom du gjorde i Anything. Skriv ændringen, og at du vil have den online, i én besked:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a location to projects: a new text column "location" in the database with the default value "Riverside district". Return it from the functions that read projects, and show it on each project card of the home page, under the title, as "Location: ...". Then update the live app.</p>
</blockquote>

<p class="mt-4">Agenten viser først, hvad den har tænkt sig at gøre. <strong>Intet ændres, før du trykker på Confirm &amp; Apply.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="Liste over planlagte ændringer med Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Derefter ændrer den koden og opdaterer live-appen. Denne ændring krævede en ny kolonne i databasen: agenten skrev den som en lille SQL-fil i projektet, og Think4Ever kørte den fil i din database, før den nye version gik online. Der skal intet tastes eller indsættes manuelt. I dette eksempel tog det lidt over to minutter.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="Udvikleragenten melder, at ændringen er udført og live" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Appen på sin adresse med ændringen:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="Live-appen viser lokationen på hvert projektkort" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Hvis du beder om en ændring uden at bede om at få den lagt online, ændrer agenten kun koden. Læg den online senere med <strong>Update the app</strong>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 7: Test appen</h2>

<p class="mt-4">Spørg i den samme chat:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: open the home page and check that each of the three project cards shows "Location: Riverside district". Then open the page /admin and check that the dashboard shows the total raised and the recent donations.</p>
</blockquote>

<p class="mt-4">Testeragenten åbner din udgivne app i sin egen browser, klikker sig igennem den som et menneske og rapporterer, hvad der virker, og hvad der ikke gør. Et problem, den finder, gemmes som en fejl (issue), du kan give videre til udvikleragenten.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="Testeragenten klikker igennem live-appen og rapporterer resultatet" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Testeren arbejder på appen, som er online, så udgiv en ændring, før du beder om at få den testet.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 8: Start, stop og opdatér</h2>

<p class="mt-4">Alt findes i ét vindue, <strong>Publish App</strong>. I Dev Mode ligger det i menuen <strong>Run</strong>; i Design Mode findes det under <strong>MCP &amp; Tools</strong>.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Du vil gerne</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Gør dette</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Start appen (læg den online)</td>
<td class="py-3 px-4 text-gray-800">Tryk på <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Læg en kodeændring online</td>
<td class="py-3 px-4 text-gray-800">Tryk på <strong>Update the app</strong>, eller bed agenten: "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Stop appen</td>
<td class="py-3 px-4 text-gray-800">Tryk på <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Start den igen efter et stop</td>
<td class="py-3 px-4 text-gray-800">Indsæt forbindelsesstrengen igen og tryk på <strong>Publish</strong>. Adressen huskes, og dine poster ligger i databasen</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Gå tilbage til en tidligere tilstand af filerne</td>
<td class="py-3 px-4 text-gray-800">Tryk på <strong>Versions</strong> og vælg den, du vil have</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Se hvorfor en opdatering ikke blev færdig</td>
<td class="py-3 px-4 text-gray-800">Vinduet viser årsagen. <strong>Show the build log</strong> åbner hele loggen</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Brug dit eget domæne</td>
<td class="py-3 px-4 text-gray-800">Skriv det under <strong>Your own domain</strong> og tryk på <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Skift databasen eller en nøgle til en anden tjeneste</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, og derefter <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> spørger først. Adressen holder op med at svare inden for cirka et halvt minut. Dit projekt, din kode og posterne i din database bliver ikke berørt.</p>
<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-15.jpg" alt="Dialogboksen Take the app offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">For at starte appen igen indsætter du forbindelsesstrengen og trykker på <strong>Publish</strong>. Think4Ever gemmer ikke forbindelsesstrengen, så den spørger efter den én gang til; adressen huskes.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="Vinduet Publish App med knappen Versions, klar til at udgive igen" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Produktionshærdning</h2>

<p class="mt-4">Læs hvordan det fungerer i <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">dokumentationen for Produktionshærdning</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ofte stillede spørgsmål</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hvornår lukker Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (tidligere Create) lukker sin hosting den 4. januar 2027 og sletter det, der ikke er eksporteret, den 4. marts 2027. Eksportér din app inden da.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hvad skal jeg bruge for at flytte min Anything-app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Eksporten af din app fra Anything (én ZIP-fil), en Postgres-database af din egen hos Neon (en gratis er nok) og en Think4Ever-konto.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Følger mine poster med appen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Think4Ever lægger appens poster ind i din egen database ud fra Anythings databaseeksport. Når appen har brugerkonti, opretter den også tabellerne til login.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hvor lang tid tager det at udgive en Anything-app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Cirka et minut efter at du trykker på Publish. Think4Ever kontrollerer først adressen på din database, bygger siderne og funktionerne, giver appen en adresse med HTTPS og tjekker, om den udgivne app startede, og om databasen svarer.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Sammenlign Think4Ever med andre AI-appbyggere</a></p>
</section>
