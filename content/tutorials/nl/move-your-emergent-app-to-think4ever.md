---
unlisted: true
title: 'Handleiding: uw Emergent-app verhuizen naar Think4Ever en een Production Hardening-rapport genereren'
seoTitle: "Uw Emergent-app verhuizen naar Think4Ever: hardening"
date: '2026-12-09'
description: "Verhuis een Emergent-app naar Think4Ever. Koppel uw eigen MongoDB-database, publiceer met HTTPS en draai een Production Hardening-review voor livegang."
author: 'Sunil'
category: 'Migratie'
readTime: '11 min leestijd'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overzicht</h2>

<p class="mt-4">U kunt nu een app die u hebt gebouwd met Emergent overzetten naar Think4Ever. Het gaat om een webapplicatie met een eigen server en een MongoDB-database. <strong>U levert de code aan, geeft het adres van uw eigen database op en drukt op Publish.</strong> Ongeveer een minuut later staat de app online op een eigen adres, met zijn pagina's en server samen, en vanaf dat moment past u hem hier verder aan.</p>

<p class="mt-4">Deze handleiding volgt één voorbeeld: een takenbord voor een team.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Wat u nodig hebt:</strong> de code van uw app in een GitHub-repository (Emergent slaat die daar op) en een eigen MongoDB-database. Een gratis database bij MongoDB Atlas is voldoende.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Wat Think4Ever zelf doet</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Herkent dat de app met Emergent is gemaakt, inclusief het web- en serverdeel.</li>
<li>Zoekt uit welke pakketten het serverdeel daadwerkelijk gebruikt en installeert precies die pakketten.</li>
<li>Draait het serverdeel op hetzelfde adres als de pagina's, net zoals het in Emergent draaide.</li>
<li>Kiest de naam van de database en maakt het secret aan waarmee de app het inloggen ondertekent.</li>
<li>Controleert het adres van uw database voordat er iets wordt gebouwd.</li>
<li>Bouwt de app, geeft deze een HTTPS-adres en zet hem online.</li>
<li>Controleert bij de gepubliceerde app of het serverdeel is gestart en of de database reageert, en meldt dit aan u.</li>
</ul>

<p class="mt-4">Registreer u bij Think4Ever via <a href="/nl/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> voordat u begint.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Wat meeverhuist en wat blijft staan</h2>

<p class="mt-4">Sommige onderdelen van uw app verhuizen mee met de code. Andere blijven in Emergent achter en vervangt u door iets van uzelf.</p>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">De code van de app, webdeel en serverdeel</td>
<td class="py-3 px-4 text-gray-800">Staat in uw Think4Ever-project. U bewerkt die voortaan hier.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">De database</td>
<td class="py-3 px-4 text-gray-800">Een eigen MongoDB-database. De app richt daarin zelf in wat hij nodig heeft.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Gegevens (records) en geüploade bestanden die in Emergent staan</td>
<td class="py-3 px-4 text-gray-800">Deze blijven daar staan: Emergent laat zijn database niet van buitenaf benaderen. De nieuwe database start leeg.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">De AI-sleutel van Emergent</td>
<td class="py-3 px-4 text-gray-800">Deze werkt alleen binnen Emergent. U vult uw eigen sleutel in van de AI-dienst die uw app gebruikt; het venster geeft aan welke dat is.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Inloggen via Emergent's eigen pagina</td>
<td class="py-3 px-4 text-gray-800">Die pagina hoort bij Emergent en verhuist niet mee. Vraag de agent hier om een eigen inlogfunctie toe te voegen.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 1: Haal de code uit Emergent</h2>

<p class="mt-4">Emergent levert het hele project uit via GitHub. Dit doet u eenmalig.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Open uw project in Emergent. Klik op de knop <strong>+</strong> linksonder in het berichtenvak en kies <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Het +-menu in Emergent met Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Geef Emergent toestemming voor uw GitHub-account, kies of maak een repository en druk op <strong>Save</strong>.</li>
</ol>

<p class="mt-4">De repository staat nu in uw GitHub-account. U hebt het adres nodig in stap 3. Hebt u liever een bestand, open de repository dan op GitHub en kies <strong>Code</strong>, gevolgd door <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> maakt deel uit van de betaalde abonnementen van Emergent. Op het gratis abonnement toont Emergent de bestanden wel, maar geeft ze niet vrij.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 2: Maak een database aan</h2>

<p class="mt-4">Binnen Emergent wordt de database van uw app beheerd door Emergent. Hier gebruikt de app een MongoDB-database van uzelf. Hebt u er al een, pak dan de connection string en ga door naar stap 3. Zo niet, dan maakt u er binnen enkele minuten gratis een aan:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Maak op <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> een account en cluster aan en kies <strong>Free</strong>. MongoDB Atlas maakt een databasegebruiker voor u aan en toont het wachtwoord eenmalig: bewaar dit goed.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Open <strong>Network Access</strong>, druk op <strong>Add IP Address</strong>, vul <code>0.0.0.0/0</code> in en druk op <strong>Confirm</strong>. Uw app draait op een host zonder vaste IP-adressen, dus moet de database verbindingen van overal accepteren; gebruikersnaam en wachtwoord beschermen de database.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="IP-toegangslijstregel toevoegen in MongoDB Atlas met 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Open uw cluster, druk op <strong>Connect</strong>, kies <strong>Drivers</strong> en kopieer de connection string. Vervang <code>&lt;db_password&gt;</code> door het wachtwoord van de databasegebruiker.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Verbinden met het cluster via de Drivers connection string" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 3: Breng de code naar Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Klik in Think4Ever op <strong>Create New Project</strong>. Kies op het eerste scherm voor <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Kies Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Kies waar de code vandaan komt: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> voor een privé-repository, of <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Kies de herkomst van de code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Plak het adres van de repository of kies het ZIP-bestand en klik op <strong>Import</strong>. Het importeren duurt enkele seconden.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Upload uw project als ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 4: Publiceer</h2>

<p class="mt-4">Zodra de code is binnengehaald, opent het venster <strong>Publish App</strong> vanzelf. De eerste regel meldt wat is herkend: een React-app met een Python-server, gemaakt met Emergent, met MongoDB. Daaronder geeft het venster aan wat niet meeverhuist. Het vraagt om één gegeven.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Het venster Publish App voordat de connection string is ingevuld" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Kies het adres. Er is al een naam ingevuld; wijzig deze desgewenst. De regel onder het veld meldt direct of het adres beschikbaar is.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Plak de connection string uit stap 2 in <strong>MongoDB connection string</strong>. Deze gaat rechtstreeks naar de plek waar uw app draait; Think4Ever bewaart hem niet.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Klik op <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Het venster Publish App met de connection string ingevuld" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">De connection string wordt gecontroleerd voordat er iets wordt gebouwd. Als de wachtwoord-placeholder er nog in staat of als het het interne adres is dat Emergent op zijn eigen machine gebruikte, meldt het venster dit direct en wordt er niets gepubliceerd.</p>

<p class="mt-4">Het venster toont elke stap. Dit duurt ongeveer een minuut. U kunt het venster sluiten; het publiceren gaat door.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Voortgang van publiceren: voorbereiden, lezen, verzenden, bouwen, online" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 5: Uw app staat online</h2>

<p class="mt-4">Het venster toont het adres. Daaronder vermeldt Think4Ever wat het aantrof bij controle van de gepubliceerde app: het serverdeel reageert en de database eveneens.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="De app staat online en de server en database reageren" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Reageert de database niet, dan ziet u daar meteen waarom en wat u moet aanpassen, meestal de regel uit stap 2 onder <strong>Network Access</strong> of het wachtwoord in de connection string.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Het takenbord op zijn nieuwe adres" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">De app op zijn nieuwe adres.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 6: Pas de app aan</h2>

<p class="mt-4">Druk op de knop <strong>Dev Mode</strong>. De bestanden van uw app staan rechts, de chat met de developer-agent links en bovenaan de pagina ziet u waar de app online draait.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode met de chat van de developer-agent en de bestanden van de app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vraag in uw eigen woorden om een wijziging, zoals u in Emergent deed. Geef in één bericht aan wat u wilt aanpassen en dat het online moet:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a priority to tasks: Low, Normal or High. Choose it when adding a task (Normal by default), save it with the task and show it next to the owner in the list. Then update the live app.</p>
</blockquote>

<p class="mt-4">De agent laat eerst zien wat hij gaat doen. <strong>Er verandert niets totdat u op Confirm &amp; Apply klikt.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Het plan van de agent, met Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Daarna past hij de code aan en werkt de live-app bij. Deze wijziging raakte beide delen van de app: het serverdeel slaat voortaan de prioriteit per taak op en het webdeel vraagt erom en toont deze. In dit voorbeeld duurde het ongeveer twee minuten.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="De agent meldt de wijzigingen aan het serverdeel en het webdeel" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Het takenbord met het nieuwe prioriteitsveld" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">De app op het adres, met de wijziging.</figcaption>
</figure>

<p class="mt-4">Vraagt u om een aanpassing zonder te vragen deze online te zetten, dan past de agent alleen de code aan. Zet het later live via <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 7: Test de app</h2>

<p class="mt-4">Vraag in dezelfde chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: add a task with the title "Call the supplier", owner "Anna", any due date and priority High. Check that it appears in the list with its priority, then mark it done and check that it is counted under Done.</p>
</blockquote>

<p class="mt-4">De tester-agent opent uw gepubliceerde app in zijn eigen browser, klikt erdoorheen zoals een persoon dat zou doen en rapporteert wat werkt en wat niet. Een gevonden probleem wordt opgeslagen als issue dat u aan de developer-agent kunt overdragen.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="De tester-agent klikt door de live-app en rapporteert het resultaat" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">De tester werkt op de app die online staat, dus publiceer eerst een wijziging voordat u om een test vraagt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 8: Starten, stoppen en bijwerken</h2>

<p class="mt-4">Alles zit in één venster: <strong>Publish App</strong>. In Dev Mode vindt u dit in het menu <strong>Run</strong>; in Design Mode staat het onder <strong>MCP &amp; Tools</strong>.</p>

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
<td class="py-3 px-4 text-gray-800">Plak de connection string opnieuw en klik op <strong>Publish</strong>. Het adres en de databasenaam blijven bewaard, dus uw records staan er nog</td>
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
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="De bevestiging Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Om de app opnieuw te starten plakt u de connection string en klikt u op <strong>Publish</strong>. Think4Ever bewaart de connection string niet en vraagt er dus nog een keer om; het adres wordt wel onthouden.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App nadat de app offline is gehaald" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 9: Wat hier anders werkt</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Het serverdeel van uw app werkt zolang het een verzoek afhandelt. Een taak op een eigen timer of een openstaande live-verbinding draait hier niet; het venster meldt dit voor het publiceren als uw app zoiets bevat.</li>
<li>Bestanden die uw app op de schijf van zijn server opslaat zijn hier tijdelijk. Uploads die moeten blijven bestaan hebben een opslagdienst nodig; de agent kan er één toevoegen.</li>
<li>Een sleutel die het serverdeel bij de start uitleest verschijnt in het venster als een eigen veld. Vul die vóór publicatie in: zonder sleutel start het serverdeel mogelijk niet en noemt het venster de ontbrekende sleutel.</li>
</ul>

<p class="mt-4">Een serverdeel dat zeer zware bibliotheken meeneemt (machine learning, een browser) kan te groot zijn om hier te draaien. Het venster geeft dat aan met vermelding van de omvang.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 10: Hardening uitvoeren op uw app voor productie</h2>

<p class="mt-4">Uw app staat online en u hebt hem getest. Voordat u het adres deelt met echte gebruikers, controleert u of de code daar klaar voor is. Emergent gaf u snel een werkende app; Production Hardening vertelt u wat nodig is om hem veilig en betrouwbaar te draaien.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Wat Production Hardening doet</h3>

<p class="mt-4">Het controleert uw code aan de hand van een checklist voor productiegereedheid verdeeld over negen pijlers: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; en Privacy &amp; Compliance. U krijgt drie dingen terug:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>een Production Readiness Score en cijfer,</li>
<li>een oordeel voor elke controle, inclusief het bewijs dat in uw code is aangetroffen,</li>
<li>herstelverzoeken die u kunt overdragen aan de developer-agent van Think4Ever of uw eigen coding-agent.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Het Production Hardening-rapport: readiness-score, herkende technologie en de eerste controles van de pijler Security" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Lees meer over het rapport, de pijlers en de controles in de <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">documentatie voor Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Start een review</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Kies op het startscherm van Think4Ever voor <strong>Production Hardening</strong>.</li>
<li>Importeer dezelfde code die u eerder hebt overgezet: plak de openbare GitHub-URL (u kunt een branch kiezen) of upload een ZIP-bestand. Is de repository die Emergent voor u maakte privé, download deze dan als ZIP vanaf GitHub (<strong>Code → Download ZIP</strong>) en upload dat bestand. Privérepository's moeten als ZIP worden geïmporteerd.</li>
<li>Think4Ever herkent de tech-stack (voor deze app een React-webdeel met een Python-server en MongoDB) en analyseert de code om de bedrijfsstromen, rollen en machtigingen en data-objecten in kaart te brengen. De review start zodra deze kaart klaar is.</li>
<li>Per pijler werkt één reviewer-agent de controles af en u volgt de voortgang pijler voor pijler. U kunt het venster sluiten; de review blijft doorlopen.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Waar de reviewers naar kijken</h3>

<p class="mt-4">Elke reviewer ontvangt de conceptsamenvatting, het technologieprofiel, de bestandsboom van de werkruimte en kernbestanden zoals afhankelijkheidslijsten, de Dockerfile, CI-configuratie, README en startpunten. De reviewer kan aanvullende bestanden opvragen, tot drie rondes van acht. Waarden in <code>.env</code>-bestanden worden vervangen door alleen de namen van de variabelen, bestanden boven 400 KB worden nooit gelezen en de gehele repository wordt nooit naar het model gestuurd.</p>

<p class="mt-4">De review werkt uitsluitend op de kopie van de code in uw Think4Ever-werkruimte. Er wordt nooit verbinding gemaakt met uw computer of de oorspronkelijke repository. De runsamenvatting en elk oordeel met bewijs en aanbeveling worden bij uw project opgeslagen.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Uw secrets blijven buiten de review.</strong> Uw MongoDB connection string wordt nooit opgeslagen door Think4Ever en alle sleutels in <code>.env</code>-bestanden worden teruggebracht tot alleen hun namen voordat er iets naar het model gaat.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Lees het rapport</h3>

<p class="mt-4">Elke controle eindigt in een van vier statussen:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Status</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Betekenis</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">De reviewer vond bewijs dat aan de controle is voldaan.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Gedeeltelijk voldaan. Draagt een ernstniveau dat aangeeft hoe snel u dit moet oppakken.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Niet voldaan. Draagt een ernstniveau (een standaardniveau voor de controle dat de reviewer per bevinding kan bijstellen).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">De controle is niet van toepassing op de herkende stack en wordt overgeslagen voordat een reviewer start. Een controle zonder oordeel wordt als fout vastgelegd en eveneens hier vermeld.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Elk resultaat licht de redenering toe en citeert de exacte bestanden en regelbereiken waarop het steunt, zodat u de code kunt openen en het probleem zelf ziet. Gebruik de filters boven de checklist om alleen mislukte, waarschuwings-, geslaagde of niet-toepasselijke controles weer te geven. Begin met <strong>Failed</strong>.</p>

<p class="mt-4">De rapportkop vat de run samen: score en cijfer, aantallen per status, een begrijpelijke samenvatting van de urgentste knelpunten, starttijd en duur, herkende stack, aantal gescande bestanden en het gebruikte model plus aantal modelaanroepen.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Hoe de score wordt berekend</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Score = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Het resultaat wordt afgerond op een geheel getal. Niet-toepasselijke controles en controles zonder oordeel tellen niet mee, zodat een kleine app niet wordt benadeeld voor functies die deze niet heeft. Ernstniveau verandert de score niet, maar bepaalt in welke volgorde u zaken herstelt. Zo leveren 25 passed, 6 warnings en 4 failed een score op van 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Herstel de bevindingen</h3>

<p class="mt-4">U kunt alles in één keer herstellen of één bevinding per keer:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> draagt alle mislukte controles plus waarschuwingen met ernstige of hoge prioriteit over, tot 12 tegelijk.</li>
<li><strong>Fix this check</strong> naast een resultaat draagt alleen die ene bevinding over.</li>
</ul>

<p class="mt-4">In beide gevallen kiest u daarna wie het herstel uitvoert.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Optie 1: De developer-agent van Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>De agent leest de bestanden die als bewijs zijn geciteerd.</li>
<li>Voordat er iets wordt gewijzigd toont hij een plan: elk bestand dat wordt aangemaakt, bijgewerkt of verwijderd, wat elke wijziging doet en welke controles ermee worden opgelost.</li>
<li>Klik op <strong>Confirm &amp; Apply</strong> om door te gaan of op <strong>Reject</strong> om het plan te verwerpen. Er wijzigt niets totdat u bevestigt.</li>
</ol>

<p class="mt-4">Deze optie verbruikt platformcredits. De agent schrijft rechtstreeks naar de bestanden in uw Think4Ever-werkruimte en draait achteraf eventuele aanwezige tests of linters van het project. Hij opent geen pull request en commit niet voor u; commit en push via het venster Version Control (GitHub, GitLab of Bitbucket). Druk daarna op <strong>Update the app</strong> in het venster <strong>Publish App</strong> (of vraag de agent de wijziging online te zetten) zodat de fixes uw live-adres bereiken.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Optie 2: Uw eigen coding-agent (MCP)</h3>

<p class="mt-4">Kopieer het herstelverzoek naar Claude Code, Cursor of Codex. Het bevat de bevindingen, het bewijs, de aanbevolen oplossingen en de thinkMCP-aanroepen waarmee uw tool de volledige resultaten en beoordelingsregels kan ophalen. Uw tool bewerkt uw lokale kopie van de code op uw eigen abonnement en verbruikt geen Think4Ever-credits.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Belangrijk:</strong> de review audit altijd de kopie van de code in uw Think4Ever-werkruimte. Lost u zaken lokaal op, importeer de code dan opnieuw of schrijf deze terug via de files-API voordat u de review opnieuw draait. Anders beoordeelt de volgende run de oude code.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Verifieer en houd de app gehard</h3>

<p class="mt-4">Er is geen afzonderlijke verificatiestap: de volgende review is de verificatie. Druk na elke ronde met oplossingen en voor elke release op <strong>Run again</strong>. Zo vangt u regressies af, zoals een secret dat weer in de code belandde of een autorisatiecontrole die werd weggehaald. Eerdere runs blijven in de reviewgeschiedenis staan zodat u scores over tijd kunt vergelijken, en met <strong>PDF</strong> exporteert u elk rapport voor uw team of een klant.</p>

<p class="mt-4">Production Hardening leest de code maar bouwt, start of test de app niet. Twee zaken vullen het aan:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>De tester-agent (zie Test de app) doorloopt de live-app nadat de oplossingen zijn gepubliceerd.</li>
<li>Een penetratietest vóór een grote release, omdat een pentest de draaiende applicatie aanvalt, wat een statische review niet kan doen.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Waar u bij een Emergent-app extra op moet letten</h3>

<p class="mt-4">Sommige onderdelen van deze verhuizing verdienen extra aandacht wanneer u het rapport leest:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>De database.</strong> Uw netwerkregel in MongoDB staat open op <code>0.0.0.0/0</code>, waardoor de databasegebruikersnaam en het wachtwoord de beveiliging vormen. Behandel elke bevinding over hoe met de connection string of inloggegevens wordt omgegaan als urgent.</li>
<li><strong>Inloggen.</strong> De inlogpagina van Emergent is niet met uw app meeverhuisd. Als u de developer-agent vroeg een eigen inlogsysteem toe te voegen, laten de Security-bevindingen zien of routes en gegevens daardoor echt beschermd zijn.</li>
<li><strong>Uploads en achtergrondtaken.</strong> Bestanden die op de schijf van de server worden opgeslagen zijn tijdelijk, en timer-gestuurde taken draaien niet (Stap 9). Reliability- en Data-bevindingen op deze punten betekenen doorgaans dat u een opslagdienst moet toevoegen of het werk moet verplaatsen.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Goed om te weten</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Het vervangt de eigen beveiligingsscan van uw platform niet. Blijf die gebruiken; Production Hardening voegt de overige acht pijlers toe en werkt op code uit elke bron.</li>
<li>Het rapport is geen SOC 2-certificering. Het vormt bewijs van wat is gecontroleerd en aangetroffen. SOC 2 is een verklaring van een onafhankelijke auditor. De controles SEC-03, SEC-09, PRIV-01 en PRIV-02 dekken maatregelen die bij SOC 2- en AVG-audits worden beoordeeld.</li>
<li>Automatiseer het. Start een run met <code>POST /v1/projects/{id}/hardening/run</code> via een toegangstoken met de scope <code>agents:submit</code> (een review lezen vereist <code>projects:read</code>). Tokens kunnen tot specifieke projecten worden beperkt. <code>get_hardening_checklist</code> met <code>include_instructions</code> geeft de checklist en beoordelingsregels terug via de API of MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tips en veelgestelde vragen</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kan ik mijn Emergent-app verhuizen met het gratis abonnement?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergent's <strong>Save to GitHub</strong> hoort bij de betaalde abonnementen. Op het gratis abonnement toont Emergent de bestanden wel, maar geeft ze niet vrij, zodat u de code niet via GitHub kunt exporteren.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Verhuizen mijn records en geüploade bestanden mee?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nee. Emergent laat zijn database niet van buitenaf benaderen, dus de records en geüploade bestanden blijven daar achter. De nieuwe MongoDB-database start leeg en de app richt zelf in wat hij nodig heeft.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Waarom accepteert de database verbindingen vanaf 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Uw app draait op een host zonder vaste IP-adressen, dus moet de database verbindingen van overal toestaan. De gebruikersnaam en het wachtwoord van de database vormen de beveiliging.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bewaart Think4Ever mijn connection string?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nee. Deze gaat rechtstreeks naar de plek waar uw app draait. Daarom vraagt Think4Ever er opnieuw om wanneer u de app na een stop weer start.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mijn inlogscherm kwam uit Emergent. Wat nu?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>De inlogpagina van Emergent hoort bij Emergent en wordt niet mee verhuisd. Vraag de developer-agent in Think4Ever om een eigen inlogsysteem toe te voegen.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Klaar om uw app over te zetten?</strong> Start gratis op <a href="/nl/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, kies <strong>Analyze existing code</strong> en verhuis uw Emergent-project.</p>
</section>
