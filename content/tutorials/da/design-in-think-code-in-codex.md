---
title: 'Vejledning: Design i Think, kod i Codex'
date: '2026-10-15'
description: 'Lær hvordan du forbinder OpenAI Codex til Think4Ever over MCP, indlæser blueprintet og bygger hele dit projekt ud fra designet.'
category: 'Udvikling'
readTime: '5 min læsning'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Oversigt</h2>
<p>Du designer applikationen i Think4Ever — fra forretningshensigt til godkendt blueprint og UI-skærme. Derefter bygger OpenAI Codex den på din computer ved at læse designet fra Think4Ever over MCP. Think4Ever forbliver designets sandhedskilde, mens Codex skriver og tester koden på dit eget OpenAI-abonnement.</p>

<p class="mt-4">Denne vejledning følger et rigtigt eksempel, <strong>AppointFlow</strong>: et aftalebookingsystem, der forbinder kunder med tjenesteudbydere med særskilte dashboards for kunder, udbydere og administratorer. Den dækker:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>At designe appen ud fra hensigt og godkende blueprintet</li>
<li>At vælge et tema og generere UI-skærmene</li>
<li>At forbinde Codex til Think4Ever</li>
<li>At give Codex en byggeinstruks og verificere det, den bygger</li>
</ul>

<p class="mt-4">Den samme tilgang virker med Claude Code. Se <a href="/da/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Vejledning: Design i Think, kod i Claude</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Før du starter</h2>
<p>Du skal bruge:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>En Think4Ever-konto</li>
<li>Codex installeret og logget ind med din OpenAI-konto</li>
<li>Node.js, så Codex kan køre den npx-bro, der forbinder den til Think4Ever</li>
<li>En tom mappe på din computer til applikationen</li>
</ul>

<p class="mt-4">Hold adgangstokens ude af skærmbilleder og ude af versionsstyring.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Trin 1: Design appen i Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Vælg Design from intent.</strong> Opret et projekt og vælg <strong>Design from intent &rarr; Design a system</strong>. Denne rute omdanner et forretningsmål til et gennemgåeligt systemdesign, før der skrives kode.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="Vælg Design from intent i Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Beskriv forretningsmålet.</strong> Fortæl hvad applikationen skal udrette: brugerne, de vigtigste arbejdsgange, forretningsbegrænsninger, foretrukken teknologistack, integrationer og hvordan succes ser ud. Vedhæft specifikationer eller mockups, hvis de betyder noget. Klik derefter på <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="Beskriv forretningsmålet" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Afklar de første beslutninger.</strong> Think4Ever markerer konflikter og åbne valg i din beskrivelse, såsom en uoverensstemmelse i stacken, ORM'en, betalingsmodellen og notifikationskanaler. Vælg den ønskede mulighed for hver enkelt, så designet ikke hviler på skjulte antagelser, og klik derefter på <strong>Submit</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="Afklar de første beslutninger" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Arbejd dig gennem runderne i Requirements Analysis.</strong> Hver runde stiller mere konkrete spørgsmål, for eksempel hvordan bookingtider oprettes, hvordan depositum fungerer, eller om kunder kan booke som gæster. Vælg det passende svar, tilføj dit eget med <strong>Add new item</strong>, eller sæt kun flueben ved <strong>Let AI decide</strong>, når valget virkelig ikke betyder noget. Klik på <strong>Submit Answers</strong> efter hver runde.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="Requirements Analysis runde 1" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="Requirements Analysis runde 2" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>Godkend blueprintet.</strong> Gennemgå de samlede mål, roller, regler, arbejdsgange og tekniske beslutninger. Ret alt ufuldstændigt eller modstridende, og klik derefter på <strong>Approve &amp; Build</strong>. Dette er overgangen fra produktdefinition til genereret design.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="Godkend blueprintet" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Vælg et tema.</strong> Vælg det visuelle tema, der passer til produktet. Klik på <strong>Full Demo</strong> for at udforske et tema og derefter <strong>Select Theme</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="Vælg et tema" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>Generer UI'et.</strong> Start UI-byggeriet og vent på, at det bliver færdigt. Skærme dukker op, efterhånden som de fuldføres. AppointFlow fik 21 skærme, der dækker kunde-, udbyder- og adminflows.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="Generer UI-skærmene" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>Gennemgå skærmene.</strong> Åbn <strong>UI Designs</strong> og tjek galleriet samt den interaktive <strong>Preview Designs</strong>-prototype på tværs af alle hovedflows. Ret manglende skærme eller produktbeslutninger i Think4Ever, før du begynder at kode.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="Gennemgå UI-skærmene" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Trin 2: Forbind Codex til Think4Ever</h2>

<p>Du forbinder én gang. Derefter kan enhver Codex-session på din computer læse dine Think4Ever-design.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>I dit Think4Ever-projekt åbner du <strong>MCP &amp; Tools &rarr; Codex</strong>.</li>
<li>Klik på <strong>Create token</strong> og kopiér det med det samme. Det vises kun én gang. Administrer eller tilbagekald tokens senere under <strong>API &rarr; Access Tokens</strong>.</li>
<li>Kopiér den genererede konfigurationsblok ind i din Codex-konfigurationsfil, <code>~/.codex/config.toml</code>. Codex når Think4Evers HTTP-server gennem broen mcp-remote. Blokken ser således ud med din egen serveradresse og dit token:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>[mcp_servers.think4ever]
command = "npx"
args = [
  "-y", "mcp-remote",
  "https://YOUR_THINK_CELL/mcp",
  "--header", "Authorization: Bearer tf_YOUR_TOKEN"
]</code></pre>
</div>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li>Gem filen og genstart Codex. Think4Ever-værktøjerne indlæses i den nye session.</li>
<li>Tjek forbindelsen: bed Codex om at liste sine Think4Ever-værktøjer eller navngive dit aktive projekt.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="MCP and Tools — Codex-panel i Think4Ever" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Commit aldrig tokenet til dit repository.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Trin 3: Giv Codex byggeinstruksen</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Vælg Build with Codex.</strong> I UI Designs klikker du på <strong>Build UI</strong>. Under <strong>How do you want to build it?</strong> vælger du <strong>Codex</strong>. Codex bygger på din computer med dit OpenAI-abonnement, så der bruges ingen Think4Ever-credits.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="Vælg Build with Codex i UI Designs" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Kopiér instruksen.</strong> Codex-panelet opsummerer engangsforbindelsen (med et link til <strong>Open the connection guide</strong>) og viser en projektspecifik byggeinstruks. Klik på <strong>Copy the brief</strong>. Instruksen nævner dit projekt og koncept og beder Codex om at indlæse det aktive koncept, tekniske krav, hver konceptblok og hvert UI-design, før den skriver kode. Kopiér den igen, hver gang du skifter projekt eller genopbygger konceptet.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Kopiér byggeinstruksen fra Codex-panelet" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Åbn en tom projektmappe.</strong> I Codex opretter eller vælger du en tom mappe og åbner den som projektrod. Codex skriver applikationen og dens projektinstrukser dér.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Åbn en tom projektmappe i Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Indsæt instruksen og send den.</strong> Start en ny opgave, indsæt hele instruksen og send den. Lad Codex indlæse designet fra Think4Ever, før den opretter nogen filer. Instruksen beder også Codex om at spørge i stedet for at gætte, når specifikationen er uklar, samt at tjekke koden mod Think4Evers hærdningstjekliste, før den kalder byggeriet færdigt.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="Indsæt instruksen og send den til Codex" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Trin 4: Byg og verificer appen</h2>

<p>Codex stilladserer applikationen, installerer afhængigheder, kører sine kontroller og sammenligner resultatet med Think4Ever-designet. Godkend kun hver kommando, når den passer til dit projekt og miljø.</p>

<p class="mt-4">Når den er færdig, tjek at:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Teknologistacken matcher de tekniske krav i Think4Ever</li>
<li>Hver vigtig skærm i Think4Ever har en rute eller apptilstand</li>
<li>Roller, rettigheder, validering, fejltilstande og forretningsregler håndhæves i koden</li>
<li>Layout, formularer, navigation og responsiv adfærd matcher UI-designene</li>
<li>Tests og produktionsbyg består, og appen starter fra en ren checkout</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">Nyttige opfølgningsprompter</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>"Compare the current app with every Think UI design and list the remaining differences before changing code."</em></li>
<li><em>"Run the tests and production build, fix failures, then summarize the commands and results."</em></li>
<li><em>"Reload the Think role definitions and check every route for missing permission enforcement."</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Fejlfinding</h2>

<p class="mt-4"><strong>Codex ser ikke Think4Ever-værktøjerne.</strong> Genstart Codex efter ændring af <code>config.toml</code>. Hvis broen ikke vil starte, tjek at Node.js og npx er installeret.</p>

<p class="mt-4"><strong>Autentificeringsfejl.</strong> Opret et nyt token i Think4Ever, erstat det gamle i <code>config.toml</code> og genstart Codex. Tilbagekald ethvert eksponeret token.</p>

<p class="mt-4"><strong>Codex åbner det forkerte design.</strong> Kopiér en frisk byggeinstruks og tjek dens projekt- og koncept-ID'er.</p>

<p class="mt-4"><strong>Appen driver væk fra designet.</strong> Bed Codex om at genindlæse de relevante Think4Ever-skærme og forretningsregler, før den redigerer mere kode.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Referencer</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/da/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Vejledning: Design i Think, kod i Claude</a>, samme arbejdsgang med Claude Code</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAI Codex MCP-dokumentation</a></li>
</ul>
</section>

</div>
