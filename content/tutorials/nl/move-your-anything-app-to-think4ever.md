---
title: 'Handleiding: uw Anything-app verhuizen naar Think4Ever'
seoTitle: 'Anything stopt: verhuis uw Anything-app naar Think4Ever'
date: '2026-12-10'
description: 'Anything stopt. Verhuis uw Anything-app naar Think4Ever: exporteer, koppel een eigen Neon Postgres-database, publiceer met HTTPS en werk hier verder.'
author: 'Sunil'
category: 'Migratie'
readTime: '10 min leestijd'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overzicht</h2>

<p class="mt-4">U kunt nu een app die u hebt gebouwd met Anything (anything.com) overzetten naar Think4Ever. Het gaat om een webapplicatie met eigen pagina's, functies en een Postgres-database. <strong>U levert de export van uw app aan, geeft het adres van uw eigen database op en drukt op Publish.</strong> Ongeveer een minuut later staat de app online op een eigen adres, met zijn pagina's, functies en gegevens, en vanaf dat moment past u hem hier verder aan.</p>
<p class="mt-4">Deze handleiding volgt één voorbeeld: de site van een buurtschapfonds met projecten, donaties en vrijwilligers.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Wat u nodig hebt:</strong> de export van uw app uit Anything (één ZIP-bestand) en een eigen Postgres-database bij Neon. Een gratis database is voldoende. Anything schakelt zijn hosting uit op 4 januari 2027 en verwijdert niet-geëxporteerde data op 4 maart 2027.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Wat Think4Ever zelf doet</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Herkent dat de app met Anything is gemaakt, ongeacht waar de export de bestanden heeft geplaatst.</li>
<li>Bouwt de pagina's en functies van de app op en draait ze samen op één adres, net zoals ze in Anything draaiden.</li>
<li>Controleert het adres van uw database voordat er iets wordt gebouwd.</li>
<li>Zet de records van uw app in uw database vanuit de database-export van Anything.</li>
<li>Maakt de tabellen voor inloggen aan wanneer de app accounts heeft, plus het secret waarmee sessies worden ondertekend.</li>
<li>Geeft de app een HTTPS-adres en zet deze online.</li>
<li>Controleert bij de gepubliceerde app of deze is gestart en of de database reageert, en meldt dit aan u.</li>
<li>Voert databasewijzigingen uit die de agent later schrijft, telkens wanneer u de app bijwerkt.</li>
</ul>
<p class="mt-4">Registreer u bij Think4Ever via <a href="/nl/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> voordat u begint.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Wat meeverhuist en wat blijft staan</h2>

<p class="mt-4">Sommige onderdelen van uw app verhuizen mee met de code. Andere blijven bij Anything achter en vervangt u door een eigen dienst.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Onderdeel van uw app</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Na de verhuizing</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">De code van de app, pagina's en functies</td>
<td class="py-3 px-4 text-gray-800">Staat in uw Think4Ever-project. U bewerkt die voortaan hier.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">De database</td>
<td class="py-3 px-4 text-gray-800">Een eigen Postgres-database bij Neon. Anything gebruikte hetzelfde type, zodat de app er direct mee werkt.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">De gegevens (records)</td>
<td class="py-3 px-4 text-gray-800">Deze verhuizen mee: het bestand <code>production.sql</code> uit de export wordt bij de eerste publicatie in uw database geladen.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Accounts van uw gebruikers</td>
<td class="py-3 px-4 text-gray-800">Dit zijn eveneens records en ze verhuizen mee. Mensen loggen in met het e-mailadres en wachtwoord dat zij hadden.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ingebouwde services van Anything (de AI en overige integraties)</td>
<td class="py-3 px-4 text-gray-800">Deze worden afgehandeld door de eigen servers van Anything en stoppen zodra Anything ze uitzet. Het venster benoemt welke services uw app gebruikt; de agent hier kan ze vervangen door een eigen dienst.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Bestanden geüpload door uw gebruikers</td>
<td class="py-3 px-4 text-gray-800">Eerder geüploade bestanden blijven bereikbaar zolang hun links werken. Voor nieuwe uploads is eigen opslag nodig; de agent kan die toevoegen.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Betalingen</td>
<td class="py-3 px-4 text-gray-800">Vul de geheime sleutel van uw eigen Stripe-account in bij de instellingen. Koppel het Stripe-account bij Anything pas los nadat de app hier live staat.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">De mobiele app</td>
<td class="py-3 px-4 text-gray-800">Publish App zet de webapplicatie online. De mobiele app wordt hiermee niet gebouwd.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 1: Haal uw app uit Anything</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Meld u aan op <strong>anything.com/migrate</strong>, kies <strong>Export</strong> en klik op <strong>Continue to export</strong>.</li>
<li>Selecteer uw project en klik op <strong>Export selected</strong>. Anything mailt u een link naar één ZIP-bestand met de code, de database, de assets en de secrets van de app.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Hebt u alleen de code van de app</strong> (<strong>Code → Download Project</strong>), haal dan de gegevens apart op: open de databaseviewer in Anything en klik op <strong>Export database</strong>. De ZIP die u krijgt bevat twee bestanden; <code>production.sql</code> bevat de records van uw live-app. Stap 4 laat zien waar u dat toevoegt.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 2: Maak een database aan</h2>

<p class="mt-4">Binnen Anything wordt de database van uw app door Anything beheerd. Hier gebruikt de app een Postgres-database van uzelf. Hebt u er al één bij Neon, pak dan de connection string en ga door naar stap 3. Zo niet, dan maakt u binnen twee minuten een gratis database aan:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Maak op <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a> een account en een project aan. Elke regio werkt; de regio het dichtst bij uw gebruikers is het beste.</li>
<li>Klik op de projectpagina op <strong>Connect</strong>, klik op <strong>Show password</strong> en kopieer de connection string. Deze ziet eruit als <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Gebruik een nieuwe, lege database.</strong> De records uit de export worden geplaatst in een database waarin nog geen tabellen van de app aanwezig zijn.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 3: Importeer de export</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Klik in Think4Ever op <strong>Create New Project</strong>. Kies op het eerste scherm voor <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Het startscherm van Think4Ever met Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Kies <strong>Upload a ZIP</strong>. Staat uw code in een GitHub-repository, kies dan in plaats daarvan <strong>Public GitHub URL</strong> of <strong>Connect a repository</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Kies Upload a ZIP, Public GitHub URL of Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Kies het ZIP-bestand van de export en klik op <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Upload uw project als ZIP met het gekozen exportbestand" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 4: Publiceer</h2>

<p class="mt-4">Zodra de export is binnengehaald, opent het venster <strong>Publish App</strong> vanzelf. De eerste regel meldt wat is herkend: een React-app met eigen functies, gemaakt met Anything, met een PostgreSQL-database. Daaronder toont het venster wat meeverhuist en wat niet. Het vraagt nog om één gegeven.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="Het venster Publish App voordat de connection string is ingevuld" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Kies het adres. Er is al een naam ingevuld; pas die gerust aan. De regel onder het veld geeft direct aan of het adres beschikbaar is.</li>
<li>Plak de connection string uit stap 2 bij <strong>Database connection string</strong>. Deze gaat rechtstreeks naar de plek waar uw app draait; Think4Ever bewaart hem niet.</li>
<li>Klik op <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="Het venster Publish App met adres en connection string ingevuld" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">De connection string wordt getest voordat er iets wordt gebouwd. Als het wachtwoord niet klopt, er nog een placeholder in staat of de database niet bij Neon staat, meldt het venster dat direct en wordt er niets gepubliceerd.</p>
<p class="mt-4">Het venster toont elke stap. Dit duurt ongeveer een minuut. U kunt het venster sluiten; het publiceren gaat door.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="Het venster Publish App met elke stap van het publiceren" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Als uw ZIP alleen de code bevat</h3>

<p class="mt-4">Het venster geeft dan aan dat de records niet met het project zijn meegekomen. Klik op <strong>Add the database export (.sql)</strong> en kies het bestand <code>production.sql</code> uit stap 1. Het wordt tijdens het publiceren in uw database gezet.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="Het venster Publish App vraagt om de database-export wanneer de ZIP alleen code bevat" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 5: Uw app staat online</h2>

<p class="mt-4">Het venster toont het adres. Daaronder vermeldt Think4Ever wat het controleerde bij de gepubliceerde app: de app reageert en de database eveneens. De volgende regel toont hoeveel tabellen en records zijn overgezet.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="De app staat online en de database reageert" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Reageert de database niet, dan leest u op diezelfde plek waarom en wat u moet aanpassen.</p>
<p class="mt-4">De app op het nieuwe adres, inclusief alle records:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="De gepubliceerde site van het buurtschapfonds op het nieuwe adres, inclusief records" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 6: Pas de app aan</h2>

<p class="mt-4">Klik op de knop <strong>Dev Mode</strong>. De bestanden van uw app staan rechts, de chat met de developer-agent links en bovenaan de pagina ziet u waar de app online draait.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode met de chat van de developer-agent en de bestanden van de app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vraag in uw eigen woorden om een wijziging, net zoals u in Anything gewend was. Beschrijf in één bericht de aanpassing en dat u deze online wilt zetten:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a location to projects: a new text column "location" in the database with the default value "Riverside district". Return it from the functions that read projects, and show it on each project card of the home page, under the title, as "Location: ...". Then update the live app.</p>
</blockquote>

<p class="mt-4">De agent laat eerst zien wat hij gaat uitvoeren. <strong>Er verandert niets totdat u op Confirm &amp; Apply klikt.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="De lijst met geplande wijzigingen, met Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vervolgens past hij de code aan en werkt de live-app bij. Voor deze wijziging was een nieuwe kolom in de database nodig: de agent schreef die als een klein SQL-bestand in het project en Think4Ever voerde dat bestand in uw database uit voordat de nieuwe versie online ging. U hoeft daarvoor niets in te typen of te plakken. In dit voorbeeld duurde het iets meer dan twee minuten.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="De developer-agent meldt dat de wijziging gereed is en live staat" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">De app op het adres, inclusief de wijziging:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="De live-app die de locatie op elke projectkaart toont" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vraagt u om een aanpassing zonder te vragen deze online te zetten, dan past de agent alleen de code aan. Zet het later live met <strong>Update the app</strong>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 7: Test de app</h2>

<p class="mt-4">Vraag in dezelfde chat:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: open the home page and check that each of the three project cards shows "Location: Riverside district". Then open the page /admin and check that the dashboard shows the total raised and the recent donations.</p>
</blockquote>

<p class="mt-4">De tester-agent opent uw gepubliceerde app in zijn eigen browser, klikt erdoorheen zoals een gebruiker dat zou doen en rapporteert wat werkt en wat niet. Een gevonden probleem wordt opgeslagen als issue dat u aan de developer-agent kunt overdragen.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="De tester-agent klikt door de live-app en rapporteert het resultaat" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">De tester werkt op de app die online staat, dus publiceer eerst een wijziging voordat u om een test vraagt.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 8: Starten, stoppen en bijwerken</h2>

<p class="mt-4">Alles zit in één venster: <strong>Publish App</strong>. In Dev Mode vindt u het in het menu <strong>Run</strong>; in Design Mode staat het onder <strong>MCP &amp; Tools</strong>.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>U wilt</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Doe dit</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">De app starten (online zetten)</td>
<td class="py-3 px-4 text-gray-800">Klik op <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Een codewijziging online zetten</td>
<td class="py-3 px-4 text-gray-800">Klik op <strong>Update the app</strong>, of vraag de agent: "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">De app stoppen</td>
<td class="py-3 px-4 text-gray-800">Klik op <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Opnieuw starten na een stop</td>
<td class="py-3 px-4 text-gray-800">Plak de connection string opnieuw en klik op <strong>Publish</strong>. Het adres blijft onthouden en uw records staan in uw database</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Teruggaan naar een eerdere bestandsversie</td>
<td class="py-3 px-4 text-gray-800">Klik op <strong>Versions</strong> en kies de gewenste versie</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Zien waarom een update niet is afgerond</td>
<td class="py-3 px-4 text-gray-800">Het venster toont de oorzaak. <strong>Show the build log</strong> opent het volledige logboek</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Uw eigen domein gebruiken</td>
<td class="py-3 px-4 text-gray-800">Typ het onder <strong>Your own domain</strong> en klik op <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">De database of een sleutel van een andere service aanpassen</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, gevolgd door <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> vraagt eerst om bevestiging. Het adres stopt binnen ongeveer een halve minuut met antwoorden. Uw project, uw code en de records in uw database blijven ongemoeid.</p>
<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-15.jpg" alt="Het dialoogvenster Take the app offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Om de app opnieuw te starten plakt u de connection string en klikt u op <strong>Publish</strong>. Think4Ever bewaart de connection string niet en vraagt er dus nog een keer om; het adres blijft wel bewaard.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="Het venster Publish App met de knop Versions, gereed om opnieuw te publiceren" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">Lees hoe dit werkt in de <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">documentatie voor Production Hardening</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Veelgestelde vragen</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Wanneer stopt Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (voorheen Create) zet zijn hosting uit op 4 januari 2027 en verwijdert alles wat niet is geëxporteerd op 4 maart 2027. Exporteer uw app vóór die datum.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Wat heb ik nodig om mijn Anything-app te verhuizen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>De export van uw app uit Anything (één ZIP-bestand), een eigen Postgres-database bij Neon (een gratis database is voldoende) en een Think4Ever-account.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Komen mijn records mee met de app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Think4Ever plaatst de records van uw app vanuit de database-export van Anything in uw eigen database. Heeft de app accounts, dan maakt het ook de tabellen voor inloggen aan.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hoe lang duurt het om een Anything-app te publiceren?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ongeveer een minuut nadat u op Publish drukt. Think4Ever controleert eerst het adres van uw database, bouwt de pagina's en functies, geeft de app een HTTPS-adres en verifieert of de gepubliceerde app is gestart en of de database reageert.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Ever vergelijken met andere AI-appbouwers</a></p>
</section>
