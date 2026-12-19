---
title: 'Handleiding: ontwerpen in Think, coderen in Codex'
date: '2026-10-15'
description: 'Leer hoe u OpenAI Codex via MCP verbindt met Think4Ever en uw project bouwt vanuit de goedgekeurde levende blueprint en schermen.'
category: 'Ontwikkeling'
readTime: '5 min leestijd'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overzicht</h2>
<p>U ontwerpt de applicatie in Think4Ever, van bedrijfsintentie tot goedgekeurde blueprint en UI-schermen. Daarna bouwt OpenAI Codex deze op uw computer door het ontwerp via MCP uit Think4Ever op te halen. Think4Ever blijft de enige bron van waarheid voor het ontwerp terwijl Codex de code schrijft en test, op uw eigen OpenAI-abonnement.</p>

<p class="mt-4">Deze handleiding volgt een praktijkvoorbeeld, <strong>AppointFlow</strong>: een afsprakensysteem dat klanten verbindt met dienstverleners, met afzonderlijke dashboards voor klanten, aanbieders en beheerders. U leert:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>De app ontwerpen vanuit intentie en de blueprint goedkeuren</li>
<li>Een thema kiezen en de UI-schermen genereren</li>
<li>Codex verbinden met Think4Ever</li>
<li>Codex een build-briefing geven en het resultaat verifiëren</li>
</ul>

<p class="mt-4">Dezelfde aanpak werkt met Claude Code. Zie <a href="/nl/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Handleiding: ontwerpen in Think, coderen in Claude</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Voordat u begint</h2>
<p>U hebt nodig:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Een Think4Ever-account</li>
<li>Codex geïnstalleerd en aangemeld met uw OpenAI-account</li>
<li>Node.js, zodat Codex de npx-bridge kan draaien die de verbinding met Think4Ever legt</li>
<li>Een lege map op uw computer voor de applicatie</li>
</ul>

<p class="mt-4">Houd toegangstokens buiten screenshots en buiten versiebeheer.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Stap 1: Ontwerp de app in Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Kies Design from intent.</strong> Maak een project aan en kies <strong>Design from intent &rarr; Design a system</strong>. Deze route vertaalt een bedrijfsresultaat naar een toetsbaar systeemontwerp voordat er code wordt geschreven.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="Kies Design from intent in Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Beschrijf het bedrijfsdoel.</strong> Geef aan wat de applicatie moet bereiken: de gebruikers, belangrijkste workflows, zakelijke randvoorwaarden, gewenste tech-stack, integraties en wanneer het project geslaagd is. Voeg zo nodig specificaties of mockups toe. Klik vervolgens op <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="Beschrijf het bedrijfsdoel" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Los de eerste keuzes op.</strong> Think4Ever signaleert tegenstrijdigheden en open keuzes in uw beschrijving, zoals een stack-mismatch, de ORM, het betaalmodel en meldingskanalen. Kies voor elk punt de beoogde optie zodat het ontwerp niet op verborgen aannames rust, en klik op <strong>Submit</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="Eerste beslissingen vastleggen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Doorloop de rondes van Requirements Analysis.</strong> Elke ronde stelt specifiekere vragen, bijvoorbeeld hoe tijdsloten voor afspraken worden gegenereerd, hoe aanbetalingen werken of of klanten als gast kunnen boeken. Kies de passende optie, voeg een eigen antwoord toe met <strong>Add new item</strong>, of vink <strong>Let AI decide</strong> alleen aan wanneer de keuze echt niet uitmaakt. Klik na elke ronde op <strong>Submit Answers</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="Requirements Analysis Ronde 1" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="Requirements Analysis Ronde 2" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>Keur de blueprint goed.</strong> Controleer de samengestelde doelen, rollen, regels, workflows en technische beslissingen. Corrigeer alles wat onvolledig of tegenstrijdig is en klik daarna op <strong>Approve &amp; Build</strong>. Dit is de overdracht van productdefinitie naar gegenereerd ontwerp.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="Keur de blueprint goed" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Kies een thema.</strong> Kies het visuele thema dat bij het product past. Klik op <strong>Full Demo</strong> om een thema te verkennen en vervolgens op <strong>Select Theme</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="Kies een thema" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>Genereer de UI.</strong> Start de UI-generatie en wacht tot deze gereed is. Schermen verschijnen zodra ze klaar zijn. AppointFlow kreeg 21 schermen voor klant-, aanbieder- en beheerdersstromen.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="Genereer de UI-schermen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>Controleer de schermen.</strong> Open <strong>UI Designs</strong> en controleer de galerij en de interactieve mockup via <strong>Preview Designs</strong> voor alle hoofdstromen. Herstel ontbrekende schermen of productkeuzes in Think4Ever voordat u gaat coderen.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="Controleer de UI-schermen" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Stap 2: Verbind Codex met Think4Ever</h2>

<p>U legt de verbinding één keer. Daarna kan elke Codex-sessie op uw computer uw Think4Ever-ontwerpen lezen.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Open in uw Think4Ever-project <strong>MCP &amp; Tools &rarr; Codex</strong>.</li>
<li>Klik op <strong>Create token</strong> en kopieer het direct. Het wordt maar één keer getoond. Beheer of trek tokens later in via <strong>API &rarr; Access Tokens</strong>.</li>
<li>Kopieer het gegenereerde configuratieblok naar uw Codex-configuratiebestand, <code>~/.codex/config.toml</code>. Codex benadert de HTTP-server van Think4Ever via de mcp-remote-bridge. Het blok ziet er zo uit, met uw eigen serveradres en token:</li>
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
<li>Sla het bestand op en herstart Codex. De think4ever-tools worden geladen in de nieuwe sessie.</li>
<li>Controleer de verbinding: vraag Codex om zijn think4ever-tools op te sommen of uw actieve project te noemen.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="MCP en Tools — Codex-paneel in Think4Ever" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Commit het token nooit naar uw repository.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Stap 3: Geef Codex de build-briefing</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Kies Build with Codex.</strong> Klik in UI Designs op <strong>Build UI</strong>. Kies onder <strong>How do you want to build it?</strong> voor <strong>Codex</strong>. Codex bouwt op uw computer met uw OpenAI-abonnement, waardoor er geen Think4Ever-credits worden verbruikt.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="Kies Build with Codex in UI Designs" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Kopieer de briefing.</strong> Het Codex-paneel vat de eenmalige verbinding samen (met een link naar <strong>Open the connection guide</strong>) en toont een projectspecifieke build-briefing. Klik op <strong>Copy the brief</strong>. De briefing noemt uw project en concept en draagt Codex op het actieve concept, de technische vereisten, elk conceptblok en elk UI-ontwerp te laden voordat het code schrijft. Kopieer de briefing opnieuw zodra u van project wisselt of het concept opnieuw bouwt.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Kopieer de build-briefing uit het Codex-paneel" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Open een lege projectmap.</strong> Maak of selecteer in Codex een lege map en open deze als projectroot. Codex schrijft de applicatie en de bijbehorende projectinstructies daar weg.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Open een lege projectmap in Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Plak de briefing en verstuur deze.</strong> Start een nieuwe taak, plak de volledige briefing en verstuur deze. Laat Codex het ontwerp uit Think4Ever laden voordat het bestanden aanmaakt. De briefing instrueert Codex ook om vragen te stellen in plaats van te gokken bij onduidelijkheden in de specificatie, en om de code te controleren aan de hand van de hardening-checklist van Think4Ever voordat de bouw als gereed wordt gemeld.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="Plak de briefing en stuur deze naar Codex" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Stap 4: Bouw en verifieer de app</h2>

<p>Codex zet de basisstructuur van de applicatie op, installeert afhankelijkheden, voert controles uit en vergelijkt het resultaat met het Think4Ever-ontwerp. Keur elke opdracht alleen goed wanneer deze bij uw project en omgeving past.</p>

<p class="mt-4">Controleer na afloop of:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>De tech-stack overeenkomt met de technische vereisten van Think4Ever</li>
<li>Elk belangrijk scherm in Think4Ever een route of app-status heeft</li>
<li>Rollen, machtigingen, validatie, foutstatussen en bedrijfsregels in code worden afgedwongen</li>
<li>Lay-out, formulieren, navigatie en responsief gedrag aansluiten bij de UI-ontwerpen</li>
<li>Tests en de productiebuild slagen, en de app start vanaf een schone checkout</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">Handige vervolgprompts</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>"Compare the current app with every Think UI design and list the remaining differences before changing code."</em></li>
<li><em>"Run the tests and production build, fix failures, then summarize the commands and results."</em></li>
<li><em>"Reload the Think role definitions and check every route for missing permission enforcement."</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Probleemoplossing</h2>

<p class="mt-4"><strong>Codex ziet de think4ever-tools niet.</strong> Herstart Codex nadat u <code>config.toml</code> hebt aangepast. Als de bridge niet wil starten, controleer dan of Node.js en npx zijn geïnstalleerd.</p>

<p class="mt-4"><strong>Authenticatiefouten.</strong> Maak een nieuw token aan in Think4Ever, vervang het oude token in <code>config.toml</code> en herstart Codex. Trek elk blootgesteld token in.</p>

<p class="mt-4"><strong>Codex opent het verkeerde ontwerp.</strong> Kopieer een nieuwe build-briefing en controleer de project- en concept-ID's daarin.</p>

<p class="mt-4"><strong>De app wijkt af van het ontwerp.</strong> Vraag Codex om de relevante Think4Ever-schermen en bedrijfsregels opnieuw te laden voordat het verdere code bewerkt.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Referenties</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/nl/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Handleiding: ontwerpen in Think, coderen in Claude</a>, dezelfde workflow met Claude Code</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAI Codex MCP-documentatie</a></li>
</ul>
</section>

</div>
