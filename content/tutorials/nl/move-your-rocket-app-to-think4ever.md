---
title: 'Handleiding: uw Rocket.new-app verhuizen naar Think4Ever'
seoTitle: 'Rocket.new stopt: verhuis uw Rocket.new-app naar Think4Ever'
date: '2026-12-03'
description: 'Rocket.new sluit op 31 dec 2026. Exporteer uw code, publiceer op Think4Ever met HTTPS, behoud uw Supabase-data en werk uw app hier verder bij.'
author: 'Sunil'
category: 'Migratie'
readTime: '10 min leestijd'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overzicht</h2>

<p class="mt-4">Rocket.new sluit op 31 december 2026. Rocket heeft zijn gebruikers gevraagd hun code en data vóór die datum te downloaden en verkoopt geen nieuwe abonnementen meer (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Reken er niet op dat uw app na 31 december nog online is op Rocket. Hebt u een app gebouwd op Rocket, dan heeft deze vóór die tijd een nieuw thuis nodig.</p>

<p class="mt-4">Think4Ever neemt de code over die u al hebt en zet die weer online, meestal binnen één tot twee minuten. Er wordt niets vanaf nul opnieuw gegenereerd: <strong>u levert uw code aan, drukt op Publish en uw app draait op zijn nieuwe adres met HTTPS</strong>. Slaat uw app gegevens op in Supabase, dan blijven die in uw eigen Supabase-project staan en blijft de app werken met dezelfde gegevens.</p>

<p class="mt-4">Zodra uw app online staat, bouwt u erop voort door in gewone taal vragen te stellen. De developer-agent past de code aan en werkt de live-app bij, de tester-agent controleert haar zoals een bezoeker dat zou doen, en Think4Ever kan uw code omzetten in een <strong>levende blueprint</strong>: een kaart van elk scherm, elke bedrijfsstroom, elke regel en elk data-object in uw app.</p>

<p class="mt-4">Deze handleiding behandelt drie routes. Kies degene die bij uw app past:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Route 1: Uw Rocket-app heeft geen database.</strong> Een website, webwinkel of landingspagina. U levert de code aan en drukt op Publish. Er hoeft geen account te worden gekoppeld en niets te worden ingevuld.</li>
<li><strong>Route 2: Uw Rocket-app gebruikt een Supabase-database.</strong> U levert de code aan, koppelt met één klik uw Supabase-account en drukt op Publish. Uw gegevens verhuizen niet.</li>
<li><strong>Route 3: U hebt geen code om aan te leveren, of u wilt opnieuw beginnen.</strong> Beschrijf de app in uw eigen woorden. Think4Ever ontwerpt haar, bouwt haar op Next.js en Supabase en zet haar online.</li>
</ul>

<p class="mt-4">Alle drie de routes eindigen op dezelfde plek: een app die online staat en die u vanuit één venster kunt wijzigen, testen, stoppen en starten. Dat deel wordt na de drie routes eenmaal beschreven.</p>

<p class="mt-4"><strong>Wacht niet tot de laatste week.</strong> Exporteer uw code nu uit Rocket, ook al verhuist u later. Think4Ever is niet gelieerd aan Rocket; wij schreven deze handleiding om bouwers op Rocket te helpen hun apps draaiend te houden.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Voordat u begint: haal uw code uit Rocket</h2>

<p class="mt-4">Think4Ever importeert de code van uw app in een van twee vormen:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Een ZIP-bestand</strong> dat u downloadt vanuit uw Rocket-project.</li>
<li><strong>Een GitHub-repository</strong>, als u GitHub-synchronisatie in Rocket hebt ingeschakeld. Zowel een openbare als een privé-repository werkt.</li>
</ul>

<p class="mt-4">Gebruik een van beide vóór 31 december. Gebruik indien mogelijk GitHub-synchronisatie: bij een ZIP uit Rocket kan een deel van de databaseconfiguratie ontbreken, en het geüploade bestand moet een .zip zijn. Ontbreekt er iets, dan meldt Think4Ever wat er mist en geeft suggesties als het te herstellen is. Bij Rocket horen code downloaden en GitHub-synchronisatie bij de betaalde abonnementen. Gebruikte u het gratis abonnement van Rocket en kunt u niet exporteren, volg dan <strong>Route 3</strong> en beschrijf uw app opnieuw.</p>

<p class="mt-4">Gebruikt uw app Supabase, dan exporteert u niets uit de database. De database, uw gebruikers en uw bestanden staan al in uw eigen Supabase-project en de app maakt daar vanuit Think4Ever opnieuw verbinding mee.</p>

<p class="mt-4">Registreer u daarna bij Think4Ever via <a href="/nl/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Het gratis abonnement, Think Free, kent geen platformkosten en bevat 500 credits. Elk project dat je houdt gebruikt 90 credits per maand. Think Free bevat één project zonder kosten.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Route 1: Een Rocket-app zonder database</h2>

<p class="mt-4">Voor een app die geen gegevens op een server bewaart: een website, webwinkel of landingspagina. Dit voorbeeld verhuist de website van een bakkerij. Van import tot livegang duurt enkele minuten en er hoeft geen account te worden gekoppeld.</p>

<p class="mt-4"><strong>Wat Think4Ever zelf doet:</strong> herkent de export uit Rocket, stelt een adres voor en controleert of het vrij is, bouwt de app, geeft haar een adres met HTTPS en zet haar online.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Stap 1: Breng de code binnen</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Kies Analyze existing code.</strong> Druk op <strong>Create New Project</strong>. Kies op het eerste scherm voor <strong>Analyze existing code</strong>.</li>
<li><strong>Kies waar de code vandaan komt:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> of <strong>Connect a repository</strong> voor een privé-repository.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Kies de herkomst van de code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Plak het adres van de repository of kies het ZIP-bestand en klik op Import.</strong> Het importeren duurt enkele seconden.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="De repository of ZIP importeren" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Stap 2: Publiceer</h3>

<p class="mt-4">Zodra de code binnen is, opent het venster <strong>Publish App</strong> vanzelf. Het weet al wat het aantrof: een Next.js-app uit Rocket. Er is al een naam voor het adres ingevuld; pas die gerust aan. De regel onder het veld geeft direct aan of het adres beschikbaar is.</p>

<p class="mt-4"><strong>Other settings</strong> is bedoeld voor sleutels van diensten die uw app eventueel gebruikt, zoals analytics. Laat een veld leeg als uw app het niet gebruikt. Klik op <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Venster Publish App met een naam voor het adres" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Het venster toont elke stap. Dit duurt één tot twee minuten. U kunt het venster sluiten; het publiceren gaat door.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Voortgang van het publiceren, stap voor stap" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Stap 3: Uw app staat online</h3>

<p class="mt-4">Het venster toont het adres. <strong>Open</strong> opent de app, <strong>Copy</strong> kopieert het adres.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="De app staat online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="De taartenwinkel op zijn nieuwe adres" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">De taartenwinkel, verhuisd uit Rocket, op zijn nieuwe adres.</figcaption>
</figure>

<p class="mt-4">Uw app is verhuisd. Om haar te wijzigen, testen of stoppen en starten gaat u hieronder naar <strong>Na de verhuizing</strong>. Moet uw app later toch gegevens opslaan, bijvoorbeeld via een contactformulier, vraag de developer-agent erom: deze biedt Supabase aan en vanaf dat moment werkt de app zoals in Route 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Route 2: Een Rocket-app met een Supabase-database</h2>

<p class="mt-4">Voor een met Rocket gebouwde app die gegevens in Supabase opslaat. Zij blijft werken met dezelfde data vanaf een nieuw adres. Dit voorbeeld verhuist een takenbeheerder.</p>

<p class="mt-4"><strong>Uw data verhuist niet.</strong> Uw database, gebruikers en bestanden blijven in uw eigen Supabase-project. Daaraan wordt door de verhuizing niets gewijzigd.</p>

<p class="mt-4"><strong>Wat Think4Ever zelf doet:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Herkent de export uit Rocket en wat de app nodig heeft.</li>
<li>Vult het adres en de sleutel van uw Supabase-project in. U hoeft niets te kopiëren en geen SQL uit te voeren.</li>
<li>Laat de bestaande tabellen en gegevens precies zoals ze zijn.</li>
<li>Bouwt de app, geeft haar een HTTPS-adres en zet haar online.</li>
<li>Wanneer een latere wijziging een nieuwe tabel of kolom vereist, voegt Think4Ever deze tijdens de update toe aan uw Supabase-project.</li>
</ul>

<p class="mt-4"><strong>Wat u nodig hebt:</strong> de code van uw app (de ZIP uit Rocket of de GitHub-repository) en het Supabase-account dat uw app al gebruikt. U logt eenmalig in bij Supabase.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Stap 1: Breng de code binnen</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Klik op <strong>Create New Project</strong>. Kies op het eerste scherm voor <strong>Analyze existing code</strong>.</li>
<li>Kies waar de code vandaan komt: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> of <strong>Connect a repository</strong> voor een privé-repository.</li>
<li>Kies het bestand en klik op <strong>Import</strong>. Het importeren duurt enkele seconden.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Code van de app importeren" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Stap 2: Koppel Supabase en publiceer</h3>

<p class="mt-4">Zodra de code binnen is, opent het venster <strong>Publish App</strong> vanzelf. De eerste regel meldt wat is herkend: een Next.js-app uit Rocket, met Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Kies het adres.</strong> Er is al een naam ingevuld; pas die gerust aan. De regel onder het veld meldt direct of het adres vrij is.</li>
<li><strong>Klik op Connect Supabase.</strong> Er opent een Supabase-venster. Log desgevraagd in, kies uw organisatie en klik op <strong>Authorize</strong>. Het venster sluit vanzelf.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Supabase koppelen vanuit het venster Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kies de organisatie die het project van uw app bevat. Supabase verleent toegang voor één organisatie per keer. Hebt u een andere gekozen, dan meldt het venster dat en biedt <strong>Connect again</strong>.</p>

<p class="mt-4">Het venster toont nu uw Supabase-project. Het adres en de sleutel zijn automatisch ingevuld en de tabellen van de app zijn gevonden. Heeft de organisatie meerdere Supabase-projecten, kies dan het project dat deze app gebruikt.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Supabase-project gekoppeld, tabellen gevonden" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> is voor sleutels van andere diensten die uw app gebruikt. Laat een veld leeg als uw app het niet gebruikt.</li>
<li><strong>Klik op Publish.</strong> Het venster toont elke stap. Dit duurt één tot twee minuten. U kunt het venster sluiten; het publiceren gaat door.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="De app publiceren met Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Stap 3: Uw app staat online</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="De takenbeheerder staat online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="De takenbeheerder op zijn nieuwe adres" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">De takenbeheerder op zijn nieuwe adres, met dezelfde gegevens als voorheen.</figcaption>
</figure>

<p class="mt-4">U koppelt Supabase slechts eenmaal. Bij een volgende app wordt alleen gevraagd welk Supabase-project u gebruikt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Route 3: Opnieuw beginnen vanuit een beschrijving</h2>

<p class="mt-4">Voor Rocket-bouwers die geen code kunnen exporteren, of die hun app liever schoon opnieuw opbouwen. U beschrijft de app; Think4Ever ontwerpt haar, schrijft haar op Next.js en Supabase, richt de database in en zet haar online. Dit voorbeeld is een aanmeldpagina voor een bedrijfsworkshopdag.</p>

<p class="mt-4"><strong>Wat u nodig hebt:</strong> een Supabase-account met een project daarin. Een gratis project volstaat. U meldt zich daar eenmalig aan; u hoeft er niets uit te kopiëren en geen SQL uit te voeren.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Stap 1: Beschrijf de app</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Klik op <strong>Create New Project</strong>. Kies op het eerste scherm voor <strong>Design from intent</strong>.</li>
<li>Schrijf in uw eigen woorden wat de app moet doen. Bouwt u uw Rocket-app opnieuw op, beschrijf dan wat deze doet: de pagina's, wat bezoekers kunnen doen en wat er wordt opgeslagen.</li>
<li>Kies onder <strong>Where the app will run</strong> voor <strong>Next.js + Supabase</strong> en klik op <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Beschrijf de app en kies waar deze draait" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">De beschrijving die in dit voorbeeld is gebruikt:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>A sign-up app for a company workshop day. A visitor opens the page, sees the event (its name, date and place) and signs up with a form: name, email, which session they join (morning, afternoon or both) and a short note. Under the form everybody sees the list of sign-ups, newest first. A second page, Summary, shows how many people join each session and the total number of sign-ups. Nobody signs in.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Stap 2: Beantwoord enkele vragen</h3>

<p class="mt-4">De assistent leest de beschrijving en vraagt door over wat nog openstaat. Kies een antwoord, voeg uw eigen antwoord toe of vink <strong>Let AI decide</strong> aan. Klik op <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Vragen van de assistent" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Daarna toont deze de vereisten waarop wordt gebouwd. Vink uit wat u niet wilt en klik op <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Stap 3: De blueprint en de schermontwerpen</h3>

<p class="mt-4">Think4Ever bouwt de blueprint van de app op: haar schermen, bedrijfsstromen, data, rollen en regels. U kunt het opbouwen live volgen; in dit voorbeeld duurde dat nog geen drie minuten. Elk scherm is een kaart met zijn teksten, velden en knoppen.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="De blueprint van de app" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Open het tabblad <strong>UI Designs</strong> en klik op <strong>Build UI screens</strong>.</li>
<li>Kies een thema en klik op <strong>Create Design</strong>. De schermen verschijnen in het tabblad zodra ze gereed zijn.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Schermontwerpen in het tabblad UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> opent ze als één geheel waar u doorheen kunt klikken, op desktop, tablet of telefoon.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Stap 4: Bouw de app</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Klik op de knop <strong>Dev Mode</strong>.</li>
<li>Klik in het venster <strong>What's next?</strong> op <strong>Develop the app</strong> en kies <strong>Think4Ever Agents</strong>. U kunt het ontwerp ook via de Think MCP Server overdragen aan Claude Code, Cursor of Codex.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Kies hoe u de app wilt bouwen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Klik op <strong>Draft plan</strong>. Bekijk het plan en klik op <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">De agents schrijven de volledige app stap voor stap vanuit de blueprint en de ontwerpen. In dit voorbeeld duurde dat acht minuten.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Stap 5: Publiceer</h3>

<p class="mt-4">Zodra de app gebouwd is, opent het venster <strong>Publish App</strong> vanzelf. Het vraagt twee dingen van u: het adres van uw app en uw Supabase-project. Klik op <strong>Connect Supabase</strong>, meld u aan, kies uw organisatie en klik op <strong>Authorize</strong>, zoals in Route 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Venster Publish App met Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Klik op <strong>Publish</strong>. Think4Ever maakt de tabellen van de app aan in uw Supabase-project, bouwt de app en zet haar online. Dit duurt één tot twee minuten.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="De aanmeldapp voor de workshop op zijn adres" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">De aanmeldapp voor de workshop op zijn adres. Inzendingen via het formulier worden opgeslagen in uw Supabase-project.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Na de verhuizing: uw app aanpassen, testen en draaien</h2>

<p class="mt-4">Vanaf hier werkt elke app op dezelfde manier, ongeacht via welke route deze is binnengebracht.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">De app aanpassen</h3>

<p class="mt-4">Klik op de knop <strong>Dev Mode</strong>. De bestanden van uw app staan rechts, de chat met de developer-agent links en bovenaan de pagina ziet u waar de app online draait.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode met de chat van de developer-agent" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vraag in uw eigen woorden om een wijziging. Geef in één bericht aan wat u wilt veranderen en dat u het online wilt hebben:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add an optional due date to tasks: a date field labelled "Due date" in the form for a new task, saved with the task, and shown next to the task in the list. Then update the live app.</p>
</blockquote>

<p class="mt-4">De agent laat eerst zien wat hij gaat doen. <strong>Er verandert niets totdat u op Confirm &amp; Apply klikt.</strong> Vervolgens past hij de code aan en werkt de live-app bij. Een kleine wijziging staat meestal binnen ongeveer twee minuten online.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="De developer-agent toont de wijziging voordat hij die doorvoert" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Wanneer een wijziging een nieuwe kolom in de database vereist, voegt Think4Ever deze tijdens de update toe aan uw Supabase-project. U hoeft zelf niets handmatig uit te voeren. Bestaande tabellen en gegevens van uw app worden bij een update nooit aangetast, en een wijziging die gegevens zou verwijderen wordt eerst aan u getoond en pas uitgevoerd na uw akkoord.</p>

<p class="mt-4">Vraagt u om een aanpassing zonder te vragen deze online te zetten, dan past de agent alleen de code aan. Zet die later live via <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Test de app</h3>

<p class="mt-4">Vraag in dezelfde chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: add a task with a due date, check that it shows in the list with its due date, and check in the database that it was saved.</p>
</blockquote>

<p class="mt-4">De tester-agent opent uw gepubliceerde app in zijn eigen browser, gebruikt haar zoals een mens zou doen, kijkt in de database en rapporteert wat werkt en wat niet. Een gevonden probleem wordt opgeslagen als issue dat u aan de developer-agent kunt overdragen.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Rapport van de tester-agent" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">De tester werkt op de app die online staat, dus publiceer eerst een wijziging voordat u om een test vraagt. De tester opent uitsluitend uw app en kan de database alleen lezen, niet wijzigen.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Starten, stoppen en bijwerken</h3>

<p class="mt-4">Alles zit in één venster: <strong>Publish App</strong>. In Dev Mode vindt u het in het menu <strong>Run</strong>; in Design Mode staat het onder <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App in het menu Run" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">Klik op <strong>Publish</strong>. Het adres blijft hetzelfde en Supabase is nog steeds gekoppeld; u hoeft niets opnieuw in te vullen</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Een lopende publicatie afbreken</td>
<td class="py-3 px-4 text-gray-800">Klik op <strong>Stop</strong> in het voortgangsoverzicht</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Controleren of de app online staat</td>
<td class="py-3 px-4 text-gray-800">Kijk bovenaan Dev Mode, of vraag de agent: "is my app online?"</td>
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
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, gevolgd door <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> vraagt eerst om bevestiging. Het adres stopt binnen ongeveer een halve minuut met antwoorden. Uw project, uw code en uw gegevens in Supabase blijven ongemoeid. Om de app opnieuw te starten klikt u op <strong>Publish</strong>; het adres en het Supabase-project blijven bewaard.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Bevestiging voor offline halen" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Begrijp uw app</h3>

<p class="mt-4">Think4Ever kan de binnengehaalde code uitlezen en daaruit de <strong>levende blueprint</strong> van de app opbouwen: zijn schermen, bedrijfsstromen, data, rollen en regels. Open het project en druk op <strong>Analyze my codebase</strong>. Vanuit de blueprint kunt u ook het ontwerp voor elk scherm genereren: open <strong>UI Designs</strong> en druk op <strong>Build UI screens</strong>. Zie <a href="/nl/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Handleiding: bestaande code omzetten in een blueprint</a> voor een volledige uitleg.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tips en veelgestelde vragen</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Exporteer nu meteen.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket heeft zijn gebruikers gevraagd hun code en data vóór 31 december te downloaden. Haal uw code er nu uit, ook al verhuist u pas later.</p>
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
<p>Combineer de wijziging en het verzoek om te publiceren in één bericht, dan doet de agent allebei.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Publiceer voordat u test.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>De tester-agent werkt altijd op de app die online staat.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Is Think4Ever gelieerd aan Rocket?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nee. Rocket heeft aangekondigd op 31 december 2026 te sluiten en wij schreven deze handleiding om de bouwers daarop te helpen hun apps te verhuizen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Verhuizen mijn gegevens?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nee. Gebruikt uw app Supabase, dan blijven uw database, gebruikers en bestanden in uw eigen Supabase-project. Think4Ever verbindt de app ermee en laat bestaande tabellen en gegevens ongemoeid.</p>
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
<p>Ja. Kies <strong>Connect a repository</strong> of upload de ZIP die u van Rocket hebt gedownload.</p>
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
<p>Een zelfgekozen naam op thinkapp.ai met HTTPS, bijvoorbeeld <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. U kunt ook uw eigen domein koppelen onder <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Wat als mijn Rocket-app geen database had en ik er later één wil toevoegen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Vraag de developer-agent wat u nodig hebt, bijvoorbeeld een contactformulier dat de berichten opslaat. Deze biedt Supabase aan en vanaf dat moment werkt de app zoals in Route 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ik zat op het gratis abonnement van Rocket en kan mijn code niet exporteren. Kan ik toch overstappen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Volg Route 3: beschrijf wat uw app doet en Think4Ever ontwerpt en bouwt haar opnieuw op Next.js en Supabase.</p>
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
<p>Er zijn geen platformkosten. Think Free kost $0 en bevat 500 credits, één project en de mogelijkheid uw eigen AI-sleutel mee te brengen. Verhuist u meerdere apps, dan beginnen Think New-creditpakketten bij $25 voor 500 credits, met maximaal 10 projecten en betaling uitsluitend voor wat u verbruikt. Elk project dat je houdt gebruikt 90 credits per maand.</p>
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

<p class="mt-8 text-gray-600"><strong>Klaar om uw app te verhuizen?</strong> Start gratis op <a href="/nl/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, kies <strong>Analyze existing code</strong> en breng uw Rocket-app vóór 31 december over.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Veelgestelde vragen</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Wanneer sluit Rocket.new en wat kan ik nog doen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new sluit op 31 december 2026. Rocket heeft zijn gebruikers gevraagd hun code en data vóór die datum te downloaden en verkoopt geen nieuwe abonnementen meer. Tot 31 december kunt u nog steeds uw code exporteren, maar reken er niet op dat uw app daarna nog online is op Rocket.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hoe haal ik mijn code uit Rocket.new?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Download een ZIP uit uw Rocket-project of gebruik GitHub-synchronisatie en importeer de openbare of privé-repository. GitHub-synchronisatie is de veiligere keuze, omdat een ZIP uit Rocket een deel van de databaseconfiguratie kan missen. Bij Rocket horen code downloaden en GitHub-synchronisatie bij de betaalde abonnementen; op het gratis abonnement beschrijft u uw app in plaats daarvan (Route 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Verlies ik mijn Supabase-gegevens bij de verhuizing?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nee. De database, uw gebruikers en uw bestanden staan al in uw eigen Supabase-project. De app maakt daar vanuit Think4Ever opnieuw verbinding mee, dus uw data verhuist niet en blijft werken met dezelfde gegevens.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hoe lang duurt de verhuizing en wordt mijn app opnieuw gebouwd?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Meestal één tot twee minuten. Er wordt niets vanaf nul opnieuw gegenereerd: u levert uw code aan, drukt op Publish en uw app draait op zijn nieuwe adres met HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Ever vergelijken met andere AI-appbouwers</a></p>
</section>
