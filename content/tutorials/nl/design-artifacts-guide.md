---
title: "De blueprint aan het werk zetten"
description: "Hoe u de ontwerpartefacten van Think4Ever gebruikt per SDLC-fase en rol: vereisten, stromen, regels, data, architectuur, UI-ontwerpen en readiness-rapporten."
category: "Ontwerpen & bouwen"
readTime: "8 min leestijd"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overzicht</h2>
<p>Elk Think4Ever-project levert een levende blueprint op: vereisten, stromen, regels, data, architectuur en schermen, volledig met elkaar verbonden en toetsbaar. <strong>Deze handleiding gaat over wat u met die artefacten doet zodra u ze hebt</strong>: welke er in elke leveringsfase toe doen, wie welk artefact moet openen en wat het uw team bespaart.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Leveringspad:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Bedrijfsintentie</span>
<span class="text-gray-400">of</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Bestaande code</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Levende blueprint</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Bouwen met elke agent</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Verifiëren &amp; harden</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Veilig wijzigen</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">AI maakte code goedkoop. De blueprint houdt haar kloppend.</h2>

<p>Coding-agents werken op basis van wat er in hun sessie zit. Mensen zien elk hun eigen deel van het systeem. De ontwerpartefacten van Think4Ever vormen het gedeelde dossier waar beiden uit putten, zodat de beslissing uit een review van vereisten drie weken later exact de beslissing is waarop een agent verder bouwt.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Helderheid</h3>
<p class="text-sm text-gray-600">Iedereen ziet hetzelfde systeem in het aanzicht dat bij zijn rol past: een stroom voor de analist, een ERD voor de engineer, een readiness-score voor de directie.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Samenhang</h3>
<p class="text-sm text-gray-600">Elke agent en elke ontwikkelaar bouwt vanuit dezelfde geverifieerde specificatie, via MCP opgehaald in Claude Code, Cursor, Codex of de eigen agents van Think4Ever.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Controle</h3>
<p class="text-sm text-gray-600">Wijzigingen worden eerst getoetst aan goedgekeurde regels en stromen, zodat een conflict tijdens de review aan het licht komt en niet in productie.</p>
</div>
</div>

<p class="mt-4">Dezelfde artefacten ontstaan of u nu begint vanuit één zin met bedrijfsintentie (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) of vanuit een repository (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>). Daardoor zijn ze bruikbaar door de gehele levenscyclus: nieuwbouw en overgenomen systemen worden op dezelfde manier vastgelegd.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Wat er in de blueprint zit en welke vraag elk onderdeel beantwoordt</h2>

<p>Dertien artefacten in vijf families. Elke kaart noemt de vraag die het beantwoordt, hoe u het gebruikt en wie er het meeste aan heeft.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Intentie <span class="text-sm font-normal text-gray-500 ml-2">Wat bouwen we, en voor wie?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Vereisten</h4>
<span class="text-xs text-gray-500">tab &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Waren we het eens over het doel voordat iemand code schreef?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bevat</strong> Doelen, gebruikersrollen, epics, functies en user stories, gegenereerd door ThinkBrain vanuit uw doel en antwoorden, en door u goedgekeurd.</div>
<div><strong class="text-gray-900 block font-semibold">Gebruik dit om</strong> Scope die u niet wilt uit te vinken, de MVP vast te leggen en elk later artefact één bron te geven waaruit het wordt afgeleid.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Doelgroep:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Businessmanager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Directie</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Conceptkaart</h4>
<span class="text-xs text-gray-500">tab &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Wat zijn de grote bouwstenen en hoe hangen ze samen?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bevat</strong> Conceptblokken voor elk scherm en bouwblok, gegroepeerd per module, elk met een samenvatting in gewone taal, velden, acties, verbindingen en roadmap-fase.</div>
<div><strong class="text-gray-900 block font-semibold">Gebruik dit om</strong> Functionele volledigheid te controleren, afhankelijkheden in kaart te brengen en iemand in te werken zonder code te lezen.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Doelgroep:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Architect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ontwikkelaar</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Businessmanager</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Functionele architectuur</h4>
<span class="text-xs text-gray-500">tab &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Wat doet deze applicatie eigenlijk, van begin tot eind?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bevat</strong> Alle schermen en stromen end-to-end in kaart gebracht als één applicatieconcept.</div>
<div><strong class="text-gray-900 block font-semibold">Gebruik dit om</strong> Stakeholders in één overzicht door het hele product mee te nemen, of een overgenomen app te begrijpen zonder code te openen.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Doelgroep:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Businessmanager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partner</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Gedrag <span class="text-sm font-normal text-gray-500 ml-2">Hoe hoort het te werken en wat moet altijd waar blijven?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Bedrijfsstromen</h4>
<span class="text-xs text-gray-500">tab &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Wat gebeurt er stap voor stap wanneer een gebruiker dit doet?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bevat</strong> Elk proces van trigger tot uitkomst: actoren, genummerde stappen, beslissingen, succes- en foutpaden en aangeraakte data.</div>
<div><strong class="text-gray-900 block font-semibold">Gebruik dit om</strong> UX-hiaten vóór de bouw op te sporen en testscenario's rechtstreeks uit de succes- en foutpaden af te leiden.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Doelgroep:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Businessmanager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ontwikkelaar</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Bedrijfsregels</h4>
<span class="text-xs text-gray-500">tab &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Welke logica stuurt het proces, los van de code?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bevat</strong> Gewone taal en korte expressie, regeltype, ernstniveau, roadmap-fase, gekoppelde objecten/stromen en gedrag bij overtreding.</div>
<div><strong class="text-gray-900 block font-semibold">Gebruik dit om</strong> Met de producteigenaar te reviewen, ongeschreven logica boven tafel te halen en voorgestelde wijzigingen aan de intentie te toetsen.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Doelgroep:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Businessmanager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Beveiliging</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ontwikkelaar</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Rollen &amp; machtigingen</h4>
<span class="text-xs text-gray-500">tab &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Wie mag wat zien en doen?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bevat</strong> Gebruikerstypen en toegestane acties, samen de toegangscontrolelijst voor frontend en API's.</div>
<div><strong class="text-gray-900 block font-semibold">Gebruik dit om</strong> Toegang vast te leggen voordat er code is en er daarna op te testen en auditen.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Doelgroep:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Beveiliging</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Structuur <span class="text-sm font-normal text-gray-500 ml-2">Waaruit bestaat het en waar gaan gegevens naartoe?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Data-objecten</h4>
<span class="text-xs text-gray-500">tab &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Wat zijn de kernentiteiten van dit systeem?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bevat</strong> Entiteiten met velden, typen en sleutels, plus relaties (bijv. een huisdier hoort bij een categorie; bestellingen per huisdier).</div>
<div><strong class="text-gray-900 block font-semibold">Gebruik dit om</strong> Elke agent het echte schema te geven zodat geen enkele agent zelf iets verzint.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Doelgroep:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Ontwikkelaar</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architect</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Integraties &amp; API's</h4>
<span class="text-xs text-gray-500">tab &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Waarmee communiceert het systeem naar buiten?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bevat</strong> Externe systemen (betalingen, AI-modellen, identiteit), gegevensuitwisselingspunten, API-eindpunten, levenscyclusgebeurtenissen en configuratie.</div>
<div><strong class="text-gray-900 block font-semibold">Gebruik dit om</strong> Risico's bij derde partijen en contractwijzigingen vroegtijdig te signaleren en omgevingen te plannen.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Doelgroep:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Architect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Beveiliging</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ontwikkelaar</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Technische architectuur &amp; diagrammen</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Hoe is het opgebouwd en hoe beweegt data zich erdoorheen?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bevat</strong> Componenten per laag gekoppeld aan bronbestanden, plus diagrammen (ERD, DFD, beveiliging, infra, sequentie, stack).</div>
<div><strong class="text-gray-900 block font-semibold">Gebruik dit om</strong> Ontwerpkeuzes te beoordelen, auditors te briefen en diagrammen blijvend gelijk te houden met de code.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Doelgroep:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Architect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Beveiliging</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Directie</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Ervaring <span class="text-sm font-normal text-gray-500 ml-2">Wat krijgen mensen te zien?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">UI-ontwerpen</h4>
<span class="text-xs text-gray-500">tab &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Is dit het product dat we goedkeuren voordat we voor de bouw betalen?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bevat</strong> Eén scherm per conceptblok, interactieve preview van alle schermen, weergaven voor desktop/tablet/mobiel en aanwijsbare bewerkingen.</div>
<div><strong class="text-gray-900 block font-semibold">Gebruik dit om</strong> Vroegtijdig akkoord te krijgen op uiterlijk en flow; coding-agents bouwen scherm voor scherm tegen de geplande UI.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Doelgroep:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Businessmanager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ontwikkelaar</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Directie</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Levering &amp; borging <span class="text-sm font-normal text-gray-500 ml-2">Wat leveren we op, in welke volgorde, en is het klaar?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Documenten van vereisten</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Wat stuur ik naar de stakeholder die niet wil inloggen?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bevat</strong> Concept Summary, Functional Spec, Technical Spec en Database Design, opnieuw gegenereerd vanuit de levende blueprint.</div>
<div><strong class="text-gray-900 block font-semibold">Gebruik dit om</strong> Formele specificaties aan sponsors, opdrachtgevers en auditors te overhandigen die overeenkomen met wat echt gebouwd is.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Doelgroep:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Directie</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partner</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Businessmanager</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Roadmap-fasen &amp; bouwplan</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Wat bouwen we eerst, en wie bouwt het?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bevat</strong> Fasen afgeleid uit het ontwerp, plus een toetsbaar plan waarin elke stap pagina's, API's, agent en doelscherm benoemt.</div>
<div><strong class="text-gray-900 block font-semibold">Gebruik dit om</strong> Gefaseerd uit te rollen, het plan goed te keuren voordat er iets draait en de voortgang stap voor stap te volgen.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Doelgroep:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Businessmanager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Directie</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Production readiness-rapport</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Is dit veilig genoeg voor echte gebruikers?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Bevat</strong> 39 controles verdeeld over 9 pijlers met bevindingen, readiness-score en cijfer A&ndash;E, inclusief overdracht via Fix findings over MCP.</div>
<div><strong class="text-gray-900 block font-semibold">Gebruik dit om</strong> Een release te poorten, oplossingen op ernst te prioriteren en bewijs vast te leggen van wat er is geaudit.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Doelgroep:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Beveiliging</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Directie</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architect</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Welk artefact bewijst zijn waarde in welke fase</h2>

<p>De blueprint is geen ontwerpdocument dat in een la belandt. De meeste artefacten blijven meewerken tijdens bouw, testen en wijzigingen.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Legenda:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Primair:</strong> het artefact stuurt hier de beslissingen
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Ondersteunend:</strong> geraadpleegd of tegen getoetst
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Artefact</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Verkennen &amp; definiëren</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Ontwerpen</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Bouwen</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Testen &amp; verifiëren</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Vrijgeven &amp; harden</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Beheren &amp; wijzigen</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Vereisten</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Conceptkaart</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Functionele architectuur</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Bedrijfsstromen</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Bedrijfsregels</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Rollen &amp; machtigingen</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Data-objecten</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Integraties &amp; API's</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Technische architectuur &amp; diagrammen</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">UI-ontwerpen</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Documenten van vereisten</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Roadmap &amp; bouwplan</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Production readiness-rapport</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Ondersteunend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primair"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Zes momenten waarop de blueprint rendeert</h2>

<p>Per fase: het moment waarin u zit, de artefacten om te openen, wat u ermee doet en wat het team terugkrijgt. De schermen zijn afkomstig uit echte Think4Ever-projecten; klik op een afbeelding om deze te vergroten.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 1 &middot; Verkennen &amp; definiëren</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Zet een bedrijfsdoel om in scope waar iedereen voor tekent</h3>
<p class="text-sm italic text-gray-600 mb-4">U hebt een idee, een briefing of een Jira-backlog, en een kamer vol mensen die zich allemaal iets net anders voorstellen.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Formuleer het doel als een resultaat.</strong> &ldquo;Klanten kunnen terugbetalingen aanvragen, managers beoordelen uitzonderingen en elke beslissing blijft zichtbaar voor de klant.&rdquo; Voeg specs toe of importeer vanuit Jira als u die hebt.</li>
<li><strong>Beantwoord de vragen van ThinkBrain</strong> in Requirements Analysis. Gebruik <em>Let AI decide</em> waar u twijfelt en controleer de keuze later.</li>
<li><strong>Controleer de gegenereerde Requirements</strong> samen: doelen, rollen, epics, user stories. Vink uit wat buiten scope valt en klik op Approve &amp; Build.</li>
<li><strong>Lees de bedrijfsregels hardop door</strong> met de producteigenaar. Dat zijn de beslissingen die het vaakst impliciet blijven.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Wat u krijgt</span>
Een goedgekeurde productdefinitie in gewone taal waar elk volgend artefact en elke agent op voortbouwt. Meningsverschillen komen naar voren tijdens de review, niet tijdens een sprintdemo.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Scherm voor het ontwerpen van een applicatie met de vraag wat de applicatie moet bereiken, voorzien van een invoervak voor het bedrijfsdoel en kant-en-klare oplossingsontwerpen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Start vanuit het resultaat.</strong> Het doelvak, plus 299 kant-en-klare oplossingsontwerpen om mee te starten.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Overzicht voor het beoordelen van vereisten met gegenereerde user stories, selectievakjes en een knop Approve and Build" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Keur goed voordat er iets wordt gebouwd.</strong> Rollen, epics en user stories, stuk voor stuk aan- en uitvinkbaar.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 2 &middot; Ontwerpen</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Bekijk het volledige systeem voordat u betaalt om het te bouwen</h3>
<p class="text-sm italic text-gray-600 mb-4">De vereisten zijn goedgekeurd. Nu is de vraag of het ontwerp compleet, consistent en bouwbaar is.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Open het overzicht Concept Ready.</strong> Het telt wat er is aangemaakt: conceptblokken, data-objecten, stromen, regels, integraties en rollen.</li>
<li><strong>Loop de bedrijfsstromen door</strong> voor de hoofdroutes. Controleer of elke beslissing zowel een succes- als een foutpad heeft en of elke stap de juiste data raakt.</li>
<li><strong>Genereer UI-schermen</strong>, één per conceptblok, en klik op Preview Designs om door het product te klikken als een mockup.</li>
<li><strong>Beoordeel architectuur en data-objecten</strong> met de tech lead. Herstel alles wat hier niet klopt — via chat of directe bewerking — zolang aanpassen nog goedkoop is.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Wat u krijgt</span>
Een 360-gradenbeeld van de applicatie vóór de ontwikkeling: bedrijfsintentie, technische specificatie, uitstraling en operationele workflows, onderling verbonden zodat een wijziging op één plek zichtbaar doorwerkt in de rest.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Dialoogvenster Concept Ready boven de conceptkaart met tellingen voor conceptblokken, data-objecten, stromen, regels, integraties en rollen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> Voor het voorbeeld rond pensioenplanning 75 blueprint-onderdelen uit één alinea intentie.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Canvas met bedrijfsstromen dat processtappen en vertakkingen toont" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Bedrijfsstromen</strong> met beslissingen en data per stap.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="Tabblad UI Designs met een raster van gegenereerde schermen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>UI-ontwerpen,</strong> één scherm per conceptblok.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 3 &middot; Bouwen</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Geef elke coding-agent dezelfde geverifieerde specificatie</h3>
<p class="text-sm italic text-gray-600 mb-4">Er staat op het punt code te worden geschreven, mogelijk door meerdere mensen en meerdere agents tegelijk.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Kies wie er bouwt.</strong> Think4Ever-agents op het platform, of Claude Code, Cursor, Codex en andere MCP-tools op uw eigen abonnement. In beide gevallen is de blueprint een machinaal leesbare specificatie.</li>
<li><strong>Verbind uw agent eenmalig</strong> via MCP &amp; Tools. Deze leest vervolgens concepten, stromen, regels, data-objecten en schermen in plaats van te gokken.</li>
<li><strong>Plan per roadmap-fase.</strong> Vink alleen de fasen aan die u nu wilt bouwen, klik op Draft plan en controleer per stap de pagina's, API's, data, agent en doelscherm vóór Confirm and run.</li>
<li><strong>Bouw scherm voor scherm</strong> tegen de geplande UI. Teams die UI-ontwerp overslaan laten de coding-tool de schermen verzinnen, en dat is te zien.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Wat u krijgt</span>
Agents implementeren een gespecificeerd systeem in plaats van er één te genereren. In één Claude Code-sessie haalde de agent een ERD met 23 entiteiten en benoemde regels uit Think4Ever op en codeerde daartegen aan, zonder iets opnieuw uit te leggen.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Dialoogvenster voor planbeoordeling met bouwstappen, pagina's, API's en agents" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Controleer het plan.</strong> Elke stap vermeldt wat wordt gebouwd en welke agent dat doet. Er draait niets totdat u bevestigt.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Dialoogvenster How do you want to build it met Claude Code, Cursor, Codex en Think4Ever Agents" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Uw agent, onze blueprint.</strong> Externe tools verbruiken geen Think4Ever-credits.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Think MCP Server gekoppeld met Claude Code, Codex, Cursor, VS Code, Gemini CLI en Devin" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> levert de blueprint aan elke MCP-client.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 4 &middot; Testen &amp; verifiëren</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Test tegen wat is goedgekeurd, niet tegen wat is gecodeerd</h3>
<p class="text-sm italic text-gray-600 mb-4">De app draait. Een draaiende app is de uitkomst van de bouw, nog geen bewijs dat aan elke vereiste is voldaan.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Zet stromen om in testscenario's.</strong> De trigger, actoren, stappen en foutpaden van elke stroom vormen een kant-en-klare testopzet.</li>
<li><strong>Test het overtredingspad van elke regel.</strong> Regels leggen precies vast wat er bij overtreding moet gebeuren (weigeren met een 400, opnieuw authenticeren, herformatteren), zodat het verwachte resultaat al geschreven staat.</li>
<li><strong>Controleer de toegang aan de hand van Rollen &amp; machtigingen,</strong> één rol per keer.</li>
<li><strong>Vergelijk gebouwde schermen met UI-ontwerpen</strong> en dien afwijkingen in als taken met de context van de blueprint bijgevoegd.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Wat u krijgt</span>
Een traceerbare lijn van goedgekeurde regel naar testresultaat. Het eigen voorbeeld op de Think4Ever-site: een terugbetalingstermijn die is goedgekeurd op 24 uur maar gebouwd op 48 uur, valt vóór de release door de mand, niet pas na een klacht van een klant.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Lijst met bedrijfsregels inclusief regeltype, ernstniveau, fase, expressie, gekoppelde objecten en stromen en gedrag bij overtreding" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Bedrijfsregels, Petstore.</strong> &ldquo;Username is the unique business key&rdquo;: expressie <code>!exists(user, user.username)</code>, gekoppeld aan registratie en profiel, bij overtreding geweigerd met een 400.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Detailpaneel van een bedrijfsstroom met trigger, actoren en genummerde stappen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Stroomdetail.</strong> Pet Search &amp; Discovery: status valideren, query uitvoeren, de lijst of een 400 teruggeven. Dat is direct een testcase.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 5 &middot; Vrijgeven &amp; harden</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Beslis go of no-go op basis van bewijs</h3>
<p class="text-sm italic text-gray-600 mb-4">Iemand moet aftekenen. Vandaag is dat vaak een beslissing op onderbuikgevoel over code die niemand volledig heeft nagelezen.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Draai Production Hardening.</strong> Eén reviewer-agent per pijler leest het concept, de bestandsboom en de code, en scoort vervolgens 39 controles.</li>
<li><strong>Lees eerst de samenvatting.</strong> Die benoemt de urgentste reparatie in gewone taal, vóór de checklist.</li>
<li><strong>Klik op Fix findings</strong> om mislukte controles via MCP aan Think4Ever-agents of uw eigen agent over te dragen, en draai de scan daarna opnieuw.</li>
<li><strong>Genereer de documenten van vereisten opnieuw</strong> zodat de specificaties die u aan sponsor, opdrachtgever of auditor overhandigt overeenkomen met de release.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Wat u krijgt</span>
Een readiness-score, een cijfer en een lijst met bevindingen die u kunt exporteren en bewaren, in plaats van een geruststelling in een vergadering.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Production readiness-rapport voor Natter met score 57, niveau D, 2 failed, 15 warnings, 5 passed en een beveiligingschecklist" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Readiness-rapport Natter.</strong> 86 bestanden beoordeeld in minder dan zes minuten: score 57, niveau D. De belangrijkste bevinding, SEC-03, is het ontbreken van autorisatie aan de serverzijde: elke verbonden gebruiker kon zich als iemand anders voordoen.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Pagina Requirements Documents met kaarten voor Concept Summary, Functional Specification, Technical Specification en Database Design" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Documenten van vereisten</strong>, elk met Open en Rebuild, opnieuw gegenereerd vanuit de actuele blueprint.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 6 &middot; Beheren &amp; wijzigen</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Pas een bestaand systeem aan zonder het te breken</h3>
<p class="text-sm italic text-gray-600 mb-4">De app draait live of is overgenomen, en de makers ervan zijn wellicht al vertrokken. Elke aanpassing is een risico.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Breng de code in kaart.</strong> Kies Analyze existing code en verwijs naar de repository en branch. De bronrepository blijft onaangeroerd.</li>
<li><strong>Werk in met samenvattingen.</strong> Nieuwe teamleden lezen eerst de schermsamenvattingen en bedrijfsstromen, daarna de architectuur. Dat is veel sneller dan code doorlezen.</li>
<li><strong>Plan de wijziging in de blueprint.</strong> Pas het blok, de onderdelen, de verbindingen of de fase aan en controleer vervolgens welke stromen, regels en objecten het raakt.</li>
<li><strong>Scan opnieuw na externe wijzigingen.</strong> Als code buiten Think4Ever is aangepast, brengt een nieuwe scan de blueprint weer gelijk met de code.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Wat u krijgt</span>
Teruggewonnen documentatie voor systemen die er geen hadden, snellere onboarding en wijzigingen waarvan de impact vóór uitrol is getoetst.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="Scherm- en blokarchitectuur van OpenAPI Petstore gegroepeerd in modules met de klantreis" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore, in kaart gebracht vanuit code.</strong> Vier modules en de klantreis: autoriseren, bladeren, een huisdier bekijken en een bestelling plaatsen en beheren.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Technische applicatiearchitectuur met componenten gegroepeerd per laag" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Technische architectuur</strong> per laag, waarbij elk blok is gekoppeld aan zijn bestanden.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Dialoogvenster Edit Block met fase, onderdelen en verbindingen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Een blok bewerken</strong>: fase, onderdelen en verbindingen.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Dezelfde blueprint, een andere eerste klik</h2>

<p>De persona's volgen het Value and Differentiation-ontwerp van het project. Elk paneel geeft aan wat de persoon zich werkelijk afvraagt, welke artefacten hij als eerste opent, een korte werkwijze en wat hij achteraf kan waarmaken.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Directie &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Krijgen we grip en rendement op wat we uitgeven aan AI-ontwikkeling?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Open als eerste:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Production readiness-rapport</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Documenten van vereisten</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Roadmap-fasen</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Controleer de readiness-score en het cijfer bij elke releasekandidaat.</li>
<li>Lees de Concept Summary voor programma's die u sponsort.</li>
<li>Vraag om roadmap-fasen voordat u budget vrijmaakt, niet achteraf.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resultaat:</strong> Eén beheerd dossier over teams, leveranciers en agents heen; kennis die binnen het bedrijf blijft; bewijs gereed zodra auditors of klanten erom vragen.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Schaal AI-ontwikkeling op zonder grip te verliezen op wat er wordt gebouwd.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Businessmanager &middot; Product owner, BA, delivery manager</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Komt wat er wordt opgeleverd overeen met wat we hebben goedgekeurd?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Open als eerste:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Vereisten</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Bedrijfsstromen</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Bedrijfsregels</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI-ontwerpen</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Keur vereisten goed en vink uit wat buiten de scope valt.</li>
<li>Loop de hoofdroutes door en klik samen met stakeholders door de UI-preview.</li>
<li>Beoordeel het ernstniveau en het overtredingsgedrag per regel en keur daarna het bouwplan per fase goed.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resultaat:</strong> Wat live gaat sluit aan op wat is goedgekeurd, met minder verrassingen achteraf en een traceerbare lijn van regel naar code.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Keur de intentie goed. Weet zeker dat het gebouwd is.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Architect &middot; Tech lead</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Hoe houd ik het ontwerp intact wanneer tien agents code schrijven?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Open als eerste:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Technische architectuur</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Data-objecten</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Integratiekaarten</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Conceptkaart</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Beoordeel de architectuur per laag en het ERD voordat de bouw begint.</li>
<li>Verbind de agents van het team via MCP zodat ze dezelfde contracten lezen.</li>
<li>Controleer de impact in de blueprint vóór goedkeuring van een wijziging; draai hardening vóór elke release.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resultaat:</strong> Architectuur die wordt afgedwongen in plaats van alleen gedocumenteerd, plus veilige refactoring en modernisering van legacysystemen.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Uw architectuur, afgedwongen bij elke agent.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Ontwikkelaar</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Waarom leg ik dit product steeds opnieuw uit aan elke agent?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Open als eerste:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Conceptkaart &amp; samenvattingen</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Data-objecten</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Bedrijfsregels</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI-ontwerpen</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Verbind Claude Code, Cursor of Codex eenmalig met het project.</li>
<li>Vraag de agent om concept, schema en regels op te halen voordat hij code schrijft.</li>
<li>Lees bij een overgenomen repo eerst de bloksamenvattingen en stromen.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resultaat:</strong> Minder herhaaldelijk prompten en herstelwerk, agents die stoppen met zelf schema's verzinnen en sneller wegwijs worden in onbekende code zonder regel voor regel te lezen.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Stop met het opnieuw uitleggen van uw product aan elke agent.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Beveiliging &middot; Risk &amp; Compliance</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Wat moest dit systeem doen en kan ik aantonen dat het dat ook doet?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Open als eerste:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Bedrijfsstromen</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Bedrijfsregels</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Rollen &amp; machtigingen</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Readiness-rapport</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Leid testgevallen af uit foutpaden in stromen en regelovertredingen.</li>
<li>Test toegang één rol per keer tegen de machtigingenmatrix.</li>
<li>Gebruik DFD's, beveiligingsdiagrammen en het hardening-rapport als reviewbewijs.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resultaat:</strong> Documentatie, gegevensstromen en gekoppelde regels voor code die u niet zelf hebt geschreven, en bevindingen gerangschikt op ernst.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Review het systeem, niet alleen de diff.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Advies- &amp; implementatiepartner</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Hoe lever ik een beheerst resultaat op en draag ik het netjes over?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Open als eerste:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Functionele architectuur</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Documenten van vereisten</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Bouwplan</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Breng het bestaande systeem van de opdrachtgever in de eerste week in kaart.</li>
<li>Spreek scope en fasen af op de blueprint, niet in slides.</li>
<li>Draag de blueprint en opnieuw opgebouwde specs over samen met de code.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resultaat:</strong> Een herhaalbare leveringsmethode die als eindresultaat kan worden verkocht, met zuivere kennisoverdracht aan de opdrachtgever.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Begrijpen, vastleggen, bouwen, borgen.&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Drie projecten van begin tot eind</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Vanuit intentie</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">AI-pensioenplanner</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Eén alinea: een persoonlijke app voor pensioenplanning die adviseert als een professionele investeringsbankier. Na volledige verkenning en één goedkeuring leverde ThinkBrain de blueprint hieronder.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">blokken</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">data-objecten</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">stromen</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">regels</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">integraties</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">rollen</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 schermen, van Login tot Scenario Modeling en Admin Console over drie roadmap-fasen. Agents voltooiden een plan van 22 stappen tot aan livegang.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">Vanuit bestaande code</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Een openbare Spring Boot-API voor huisdieren, bestellingen en gebruikers, geïmporteerd vanaf GitHub (26 bestanden). Niemand had een ontwerpdocument geschreven; Think4Ever stelde er één samen.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">schermen</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">stromen</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">regels</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">objecten</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">rollen</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">modules</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Regels zoals &ldquo;Username is unique&rdquo; en &ldquo;Session token expires after 1h&rdquo; rechtstreeks teruggewonnen in gewone taal ter bevestiging.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Production hardening</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Natter-berichtenapp</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Een React-berichtenfrontend gebouwd met Lovable. De app oogde af. De readiness-review wees anders uit.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">readiness</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">cijfer</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">bestanden</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mislukt</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">waarschuwingen</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">geslaagd</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Identiteit werd volledig door de client aangeleverd, zodat iedereen zich als een ander kon voordoen. Rechtstreeks overgedragen aan een agent via Fix findings.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Project Structure Map die tijdens de codeanalyse per domein wordt ingevuld" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Structuurkaart</strong> die per domein wordt gevuld terwijl Petstore wordt geanalyseerd.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Samenvatting van een scherm in gewone taal: waar het past en wie het gebruikt" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Bloksamenvatting</strong>: wat u hier kunt doen, wie het gebruikt, aandachtspunten.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Data-objecten Pet, User, Order, Category en Tag met onderlinge relaties" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Data-objecten</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Galerij Technical Diagrams met kaarten voor stack, beveiliging, infrastructuur, ERD, DFD en andere diagrammen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Technische diagrammen</strong>-galerij (Dev-modus).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Wat er verandert zodra ontwerpartefacten levend zijn</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Moment</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Zonder levende blueprint</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Met de artefacten van Think4Ever</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Kick-off</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Vereisten in slides en tickets, door elk team anders uitgelegd</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Goedgekeurde doelen, rollen, epics en stories waaruit elk volgend artefact wordt afgeleid</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Ontwerpreview</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Eén keer getekend diagram, verouderd tegen de volgende sprint</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Concept, stromen, data en schermen samen gegenereerd en met elkaar verbonden gehouden</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Agentsessie</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Het eerste deel van elke sessie gaat op aan het opnieuw beschrijven van het datamodel en de regels</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">De agent haalt schema, regels en schermen op via MCP en bouwt daartegen aan</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Testen</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Testgevallen achteraf herleid uit de geschreven code</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Testgevallen rechtstreeks afkomstig uit goedgekeurde stromen en regelovertredingspaden</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Release</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Go/no-go op basis van onderbuikgevoel</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Readiness-score, cijfer en gerangschikte bevindingen, met oplossingen overgedragen aan agents</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Wijzigen &amp; onboarding</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">De code lezen en vragen aan wie er nog werkt</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Samenvattingen en stromen lezen, impact toetsen in de blueprint en opnieuw scannen om synchroon te blijven</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Bronnen en opmerkingen</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Artefactbeschrijvingen:</strong> think4ever.com-documentatie (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Een nieuw project aanmaken</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Introductie tot de Designer</a>), de Think4Ever User Manual v1.1 en de handleidingen <a href="/nl/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Een applicatie bouwen vanuit intentie</a>, <a href="/nl/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Bestaande code omzetten in een blueprint</a> en <a href="/nl/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Ontwerpen in Think, coderen in Claude</a>.</li>
<li><strong>Voorbeelden en aantallen:</strong> Overgenomen uit die handleidingen, de whitepaper Production Hardening (Natter) en de whitepaper <em>One Spec, Every Agent</em> (Claude Code-sessie). Het voorbeeld van 24 versus 48 uur voor terugbetalingen komt van de pagina Hoe het werkt op think4ever.com.</li>
<li><strong>Persona's, resultaten en boodschappen:</strong> Afkomstig uit het Value and Differentiation-ontwerp van het project. De werkwijzen per persona en de fasetabel zijn aanbevelingen geschreven voor deze handleiding, geen geautomatiseerd productgedrag.</li>
<li><strong>Screenshots:</strong> Screenshots van technische diagrammen en documenten van vereisten komen uit de gebruikershandleiding en tonen de eerdere interface van de Dev-modus.</li>
</ul>
</section>

</div>
