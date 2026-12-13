---
title: "Spec Drift: Het stille falen van agentic coderen"
description: "Context is geen naleving: waarom coding-agents ontwerp als harness nodig hebben en hoe Gap Analysis code terugbrengt naar uw oorspronkelijke doel."
date: "23 november 2026"
readTime: "6 min leestijd"
category: "Product"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Een coding-agent uitgebreide context geven — zelfs een compleet ontwerp — betekent nog niet dat hij de applicatie bouwt die u voor ogen had. Hij bouwt iets wat draait, maar ongemerkt afdrijft van de specificatie. Wij noemen dit spec drift, en de agent is niet degene die u daarop wijst.</p>
<p class="mt-4">Daarom hebben wij think4ever Gap Analysis gebouwd, onze nieuwste functie. Dit is wat zij ontdekte bij een echt project.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Wat we vonden</h2>
<p>We koppelden een echt klantproject aan Claude Code via de Think MCP-server. Het volledige ontwerp lag klaar voor de agent: meer dan 100 schermen, 34 bedrijfsstromen, 92 bedrijfsregels, 26 rollen en 126 gegevensobjecten. Claude Code las alles en bouwde de app fase voor fase.</p>
<p class="mt-4">Daarna maten we de code tegen het ontwerp. De eerste analyse van één fase vond 72% van het ontwerp terug in de code. De eerste analyse van de volgende fase vond 8%.</p>
<p class="mt-4">Dit lag niet aan een zwakke prompt of ontbrekende specificatie. De agent beschikte over alles. De hiaten zijn precies van het soort dat af lijkt maar dat niet is:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Schermen en velden die ontbraken, terwijl de hoofdschermen wel werkten.</li>
<li>Stromen die stopten bij het happy path, waarbij uitzonderingen, goedkeuringen en vervolgstappen nooit waren gebouwd.</li>
<li>Bedrijfsregels die niet werden afgedwongen, hoewel ze wel in het ontwerp stonden dat de agent las.</li>
<li>Functies met de juiste namen maar lege implementaties, wat in een samenvatting toch gereed lijkt.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Waarom het gebeurt</h2>
<p>Dit is geen fout van één enkele tool, maar de manier waarop de huidige coding-agents werken:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Ze optimaliseren op "het draait".</strong> Compilers, tests en de browser vertellen de agent dat de code werkt. Niets vertelt hem dat de code ook volledig is.</li>
<li><strong>Context verschuift, dus wijkt de code af van de spec.</strong> Een echt ontwerp is omvangrijk. Tijdens een lange sessie vallen onderdelen uit het werkgeheugen van de agent, en plausibele aannames vullen de gaten op. Contextdrift is de oorzaak; spec drift is het gevolg.</li>
<li><strong>"Klaar" wordt door de agent zelf gerapporteerd.</strong> De agent bepaalt zelf wanneer hij stopt en geeft zijn eigen werk een voldoende.</li>
</ul>
<p class="mt-4">Snelheid en context zijn nog geen naleving. Spec drift werkt stilzwijgend: zonder onafhankelijke controle tegen het ontwerp blijft de kloof tussen "het draait" en "dit hebben we bedoeld" onzichtbaar tot gebruikers er tegenaan lopen.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Het ontwerp is het harness</h2>
<p>Dit is het sterkste argument om eerst te ontwerpen. Zonder ontwerp is agentic coderen improviseren: de agent bedenkt onderweg schermen, gegevens en stromen, en niemand kan aanwijzen wat er ontbreekt omdat niets vastlegt wat er moet zijn.</p>
<p class="mt-4">Met een ontwerp in think4ever krijgt "klaar" een concrete definitie. Maar het ontwerp aan een agent meegeven levert alleen context. Een harness heeft ook een terugkoppeling nodig die de code meet tegen het ontwerp en de hiaten terugstuurt. Precies dat voegt Gap Analysis toe.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Introductie van think4ever Gap Analysis</h2>
<p>Gap Analysis is onze nieuwste think4ever-functie. Zij laat zien wat al gebouwd is en wat nog ontbreekt door uw think4ever-ontwerp te vergelijken met de code in uw project en elk onderdeel een percentage te geven.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Elk ontwerp-onderdeel krijgt een score:</strong> schermen tot op elk veld en elke knop, bedrijfsstromen stap voor stap, gegevensobjecten, bedrijfsregels, API-endpoints, rollen en meer. Rood ontbreekt grotendeels, oranje is deels gebouwd en groen is gereed.</li>
<li><strong>Elke score heeft een toelichting:</strong> wat is gevonden, wat ontbreekt en de daadwerkelijke code met de markering van het hiaat.</li>
<li><strong>Bevindingen worden taken:</strong> "Create tasks from the findings" zet elk ontbrekend punt direct op het takenbord, met een subtaak voor elk hiaat.</li>
<li><strong>Werkt vanuit uw coding-agent:</strong> Claude Code, Cursor of Codex kunnen via MCP een analyse starten, de hiaten uitlezen en ze oplossen — bijvoorbeeld met: "Dicht de hiaten van deze taak en controleer opnieuw."</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">De gesloten lus</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">Ontwerpen &rarr; Bouwen &rarr; Code terugbrengen &rarr; Gap Analysis &rarr; Taken &rarr; Oplossen &rarr; Opnieuw controleren</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>Ontwerp in think4ever:</strong> concept, stromen, gegevens, regels en UI-schermen.</li>
<li><strong>Bouw</strong> met Claude Code via MCP, of met Cursor, Codex of think4ever-agents.</li>
<li><strong>Breng de code terug</strong> naar think4ever en voer Gap Analysis uit tegen het ontwerp.</li>
<li><strong>Maak de takenlijst</strong> vanuit de bevindingen.</li>
<li><strong>Geef de taken aan Claude Code</strong> om te herstellen en breng de bijgewerkte code weer binnen.</li>
<li><strong>Controleer opnieuw</strong> en herhaal totdat alle onderdelen die tellen groen zijn.</li>
</ol>
<p class="mt-4">De coding-agent doet het werk. Het ontwerp bepaalt wanneer het af is.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">In de praktijk: een echt project door deze cyclus</h2>
<p>Onderstaande schermen komen uit een echt klantproject: een productie-ERP ontworpen in think4ever en gecodeerd door Claude Code via MCP. Herkenbare details zijn onherkenbaar gemaakt.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Fase</th><th class="py-3 px-4 font-bold border-b border-gray-200">Eerste analyse</th><th class="py-3 px-4 font-bold border-b border-gray-200">Na het dichten van hiaten</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Fase 2</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">94% één dag later</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Fase 3</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%, daarna 95% twee dagen later</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Gap Analysis in think4ever: elke analyse opgeslagen per datum en fase, met een score per ontwerponderdeel." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Elke analyse blijft bewaard op datum en fase: Fase 3 ging van 8% naar 87% en 95%, en Fase 2 van 72% naar 94%.</figcaption>
</figure>
<p class="mt-4">Bij 95% was elk van de 90 items in de fase gebouwd. Toch vond de analyse wat het zwaarst weegt: bedrijfsregels. Het bevestigen van een snijplan vergrendelde het niet zoals ontworpen, en de regel "geen kleurmenging in een laag" miste een afwijzingspad in de code. Dat zijn precies de gebreken die een demo doorstaan maar in productie falen — en de agent zelf meldde ze niet.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="Het resultaat bij 95% in Gap Analysis: 90 items gecontroleerd, met de overgebleven regelhiaten uitgelicht in de samenvatting." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">De 95%-analyse: 90 items getoetst over ruim 1.100 bestanden heen, met de resterende regelhiaten uitgelicht in de samenvatting.</figcaption>
</figure>
<p class="mt-4">De 65 overgebleven aandachtspunten werden omgezet in 65 taken met 53 subtaken, zonder een agent aan te sturen of credits te verbruiken. De taken gaan naar Claude Code om te herstellen, de code komt terug en Gap Analysis toetst opnieuw.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="Het dialoogvenster Create tasks from the findings, dat 65 open punten omzet in 65 taken met 53 subtaken." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Create tasks from the findings: elk hiaat wordt een concrete taak voor het team of de coding-agent.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">De kernles</h2>
<p>Vraag een coding-agent nooit zelf te beoordelen of hij bouwde wat u bedoelde. Geef hem een ontwerp en meet de code telkens opnieuw tegen dat ontwerp.</p>
<p class="mt-4">Coding-agents zijn snel en krachtig, en een ontwerp via MCP maakt ze nog veel beter. Maar zelfs met volledige context leveren ze niet vanzelf precies de bedoelde applicatie. Ontwerp legt vast wat "klaar" betekent. Gap Analysis meet het, zet gaten om in taken en sluit de cirkel totdat de code klopt met het ontwerp.</p>
<p class="mt-4">Probeer think4ever Gap Analysis op uw eigen project: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Meer lezen</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Documentatie Gap Analysis</a>: hoe u een analyse draait, uitkomsten leest en hiaten dicht</li>
<li><a href="/nl/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Handleiding: Ontwerpen in Think, coderen in Claude</a>: koppel Claude Code via MCP aan uw think4ever-ontwerp</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP met Claude Code</a>: installatie en tools</li>
<li><a href="/nl/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">Whitepaper: Think Design — de AI-coding harness herdefiniëren</a>: waarom ontwerp het harness is</li>
<li><a href="/nl/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Architecture-first agentic ontwikkeling met think4ever</a></li>
<li><a href="/nl/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">De blueprint aan het werk zetten</a>: Think4Ever-ontwerpartefacten inzetten door de hele SDLC</li>
</ul>
</section>
</div>