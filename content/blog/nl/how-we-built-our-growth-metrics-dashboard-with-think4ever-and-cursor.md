---
title: "Hoe wij ons groeidashboard bouwden met think4ever en Cursor"
description: "Ontwerp het systeem in think4ever, geef Cursor een bouwopdracht en toets het resultaat aan het ontwerp. Zo bouwden wij in twee dagen ons groeidashboard."
date: "17 november 2026"
readTime: "8 min leestijd"
category: "Product"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Elke interne tool bij think4ever begint als een ontwerp in think4ever en eindigt als code die door een AI coding-agent wordt geschreven. Wij ontwerpen het systeem in think4ever en geven vervolgens een bouwopdracht aan de agent die het best bij de taak past: Codex, Claude of, in dit artikel, Cursor.</p>
<p class="mt-4">Hier is één echt voorbeeld: het dashboard waarmee ons managementteam volgt hoe think4ever groeit. Het volgt precies hetzelfde patroon als onze handleiding <a href="/nl/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Ontwerpen in Think, coderen in Codex</a>, waarbij Cursor de code schrijft.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Het voltooide dashboard: elke gegevensbron op één plek." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Het voltooide dashboard: elke gegevensbron op één plek.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Het probleem: onze cijfers zaten op acht plekken</h2>
<p>Onze groeigegevens stonden verspreid over acht tools die elk een ander deel van de funnel maten, met overlappende cijfers en zonder eenvoudige manier om dubbeltellingen te verwijderen. Het management wilde één overzicht van hoe acquisitie en conversie verliepen en waar de grootste wrijving zat, vanaf de eerste advertentieweergave tot het moment waarop iemand een project aanmaakt.</p>
<p class="mt-4">Daarom besloten we één dashboard te bouwen dat:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Nieuwe accounts per maand en de volledige funnel volgt, van advertentieweergave tot projectaanmaak</li>
<li>Advertentie-uitgaven per platform en bezoeken aan landingspagina's per kanaal toont</li>
<li>Gegevens ophaalt uit HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn en Google Ads</li>
<li>Alleen ons eigen team toegang geeft met bedrijfs-SSO (single sign-on)</li>
</ul>
<p class="mt-4">Binnen het dashboard heeft iedereen één van drie rollen:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Rol</th><th class="py-3 px-4 font-bold border-b border-gray-200">Wie</th><th class="py-3 px-4 font-bold border-b border-gray-200">Wat zij kunnen doen</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">Het team dat het dashboard bouwt</td><td class="py-3 px-4">Alles: gegevensbronnen koppelen en synchroniseren, gegevens bewerken en de statistieken voor het management voorbereiden</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">Directie en iedereen die de cijfers nodig heeft</td><td class="py-3 px-4">Elke statistiek bekijken</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">Het marketingteam</td><td class="py-3 px-4">Alles wat een lezer kan, plus de advertentie-uploader: één keer een advertentie uploaden en publiceren naar Meta, LinkedIn en Google Ads</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Stap 1: Ontwerp het in think4ever</h2>
<p>We begonnen niet in een code-editor, maar in think4ever met Design from intent.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Beschrijf het doel.</strong> We noteerden welke statistieken we wilden, hoe ze op te splitsen in secties, wie het dashboard ging gebruiken en wanneer het "af" was.</li>
<li><strong>Bepaal eerst de grote beslissingen.</strong> think4ever stelde vooraf de open keuzes aan de orde: hoe vaak gegevens verversen, welke database te gebruiken, hoe een actieve gebruiker te definiëren en hoe elke bron te koppelen.</li>
<li><strong>Beantwoord de vereistenvragen.</strong> In drie rondes legden we definites van statistieken, datumbereiken en toegangsregels vast. We lieten de AI alleen kiezen wanneer een voorkeur niet uitmaakte.</li>
<li><strong>Keur de blueprint goed.</strong> We bekeken doelen, rollen, regels, workflows en technische beslissingen en klikten op Approve &amp; Build.</li>
<li><strong>Beoordeel de schermen.</strong> think4ever genereerde alle negen schermen, van inloggen tot tijdlijnnotities. We controleerden ze in Preview Designs en losten hiaten op voordat er ook maar één regel code bestond.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Vereisten: doelen, rollen en functies vastgelegd vóór enige code." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Vereisten: doelen, rollen en functies vastgelegd vóór enige code.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="De blueprint in think4ever: elk scherm en bouwblok van het dashboard." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">De blueprint in think4ever: elk scherm en bouwblok van het dashboard.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="De negen gegenereerde schermen, klaar voor review." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">De negen gegenereerde schermen, klaar voor review.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Het scherm Data Sources zoals ontworpen in think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Het scherm Data Sources zoals ontworpen in think4ever.</figcaption>
</figure>
<p class="mt-4">Het resultaat was één bron van waarheid: elke statistiek gedefinieerd en elk scherm akkoord. Dat maakte de volgende stap zo snel.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Stap 2: Geef het ontwerp aan Cursor</h2>
<p>Met het ontwerp goedgekeurd lieten we Cursor de code schrijven. Cursor leest het ontwerp rechtstreeks uit think4ever via MCP, zodat niets verloren gaat in gekopieerde specificaties. Onze <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP-documentatie</a> legt uit hoe u Claude, Codex en Cursor koppelt.</p>
<p class="mt-4"><strong>Koppel Cursor één keer.</strong> Open in het project MCP &amp; Tools en maak een toegangstoken aan. Voeg de think4ever-server toe aan de MCP-instellingen van Cursor, herstart Cursor en controleer of de think4ever-tools zijn geladen. De stappen zijn identiek aan onze handleiding <a href="/nl/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Ontwerpen in Think, coderen in Codex</a>.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="think4ever levert het installatiefragment voor Cursor. Uw token wordt maar één keer getoond." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever levert het installatiefragment voor Cursor. Uw token wordt maar één keer getoond.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="think4ever verbonden in Cursor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever verbonden in Cursor.</figcaption>
</figure>
<p class="mt-4"><strong>Kopieer de bouwopdracht.</strong> Klik in UI Designs op Build UI en kopieer de opdracht. Die instrueert de agent om concept, technische eisen en schermontwerpen op te halen voordat hij code schrijft.</p>
<p class="mt-4"><strong>Begin in een lege map.</strong> We openden een schone map in Cursor, plakten de bouwopdracht en lieten Cursor het ontwerp ophalen.</p>
<p class="mt-4">Vervolgens bouwde Cursor een Node.js- en Express-app met een MySQL-database en een frontend in reguliere JavaScript. Het koppelde de databronnen en bouwde elk scherm volgens de goedgekeurde ontwerpen. Omdat Cursor lokaal bouwt, verbruikt dit geen think4ever-credits.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor bouwt het dashboard vanuit het think4ever-ontwerp." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor bouwt het dashboard vanuit het think4ever-ontwerp.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">De code terugbrengen</h3>
<p>Om ontwerp en code op één lijn te houden, koppelden we het project via het versiebeheer van think4ever aan GitHub. Eén push vanuit Cursor en één pull in think4ever, waarna think4ever de code las en in kaart bracht wat Cursor had gebouwd.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="De code van het dashboard op GitHub." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">De code van het dashboard op GitHub.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="think4ever leest de code terug en koppelt deze aan het ontwerp." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever leest de code terug en koppelt deze aan het ontwerp.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Hoe de onderdelen samenwerken: elke bron belandt in één database voordat het dashboard ze leest." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Hoe de onderdelen samenwerken: elke bron belandt in één database voordat het dashboard ze leest.</figcaption>
</figure>
<p class="mt-4">think4ever controleerde de code ook tegen onze eigen bouwregels. Het merkte op dat alle API-routes in één serverbestand stonden in plaats van in aparte mappen. Voor een interne tool is dat nu prima, en onze review voor Production Hardening geeft later aan wanneer het tijd is om op te splitsen.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Stap 3: Controleer tegen het ontwerp</h2>
<p>Omdat het ontwerp in think4ever leeft, heeft "is het af?" een helder antwoord. We vroegen Cursor om zijn eigen werk tegen de blueprint te controleren:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Elk scherm in het ontwerp heeft een eigen pagina</li>
<li>De definities van statistieken in de code komen overeen met onze afspraken</li>
<li>Rollen zijn afgedwongen: lezers kunnen geen gegevens aanpassen of bronnen synchroniseren</li>
<li>Elke grafiek heeft een lege, laad- en foutstatus</li>
<li>Tests en build slagen vanuit een schone checkout</li>
</ul>
<p class="mt-4">Wanneer de code afweek, gingen we niet in discussie met de agent. We droegen hem op de relevante schermen en regels opnieuw uit think4ever op te halen en het verschil op te lossen. Als we een aanpassing wilden, pasten we eerst het ontwerp aan en lieten Cursor herbouwen vanuit de vernieuwde opdracht.</p>
<p class="mt-4">Van de eerste prompt tot een dashboard dat het team dagelijks gebruikt duurde twee dagen, inclusief wijzigingen die teamleden parallel doorvoerden.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Eén ontwerp, meerdere coding-agents</h2>
<p>Dit dashboard is geen eenmalig project. Elke interne tool die we bouwen volgt dezelfde cyclus: ontwerpen in think4ever, bouwen met de AI coding-agent die bij de taak past en controleren tegen het ontwerp.</p>
<p class="mt-4">Zo kiezen we per project de beste agent zonder onze werkwijze te veranderen: Cursor wanneer we in de editor willen blijven, Codex voor lange zelfstandige runs en Claude om een tool te auditen op gaten in de logica. Gebruikt u liever Claude Code als bouwer, bekijk dan onze handleiding <a href="/nl/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Ontwerpen in Think, coderen in Claude</a>. Het ontwerp, de regels en de checklist blijven gelijk.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Eén ontwerp in think4ever voedt elke coding-agent." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Eén ontwerp in think4ever voedt elke coding-agent.</figcaption>
</figure>
<p class="mt-4">Andere tools die we op deze manier bouwden zijn onder meer een tool voor ons Early Builders-programma en Research Hub, dat bijhoudt wat we hebben afgerond en wat nog ontbreekt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Wat we hebben geleerd</h2>
<p><strong>Definieer statistieken vóór de code.</strong> De meeste fouten in dashboards zijn definitiefouten. Vooraf vastleggen wie als actieve gebruiker telt bespaarde veel herstelwerk.</p>
<p class="mt-4"><strong>Pas het ontwerp aan, niet de prompt.</strong> Als er iets moet veranderen, werk het bij in think4ever en bouw opnieuw. Het ontwerp blijft de enige bron van waarheid.</p>
<p class="mt-4"><strong>Houd de bouwopdracht actueel.</strong> Kopieer haar opnieuw telkens wanneer u het ontwerp wijzigt of van project wisselt, anders werkt de agent op een verouderde versie.</p>
<p class="mt-4"><strong>Behandel tokens als wachtwoorden.</strong> Houd ze uit code en schermafbeeldingen, en trek uitgelekte tokens direct in.</p>
<p class="mt-4"><strong>Gebruik elke tool waar zij het best in is.</strong> Er zijn meer AI-agents dan ooit. De kunst is weten welke bij welke taak past en ze te verbinden. think4ever maakt die koppeling eenvoudig en voorkomt dat context verloren gaat.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Probeer het zelf</h2>
<p>Kies een interne tool die u al te lang voor u uitschuift. Ontwerp haar in think4ever, koppel uw favoriete coding-agent en laat die vanuit de opdracht bouwen. U kunt <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">gratis starten</a> met 500 credits.</p>
<p class="mt-4">Wilt u de stapsgewijze installatie zien? Bekijk onze handleiding <a href="/nl/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Ontwerpen in Think, coderen in Codex</a>. Dezelfde stappen gelden voor Cursor.</p>
</section>
</div>