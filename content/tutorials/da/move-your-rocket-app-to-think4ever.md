---
title: 'Sådan flytter du din Rocket.new-app til Think4Ever'
seoTitle: 'Rocket.new lukker: Flyt din Rocket.new-app til Think4Ever'
date: '2026-12-03'
description: 'Rocket.new lukker 31. dec 2026. Eksportér koden fra Rocket.new, udgiv på Think4Ever med HTTPS, behold dine Supabase-data og arbejd videre på din app.'
author: 'Sunil'
category: 'Migrering'
readTime: '10 min læsning'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overblik</h2>

<p class="mt-4">Rocket.new lukker den 31. dec 2026. Rocket har bedt sine brugere om at downloade deres kode og data inden da og sælger ikke længere nye planer (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Regn ikke med, at din app stadig er online på Rocket efter 31. dec. Hvis du har bygget en app på Rocket, skal den have et nyt hjem inden da.</p>

<p class="mt-4">Think4Ever tager den kode, du allerede har, og lægger den online igen – som regel på et til to minutter. Intet regenereres fra bunden: <strong>du medbringer din kode, trykker på Publish, og din app kører på sin nye adresse med HTTPS</strong>. Hvis din app gemmer sine data i Supabase, bliver de i dit eget Supabase-projekt og fungerer videre med de samme data.</p>

<p class="mt-4">Når din app er online, bygger du videre på den ved at beskrive dine ønsker med almindelige ord. Udvikleragenten ændrer koden og opdaterer live-appen, testeragenten gennemgår den som en besøgende, og Think4Ever kan forvandle din kode til et <strong>levende blueprint</strong>: et kort over hvert skærmbillede, forretningsflow, regel og dataobjekt i din app.</p>

<p class="mt-4">Denne vejledning dækker tre veje. Vælg den, der passer til din app:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Vej 1: Din Rocket-app har ingen database.</strong> En hjemmeside, en butiksfacade eller en landingsside. Du medbringer koden og trykker på Publish. Der er ingen konto at forbinde og intet at indtaste.</li>
<li><strong>Vej 2: Din Rocket-app bruger en Supabase-database.</strong> Du medbringer koden, forbinder din Supabase-konto med ét klik og trykker på Publish. Dine data flyttes ikke.</li>
<li><strong>Vej 3: Du har ingen kode at medbringe, eller du vil starte på en frisk.</strong> Beskriv appen med dine egne ord. Think4Ever designer den, bygger den på Next.js og Supabase og lægger den online.</li>
</ul>

<p class="mt-4">Alle tre veje ender samme sted: en app der er online, og som du kan ændre, teste, stoppe og starte fra ét vindue. Den del beskrives én gang efter de tre veje.</p>

<p class="mt-4"><strong>Vent ikke til den sidste uge.</strong> Eksportér din kode fra Rocket nu, også selvom du flytter den senere. Think4Ever er ikke tilknyttet Rocket; vi har skrevet denne vejledning for at hjælpe Rocket-byggere med at holde deres apps kørende.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Før du går i gang: hent din kode ud af Rocket</h2>

<p class="mt-4">Think4Ever importerer koden til din app i én af to former:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>En ZIP-fil</strong> downloadet fra dit Rocket-projekt.</li>
<li><strong>Et GitHub-repository</strong>, hvis du aktiverede GitHub-synkronisering i Rocket. Både offentlige og private repositories fungerer.</li>
</ul>

<p class="mt-4">Brug en af dem inden 31. dec. Brug helst GitHub-synkronisering, hvis du kan: en ZIP fra Rocket kan mangle en del af databaseopsætningen, og filen, du uploader, skal være en .zip. Hvis noget mangler, fortæller Think4Ever hvad, og foreslår hvordan det kan rettes, når det er muligt. På Rocket er kode-download og GitHub-synkronisering funktioner på betalte planer. Hvis du var på Rockets gratisplan og ikke kan eksportere, skal du følge <strong>Vej 3</strong> og beskrive din app i stedet.</p>

<p class="mt-4">Hvis din app bruger Supabase, skal du ikke eksportere noget fra databasen. Databasen, dine brugere og dine filer er allerede i dit eget Supabase-projekt, og appen forbinder til det igen fra Think4Ever.</p>

<p class="mt-4">Opret derefter en konto hos Think4Ever på <a href="/da/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Gratisplanen Think Free har intet platformsgebyr og inkluderer 500 credits. Hvert projekt, du beholder, bruger 90 credits om måneden. Think Free indeholder ét projekt uden omkostninger.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vej 1: En Rocket-app uden database</h2>

<p class="mt-4">Til en app der ikke gemmer data på en server: en hjemmeside, en butiksfacade, en landingsside. Dette eksempel flytter en kagebutik-hjemmeside. Fra import til online tager det få minutter, og der er ingen konto at forbinde.</p>

<p class="mt-4"><strong>Hvad Think4Ever gør af sig selv:</strong> genkender eksporten fra Rocket, foreslår en adresse og kontrollerer at den er ledig, bygger appen, giver den en adresse med HTTPS og lægger den online.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Trin 1: Hent koden ind</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Vælg Analyze existing code.</strong> Tryk på <strong>Create New Project</strong>. På den første skærm vælger du <strong>Analyze existing code</strong>.</li>
<li><strong>Vælg, hvor koden kommer fra:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> eller <strong>Connect a repository</strong> for et privat repository.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Vælg hvor koden kommer fra" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Indsæt adressen på repositoriet, eller vælg ZIP-filen, og tryk på Import.</strong> Importen tager få sekunder.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Importér repository eller ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Trin 2: Udgiv</h3>

<p class="mt-4">Når koden er indlæst, åbner vinduet <strong>Publish App</strong> automatisk. Det ved allerede, hvad der blev fundet: en Next.js-app fra Rocket. Et navn til adressen er udfyldt; ret det, hvis du vil. Linjen under feltet viser med det samme, om adressen er ledig.</p>

<p class="mt-4"><strong>Andre indstillinger</strong> er til nøgler for tjenester, din app eventuelt bruger, for eksempel analyse. Lad et felt stå tomt, hvis din app ikke bruger det. Tryk på <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Vinduet Publish App med et navn til adressen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vinduet viser hvert trin. Det tager et til to minutter. Du kan lukke vinduet; udgivelsen fortsætter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Udgivelsesstatus trin for trin" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Trin 3: Din app er online</h3>

<p class="mt-4">Vinduet viser adressen. <strong>Open</strong> åbner appen, <strong>Copy</strong> kopierer adressen.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="Appen er online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="Kagebutikken på sin nye adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Kagebutikken, flyttet fra Rocket, på sin nye adresse.</figcaption>
</figure>

<p class="mt-4">Din app er flyttet. For at ændre den, teste den eller stoppe og starte den skal du gå til <strong>Efter flytningen</strong> nedenfor. Hvis din app senere får brug for at gemme data, for eksempel en kontaktformular, så bed udvikleragenten om det: den vil tilbyde Supabase, og derefter fungerer appen som i Vej 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vej 2: En Rocket-app med en Supabase-database</h2>

<p class="mt-4">Til en app bygget med Rocket, der gemmer sine data i Supabase. Den arbejder videre med de samme data fra en ny adresse. Dette eksempel flytter en opgaveliste (task manager).</p>

<p class="mt-4"><strong>Dine data flyttes ikke.</strong> Din database, dine brugere og dine filer bliver i dit eget Supabase-projekt. Intet i det bliver ændret af flytningen.</p>

<p class="mt-4"><strong>Hvad Think4Ever gør af sig selv:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Genkender eksporten fra Rocket og hvad appen har brug for.</li>
<li>Udfylder adressen og nøglen til dit Supabase-projekt. Der er intet at kopiere og ingen SQL at køre.</li>
<li>Lader eksisterende tabeller og data forblive, som de er.</li>
<li>Bygger appen, giver den en adresse med HTTPS og lægger den online.</li>
<li>Senere, når en ændring kræver en ny tabel eller kolonne, tilføjer den den i dit Supabase-projekt under opdateringen.</li>
</ul>

<p class="mt-4"><strong>Hvad du skal bruge:</strong> koden til din app (ZIP-filen fra Rocket eller dens GitHub-repository) og den Supabase-konto, din app allerede bruger. Du logger ind på Supabase én gang.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Trin 1: Hent koden ind</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tryk på <strong>Create New Project</strong>. På den første skærm vælger du <strong>Analyze existing code</strong>.</li>
<li>Vælg, hvor koden kommer fra: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> eller <strong>Connect a repository</strong> for et privat repository.</li>
<li>Vælg filen og tryk på <strong>Import</strong>. Importen tager få sekunder.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Importér appens kode" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Trin 2: Forbind Supabase og udgiv</h3>

<p class="mt-4">Når koden er indlæst, åbner vinduet <strong>Publish App</strong> automatisk. Den første linje viser, hvad der blev fundet: en Next.js-app fra Rocket med Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Vælg adressen.</strong> Et navn er allerede udfyldt; ret det, hvis du vil. Linjen under feltet viser med det samme, om adressen er ledig.</li>
<li><strong>Tryk på Connect Supabase.</strong> Et Supabase-vindue åbner. Log ind hvis den spørger, vælg din organisation og tryk på <strong>Authorize</strong>. Vinduet lukker af sig selv.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Forbind Supabase fra vinduet Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vælg den organisation, der har projektet til din app. Supabase giver adgang for én organisation ad gangen. Hvis du valgte en anden, fortæller vinduet det og tilbyder <strong>Connect again</strong>.</p>

<p class="mt-4">Vinduet viser nu dit Supabase-projekt. Dets adresse og nøgle udfyldes for dig, og appens tabeller er fundet på plads. Hvis organisationen har flere Supabase-projekter, skal du vælge det, denne app bruger.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Supabase-projekt forbundet, tabeller fundet" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Andre indstillinger</strong> er til nøgler for andre tjenester, din app eventuelt bruger. Lad et felt stå tomt, hvis din app ikke bruger det.</li>
<li><strong>Tryk på Publish.</strong> Vinduet viser hvert trin. Det tager et til to minutter. Du kan lukke vinduet; udgivelsen fortsætter.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Udgivelse af appen med Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Trin 3: Din app er online</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="Opgavestyringen er online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Opgavestyringen på sin nye adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Opgavestyringen på sin nye adresse med de data, den havde før.</figcaption>
</figure>

<p class="mt-4">Du forbinder Supabase én gang. Den næste app, du flytter ind, spørger kun, hvilket Supabase-projekt den bruger.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vej 3: Start på en frisk ud fra en beskrivelse</h2>

<p class="mt-4">Til Rocket-byggere, der ikke har kode at eksportere, eller som hellere vil genopbygge deres app rent. Du beskriver appen; Think4Ever designer den, skriver den på Next.js og Supabase, sætter databasen op og lægger den online. Dette eksempel er en tilmeldingsside til en virksomheds workshopdag.</p>

<p class="mt-4"><strong>Hvad du skal bruge:</strong> en Supabase-konto med et projekt i. Et gratis projekt er nok. Du logger ind på det én gang; der er intet at kopiere fra det og ingen SQL at køre.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Trin 1: Beskriv appen</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tryk på <strong>Create New Project</strong>. På den første skærm vælger du <strong>Design from intent</strong>.</li>
<li>Skriv, hvad appen skal gøre, med dine egne ord. Hvis du genopbygger din Rocket-app, så beskriv hvad den gør: dens sider, hvad besøgende kan gøre, og hvad den gemmer.</li>
<li>Under <strong>Where the app will run</strong> vælger du <strong>Next.js + Supabase</strong> og trykker på <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Beskriv appen og vælg hvor den skal køre" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Beskrivelsen brugt i dette eksempel:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>A sign-up app for a company workshop day. A visitor opens the page, sees the event (its name, date and place) and signs up with a form: name, email, which session they join (morning, afternoon or both) and a short note. Under the form everybody sees the list of sign-ups, newest first. A second page, Summary, shows how many people join each session and the total number of sign-ups. Nobody signs in.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Trin 2: Besvar et par spørgsmål</h3>

<p class="mt-4">Assistenten læser beskrivelsen og spørger ind til det, der står åbent. Vælg et svar, skriv dit eget, eller sæt kryds i <strong>Let AI decide</strong>. Tryk på <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Spørgsmål fra assistenten" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Derefter viser den de krav, den vil bygge ud fra. Fjern markeringen ved alt, du ikke ønsker, og tryk på <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Trin 3: Blueprintet og skærmdesignene</h3>

<p class="mt-4">Think4Ever opbygger blueprintet for appen: dens skærmbilleder, forretningsflows, data, roller og regler. Du kan se det blive opbygget; i dette eksempel tog det under tre minutter. Hvert skærmbillede er et kort med sine tekster, felter og knapper.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="Appens blueprint" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Åbn fanen <strong>UI Designs</strong> og tryk på <strong>Build UI screens</strong>.</li>
<li>Vælg et tema og tryk på <strong>Create Design</strong>. Skærmbillederne vises i fanen, efterhånden som de bliver færdige.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Skærmdesign i fanen UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> åbner dem som én samlet app, du kan klikke igennem på computer, tablet eller mobiltelefon.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Trin 4: Byg appen</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tryk på knappen <strong>Dev Mode</strong>.</li>
<li>I vinduet <strong>What's next?</strong> trykker du på <strong>Develop the app</strong> og vælger <strong>Think4Ever Agents</strong>. Du kan også overdrage designet til Claude Code, Cursor eller Codex via Think MCP Server.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Vælg hvordan appen skal bygges" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Tryk på <strong>Draft plan</strong>. Kig planen igennem og tryk på <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Agenterne skriver hele appen ud fra blueprintet og designene, trin for trin. I dette eksempel tog det otte minutter.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Trin 5: Udgiv</h3>

<p class="mt-4">Når appen er bygget, åbner vinduet <strong>Publish App</strong> automatisk. Det har brug for to ting fra dig: adressen til din app og dit Supabase-projekt. Tryk på <strong>Connect Supabase</strong>, log ind, vælg din organisation og tryk på <strong>Authorize</strong> som i Vej 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Vinduet Publish App med Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tryk på <strong>Publish</strong>. Think4Ever opretter appens tabeller i dit Supabase-projekt, bygger appen og lægger den online. Det tager et til to minutter.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="Workshop-tilmeldingsappen på sin adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Workshop-tilmeldingsappen på sin adresse. Det, besøgende sender med formularen, gemmes i dit Supabase-projekt.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Efter flytningen: redigér, test og kør din app</h2>

<p class="mt-4">Herfra fungerer alle apps ens, uanset hvilken vej de kom ind ad.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Redigér appen</h3>

<p class="mt-4">Tryk på knappen <strong>Dev Mode</strong>. Din apps filer vises til højre, chatten med udvikleragenten ligger til venstre, og toppen af siden viser, hvor appen er online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode med udvikleragentens chat" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bed om en ændring med dine egne ord. Skriv ændringen, og at du vil have den online, i én besked:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add an optional due date to tasks: a date field labelled "Due date" in the form for a new task, saved with the task, and shown next to the task in the list. Then update the live app.</p>
</blockquote>

<p class="mt-4">Agenten viser først, hvad den har tænkt sig at gøre. <strong>Intet ændres, før du trykker på Confirm &amp; Apply.</strong> Derefter ændrer den koden og opdaterer live-appen. En lille ændring er som regel online på cirka to minutter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="Udvikleragenten viser ændringen, før den anvendes" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Når en ændring kræver en ny kolonne i databasen, tilføjer Think4Ever den i dit Supabase-projekt under opdateringen. Du kører intet manuelt. Tabellerne og dataene, som din app allerede havde, røres aldrig ved en opdatering, og en ændring, der ville slette data, vises til dig først og køres først, når du siger ja.</p>

<p class="mt-4">Hvis du beder om en ændring uden at bede om at få den lagt online, ændrer agenten kun koden. Læg den online senere med <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Test appen</h3>

<p class="mt-4">Spørg i den samme chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: add a task with a due date, check that it shows in the list with its due date, and check in the database that it was saved.</p>
</blockquote>

<p class="mt-4">Testeragenten åbner din udgivne app i sin egen browser, bruger den som et menneske, kigger i databasen og rapporterer, hvad der virker, og hvad der ikke gør. Et problem, den finder, gemmes som en fejl (issue), du kan give videre til udvikleragenten.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Rapport fra testeragenten" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Testeren arbejder på appen, som er online, så udgiv en ændring, før du beder om at få den testet. Den åbner kun din app, og den kan læse databasen, men ikke ændre den.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Start, stop og opdatér</h3>

<p class="mt-4">Alt findes i ét vindue, <strong>Publish App</strong>. I Dev Mode ligger det i menuen <strong>Run</strong>; i Design Mode findes det under <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App i menuen Run" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">Tryk på <strong>Publish</strong>. Adressen er den samme, og Supabase er stadig forbundet; intet skal indtastes igen</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Stop en udgivelse, der kører</td>
<td class="py-3 px-4 text-gray-800">Tryk på <strong>Stop</strong> i statusvisningen</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Se om appen er online</td>
<td class="py-3 px-4 text-gray-800">Kig øverst i Dev Mode, eller spørg agenten: "is my app online?"</td>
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
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, og derefter <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> spørger først. Adressen holder op med at svare inden for cirka et halvt minut. Dit projekt, din kode og dine data i Supabase bliver ikke berørt. For at starte appen igen trykker du på <strong>Publish</strong>; adressen og Supabase-projektet huskes.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Bekræftelse af Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Forstå din app</h3>

<p class="mt-4">Think4Ever kan læse koden, du har medbragt, og opbygge appens <strong>levende blueprint</strong> ud fra den: dens skærmbilleder, forretningsflows, data, roller og regler. Åbn projektet og tryk på <strong>Analyze my codebase</strong>. Fra blueprintet kan du også få designet for hvert skærmbillede: åbn <strong>UI Designs</strong> og tryk på <strong>Build UI screens</strong>. Se <a href="/da/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sådan forvandler du kode til et levende blueprint</a> for en komplet gennemgang.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tips og ofte stillede spørgsmål</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Eksportér nu.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket har bedt sine brugere om at downloade deres kode og data inden 31. dec. Hent din kode ud nu, også selvom du flytter den senere.</p>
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
<p>Skriv ændringen og ønsket om at udgive den i én besked, så gør agenten begge dele.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Udgiv før du tester.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Testeragenten arbejder altid på appen, som er online.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Er Think4Ever tilknyttet Rocket?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Rocket har annonceret, at platformen lukker den 31. dec 2026, og vi har skrevet denne vejledning for at hjælpe dens byggere med at flytte deres apps.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Flyttes mine data?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Hvis din app bruger Supabase, bliver din database, dine brugere og dine filer i dit eget Supabase-projekt. Think4Ever forbinder appen til det og lader eksisterende tabeller og data forblive, som de er.</p>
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
<p>Ja. Vælg <strong>Connect a repository</strong>, eller upload den ZIP, du downloadede fra Rocket.</p>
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
<p>Et navn efter eget valg på thinkapp.ai med HTTPS, for eksempel <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Du kan også forbinde dit eget domæne under <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hvad hvis min Rocket-app ingen database havde, og jeg vil tilføje én senere?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Bed udvikleragenten om det, du har brug for, for eksempel en kontaktformular der gemmer beskederne. Den vil tilbyde Supabase, og derefter fungerer appen som i Vej 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Jeg var på Rockets gratisplan og kan ikke eksportere min kode. Kan jeg stadig flytte?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Følg Vej 3: beskriv hvad din app gør, så designer og bygger Think4Ever den igen på Next.js og Supabase.</p>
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
<p>Der er intet platformsgebyr. Think Free koster $0 og inkluderer 500 credits og ét projekt, og du medbringer din egen AI-nøgle. Hvis du flytter mere end én app, starter Think New-creditpakker ved $25 for 500 credits med op til 10 projekter, og du betaler kun for det, du bruger. Hvert projekt, du beholder, bruger 90 credits om måneden.</p>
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

<p class="mt-8 text-gray-600"><strong>Klar til at flytte din app?</strong> Start gratis på <a href="/da/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, vælg <strong>Analyze existing code</strong>, og flyt din Rocket-app over før 31. dec.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ofte stillede spørgsmål</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hvornår lukker Rocket.new, og hvad kan jeg stadig gøre?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new lukker den 31. dec 2026. Rocket har bedt sine brugere om at downloade deres kode og data inden da og sælger ikke længere nye planer. Indtil 31. dec kan du stadig eksportere din kode, men regn ikke med, at din app stadig er online på Rocket efter den dato.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hvordan får jeg min kode ud af Rocket.new?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Download en ZIP fra dit Rocket-projekt, eller brug GitHub-synkronisering og importér repositoriet – offentligt eller privat. GitHub-synkronisering er det sikreste valg, da en ZIP fra Rocket kan mangle en del af databaseopsætningen. På Rocket er kode-download og GitHub-synkronisering funktioner på betalte planer; på gratisplanen beskriver du din app i stedet (Vej 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mister jeg mine Supabase-data, når jeg flytter?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Databasen, dine brugere og dine filer er allerede i dit eget Supabase-projekt. Appen forbinder til det igen fra Think4Ever, så dine data flyttes ikke og bliver ved med at fungere med de samme data.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hvor lang tid tager flytningen, og bliver min app genopbygget?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Som regel et til to minutter. Intet regenereres fra bunden: du medbringer din kode, trykker på Publish, og din app kører på sin nye adresse med HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Sammenlign Think4Ever med andre AI-appbyggere</a></p>
</section>
