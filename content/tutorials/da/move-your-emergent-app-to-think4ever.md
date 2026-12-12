---
unlisted: true
title: 'Sådan flytter og hærder du din Emergent-app i Think4Ever'
seoTitle: "Flyt din Emergent-app til Think4Ever: Produktionshærdning"
date: '2026-12-09'
description: "Flyt en app bygget i Emergent til Think4Ever. Forbind din egen MongoDB-database, udgiv med HTTPS, og kør Produktionshærdning før rigtige brugere."
author: 'Sunil'
category: 'Migrering'
readTime: '11 min læsning'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overblik</h2>

<p class="mt-4">Du kan nu flytte en app, du har bygget med Emergent, til Think4Ever. Det er en webapp med sin egen server og en MongoDB-database. <strong>Du medbringer koden, angiver adressen på din egen database og trykker på Publish.</strong> Cirka et minut senere er appen online på sin egen adresse med både sider og server samlet – og derfra videreudvikler du den her.</p>

<p class="mt-4">Denne vejledning følger ét eksempel: en opgaveoversigt (task board) til et team.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Hvad du skal bruge:</strong> koden til din app i et GitHub-repository (Emergent gemmer den der) og din egen MongoDB-database. En gratis database hos MongoDB Atlas er nok.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hvad Think4Ever gør af sig selv</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Genkender, at appen er bygget med Emergent – både webdelen og serverdelen.</li>
<li>Finder de pakker, serverdelen rent faktisk bruger, og installerer dem.</li>
<li>Kører serverdelen på samme adresse som siderne, præcis som den kørte i Emergent.</li>
<li>Vælger navnet på databasen og opretter den hemmelighed, appen signerer sit login med.</li>
<li>Kontrollerer adressen på din database, før noget bliver bygget.</li>
<li>Bygger appen, giver den en adresse med HTTPS og lægger den online.</li>
<li>Kontrollerer, om den udgivne apps serverdel er startet, og om databasen svarer, og giver dig besked.</li>
</ul>

<p class="mt-4">Opret en konto hos Think4Ever på <a href="/da/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, før du går i gang.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hvad flytter med, og hvad bliver tilbage</h2>

<p class="mt-4">Nogle dele af din app flytter med koden. Andre bliver i Emergent, og dem erstatter du med noget af dit eget.</p>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Appens kode, webdel og serverdel</td>
<td class="py-3 px-4 text-gray-800">I dit Think4Ever-projekt. Herfra ændrer du den her.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Databasen</td>
<td class="py-3 px-4 text-gray-800">Din egen MongoDB-database. Appen opretter selv det, den har brug for der.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Poster og uploadede filer i Emergent</td>
<td class="py-3 px-4 text-gray-800">De bliver der: Emergent tillader ikke adgang til sin database udefra. Den nye database starter tom.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergents AI-nøgle</td>
<td class="py-3 px-4 text-gray-800">Den fungerer kun inde i Emergent. Du indtaster din egen nøgle fra den AI-tjeneste, din app bruger; vinduet viser hvilken.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Login via Emergents egen side</td>
<td class="py-3 px-4 text-gray-800">Den side tilhører Emergent og flytter ikke med. Bed agenten her om at tilføje dit eget login.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 1: Hent koden ud af Emergent</h2>

<p class="mt-4">Emergent overdrager hele projektet gennem GitHub. Det gør du én gang.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Åbn dit projekt i Emergent. Tryk på knappen <strong>+</strong> nederst til venstre i beskedfeltet og vælg <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="+ menuen i Emergent med Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Giv Emergent tilladelse til at bruge din GitHub-konto, vælg eller opret et repository og tryk på <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Repositoriet ligger nu på din GitHub-konto. Du skal bruge adressen i trin 3. Hvis du foretrækker en fil, så åbn repositoriet på GitHub og vælg <strong>Code</strong> og derefter <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> er en del af Emergents betalte planer. På gratisplanen viser Emergent filerne, men udleverer dem ikke.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 2: Opret en database</h2>

<p class="mt-4">Inde i Emergent opbevares din apps database af Emergent. Her bruger appen en MongoDB-database, der er din egen. Hvis du allerede har én, så tag forbindelsesstrengen og gå videre til trin 3. Hvis ikke, tager en gratis database få minutter:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Opret en konto og en klynge på <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a>, og vælg <strong>Free</strong>. MongoDB Atlas opretter en databasebruger til dig og viser adgangskoden én gang: gem den.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Åbn <strong>Network Access</strong>, tryk på <strong>Add IP Address</strong>, indtast <code>0.0.0.0/0</code> og tryk på <strong>Confirm</strong>. Din app kører på en vært uden faste IP-adresser, så databasen skal acceptere forbindelser fra alle steder; brugernavn og adgangskode er det, der beskytter den.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Tilføj IP-adgang i MongoDB Atlas med 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Åbn din klynge, tryk på <strong>Connect</strong>, vælg <strong>Drivers</strong> og kopiér forbindelsesstrengen. Erstat <code>&lt;db_password&gt;</code> med adgangskoden til databasebrugeren.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Forbindelse til klyngen med Drivers-forbindelsesstrengen" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 3: Hent koden ind i Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tryk på <strong>Create New Project</strong> i Think4Ever. På den første skærm vælger du <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Vælg Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Vælg, hvor koden kommer fra: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> for et privat repository, eller <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Vælg hvor koden kommer fra" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Indsæt adressen på repositoriet, eller vælg ZIP-filen, og tryk på <strong>Import</strong>. Importen tager få sekunder.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Upload dit projekt som ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 4: Udgiv</h2>

<p class="mt-4">Når koden er indlæst, åbner vinduet <strong>Publish App</strong> automatisk. Den første linje viser, hvad der blev fundet: en React-app med en Python-server, bygget med Emergent, med MongoDB. Herunder viser vinduet, hvad der ikke følger med. Det beder om én ting.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Vinduet Publish App før forbindelsesstrengen er indtastet" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Vælg adressen. Et navn er allerede udfyldt; ret det, hvis du vil. Linjen under feltet viser med det samme, om adressen er ledig.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Indsæt forbindelsesstrengen fra trin 2 i <strong>MongoDB connection string</strong>. Den sendes direkte til det sted, hvor din app kører; Think4Ever gemmer den ikke.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Tryk på <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Vinduet Publish App med forbindelsesstreng indtastet" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Forbindelsesstrengen kontrolleres, før noget bygges. Hvis adgangskode-pladsholderen stadig står i den, eller det er den interne adresse Emergent brugte på sin egen maskine, giver vinduet besked med det samme, og intet udgives.</p>

<p class="mt-4">Vinduet viser hvert trin. Det tager cirka et minut. Du kan lukke vinduet; udgivelsen fortsætter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Udgivelsesstatus: forbereder, læser, sender, bygger, online" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 5: Din app er online</h2>

<p class="mt-4">Vinduet viser adressen. Nedenunder fortæller Think4Ever, hvad kontrollen af den udgivne app viste: serverdelen svarer, og det samme gør databasen.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="Appen er online, og både server og database svarer" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Hvis databasen ikke svarer, viser samme sted hvorfor og hvad der skal ændres – oftest reglen fra trin 2 under <strong>Network Access</strong> eller adgangskoden i forbindelsesstrengen.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Opgaveoversigten på sin nye adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Appen på sin nye adresse.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 6: Redigér appen</h2>

<p class="mt-4">Tryk på knappen <strong>Dev Mode</strong>. Din apps filer vises til højre, chatten med udvikleragenten ligger til venstre, og toppen af siden viser, hvor appen er online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode med udvikleragentens chat og appens filer" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bed om en ændring med dine egne ord, ligesom du gjorde i Emergent. Skriv ændringen, og at du vil have den online, i én besked:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a priority to tasks: Low, Normal or High. Choose it when adding a task (Normal by default), save it with the task and show it next to the owner in the list. Then update the live app.</p>
</blockquote>

<p class="mt-4">Agenten viser først, hvad den har tænkt sig at gøre. <strong>Intet ændres, før du trykker på Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Agentens plan med Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Derefter ændrer den koden og opdaterer live-appen. Denne ændring berørte begge dele af appen: serverdelen gemmer nu prioriteten på hver opgave, og webdelen beder om den og viser den. I dette eksempel tog det cirka to minutter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="Agenten melder om ændringerne til serverdelen og webdelen" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Opgaveoversigten med det nye prioritetsfelt" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Appen på sin adresse med ændringen.</figcaption>
</figure>

<p class="mt-4">Hvis du beder om en ændring uden at bede om at få den lagt online, ændrer agenten kun koden. Læg den online senere med <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 7: Test appen</h2>

<p class="mt-4">Spørg i den samme chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: add a task with the title "Call the supplier", owner "Anna", any due date and priority High. Check that it appears in the list with its priority, then mark it done and check that it is counted under Done.</p>
</blockquote>

<p class="mt-4">Testeragenten åbner din udgivne app i sin egen browser, klikker sig igennem den som et menneske og rapporterer, hvad der virker, og hvad der ikke gør. Et problem, den finder, gemmes som en fejl (issue), du kan give videre til udvikleragenten.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="Testeragenten klikker igennem live-appen og rapporterer resultatet" class="w-full h-auto" />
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
<td class="py-3 px-4 text-gray-800">Indsæt forbindelsesstrengen igen og tryk på <strong>Publish</strong>. Adressen og navnet på databasen huskes, så dine poster er der</td>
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
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Bekræftelse af Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">For at starte appen igen indsætter du forbindelsesstrengen og trykker på <strong>Publish</strong>. Think4Ever gemmer ikke forbindelsesstrengen, så den spørger efter den én gang til; adressen huskes.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App efter appen er taget offline" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 9: Hvad der fungerer anderledes her</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Serverdelen af din app kører, mens den besvarer en forespørgsel. En opgave, den kørte på sin egen timer, eller en åben live-forbindelse kører ikke her; vinduet giver besked, før du udgiver, hvis din app har en sådan.</li>
<li>Filer, din app gemmer på serverens disk, er midlertidige her. Uploads, der skal bevares, kræver en lagertjeneste; agenten kan tilføje én.</li>
<li>En nøgle, som serverdelen læser ved opstart, vises i vinduet som et selvstændigt felt. Indtast den før du udgiver: uden den kan serverdelen eventuelt ikke starte, og vinduet navngiver så nøglen.</li>
</ul>

<p class="mt-4">En serverdel med meget tunge biblioteker (machine learning, en browser) kan være for stor til at køre her. Vinduet giver besked med størrelsen.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 10: Hærd din app til produktion</h2>

<p class="mt-4">Din app er online, og du har testet den. Før du giver adressen til rigtige brugere, bør du tjekke, om koden er klar til dem. Emergent gav dig hurtigt en fungerende app; Produktionshærdning fortæller dig, hvad der skal til for at køre den sikkert og stabilt.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Hvad Produktionshærdning gør</h3>

<p class="mt-4">Den gennemgår din kode op imod en tjekliste for produktionsparathed på tværs af ni søjler: Sikkerhed; Konfiguration &amp; Miljø; Stabilitet &amp; Fejlhåndtering; Data &amp; Database; Observerbarhed; Ydeevne &amp; Skalerbarhed; Build, Udrulning &amp; Drift; Test &amp; Kvalitet; og Privatliv &amp; Compliance. Du får tre ting tilbage:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>en Production Readiness Score og karakter,</li>
<li>en vurdering for hver kontrol med den evidens, den fandt i din kode,</li>
<li>rettelsesanmodninger, du kan give til Think4Evers udvikleragent eller din egen kodningsagent.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Produktionshærdningsrapporten: parathedsscore, registreret teknologi og de første kontroller i sikkerhedssøjlen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Læs mere om rapporten, dens søjler og dens kontroller i <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">dokumentationen for Produktionshærdning</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Start en gennemgang</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Vælg <strong>Production Hardening</strong> på Think4Evers introduktionsskærm.</li>
<li>Importér den samme kode, som du flyttede ind tidligere: indsæt den offentlige GitHub-URL (du kan vælge en gren) eller upload en ZIP-fil. Hvis det repository, Emergent oprettede til dig, er privat, skal du downloade det som ZIP fra GitHub (<strong>Code → Download ZIP</strong>) og uploade den. Private repositories skal importeres som ZIP.</li>
<li>Think4Ever registrerer teknologistakken (for denne app en React-webdel med en Python-server og MongoDB) og analyserer koden for at kortlægge dens forretningsflows, roller og tilladelser samt dataobjekter. Gennemgangen starter, så snart denne kortlægning er klar.</li>
<li>Én gennemgangsagent pr. søjle arbejder sig igennem sine kontroller, og du kan følge fremdriften søjle for søjle. Du kan lukke vinduet; gennemgangen fortsætter.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Hvad gennemgangsagenterne kigger på</h3>

<p class="mt-4">Hver gennemgangsagent modtager konceptoversigten, teknologiprofilen, arbejdsområdets filtræ samt nøglefiler såsom afhængighedslister, Dockerfile, CI-konfiguration, README og indgangspunkter. Den kan bede om flere filer, op til tre runder á otte. Værdier i <code>.env</code>-filer erstattes kun af variabelnavnene, filer over 400 KB læses aldrig, og hele repositoriet sendes aldrig til modellen.</p>

<p class="mt-4">Gennemgangen arbejder udelukkende på kopien af koden i dit Think4Ever-arbejdsområde. Den opretter aldrig forbindelse til din computer eller det oprindelige repository. Kørselsoversigten og hver vurdering med dens evidens og anbefaling gemmes sammen med dit projekt.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Dine hemmeligheder holdes ude af gennemgangen.</strong> Din MongoDB-forbindelsesstreng gemmes aldrig af Think4Ever, og eventuelle nøgler i <code>.env</code>-filer reduceres til deres navne, før noget sendes til modellen.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Læs rapporten</h3>

<p class="mt-4">Hver kontrol ender i én af fire statusser:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Status</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Hvad den betyder</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Gennemgangsagenten fandt evidens for, at kontrollen er opfyldt.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Delvist opfyldt. Har en alvorlighedsgrad, der viser hvor hurtigt du bør håndtere den.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Ikke opfyldt. Har en alvorlighedsgrad (en standard for kontrollen, som gennemgangsagenten kan justere ud fra det konkrete fund).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Kontrollen gælder ikke for den registrerede stak og springes derfor over, før nogen agent kører. En kontrol, der slutter uden vurdering, registreres som en fejl og vises også her.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Hvert resultat forklarer ræsonnementet og henviser til de præcise filer og linjeintervaller, det bygger på, så du kan åbne koden og selv se problemet. Brug filtrene over tjeklisten til kun at vise fejlede, advarsels-, beståede eller ikke-relevante kontroller. Start med <strong>Failed</strong>.</p>

<p class="mt-4">Rapportens top sammenfatter kørslen: score og karakter, antal pr. status, et letforståeligt sammendrag af de mest akutte problemer, hvornår kørslen startede og hvor lang tid den tog, den registrerede stak, antallet af scannede filer samt hvilken model og hvor mange modelkald der blev brugt.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Sådan beregnes scoren</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Score = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Resultatet rundes til et helt tal. Ikke-relevante kontroller og kontroller uden vurdering udelades, så en lille app ikke straffes for funktioner, den ikke har. Alvorlighedsgraden ændrer ikke scoren; den afgør kun rækkefølgen, du retter tingene i. For eksempel giver 25 passed, 6 warnings og 4 failed 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Ret fundene</h3>

<p class="mt-4">Du kan rette alt på én gang eller ét fund ad gangen:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> overdrager alle fejlede kontroller samt kritiske og alvorlige advarsler – op til 12 ad gangen.</li>
<li><strong>Fix this check</strong> ud for et enkelt resultat overdrager kun det ene fund.</li>
</ul>

<p class="mt-4">Uanset hvad vælger du derefter, hvem der skal lave rettelsen.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mulighed 1: Think4Evers udvikleragent</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Agenten læser de filer, der er anført som evidens.</li>
<li>Før den ændrer noget, viser den en plan: hver fil den vil oprette, opdatere eller slette, hvad hver ændring gør, og hvilke kontroller ændringen adresserer.</li>
<li>Tryk på <strong>Confirm &amp; Apply</strong> for at gå videre, eller <strong>Reject</strong> for at kassere planen. Intet ændres, før du bekræfter.</li>
</ol>

<p class="mt-4">Denne mulighed bruger platformcredits. Agenten skriver direkte til filerne i dit Think4Ever-arbejdsområde og kører projektets eksisterende tests eller lint bagefter, hvis der er nogen. Den åbner ikke en pull request eller committer for dig; commit og push fra vinduet Version Control (GitHub, GitLab eller Bitbucket). Tryk derefter på <strong>Update the app</strong> i vinduet <strong>Publish App</strong> (eller bed agenten lægge ændringen online), så rettelserne når din live-adresse.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mulighed 2: Din egen kodningsagent (MCP)</h3>

<p class="mt-4">Kopiér rettelsesanmodningen ind i Claude Code, Cursor eller Codex. Den indeholder fundene, evidensen, de anbefalede rettelser samt de thinkMCP-kald, dit værktøj kan bruge til at hente de fulde resultater og bedømmelsesregler. Dit værktøj redigerer din lokale kopi af koden under sit eget abonnement, så der ikke bruges Think4Ever-credits.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Vigtigt:</strong> gennemgangen auditerer altid kopien af koden i dit Think4Ever-arbejdsområde. Hvis du retter ting lokalt, skal du genimportere koden eller skrive den tilbage via fil-API'et, før du kører gennemgangen igen. Ellers vil den næste kørsel bedømme den gamle kode.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Verificér og hold den hærdet</h3>

<p class="mt-4">Der er intet separat verifikationstrin: den næste gennemgang er verifikationen. Tryk på <strong>Run again</strong> efter hver runde rettelser og før hver udgivelse. Dette fanger regressioner, såsom en hemmelighed der sneg sig tilbage i koden, eller en autorisationskontrol der blev fjernet. Tidligere kørsler gemmes i gennemgangshistorikken, så du kan sammenligne scorer over tid, og <strong>PDF</strong> eksporterer enhver rapport til deling med dit team eller en kunde.</p>

<p class="mt-4">Produktionshærdning læser koden, men hverken bygger, kører eller tester appen. To ting supplerer den:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Testeragenten (se Test appen), der afprøver live-appen, efter rettelserne er udgivet.</li>
<li>En penetrationstest før en større udgivelse, fordi en pentest angriber den kørende applikation, hvilket en statisk gennemgang ikke kan gøre.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Hvad du bør se ekstra nøje på i en Emergent-app</h3>

<p class="mt-4">Nogle dele af denne flytning fortjener ekstra opmærksomhed, når du læser rapporten:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Databasen.</strong> Din MongoDB-netværksregel er åben for <code>0.0.0.0/0</code>, så databasens brugernavn og adgangskode er det, der beskytter den. Behandl ethvert fund om, hvordan forbindelsesstrengen eller legitimationsoplysningerne håndteres, som akut.</li>
<li><strong>Login.</strong> Emergents loginside fulgte ikke med din app. Hvis du bad udvikleragenten tilføje dit eget, vil sikkerhedsfundene vise, om ruter og data faktisk beskyttes af det.</li>
<li><strong>Uploads og baggrundsarbejde.</strong> Filer gemt på serverens disk er midlertidige, og timer-baserede jobs kører ikke (Trin 9). Stabilitets- og datafund på disse områder betyder som regel, at du skal tilføje en lagertjeneste eller flytte arbejdet.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Godt at vide</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Den erstatter ikke din platforms egen sikkerhedsscanning. Bliv ved med at bruge den; Produktionshærdning tilføjer de øvrige otte søjler og fungerer på kode fra enhver kilde.</li>
<li>Rapporten er ikke en SOC 2-certificering. Den er dokumentation for, hvad der blev kontrolleret, og hvad der blev fundet. SOC 2 er en erklæring fra en uafhængig revisor. Kontrollerne SEC-03, SEC-09, PRIV-01 og PRIV-02 dækker kontroller, som SOC 2- og GDPR-gennemgange undersøger.</li>
<li>Automatisér den. Start en kørsel med <code>POST /v1/projects/{id}/hardening/run</code> med et adgangstoken med omfanget <code>agents:submit</code> (læsning af en gennemgang kræver <code>projects:read</code>). Tokens kan begrænses til specifikke projekter. <code>get_hardening_checklist</code> med <code>include_instructions</code> returnerer tjeklisten og bedømmelsesreglerne via API'et eller MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tips og ofte stillede spørgsmål</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kan jeg flytte min Emergent-app på gratisplanen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergents <strong>Save to GitHub</strong> er en del af de betalte planer. På gratisplanen viser Emergent filerne, men udleverer dem ikke, så du kan ikke hente koden ud via GitHub.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Følger mine poster og uploadede filer med?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Emergent tillader ikke adgang til sin database udefra, så posterne og de uploadede filer bliver der. Den nye MongoDB-database starter tom, og appen opretter selv det, den har brug for i den.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hvorfor accepterer databasen forbindelser fra 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Din app kører på en vært uden faste IP-adresser, så databasen skal acceptere forbindelser fra alle steder. Databasens brugernavn og adgangskode er det, der beskytter den.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Gemmer Think4Ever min forbindelsesstreng?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Den sendes direkte til det sted, hvor din app kører. Derfor beder Think4Ever om den igen, når du starter appen efter et stop.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mit login kom fra Emergent. Hvad nu?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergents loginside tilhører Emergent og flytter ikke med. Bed udvikleragenten i Think4Ever om at tilføje dit eget login.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Klar til at flytte din app?</strong> Start gratis på <a href="/da/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, vælg <strong>Analyze existing code</strong>, og flyt dit Emergent-projekt hertil.</p>
</section>
