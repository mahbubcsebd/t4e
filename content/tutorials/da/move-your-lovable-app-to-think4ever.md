---
unlisted: true
title: 'Sådan flytter og hærder du din Lovable-app i Think4Ever'
seoTitle: "Flyt din Lovable-app til Think4Ever: Produktionshærdning"
date: '2026-12-04'
description: 'Flyt din Lovable-app til Think4Ever. Udgiv med HTTPS – med eller uden database, serverfunktioner og AI – og byg videre direkte her i arbejdsområdet.'
author: 'Sunil'
category: 'Migrering'
readTime: '13 min læsning'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overblik</h2>

<p class="mt-4">Du kan nu flytte et projekt, du har bygget med Lovable, til Think4Ever, så Think4Ever hoster det. <strong>Du medbringer koden og trykker på Publish. Think4Ever sætter alt op og kører din app hos os</strong> på sin egen adresse med HTTPS. Derfra arbejder du videre på den inde i Think4Ever: bed om ændringer med dine egne ord, ligesom du gjorde i Lovable, så ændrer agenterne koden og opdaterer live-appen.</p>

<p class="mt-4">Der findes to måder at flytte en Lovable-app på. Hvilken der passer til dig, afhænger af hvad appen gør:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Vej A</span>
<p class="mt-3 text-lg font-bold text-gray-900">En app uden database</p>
<p class="mt-2 text-sm text-gray-600">Den gemmer ingen data på en server: en beregner, et værktøj, en hjemmeside, en landingsside.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Du skal bruge:</strong> kun koden. Der er ingen konto at forbinde og intet at indtaste.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online på:</strong> cirka et minut.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Vej B</span>
<p class="mt-3 text-lg font-bold text-gray-900">En app med database, serverfunktioner eller AI</p>
<p class="mt-2 text-sm text-gray-600">Den gemmer data, logger brugere ind, kører serverfunktioner eller bruger Lovables AI.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Du skal bruge:</strong> koden og dit eget Supabase-projekt, forbundet med ét klik.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online på:</strong> cirka et minut. Tabeller og funktioner oprettes for dig.</p>
</div>
</div>

<p class="mt-6">Begge veje starter på samme måde: du henter koden ud af Lovable og ind i Think4Ever. Den del er beskrevet én gang. Følg derefter den vej, der passer til din app. Begge ender samme sted: en app der er online, og som du kan ændre, teste, stoppe og starte fra ét vindue.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hvad Think4Ever gør af sig selv</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Genkender, at appen er bygget med Lovable, hvilken type Lovable-projekt det er, og hvad den har brug for.</li>
<li>Installerer og bygger den på samme måde, som Lovable gjorde.</li>
<li>Foreslår en adresse og kontrollerer, at den er ledig.</li>
<li><strong>Kun Vej B:</strong> udfylder adressen og nøglen til dit Supabase-projekt, opretter appens tabeller der og lægger serverfunktionerne på plads. Den finder selv ud af, hvilke nøgler funktionerne læser, og beder dig kun om dem.</li>
<li><strong>Kun Vej B:</strong> sørger for, at de forespørgsler dine funktioner sender til Lovables AI, bliver besvaret af Claude.</li>
<li>Bygger appen, giver den en adresse med HTTPS og lægger den online.</li>
</ul>

<p class="mt-4">Opret en konto hos Think4Ever på <a href="/da/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, før du går i gang. Gratisplanen Think Free har intet platformsgebyr og inkluderer 500 credits.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 1: Hent koden ud af Lovable</h2>

<p class="mt-4">Lovable overdrager hele projektet via Git. Dette gør du én gang for begge veje.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Åbn dit projekt i Lovable. Åbn menuen med projektets navn og vælg <strong>Settings</strong>.</li>
<li>Åbn <strong>Developer</strong>, derefter <strong>Git</strong>, og vælg <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Lovable-indstillinger: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Tryk på <strong>Add connection</strong> og giv Lovable tilladelse til at bruge din GitHub-konto. Lovable opretter et repository med koden til dit projekt.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Tilføj forbindelse til GitHub i Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Repositoriet ligger nu på din GitHub-konto. Du skal bruge adressen i næste trin. Hvis du foretrækker en fil, så åbn repositoriet på GitHub og vælg <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 2: Hent koden ind i Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tryk på <strong>Create New Project</strong> i Think4Ever. På den første skærm vælger du <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Vælg Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Vælg, hvor koden kommer fra: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> for et privat repository, eller <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Vælg hvor koden kommer fra" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Indsæt adressen på repositoriet, eller vælg ZIP-filen, og tryk på <strong>Import</strong>. Importen tager få sekunder.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Upload projektet som ZIP og importér det" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Når koden er indlæst, åbner vinduet <strong>Publish App</strong> automatisk. Hvad det spørger om næste gang, afhænger af din app: fortsæt med <strong>Vej A</strong>, hvis din app ikke gemmer data, eller med <strong>Vej B</strong>, hvis den har database, serverfunktioner eller AI.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vej A: En Lovable-app uden database</h2>

<p class="mt-4">Dette eksempel flytter en ernæringsberegner.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Udgiv</h3>

<p class="mt-4">Den første linje i vinduet <strong>Publish App</strong> viser, hvad der blev fundet: en React-app, bygget med Lovable. Et navn til adressen er allerede udfyldt; ret det, hvis du vil. Linjen under feltet viser med det samme, om adressen er ledig. Tryk på <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Vinduet Publish App med et navn til adressen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vinduet viser hvert trin. Det tager cirka et minut. Du kan lukke vinduet; udgivelsen fortsætter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Udgivelsesstatus trin for trin" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Din app er online</h3>

<p class="mt-4">Vinduet viser adressen. <strong>Open</strong> åbner appen, <strong>Copy</strong> kopierer adressen.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="Appen er online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="Ernæringsberegneren på sin nye adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Ernæringsberegneren, flyttet fra Lovable, på sin nye adresse.</figcaption>
</figure>

<p class="mt-4">Din app er flyttet. For at ændre den, teste den eller stoppe og starte den skal du gå til <strong>Efter flytningen</strong> nedenfor.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vej B: En Lovable-app med database, serverfunktioner og AI</h2>

<p class="mt-4">Dette eksempel flytter en side, der viser begivenheder for udviklere. Den har fire tabeller, fire serverfunktioner, login, og tre af funktionerne bruger Lovables AI.</p>

<p class="mt-4"><strong>Hvad du skal bruge:</strong> en Supabase-konto med et nyt, tomt projekt i. Et gratis projekt er nok. Du logger ind på det én gang. Der er intet at kopiere fra det og ingen SQL at køre.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Hvad flytter med, og hvad bliver tilbage</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Appens kode</td>
<td class="py-3 px-4 text-gray-800">I dit Think4Ever-projekt. Herfra ændrer du den her.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tabeller, regler og login</td>
<td class="py-3 px-4 text-gray-800">Oprettet i dit eget Supabase-projekt, præcis som de var.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Serverfunktioner</td>
<td class="py-3 px-4 text-gray-800">Kører i dit eget Supabase-projekt.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovables AI</td>
<td class="py-3 px-4 text-gray-800">Svarer kun inde i Lovable. De samme forespørgsler besvares af Claude med din egen Anthropic-nøgle.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Rækker og brugerkonti i Lovables database</td>
<td class="py-3 px-4 text-gray-800">De bliver der; den nye database starter tom. Brugere opretter sig igen i den flyttede app.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Forbind dit Supabase-projekt</h3>

<p class="mt-4">Den første linje i vinduet <strong>Publish App</strong> viser, hvad der blev fundet: en React-app, bygget med Lovable, med Supabase. Vinduet viser også appens serverfunktioner og de nøgler, de læser.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Vælg adressen.</strong> Et navn er allerede udfyldt; ret det, hvis du vil. Linjen under feltet viser med det samme, om adressen er ledig.</li>
<li><strong>Tryk på Connect Supabase.</strong> Et Supabase-vindue åbner. Log ind hvis den spørger, vælg din organisation og tryk på <strong>Authorize</strong>. Vinduet lukker af sig selv.</li>
<li><strong>Vælg Supabase-projektet til denne app:</strong> det nye, tomme projekt. Vinduet viser projekterne i den organisation.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Vælg Supabase-projektet for appen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vælg den organisation, der har dit projekt. Supabase giver adgang for én organisation ad gangen. Hvis du valgte en anden, så tryk på <strong>Connect again</strong> og vælg den rigtige organisation der. Du forbinder Supabase én gang: din næste app spørger kun, hvilket Supabase-projekt den bruger.</p>

<p class="mt-4">Vinduet viser nu dit Supabase-projekt. Dets adresse og nøgle udfyldes for dig. Tabellerne og serverfunktionerne sættes op, når du udgiver.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Supabase-projekt forbundet, serverfunktioner vist" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Indtast nøglerne til dine funktioner</h3>

<p class="mt-4">Serverfunktioner læser ofte nøgler til andre tjenester. Think4Ever finder navnene på de nøgler, dine funktioner læser, så du kun bliver bedt om dem. Tryk på <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Nøgler til dine funktioner" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>En nøgle, du indtaster, sendes direkte til dit Supabase-projekt.</strong> Think4Ever gemmer den ikke.</li>
<li><strong>Din Anthropic-nøgle</strong> efterspørges, når en funktion bruger Lovables AI. Lovables AI svarer kun inde i Lovable; med din nøgle besvares de samme forespørgsler af Claude. Dine funktioner omskrives ikke.</li>
<li><strong>De andre nøgler</strong> er dem, din app allerede havde i Lovable. I dette eksempel er det nøglen til en tjeneste, der læser websider. Indtast dem, din app bruger; en funktion, hvis nøgle mangler, virker ikke, før du indtaster den.</li>
</ul>

<p class="mt-4">Du kan udgive først og indtaste nøglerne senere: vinduet gemmer listen og viser, hvilke nøgler der endnu ikke er indtastet.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Udgiv</h3>

<p class="mt-4">Tryk på <strong>Publish</strong>. Think4Ever opretter tabellerne i dit Supabase-projekt, lægger funktionerne på plads, bygger appen og lægger den online. I dette eksempel tog det under et minut. Du kan lukke vinduet; udgivelsen fortsætter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Udgivelse: tabeller og funktioner i dit Supabase-projekt" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Din app er online</h3>

<p class="mt-4">Vinduet viser adressen, Supabase-projektet, og at alle funktionerne er på plads.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="Appen er online med sit Supabase-projekt og funktioner" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Logger brugere ind på din app? Fortæl Supabase den nye adresse.</strong> Vinduet viser, hvad du skal indtaste under <strong>Left for you to do</strong>: åbn <strong>Authentication → URL Configuration</strong> i Supabase og angiv de to adresser der. Uden dette sender login brugerne tilbage til den gamle adresse.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Begivenhedssiden på sin nye adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Begivenhedssiden, flyttet fra Lovable, på sin nye adresse.</figcaption>
</figure>

<p class="mt-4">I dit Supabase-projekt kan du se, hvad der blev sat op. Appens tabeller:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Appens tabeller i Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Og dens serverfunktioner:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Appens serverfunktioner i Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Efter flytningen: redigér, test og kør din app</h2>

<p class="mt-4">Herfra fungerer alle apps ens, uanset hvilken vej de kom ind ad.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Redigér appen</h3>

<p class="mt-4">Tryk på knappen <strong>Dev Mode</strong>. Din apps filer vises til højre, chatten med udvikleragenten ligger til venstre, og toppen af siden viser, hvor appen er online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode med udvikleragentens chat" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bed om en ændring med dine egne ord, ligesom du gjorde i Lovable. Skriv ændringen, og at du vil have den online, i én besked. For ernæringsberegneren fra Vej A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a short line under the title in the header: "Free for everyone. No sign-up needed." Then update the live app.</p>
</blockquote>

<p class="mt-4">Agenten viser først, hvad den har tænkt sig at gøre. <strong>Intet ændres, før du trykker på Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="Udvikleragenten viser ændringen, før den anvendes" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Derefter ændrer den koden og opdaterer live-appen. I dette eksempel tog det cirka to minutter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="Agenten melder, at ændringen er online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="Beregneren med den nye linje under overskriften" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Appen på sin adresse med ændringen.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Når en ændring kræver databasen</h3>

<p class="mt-4">For en app fra Vej B fungerer det på samme måde. For begivenhedssiden:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add an optional "Organizer" text to events: save it with the event and show it on the event card when it is set. Then update the live app.</p>
</blockquote>

<p class="mt-4">Denne ændring kræver en ny kolonne i databasen, så planen indeholder en fil til den. Intet ændres, før du trykker på <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="Planen inkluderer en databaseændring" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Derefter ændrer den koden og opdaterer live-appen. I dette eksempel tog det lidt over et minut.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="Ændringen er færdig og udgivet" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever tilføjede kolonnen i dit Supabase-projekt under opdateringen: begivenhedstabellen har nu én kolonne mere. <strong>Du kører intet manuelt.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="Begivenhedstabellen har én kolonne mere" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Når en ændring berører en serverfunktion, bliver den funktion lagt på plads igen under opdateringen. De øvrige forbliver uændrede. En ændring, der ville slette data, vises til dig først og køres først, når du siger ja.</p>

<p class="mt-4">Hvis du beder om en ændring uden at bede om at få den lagt online, ændrer agenten kun koden. Læg den online senere med <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Test appen</h3>

<p class="mt-4">Spørg i den samme chat, og fortæl hvad der skal tjekkes:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: check that the line "Free for everyone. No sign-up needed." is shown under the title, then enter age 35, height 70 and weight 180 and check that the results are calculated.</p>
</blockquote>

<p class="mt-4">Testeragenten åbner din udgivne app i sin egen browser, klikker sig igennem den som et menneske og rapporterer, hvad der virker, og hvad der ikke gør. Et problem, den finder, gemmes som en fejl (issue), du kan give videre til udvikleragenten.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Rapport fra testeragenten" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Testeren arbejder på appen, som er online, så udgiv en ændring, før du beder om at få den testet. For en app med database kan den læse databasen, men ikke ændre den.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Start, stop og opdatér</h3>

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
<td class="py-3 px-4 text-gray-800">Tryk på <strong>Publish</strong>. Adressen er den samme, og for Vej B er Supabase stadig forbundet; intet skal indtastes igen</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Skift en nøgle til en anden tjeneste</td>
<td class="py-3 px-4 text-gray-800">Nøgler til dine serverfunktioner: <strong>Enter the keys</strong>. Andre nøgler: <strong>Settings</strong>, og derefter <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> spørger først. Adressen holder op med at svare inden for cirka et halvt minut. Dit projekt og din kode bliver ikke berørt, og for Vej B heller ikke tabellerne, funktionerne og dataene i Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Bekræftelse af Take offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">For at starte appen igen trykker du på <strong>Publish</strong>. Adressen huskes, og det samme gør Supabase-projektet.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Udgiv igen på samme adresse" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Forstå din app</h3>

<p class="mt-4">Think4Ever kan læse koden, du har medbragt, og opbygge appens <strong>levende blueprint</strong> ud fra den: dens skærmbilleder, forretningsflows, data, roller og regler. Åbn projektet og tryk på <strong>Analyze my codebase</strong>. Se <a href="/da/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sådan forvandler du kode til et levende blueprint</a> for en komplet gennemgang.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Generér en Produktionshærdningsrapport</h2>

<p class="mt-4">Din Lovable-app er nu live på Think4Ever, og du kan ændre og teste den fra ét vindue. Det sidste trin før du inviterer rigtige brugere er at finde ud af, om koden er produktionsklar. Det er det, Produktionshærdningsrapporten er til for.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Hvad Produktionshærdning gør</h3>

<p class="mt-4">Den gennemgår din kode op imod en tjekliste for produktionsparathed på tværs af ni søjler: Sikkerhed; Konfiguration &amp; Miljø; Stabilitet &amp; Fejlhåndtering; Data &amp; Database; Observerbarhed; Ydeevne &amp; Skalerbarhed; Build, Udrulning &amp; Drift; Test &amp; Kvalitet; og Privatliv &amp; Compliance. Den fungerer på kode fra enhver kilde: vibe-coding-platforme som Lovable, kodningsagenter eller traditionelle teams. Du får tre ting tilbage:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Start en gennemgang</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Vælg <strong>Production Hardening</strong> på Think4Evers introduktionsskærm.</li>
<li>Importér den samme kode, som du flyttede ind tidligere: indsæt den offentlige GitHub-URL (du kan vælge en gren) eller upload en ZIP-fil. Brug det repository, Lovable oprettede i Trin 1. Hvis det er privat, skal du downloade det fra GitHub som ZIP (<strong>Code → Download ZIP</strong>) og uploade den. Private repositories skal importeres som ZIP.</li>
<li>Think4Ever registrerer teknologistakken (for eksempel en React-app samt Supabase for en Vej B-app) og analyserer koden for at kortlægge dens forretningsflows, roller og tilladelser samt dataobjekter. Gennemgangen starter, så snart denne kortlægning er klar.</li>
<li>Én gennemgangsagent pr. søjle arbejder sig igennem sine kontroller, og du kan følge fremdriften søjle for søjle. Du kan lukke vinduet; gennemgangen fortsætter.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Hvad gennemgangsagenterne kigger på</h3>

<p class="mt-4">Hver gennemgangsagent modtager konceptoversigten, teknologiprofilen, arbejdsområdets filtræ samt nøglefiler såsom afhængighedslister, Dockerfile, CI-konfiguration, README og indgangspunkter. Den kan bede om flere filer, op til tre runder á otte. Værdier i <code>.env</code>-filer erstattes kun af variabelnavnene, filer over 400 KB læses aldrig, og hele repositoriet sendes aldrig til modellen.</p>

<p class="mt-4">Gennemgangen arbejder udelukkende på kopien af koden i dit Think4Ever-arbejdsområde. Den opretter aldrig forbindelse til din computer eller det oprindelige repository. Kørselsoversigten og hver vurdering med dens evidens og anbefaling gemmes sammen med dit projekt.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Dine nøgler holdes ude af gennemgangen.</strong> Nøgler, du indtastede til dine serverfunktioner, blev sendt direkte til dit Supabase-projekt og gemmes ikke af Think4Ever, og eventuelle værdier i <code>.env</code>-filer reduceres til deres navne, før noget sendes til modellen.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Læs rapporten</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ret fundene</h3>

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

<p class="mt-4">Denne mulighed bruger platformcredits. Agenten skriver direkte til filerne i dit Think4Ever-arbejdsområde og kører projektets eksisterende tests eller lint bagefter, hvis der er nogen. Den åbner ikke en pull request eller committer for dig; commit og push fra vinduet Version Control (GitHub, GitLab eller Bitbucket). Tryk derefter på <strong>Update the app</strong> (eller bed agenten lægge ændringen online), så rettelserne når din live-adresse. For en Vej B-app anvendes eventuelle databaseændringer i planen under opdateringen, og alt, der ville slette data, vises til dig først.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mulighed 2: Din egen kodningsagent (MCP)</h3>

<p class="mt-4">Kopiér rettelsesanmodningen ind i Claude Code, Cursor eller Codex. Den indeholder fundene, evidensen, de anbefalede rettelser samt de thinkMCP-kald, dit værktøj kan bruge til at hente de fulde resultater og bedømmelsesregler. Dit værktøj redigerer din lokale kopi af koden under sit eget abonnement, så der ikke bruges Think4Ever-credits.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Vigtigt:</strong> gennemgangen auditerer altid kopien af koden i dit Think4Ever-arbejdsområde. Hvis du retter ting lokalt, skal du genimportere koden eller skrive den tilbage via fil-API'et, før du kører gennemgangen igen. Ellers vil den næste kørsel bedømme den gamle kode.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Verificér og hold den hærdet</h3>

<p class="mt-4">Der er intet separat verifikationstrin: den næste gennemgang er verifikationen. Tryk på <strong>Run again</strong> efter hver runde rettelser og før hver udgivelse. Dette fanger regressioner, såsom en hemmelighed der sneg sig tilbage i koden, eller en autorisationskontrol der blev fjernet. Tidligere kørsler gemmes i gennemgangshistorikken, så du kan sammenligne scorer over tid, og <strong>PDF</strong> eksporterer enhver rapport til deling med dit team eller en kunde.</p>

<p class="mt-4">Produktionshærdning læser koden, men hverken bygger, kører eller tester appen. To ting supplerer den:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Testeragenten (se Test appen), der afprøver live-appen, efter rettelserne er udgivet.</li>
<li>En penetrationstest før en større udgivelse, fordi en pentest angriber den kørende applikation, hvilket en statisk gennemgang ikke kan gøre.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Hvad du kan forvente for hver vej</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Vej</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Hvad rapporten typisk fokuserer på</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Vej A</strong>: ingen database</td>
<td class="py-3 px-4 text-gray-800">Kontroller der kræver en database eller server, såsom rækkeniveau-sikkerhed (Row Level Security), markeres som Not applicable og holdes ude af scoren. Forvent fokus på konfiguration, build og udrulning, ydeevne og frontend-sikkerhed.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Vej B</strong>: Supabase, funktioner, AI</td>
<td class="py-3 px-4 text-gray-800">Hele tjeklisten er i spil. Din app taler med Supabase fra browseren, så kontroller vedrørende klienteksponerede databaser, såsom rækkeniveau-sikkerhed, gælder. Læs fundene under Sikkerhed og Data &amp; Database først, og se nøje på hvordan login beskytter hver tabel og serverfunktion.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Tip:</strong> Når du har rettet login-relaterede fund, skal du bekræfte, at du også har udført det manuelle trin under <strong>Left for you to do</strong>: at sætte de to adresser i Supabase under <strong>Authentication → URL Configuration</strong>. Gennemgangen læser din kode, ikke dine Supabase-indstillinger.</p>
</blockquote>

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
<span>Hvilken vej er min?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Du behøver ikke beslutte det på forhånd. Efter importen fortæller vinduet Publish App, hvad det fandt. Hvis det nævner Supabase eller lister serverfunktioner, skal du følge Vej B; ellers Vej A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Flytter dataene i min Lovable-app også med?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Tabellerne, reglerne og login oprettes på ny i dit eget Supabase-projekt, men rækkerne og brugerkontiene i Lovables database bliver der. Den nye database starter tom, og brugere opretter sig igen i den flyttede app.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hvorfor skal jeg bruge en Anthropic-nøgle?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Kun hvis din apps funktioner bruger Lovables AI. Den AI svarer kun inde i Lovable. Med din egen Anthropic-nøgle besvares de samme forespørgsler af Claude, og dine funktioner omskrives ikke.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Gemmer Think4Ever mine nøgler?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. En nøgle, du indtaster til dine funktioner, sendes direkte til dit Supabase-projekt. Think4Ever gemmer den ikke.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Sig "update the live app".</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Skriv ændringen og ønsket om at udgive den i én besked, så gør agenten begge dele. Udgiv før du beder om en test: testeragenten arbejder altid på appen, som er online.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kan jeg importere et privat repository?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Vælg <strong>Connect a repository</strong>, eller download repositoriet som en ZIP og vælg <strong>Upload a ZIP</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hvilken adresse får min app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Et navn efter eget valg på thinkapp.ai med HTTPS, for eksempel <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Du kan også forbinde dit eget domæne under <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Er Think4Ever tilknyttet Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Vi har skrevet denne vejledning for at hjælpe Lovable-byggere med at flytte deres apps til Think4Ever og arbejde videre på dem her.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hvad koster det?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Der er intet platformsgebyr. Think Free koster $0 og inkluderer 500 credits og ét projekt, og du medbringer din egen AI-nøgle. Hvis du flytter mere end én app, starter Think New-creditpakker ved $25 for 500 credits med ubegrænsede projekter, og du betaler kun for det, du bruger.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kan jeg fortsætte med at bygge i Claude Code eller Cursor?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Forbind dem til dit projekt via Think MCP Server. Eksterne værktøjer kører på dit eget abonnement og bruger ikke Think4Ever-credits.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Klar til at flytte din app?</strong> Start gratis på <a href="/da/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, vælg <strong>Analyze existing code</strong>, og flyt dit Lovable-projekt hertil.</p>
</section>
