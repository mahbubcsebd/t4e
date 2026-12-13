---
unlisted: true
title: 'Handleiding: uw Lovable-app verhuizen naar Think4Ever en een Production Hardening-rapport genereren'
seoTitle: "Uw Lovable-app verhuizen naar Think4Ever: hardening"
date: '2026-12-04'
description: 'Verhuis uw Lovable-app naar Think4Ever. Publiceer met HTTPS, met of zonder database, serverfuncties en AI, en bouw hier na livegang direct verder.'
author: 'Sunil'
category: 'Migratie'
readTime: '13 min leestijd'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overzicht</h2>

<p class="mt-4">U kunt nu een project dat u met Lovable hebt gebouwd naar Think4Ever brengen, waar Think4Ever het host. <strong>U levert de code aan en drukt op Publish. Think4Ever richt alles in en draait uw app aan onze kant</strong>, op een eigen adres met HTTPS. Vanaf dat moment blijft u er binnen Think4Ever aan doorwerken: vraag in uw eigen woorden om wijzigingen, zoals u in Lovable gewend was, en de agents passen de code aan en werken de live-app bij.</p>

<p class="mt-4">Er zijn twee manieren om een Lovable-app te verhuizen. Welke voor u geldt, hangt af van wat de app doet:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Route A</span>
<p class="mt-3 text-lg font-bold text-gray-900">Een app zonder database</p>
<p class="mt-2 text-sm text-gray-600">Slaat geen gegevens op op een server: een rekenhulp, een tool, een website of een landingspagina.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Wat u nodig hebt:</strong> alleen de code. U hoeft geen account te koppelen en niets in te vullen.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online binnen:</strong> ongeveer een minuut.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Route B</span>
<p class="mt-3 text-lg font-bold text-gray-900">Een app met een database, serverfuncties of AI</p>
<p class="mt-2 text-sm text-gray-600">Slaat gegevens op, laat mensen inloggen, draait serverfuncties of gebruikt de AI van Lovable.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Wat u nodig hebt:</strong> de code en een eigen Supabase-project, met één klik gekoppeld.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online binnen:</strong> ongeveer een minuut. Tabellen en functies worden voor u opgezet.</p>
</div>
</div>

<p class="mt-6">Beide routes beginnen op dezelfde manier: u haalt de code uit Lovable en importeert die in Think4Ever. Dat deel wordt eenmaal beschreven. Volg daarna de route die bij uw app past. Beide eindigen op dezelfde plek: een app die online staat en die u vanuit één venster kunt wijzigen, testen, stoppen en starten.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Wat Think4Ever zelf doet</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Herkent dat de app met Lovable is gemaakt, om welk type Lovable-project het gaat en wat het nodig heeft.</li>
<li>Installeert en bouwt de app op dezelfde wijze als Lovable deed.</li>
<li>Stelt een adres voor en controleert of het vrij is.</li>
<li><strong>Alleen Route B:</strong> vult het adres en de sleutel van uw Supabase-project in, maakt daar de tabellen van de app aan en zet de serverfuncties klaar. Het vindt uit welke sleutels de functies uitlezen en vraagt u alleen om die sleutels.</li>
<li><strong>Alleen Route B:</strong> zorgt ervoor dat aanvragen die uw functies naar de AI van Lovable stuurden, door Claude worden beantwoord.</li>
<li>Bouwt de app, geeft deze een HTTPS-adres en zet hem online.</li>
</ul>

<p class="mt-4">Registreer u bij Think4Ever via <a href="/nl/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> voordat u begint. Het gratis abonnement, Think Free, kent geen platformkosten en bevat 500 credits.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 1: Haal de code uit Lovable</h2>

<p class="mt-4">Lovable levert het hele project uit via Git. Dit doet u eenmaal voor beide routes.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Open uw project in Lovable. Open het menu met de naam van het project en kies <strong>Settings</strong>.</li>
<li>Open <strong>Developer</strong>, daarna <strong>Git</strong>, en kies <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Instellingen in Lovable: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Klik op <strong>Add connection</strong> en geef Lovable toestemming om uw GitHub-account te gebruiken. Lovable maakt een repository aan met de code van uw project.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Verbinding toevoegen met GitHub in Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">De repository staat nu in uw GitHub-account. In de volgende stap hebt u het adres nodig. Werkt u liever met een bestand, open de repository dan op GitHub en kies <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 2: Breng de code naar Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Klik in Think4Ever op <strong>Create New Project</strong>. Kies op het eerste scherm voor <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Kies Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Kies waar de code vandaan komt: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> voor een privé-repository, of <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Kies de herkomst van de code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Plak het adres van de repository of kies het ZIP-bestand en klik op <strong>Import</strong>. Het importeren duurt enkele seconden.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Upload het project als ZIP en importeer het" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Zodra de code binnen is, opent het venster <strong>Publish App</strong> vanzelf. Wat daarna wordt gevraagd hangt af van uw app: ga verder met <strong>Route A</strong> als uw app geen gegevens opslaat, of met <strong>Route B</strong> als uw app een database, serverfuncties of AI gebruikt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Route A: Een Lovable-app zonder database</h2>

<p class="mt-4">Dit voorbeeld verhuist een voedingscalculator.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publiceren</h3>

<p class="mt-4">De eerste regel van het venster <strong>Publish App</strong> meldt wat is herkend: een React-app, gemaakt met Lovable. Er is al een naam voor het adres ingevuld; wijzig deze desgewenst. De regel onder het veld geeft direct aan of het adres beschikbaar is. Klik op <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Venster Publish App met een naam voor het adres" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Het venster toont elke stap. Dit duurt ongeveer een minuut. U kunt het venster sluiten; het publiceren gaat door.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Voortgang van het publiceren, stap voor stap" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Uw app staat online</h3>

<p class="mt-4">Het venster toont het adres. <strong>Open</strong> opent de app, <strong>Copy</strong> kopieert het adres.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="De app staat online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="De voedingscalculator op zijn nieuwe adres" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">De voedingscalculator, verhuisd uit Lovable, op zijn nieuwe adres.</figcaption>
</figure>

<p class="mt-4">Uw app is verhuisd. Om hem te wijzigen, te testen of te stoppen en starten gaat u hieronder naar <strong>Na de verhuizing</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Route B: Een Lovable-app met database, serverfuncties en AI</h2>

<p class="mt-4">Dit voorbeeld verhuist een website die evenementen voor ontwikkelaars bundelt. De app heeft vier tabellen, vier serverfuncties, inloggen, en drie van de functies gebruiken de AI van Lovable.</p>

<p class="mt-4"><strong>Wat u nodig hebt:</strong> een Supabase-account met daarin een nieuw, leeg project. Een gratis project is voldoende. U meldt zich daar eenmalig aan. U hoeft er niets uit te kopiëren en geen SQL uit te voeren.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Wat meeverhuist en wat blijft staan</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">De code van de app</td>
<td class="py-3 px-4 text-gray-800">Staat in uw Think4Ever-project. U bewerkt die voortaan hier.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tabellen, regels en inloggen</td>
<td class="py-3 px-4 text-gray-800">Aangemaakt in uw eigen Supabase-project, precies zoals ze waren.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Serverfuncties</td>
<td class="py-3 px-4 text-gray-800">Draaien in uw eigen Supabase-project.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">De AI van Lovable</td>
<td class="py-3 px-4 text-gray-800">Deze reageert alleen binnen Lovable. Dezelfde aanvragen worden beantwoord door Claude, met uw eigen Anthropic-sleutel.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Rijen en gebruikersaccounts in de database van Lovable</td>
<td class="py-3 px-4 text-gray-800">Deze blijven daar staan; de nieuwe database start leeg. Gebruikers registreren zich opnieuw in de verhuisde app.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Koppel uw Supabase-project</h3>

<p class="mt-4">De eerste regel van het venster <strong>Publish App</strong> meldt wat is herkend: een React-app, gemaakt met Lovable, met Supabase. Het venster vermeldt ook de serverfuncties van de app en de sleutels die ze uitlezen.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Kies het adres.</strong> Er is al een naam ingevuld; pas die gerust aan. De regel onder het veld geeft direct aan of het adres vrij is.</li>
<li><strong>Klik op Connect Supabase.</strong> Er opent een Supabase-venster. Log desgevraagd in, kies uw organisatie en klik op <strong>Authorize</strong>. Het venster sluit vanzelf.</li>
<li><strong>Kies het Supabase-project voor deze app:</strong> het nieuwe, lege project. Het venster toont de projecten van die organisatie.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Kies het Supabase-project van de app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kies de organisatie waartoe uw project behoort. Supabase geeft toegang voor één organisatie per keer. Hebt u een andere organisatie gekozen, klik dan op <strong>Connect again</strong> en selecteer daar de juiste organisatie. U koppelt Supabase eenmalig: bij een volgende app hoeft u alleen aan te geven welk Supabase-project die gebruikt.</p>

<p class="mt-4">Het venster toont nu uw Supabase-project. Het adres en de sleutel zijn automatisch ingevuld. De tabellen en serverfuncties worden bij het publiceren aangemaakt.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Supabase-project gekoppeld, serverfuncties vermeld" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vul de sleutels van uw functies in</h3>

<p class="mt-4">Serverfuncties lezen vaak sleutels van andere diensten uit. Think4Ever achterhaalt de namen van de sleutels die uw functies gebruiken, zodat u alleen daarnaar wordt gevraagd. Klik op <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Sleutels van uw functies" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Elke sleutel die u invult gaat rechtstreeks naar uw Supabase-project.</strong> Think4Ever bewaart die niet.</li>
<li><strong>Uw Anthropic-sleutel</strong> wordt gevraagd wanneer een functie de AI van Lovable gebruikt. Die AI antwoordt alleen binnen Lovable; met uw sleutel worden dezelfde aanvragen door Claude afgehandeld. Uw functies worden niet herschreven.</li>
<li><strong>De overige sleutels</strong> zijn de sleutels die uw app al in Lovable had. In dit voorbeeld is dat de sleutel van een dienst die webpagina's uitleest. Vul de sleutels in die uw app gebruikt; een functie waarvan de sleutel ontbreekt werkt pas nadat u deze hebt ingevuld.</li>
</ul>

<p class="mt-4">U kunt eerst publiceren en de sleutels later invoeren: het venster bewaart de lijst en geeft aan welke sleutels nog ontbreken.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publiceren</h3>

<p class="mt-4">Klik op <strong>Publish</strong>. Think4Ever maakt de tabellen aan in uw Supabase-project, zet de functies klaar, bouwt de app en zet hem online. In dit voorbeeld duurde dat nog geen minuut. U kunt het venster sluiten; het publiceren gaat door.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Publiceren: tabellen en functies in uw Supabase-project" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Uw app staat online</h3>

<p class="mt-4">Het venster toont het adres, het Supabase-project en de bevestiging dat alle functies actief zijn.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="De app staat online met zijn Supabase-project en functies" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Loggen mensen in op uw app? Geef Supabase het nieuwe adres door.</strong> Het venster vermeldt onder <strong>Left for you to do</strong> wat u moet invullen: open in Supabase <strong>Authentication → URL Configuration</strong> en stel daar de twee adressen in. Zonder deze stap stuurt het inlogsysteem gebruikers terug naar het oude adres.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="De evenementensite op zijn nieuwe adres" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">De evenementensite, verhuisd uit Lovable, op zijn nieuwe adres.</figcaption>
</figure>

<p class="mt-4">In uw Supabase-project kunt u precies zien wat er is ingericht. De tabellen van de app:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="De tabellen van de app in Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">En de serverfuncties ervan:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="De serverfuncties van de app in Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Na de verhuizing: uw app aanpassen, testen en draaien</h2>

<p class="mt-4">Vanaf hier werkt elke app op dezelfde manier, ongeacht via welke route hij is binnengebracht.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">De app aanpassen</h3>

<p class="mt-4">Druk op de knop <strong>Dev Mode</strong>. De bestanden van uw app staan rechts, de chat met de developer-agent links en bovenaan de pagina ziet u waar de app online draait.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode met de chat van de developer-agent" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vraag in uw eigen woorden om een wijziging, zoals u in Lovable gewend was. Beschrijf in één bericht de aanpassing en dat u die online wilt zetten. Voor de voedingscalculator uit Route A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a short line under the title in the header: "Free for everyone. No sign-up needed." Then update the live app.</p>
</blockquote>

<p class="mt-4">De agent laat eerst zien wat hij gaat doen. <strong>Er verandert niets totdat u op Confirm &amp; Apply klikt.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="De developer-agent toont de wijziging voordat hij die doorvoert" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vervolgens past hij de code aan en werkt de live-app bij. In dit voorbeeld duurde het ongeveer twee minuten.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="De agent meldt dat de wijziging online staat" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="De calculator met de nieuwe regel onder de titel" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">De app op zijn adres, met de wijziging.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Wanneer een wijziging de database raakt</h3>

<p class="mt-4">Voor een app uit Route B werkt dit op dezelfde manier. Voor de evenementensite:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add an optional "Organizer" text to events: save it with the event and show it on the event card when it is set. Then update the live app.</p>
</blockquote>

<p class="mt-4">Deze wijziging vereist een nieuwe kolom in de database, dus bevat het plan daar een bestand voor. Er verandert niets totdat u op <strong>Confirm &amp; Apply</strong> klikt.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="Het plan bevat een databasewijziging" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Daarna past hij de code aan en werkt de live-app bij. In dit voorbeeld duurde dat iets meer dan een minuut.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="De wijziging is voltooid en gepubliceerd" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever heeft tijdens de update de kolom in uw Supabase-project toegevoegd: de tabel met evenementen heeft nu één kolom meer. <strong>U hoeft zelf niets handmatig uit te voeren.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="De evenemententabel heeft er een kolom bij" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Raakt een wijziging een serverfunctie, dan wordt die functie tijdens de update opnieuw geplaatst. De overige functies blijven zoals ze zijn. Een wijziging die gegevens zou verwijderen wordt eerst aan u getoond en pas uitgevoerd na uw akkoord.</p>

<p class="mt-4">Vraagt u om een aanpassing zonder te vragen deze online te zetten, dan past de agent alleen de code aan. Zet hem later live via <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Test de app</h3>

<p class="mt-4">Vraag in dezelfde chat en geef aan wat er gecontroleerd moet worden:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: check that the line "Free for everyone. No sign-up needed." is shown under the title, then enter age 35, height 70 and weight 180 and check that the results are calculated.</p>
</blockquote>

<p class="mt-4">De tester-agent opent uw gepubliceerde app in zijn eigen browser, klikt erdoorheen zoals een mens zou doen en rapporteert wat werkt en wat niet. Een gevonden probleem wordt opgeslagen als issue dat u aan de developer-agent kunt overdragen.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Rapport van de tester-agent" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">De tester werkt op de app die online staat, dus publiceer eerst een wijziging voordat u om een test vraagt. Bij een app met database kan de tester uw database lezen, maar niet wijzigen.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Starten, stoppen en bijwerken</h3>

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
<td class="py-3 px-4 text-gray-800">Klik op <strong>Publish</strong>. Het adres blijft hetzelfde en voor Route B is Supabase nog steeds gekoppeld; u hoeft niets opnieuw in te vullen</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Een sleutel van een andere dienst aanpassen</td>
<td class="py-3 px-4 text-gray-800">Sleutels van uw serverfuncties: <strong>Enter the keys</strong>. Overige sleutels: <strong>Settings</strong>, daarna <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> vraagt eerst om bevestiging. Het adres stopt binnen ongeveer een halve minuut met antwoorden. Uw project en uw code blijven ongemoeid, en voor Route B geldt dat ook voor de tabellen, functies en gegevens in Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Bevestiging voor offline halen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Om de app opnieuw te starten klikt u op <strong>Publish</strong>. Het adres blijft onthouden, evenals het Supabase-project.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Opnieuw publiceren op hetzelfde adres" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Begrijp uw app</h3>

<p class="mt-4">Think4Ever kan de binnengehaalde code uitlezen en daaruit de <strong>levende blueprint</strong> van de app opbouwen: zijn schermen, bedrijfsstromen, data, rollen en regels. Open het project en druk op <strong>Analyze my codebase</strong>. Zie <a href="/nl/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Handleiding: bestaande code omzetten in een blueprint</a> voor de volledige uitleg.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Genereer een Production Hardening-rapport</h2>

<p class="mt-4">Uw Lovable-app staat nu live op Think4Ever en u kunt hem vanuit één venster wijzigen en testen. De laatste stap voordat u echte gebruikers uitnodigt, is nagaan of de code productieklaar is. Daarvoor is het Production Hardening-rapport bedoeld.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Wat Production Hardening doet</h3>

<p class="mt-4">Het controleert uw code aan de hand van een checklist voor productiegereedheid verdeeld over negen pijlers: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; en Privacy &amp; Compliance. Het werkt op code uit elke bron: vibe-coding-platformen zoals Lovable, coding-agents of traditionele ontwikkelteams. U krijgt drie dingen terug:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Start een review</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Kies op het startscherm van Think4Ever voor <strong>Production Hardening</strong>.</li>
<li>Importeer dezelfde code die u eerder hebt binnengebracht: plak de openbare GitHub-URL (u kunt een branch kiezen) of upload een ZIP-bestand. Gebruik de repository die Lovable in Stap 1 heeft aangemaakt. Is deze privé, download hem dan als ZIP van GitHub (<strong>Code → Download ZIP</strong>) en upload dat bestand. Privérepository's moeten als ZIP worden geïmporteerd.</li>
<li>Think4Ever herkent de tech-stack (bijvoorbeeld een React-app, plus Supabase voor een app via Route B) en analyseert de code om bedrijfsstromen, rollen en machtigingen en data-objecten in kaart te brengen. De review start zodra die kaart gereed is.</li>
<li>Per pijler werkt één reviewer-agent de controles af en u volgt de voortgang pijler voor pijler. U kunt het venster sluiten; de review blijft doorlopen.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Waar de reviewers naar kijken</h3>

<p class="mt-4">Elke reviewer ontvangt de conceptsamenvatting, het technologieprofiel, de bestandsboom van de werkruimte en kernbestanden zoals afhankelijkheidslijsten, de Dockerfile, CI-configuratie, README en startpunten. De reviewer kan extra bestanden opvragen, tot drie rondes van acht. Waarden in <code>.env</code>-bestanden worden vervangen door alleen de namen van de variabelen, bestanden groter dan 400 KB worden nooit gelezen en de gehele repository wordt nooit naar het model gestuurd.</p>

<p class="mt-4">De review werkt uitsluitend op de kopie van de code in uw Think4Ever-werkruimte. Er wordt nooit verbinding gemaakt met uw computer of de oorspronkelijke repository. De runsamenvatting en elk oordeel met bewijs en aanbeveling worden bij uw project opgeslagen.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Uw sleutels blijven buiten de review.</strong> Sleutels die u voor uw serverfuncties invulde gingen rechtstreeks naar uw Supabase-project en worden niet door Think4Ever opgeslagen, en alle waarden in <code>.env</code>-bestanden worden teruggebracht tot hun namen voordat er iets naar het model gaat.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Lees het rapport</h3>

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
<td class="py-3 px-4 text-gray-800">Niet voldaan. Draagt een ernstniveau (een standaardniveau voor de controle dat de reviewer per specifieke bevinding kan bijstellen).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">De controle is niet van toepassing op de herkende stack en wordt overgeslagen voordat een reviewer draait. Een controle zonder oordeel wordt als fout vastgelegd en ook hier vermeld.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Elk resultaat licht de redenering toe en citeert de exacte bestanden en regelbereiken waarop het gebaseerd is, zodat u de code kunt openen en het probleem zelf kunt zien. Gebruik de filters boven de checklist om alleen mislukte, waarschuwings-, geslaagde of niet-toepasselijke controles weer te geven. Begin met <strong>Failed</strong>.</p>

<p class="mt-4">De rapportkop vat de run samen: score en cijfer, aantallen per status, een begrijpelijke samenvatting van de urgentste problemen, starttijd en duur, de herkende stack, het aantal gescande bestanden en het gebruikte model en aantal modelaanroepen.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Hoe de score wordt berekend</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Score = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Het resultaat wordt afgerond op een geheel getal. Niet-toepasselijke controles en controles zonder oordeel worden weggelaten, zodat een kleine app niet wordt benadeeld voor functies die deze niet heeft. Ernstniveau verandert de score niet, maar bepaalt in welke volgorde u zaken oplost. Zo leveren 25 passed, 6 warnings en 4 failed 100 × (25 + 3) ÷ 35 = 80 op.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Herstel de bevindingen</h3>

<p class="mt-4">U kunt alles tegelijk herstellen of één bevinding per keer:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> draagt alle mislukte controles plus waarschuwingen met kritieke en hoge prioriteit over, tot 12 tegelijk.</li>
<li><strong>Fix this check</strong> naast een resultaat draagt alleen die ene bevinding over.</li>
</ul>

<p class="mt-4">In beide gevallen kiest u daarna wie het herstel uitvoert.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Optie 1: De developer-agent van Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>De agent leest de bestanden die als bewijs zijn geciteerd.</li>
<li>Voordat hij iets wijzigt, toont hij een plan: elk bestand dat hij aanmaakt, bijwerkt of verwijdert, wat elke wijziging doet en welke controles ermee worden opgelost.</li>
<li>Klik op <strong>Confirm &amp; Apply</strong> om door te gaan of op <strong>Reject</strong> om het plan te verwerpen. Niets verandert totdat u bevestigt.</li>
</ol>

<p class="mt-4">Deze optie verbruikt platformcredits. De agent schrijft rechtstreeks naar de bestanden in uw Think4Ever-werkruimte en draait achteraf eventuele bestaande tests of linters van het project. Hij opent geen pull request en commit niet voor u; commit en push via het venster Version Control (GitHub, GitLab of Bitbucket). Druk daarna op <strong>Update the app</strong> (of vraag de agent de wijziging online te zetten) zodat de fixes uw live-adres bereiken. Voor een app via Route B worden eventuele databasewijzigingen uit het plan tijdens de update toegepast en wordt alles wat gegevens zou verwijderen eerst aan u getoond.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Optie 2: Uw eigen coding-agent (MCP)</h3>

<p class="mt-4">Kopieer het herstelverzoek naar Claude Code, Cursor of Codex. Het bevat de bevindingen, het bewijs, de aanbevolen fixes en de thinkMCP-aanroepen waarmee uw tool de volledige resultaten en beoordelingsregels kan ophalen. Uw tool bewerkt uw lokale kopie van de code op uw eigen abonnement en verbruikt geen Think4Ever-credits.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Belangrijk:</strong> de review audit altijd de kopie van de code in uw Think4Ever-werkruimte. Lost u zaken lokaal op, importeer de code dan opnieuw of schrijf deze terug via de files-API voordat u de review opnieuw draait. Anders beoordeelt de volgende run de oude code.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Verifieer en houd de app gehard</h3>

<p class="mt-4">Er is geen afzonderlijke verificatiestap: de volgende review is de verificatie. Druk na elke ronde van oplossingen en voor elke release op <strong>Run again</strong>. Dit vangt regressies op, zoals een secret dat weer in de code sloop of een autorisatiecontrole die werd weggehaald. Eerdere runs blijven in de reviewgeschiedenis staan zodat u scores over de tijd kunt vergelijken, en met <strong>PDF</strong> exporteert u elk rapport om het te delen met uw team of een klant.</p>

<p class="mt-4">Production Hardening leest de code maar bouwt, start of test de app niet. Twee zaken vullen dit aan:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>De tester-agent (zie Test de app) doorloopt de live-app nadat de oplossingen zijn gepubliceerd.</li>
<li>Een penetratietest vóór een grote release, omdat een pentest de draaiende applicatie aanvalt, wat een statische review niet kan doen.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Wat u bij elke route kunt verwachten</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Route</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Waar het rapport doorgaans op focust</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Route A</strong>: geen database</td>
<td class="py-3 px-4 text-gray-800">Controles die een database of server vereisen, zoals Row Level Security, worden als Not applicable gemarkeerd en buiten de score gelaten. Verwacht nadruk op configuratie, build en deploy, prestaties en frontend-beveiliging.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Route B</strong>: Supabase, functies, AI</td>
<td class="py-3 px-4 text-gray-800">De volledige checklist is van kracht. Uw app praat vanuit de browser met Supabase, waardoor controles voor een aan de client blootgestelde database — zoals Row Level Security — van toepassing zijn. Lees eerst de bevindingen voor Security en Data &amp; Database en controleer scherp hoe inloggen elke tabel en serverfunctie beschermt.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Tip:</strong> controleer na het oplossen van inlog-gerelateerde bevindingen of u ook de handmatige stap onder <strong>Left for you to do</strong> hebt uitgevoerd: de twee adressen instellen in Supabase onder <strong>Authentication → URL Configuration</strong>. De review leest uw code, niet uw Supabase-instellingen.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Goed om te weten</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Het vervangt de eigen beveiligingsscan van uw platform niet. Blijf die gebruiken; Production Hardening voegt de overige acht pijlers toe en werkt op code uit elke bron.</li>
<li>Het rapport is geen SOC 2-certificering. Het vormt bewijs van wat is gecontroleerd en aangetroffen. SOC 2 is een verklaring van een onafhankelijke auditor. De controles SEC-03, SEC-09, PRIV-01 en PRIV-02 dekken maatregelen die bij SOC 2- en AVG-audits worden onderzocht.</li>
<li>Automatiseer het. Start een run met <code>POST /v1/projects/{id}/hardening/run</code> met een toegangstoken dat de scope <code>agents:submit</code> heeft (een review lezen vereist <code>projects:read</code>). Tokens kunnen tot specifieke projecten worden beperkt. <code>get_hardening_checklist</code> met <code>include_instructions</code> geeft de checklist en beoordelingsregels terug via de API of MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tips en veelgestelde vragen</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Welke route is voor mij?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>U hoeft dat vooraf niet te bepalen. Na de import meldt het venster Publish App wat het heeft aangetroffen. Wordt Supabase genoemd of staan er serverfuncties bij, volg dan Route B; anders Route A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Verhuizen de gegevens in mijn Lovable-app ook mee?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nee. De tabellen, regels en het inloggen worden opnieuw aangemaakt in uw eigen Supabase-project, maar de rijen en gebruikersaccounts in de database van Lovable blijven daar achter. De nieuwe database start leeg en gebruikers melden zich opnieuw aan in de verhuisde app.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Waarom heb ik een Anthropic-sleutel nodig?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Alleen als de functies van uw app gebruikmaken van de AI van Lovable. Die AI antwoordt alleen binnen Lovable. Met uw eigen Anthropic-sleutel worden dezelfde aanvragen door Claude afgehandeld zonder dat uw functies herschreven worden.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bewaart Think4Ever mijn sleutels?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nee. Een sleutel die u voor uw functies invult gaat rechtstreeks naar uw Supabase-project. Think4Ever bewaart die niet.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Zeg "update the live app".</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Combineer de wijziging en het verzoek om te publiceren in één bericht, dan doet de agent allebei. Publiceer voordat u om een test vraagt: de tester-agent werkt altijd op de app die online staat.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kan ik een privé-repository importeren?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Kies <strong>Connect a repository</strong>, of download de repository als ZIP en kies <strong>Upload a ZIP</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Welk adres krijgt mijn app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Een door u gekozen naam op thinkapp.ai met HTTPS, bijvoorbeeld <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. U kunt ook uw eigen domein koppelen onder <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Is Think4Ever gelieerd aan Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nee. We schreven deze handleiding om bouwers met Lovable te helpen hun apps naar Think4Ever te verhuizen en er hier aan door te werken.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Wat kost het?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Er zijn geen platformkosten. Think Free kost $0 en bevat 500 credits, één project en de mogelijkheid uw eigen AI-sleutel mee te brengen. Verhuist u meerdere apps, dan beginnen Think New-creditpakketten bij $25 voor 500 credits, met onbeperkte projecten en betaling uitsluitend voor wat u verbruikt.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kan ik blijven bouwen met Claude Code of Cursor?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Verbind ze met uw project via de Think MCP Server. Externe tools draaien op uw eigen abonnement en verbruiken geen Think4Ever-credits.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Klaar om uw app te verhuizen?</strong> Start gratis op <a href="/nl/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, kies <strong>Analyze existing code</strong> en zet uw Lovable-project over.</p>
</section>
