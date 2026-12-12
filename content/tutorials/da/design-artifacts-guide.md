---
title: "Sæt blueprintet i arbejde"
description: "Sådan bruger du de designartefakter, Think4Ever genererer, pr. SDLC-fase og rolle: krav, flows, regler, data, arkitektur, UI og parathed."
category: "Design & Byg"
readTime: "8 min læsning"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Oversigt</h2>
<p>Hvert Think4Ever-projekt producerer et levende blueprint: krav, flows, regler, data, arkitektur og skærme — alle forbundet og alle gennemgåelige. <strong>Denne vejledning handler om, hvad du gør med de artefakter, når først du har dem</strong>: hvilke der betyder noget i hver leverancefase, hvem der bør åbne hvilket, og hvad det sparer teamet for.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Leverancevej:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Forretningshensigt</span>
<span class="text-gray-400">eller</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Eksisterende kode</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Levende blueprint</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Byg med enhver agent</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Verificer &amp; hærd</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Ændr sikkert</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">AI gjorde kode billig. Blueprintet holder den rigtig.</h2>

<p>Kodningsagenter arbejder ud fra det, der ligger i deres session. Mennesker ser hver deres udsnit af systemet. Think4Evers designartefakter er den fælles optegnelse, som begge parter læser fra, så beslutningen fra en kravgennemgang er den samme, som en agent bygger op imod tre uger senere.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Klarhed</h3>
<p class="text-sm text-gray-600">Alle ser det samme system i den visning, der passer til deres rolle: et flow til analytikeren, et ERD til udvikleren, en parathedsscore til lederen.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Sammenhæng</h3>
<p class="text-sm text-gray-600">Hver agent og hver udvikler bygger ud fra den samme gennemgåede specifikation hentet over MCP ind i Claude Code, Cursor, Codex eller Think4Evers egne agenter.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Kontrol</h3>
<p class="text-sm text-gray-600">Ændringer tjekkes mod godkendte regler og flows først, så en konflikt dukker op ved gennemgang i stedet for i produktion.</p>
</div>
</div>

<p class="mt-4">De samme artefakter kommer ud, uanset om du starter fra en sætning om forretningshensigt (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) eller fra et repository (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>). Det er det, der gør dem nyttige gennem hele livscyklussen: nybyg og arvede systemer ender beskrevet på samme måde.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hvad er der i blueprintet, og hvilket spørgsmål besvarer hvert artefakt</h2>

<p>Tretten artefakter i fem familier. Hvert kort angiver det spørgsmål, det besvarer, hvordan man bruger det, og hvem der får mest ud af det.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Hensigt <span class="text-sm font-normal text-gray-500 ml-2">Hvad bygger vi, og til hvem?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Krav</h4>
<span class="text-xs text-gray-500">fane &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Blev vi enige om målet, før nogen skrev kode?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Indeholder</strong> Mål, brugerroller, epics, funktioner og brugerhistorier genereret af ThinkBrain ud fra dit mål og dine svar og derefter godkendt af dig.</div>
<div><strong class="text-gray-900 block font-semibold">Brug det til</strong> Fravælge scope du ikke ønsker, låse MVP'en og give alle senere artefakter én fælles kilde, de udledes fra.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Forretningschef</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Leder</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Konceptkort</h4>
<span class="text-xs text-gray-500">fane &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Hvad er de store dele, og hvordan hænger de sammen?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Indeholder</strong> Konceptblokke for hver skærm og byggeblok grupperet efter modul, hver med et resumé i klart sprog, felter, handlinger, forbindelser og køreplanfase.</div>
<div><strong class="text-gray-900 block font-semibold">Brug det til</strong> Tjekke at designet er funktionelt komplet, kortlægge afhængigheder og onboarde nye uden at læse kode.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arkitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Udvikler</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Forretningschef</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Funktionel arkitektur</h4>
<span class="text-xs text-gray-500">fane &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Hvad gør denne applikation faktisk fra ende til anden?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Indeholder</strong> Alle skærme og flows kortlagt fra ende til anden som ét samlet applikationskoncept.</div>
<div><strong class="text-gray-900 block font-semibold">Brug det til</strong> Guide interessenter gennem hele produktet i én visning eller forstå en arvet app uden at åbne koden.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Forretningschef</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partner</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Adfærd <span class="text-sm font-normal text-gray-500 ml-2">Hvordan skal det virke, og hvad skal altid være sandt?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Forretningsflows</h4>
<span class="text-xs text-gray-500">fane &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Hvad sker der trin for trin, når en bruger gør dette?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Indeholder</strong> Hver proces fra udløser til resultat: aktører, nummererede trin, beslutninger, succes- og fejlspor samt berørte data.</div>
<div><strong class="text-gray-900 block font-semibold">Brug det til</strong> Finde UX-huller før byg og udlede testscenarier direkte fra succes- og fejlsporene.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Forretningschef</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Udvikler</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Forretningsregler</h4>
<span class="text-xs text-gray-500">fane &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Hvilken logik styrer forretningen uafhængigt af koden?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Indeholder</strong> Klart sprog og kort udtryk, regeltype, alvorlighed, køreplanfase, koblede objekter/flows samt adfærd ved brud.</div>
<div><strong class="text-gray-900 block font-semibold">Brug det til</strong> Gennemgå med forretningsejeren, fange logik ingen fik skrevet ned, og tjekke foreslåede ændringer mod godkendt hensigt.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Forretningschef</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sikkerhed</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Udvikler</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Roller &amp; rettigheder</h4>
<span class="text-xs text-gray-500">fane &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Hvem må se og gøre hvad?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Indeholder</strong> Brugertyper og tilladte handlinger, som danner adgangskontrollisten for frontend og API'er.</div>
<div><strong class="text-gray-900 block font-semibold">Brug det til</strong> Fastlægge adgang før der findes kode, og derefter teste og revidere op imod den.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Sikkerhed</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Struktur <span class="text-sm font-normal text-gray-500 ml-2">Hvad består det af, og hvor går data hen?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Dataobjekter</h4>
<span class="text-xs text-gray-500">fane &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Hvad er dette systems substantiver?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Indeholder</strong> Entiteter med felter, typer og nøgler samt relationer (f.eks. et kæledyr hører til en kategori; ordrer pr. kæledyr).</div>
<div><strong class="text-gray-900 block font-semibold">Brug det til</strong> Give enhver agent det rigtige skema, så ingen af dem opfinder et selv.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Udvikler</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkitekt</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Integrationskort &amp; API'er</h4>
<span class="text-xs text-gray-500">fane &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Hvad taler vi med uden for systemet?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Indeholder</strong> Eksterne systemer (betalinger, AI-modeller, identitet), dataudvekslingspunkter, API-endpoints, livscyklushændelser og konfiguration.</div>
<div><strong class="text-gray-900 block font-semibold">Brug det til</strong> Opdage tredjepartsrisici og kontraktændringer tidligt samt planlægge miljøer.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arkitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sikkerhed</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Udvikler</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Teknisk arkitektur &amp; diagrammer</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Hvordan er det bygget, og hvordan flyder data?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Indeholder</strong> Komponenter opdelt i lag linket til kildefiler, plus diagrammer (ERD, DFD, sikkerhed, infrastruktur, sekvens, stack).</div>
<div><strong class="text-gray-900 block font-semibold">Brug det til</strong> Gennemgå designbeslutninger, briefe revisorer og holde diagrammer permanent i takt med koden.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arkitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sikkerhed</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Leder</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Oplevelse <span class="text-sm font-normal text-gray-500 ml-2">Hvad vil folk se?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">UI-design</h4>
<span class="text-xs text-gray-500">fane &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Er det her det produkt, vi godkendte, før vi betaler for at bygge det?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Indeholder</strong> Én skærm pr. konceptblok, interaktiv forhåndsvisning af alle skærme, desktop-/tablet-/mobilvisninger og peg-og-spørg-redigeringer.</div>
<div><strong class="text-gray-900 block font-semibold">Brug det til</strong> Få godkendelse på udseende og flow tidligt; kodningsagenter bygger skærm for skærm op imod det planlagte UI.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Forretningschef</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Udvikler</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Leder</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Levering &amp; kvalitetssikring <span class="text-sm font-normal text-gray-500 ml-2">Hvad sender vi ud, i hvilken rækkefølge, og er det klar?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Kravdokumenter</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Hvad sender jeg til den interessent, som ikke logger ind?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Indeholder</strong> Konceptresumé, Funktionel specifikation, Teknisk specifikation og Databasedesign, regenereret fra det levende blueprint.</div>
<div><strong class="text-gray-900 block font-semibold">Brug det til</strong> Aflevere formelle specifikationer til sponsorer, kunder og revisorer, som matcher det, der faktisk er bygget.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Leder</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partner</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Forretningschef</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Køreplanfaser &amp; byggeplan</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Hvad bygger vi først, og hvem bygger det?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Indeholder</strong> Faser afledt af designet samt gennemgåelig plan, hvor hvert trin nævner sider, API'er, agent og målskærm.</div>
<div><strong class="text-gray-900 block font-semibold">Brug det til</strong> Udgive i etaper, godkende planen før noget kører, og følge fremdriften trin for trin.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Forretningschef</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Leder</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Rapport om produktionsparathed</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Er dette sikkert at sætte foran rigtige brugere?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Indeholder</strong> 39 tjek på tværs af 9 søjler med fund, parathedsscore og A&ndash;E-vurdering samt overdragelse via Fix findings over MCP.</div>
<div><strong class="text-gray-900 block font-semibold">Brug det til</strong> Sikre udgivelser, prioritere rettelser efter alvorlighed og bevare evidens for, hvad der blev revideret.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Sikkerhed</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Leder</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkitekt</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hvilket artefakt gør sig fortjent i hvilken fase</h2>

<p>Blueprintet er ikke en designleverance, der bliver lagt på hylden. De fleste artefakter arbejder videre gennem byg, test og ændring.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Signaturforklaring:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Primær:</strong> artefaktet driver beslutningerne her
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Støttende:</strong> konsulteres eller tjekkes op imod
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Artefakt</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Afdæk &amp; definer</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Design</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Byg</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Test &amp; verificer</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Udgiv &amp; hærd</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Drift &amp; ændr</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Krav</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Konceptkort</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Funktionel arkitektur</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Forretningsflows</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Forretningsregler</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Roller &amp; rettigheder</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Dataobjekter</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Integrationskort &amp; API'er</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Teknisk arkitektur &amp; diagrammer</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">UI-design</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Kravdokumenter</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Køreplan &amp; byggeplan</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Rapport om produktionsparathed</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Støttende"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primær"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Seks øjeblikke, hvor blueprintet betaler sig</h2>

<p>For hver fase: situationen du står i, hvilke artefakter du skal åbne, hvad du gør med dem, og hvad teamet får igen. Skærmbilleder stammer fra rigtige Think4Ever-projekter; klik på ethvert for at forstørre.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 1 &middot; Afdæk &amp; Definer</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Omdan et forretningsmål til scope, alle skriver under på</h3>
<p class="text-sm italic text-gray-600 mb-4">Du har en idé, en brief eller en Jira-backlog og et rum fuld af mennesker, der hver især forestiller sig noget forskelligt.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Skriv målet som et resultat.</strong> &ldquo;Customers can request refunds, managers review exceptions, every decision stays visible to the customer.&rdquo; Vedhæft specifikationer eller importer fra Jira, hvis du har dem.</li>
<li><strong>Besvar ThinkBrains spørgsmål</strong> i Requirements Analysis. Brug <em>Let AI decide</em>, hvor du er i tvivl, og gennemgå dens valg bagefter.</li>
<li><strong>Gennemgå de genererede krav</strong> sammen: mål, roller, epics, brugerhistorier. Fjern flueben ved det, der ligger uden for scope, og klik derefter på Approve &amp; Build.</li>
<li><strong>Læs forretningsreglerne højt</strong> sammen med forretningsejeren. Det er de beslutninger, der oftest forbliver implicitte.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Hvad du får</span>
En godkendt definition af produktet i klart sprog, som hvert senere artefakt og hver agent udledes fra. Uenigheder dukker op ved en gennemgang, ikke i en sprintdemo.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Skærmbillede til Design an application med felt til forretningsmål og færdiglavede løsningsdesign" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Start fra resultatet.</strong> Målfeltet plus 299 færdiglavede løsningsdesign at starte ud fra.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Kravgennemgang med genererede brugerhistorier, afkrydsningsfelter og knappen Approve and Build" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Godkend før noget bygges.</strong> Roller, epics og brugerhistorier, hver især med afkrydsningsfelt.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 2 &middot; Design</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Se hele systemet, før du betaler for at bygge det</h3>
<p class="text-sm italic text-gray-600 mb-4">Kravene er godkendt. Nu er spørgsmålet, om designet er komplet, konsistent og muligt at bygge.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Åbn oversigten Concept Ready.</strong> Den tæller, hvad der blev skabt: konceptblokke, dataobjekter, flows, regler, integrationer og roller.</li>
<li><strong>Gå forretningsflowene igennem</strong> for de vigtigste brugerrejser. Tjek, at hver beslutning har både et succes- og et fejlspor, og at hvert trin berører de rigtige data.</li>
<li><strong>Generer UI-skærme</strong>, én pr. konceptblok, og klik på Preview Designs for at klikke dig gennem produktet som en prototype.</li>
<li><strong>Gennemgå arkitektur og dataobjekter</strong> med tech lead. Ret alt her via chat eller direkte redigering, mens det stadig er billigt.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Hvad du får</span>
Et 360-graders overblik over applikationen før udvikling: forretningshensigt, teknisk specifikation, udseende og driftsarbejdsgange — forbundet så en ændring ét sted viser sig i de øvrige.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Dialogen Concept Ready over konceptkortet med antal af konceptblokke, dataobjekter, flows, regler, integrationer og roller" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> For pensionsplanlægningseksemplet: 75 blueprint-elementer ud fra ét afsnit om hensigt.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Forretningsflows-lærred med procestrin og forgreninger" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Forretningsflows</strong> med beslutninger og data pr. trin.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="Fanen UI Designs med et gitter af genererede skærme" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>UI-design,</strong> én skærm pr. konceptblok.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 3 &middot; Byg</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Giv hver kodningsagent den samme gennemgåede specifikation</h3>
<p class="text-sm italic text-gray-600 mb-4">Der skal snart skrives kode — muligvis af flere personer og flere agenter samtidig.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Vælg hvem der bygger.</strong> Think4Ever-agenter på platformen, eller Claude Code, Cursor, Codex og andre MCP-værktøjer på dit eget abonnement. Blueprintet er en maskinlæsbar specifikation uanset hvad.</li>
<li><strong>Forbind din agent én gang</strong> via MCP &amp; Tools. Den læser derefter koncepter, flows, regler, dataobjekter og skærme i stedet for at gætte dem.</li>
<li><strong>Planlæg efter køreplanfase.</strong> Sæt kun flueben ved de faser, der skal bygges nu, klik på Draft plan, og gennemgå hvert trins sider, API'er, data, agent og målskærm før Confirm and run.</li>
<li><strong>Byg skærm for skærm</strong> op imod det planlagte UI. Teams, der springer UI-design over, lader kodningsværktøjet opfinde skærmene, og det kan ses.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Hvad du får</span>
Agenter implementerer et specificeret system frem for at generere et tilfældigt. I én Claude Code-session hentede agenten et ERD med 23 entiteter og navngivne regler fra Think4Ever og kodede op imod dem uden nogen genforklaring.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Dialogen Review plan med byggetrin, sider, API'er og agenter" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Gennemgå planen.</strong> Hvert trin angiver, hvad det bygger, og hvilken agent der udfører det. Intet kører, før du bekræfter.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Dialogen How do you want to build it med Claude Code, Cursor, Codex og Think4Ever Agents" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Din agent, vores blueprint.</strong> Eksterne værktøjer bruger ingen Think4Ever-credits.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Think MCP Server forbundet til Claude Code, Codex, Cursor, VS Code, Gemini CLI og Devin" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> leverer blueprintet til enhver MCP-klient.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 4 &middot; Test &amp; Verificer</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Test mod det godkendte, ikke kun mod det kodede</h3>
<p class="text-sm italic text-gray-600 mb-4">Appen kører. En kørende app er byggeriet resultat — ikke bevis for, at hvert krav er opfyldt.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Omdan flows til testscenarier.</strong> Hvert flows udløser, aktører, trin og fejlspor udgør en færdig testskitse.</li>
<li><strong>Test hver regels brudsti.</strong> Regler angiver præcis, hvad der skal ske, når de brydes (afvis med 400, kræv ny godkendelse, omformater), så det forventede resultat allerede er skrevet.</li>
<li><strong>Tjek adgang mod Roller &amp; rettigheder,</strong> én rolle ad gangen.</li>
<li><strong>Sammenlign byggede skærme med UI-design,</strong> og opret afvigelser som opgaver med blueprint-konteksten vedhæftet.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Hvad du får</span>
En sporbar linje fra godkendt regel til testresultat. Think4Ever-sidens eget eksempel: et refusionsvindue godkendt til 24 timer, men implementeret til 48, bliver fanget før udgivelse i stedet for efter en kundeklage.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Liste over forretningsregler med regeltype, alvorlighed, fase, udtryk, koblede objekter og flows samt adfærd ved brud" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Forretningsregler, Petstore.</strong> &ldquo;Username is the unique business key&rdquo;: udtryk <code>!exists(user, user.username)</code>, koblet til registrering og profil, afvist med en 400 ved brud.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Detaljepanel for forretningsflow med udløser, aktører og nummererede trin" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Flowdetalje.</strong> Pet Search &amp; Discovery: valider status, forespørg, returner listen eller en 400. Det er i sig selv en testcase.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 5 &middot; Udgiv &amp; Hærd</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Beslut go eller no-go på evidens</h3>
<p class="text-sm italic text-gray-600 mb-4">Nogen skal skrive under. I dag er det ofte en mavefornemmelse på kode, ingen har nået at gennemgå fuldt ud.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Kør Production Hardening.</strong> Én reviewer-agent pr. søjle læser konceptet, filtræet og koden og scorer derefter 39 kontroller.</li>
<li><strong>Læs opsummeringen først.</strong> Den nævner den mest presserende rettelse i klart sprog foran tjeklisten.</li>
<li><strong>Klik på Fix findings</strong> for at give fejlede tjek til Think4Ever-agenter eller din egen agent over MCP, og kør derefter igen.</li>
<li><strong>Genbyg kravdokumenterne</strong> så de specifikationer, du afleverer til sponsor, kunde eller revisor, matcher udgivelsen.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Hvad du får</span>
En parathedsscore, en karakter og en liste over fund, du kan eksportere og gemme — i stedet for en mundtlig forsikring på et møde.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Rapport om produktionsparathed for Natter med score 57, Karakter D, 2 fejlede, 15 advarsler, 5 beståede og en sikkerhedstjekliste" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Natter parathedsrapport.</strong> 86 filer gennemgået på under seks minutter: score 57, Karakter D. Topfundet, SEC-03, er manglende autorisation på serversiden: enhver forbundet bruger kunne udgive sig for hvem som helst.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Siden Requirements Documents med kort for Concept Summary, Functional Specification, Technical Specification og Database Design" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Kravdokumenter</strong>, hvert med Open og Rebuild, regenereret fra det aktuelle blueprint.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 6 &middot; Drift &amp; Ændr</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Ændr et eksisterende system uden at ødelægge det</h3>
<p class="text-sm italic text-gray-600 mb-4">Appen er live eller overtaget, og de folk, der skrev den, er måske stoppet. Hver ændring er en risiko.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Kortlæg koden.</strong> Vælg Analyze existing code, og peg på repository og branch. Kilderepositoryet ændres ikke.</li>
<li><strong>Onboard med resuméer.</strong> Nye teammedlemmer læser skærmresuméerne og forretningsflowene først og derefter arkitekturen. Det er langt hurtigere end at læse kode.</li>
<li><strong>Planlæg ændringen i blueprintet.</strong> Rediger blokken, dens elementer, forbindelser eller fase, og tjek derefter hvilke flows, regler og objekter den berører.</li>
<li><strong>Scan på ny efter eksterne ændringer.</strong> Hvis kode ændrede sig uden for Think4Ever, bringer en ny scanning blueprintet tilbage i takt.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Hvad du får</span>
Dokumentation genskabt til systemer, der ikke havde nogen, hurtigere onboarding og ændringer tjekket for påvirkning, før de lander.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="OpenAPI Petstore skærm- og blokarkitektur grupperet i moduler med kunderejsen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore, kortlagt ud fra kode.</strong> Fire moduler og kunderejsen: autoriser, gennemse, se et kæledyr, afgiv og administrer en ordre.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Applikationens tekniske arkitektur med komponenter grupperet efter lag" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Teknisk arkitektur</strong> efter lag, hvor hver blok er linket til sine filer.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Dialogen Edit Block med fase, elementer og forbindelser" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Rediger en blok</strong>: fase, elementer og forbindelser.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Samme blueprint, forskelligt første klik</h2>

<p>Personaerne følger projektets udkast til værdi og differentiering. Hvert panel siger, hvad personen reelt spørger om, hvilke artefakter der åbnes først, en kort rutine og hvad de kan stå inde for bagefter.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Forretningsleder &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Får vi kontrol og udbytte af det, vi bruger på AI-udvikling?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Åbn først:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Rapport om produktionsparathed</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kravdokumenter</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Køreplanens faser</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Tjek parathedsscore og vurdering på hver release candidate.</li>
<li>Læs konceptresuméet for de programmer, du sponsorerer.</li>
<li>Bed om køreplanens faser før budgettet, ikke efter.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resultat:</strong> Én styret registrering på tværs af teams, leverandører og agenter; viden der bliver i virksomheden; dokumentation klar, når revisorer eller kunder spørger.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Skaler AI-udvikling uden at miste kontrol over, hvad der bliver bygget.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Forretningschef &middot; Product owner, BA, delivery manager</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Kommer det, vi sender ud, til at matche det, vi godkendte?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Åbn først:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Krav</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Forretningsflows</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Forretningsregler</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI-design</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Godkend krav og fravælg det, der ligger uden for scope.</li>
<li>Gennemgå hovedflowene og klik gennem UI-forhåndsvisningen med interessenter.</li>
<li>Gennemgå hver regels alvorlighed og brudadfærd, og godkend byggeplanen fase for fase.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resultat:</strong> Det, der lanceres, matcher det, der blev godkendt, med færre sene overraskelser og en sporbar linje fra regel til kode.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Godkend hensigten. Vid, at den blev bygget.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Arkitekt &middot; Tech lead</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Hvordan holder jeg designet intakt, når ti agenter skriver kode samtidig?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Åbn først:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Teknisk arkitektur</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Dataobjekter</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Integrationskort</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Konceptkort</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Gennemgå arkitekturen lag for lag og ERD'et før byggeriet starter.</li>
<li>Forbind teamets agenter over MCP, så de læser de samme kontrakter.</li>
<li>Tjek påvirkning i blueprintet før godkendelse af en ændring; kør hærdning før hver udgivelse.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resultat:</strong> Arkitektur, der håndhæves frem for blot at blive dokumenteret, og sikker refaktorering og modernisering af legacy-systemer.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Din arkitektur håndhævet på tværs af hver agent.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Udvikler</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Hvorfor genforklarer jeg hele tiden dette produkt til hver eneste agent?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Åbn først:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Konceptkort &amp; resuméer</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Dataobjekter</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Forretningsregler</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI-design</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Forbind Claude Code, Cursor eller Codex til projektet én gang.</li>
<li>Bed agenten hente koncept, skema og regler, før den skriver kode.</li>
<li>På et arvet repo læses blokresuméer og flows først.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resultat:</strong> Mindre gentagen prompting og omarbejde, agenter der stopper med at opfinde skemaer, og onboarding til ukendt kode uden at læse den linje for linje.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Stop med at genforklare dit produkt til hver eneste agent.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Sikkerhed &middot; Risiko &amp; Compliance</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Hvad skulle det her gøre, og kan jeg bevise, at det gør det?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Åbn først:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Forretningsflows</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Forretningsregler</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Roller &amp; rettigheder</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Parathedsrapport</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Udled testcases fra flow-fejlspor og regelbrud.</li>
<li>Test adgang én rolle ad gangen mod rettighedsmatricen.</li>
<li>Brug DFD'er, sikkerhedsdiagrammer og hærdningsrapporten som dokumentation.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resultat:</strong> Dokumentation, dataflows og koblede regler til kode, de ikke selv har skrevet, samt fund rangeret efter alvorlighed.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Gennemgå systemet, ikke kun diffen.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Konsulent- &amp; Leverancepartner</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Hvordan leverer jeg et styret resultat og overdrager det rent?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Åbn først:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Funktionel arkitektur</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kravdokumenter</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Byggeplan</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Kortlæg kundens eksisterende system i den første uge.</li>
<li>Aftal scope og faser på blueprintet, ikke på slides.</li>
<li>Overlever blueprintet og genopbyggede specifikationer sammen med koden.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resultat:</strong> En gentagelig leverancemetode, de kan sælge som et resultat, hvor viden overføres rent til kunden.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Forstå, kodificer, byg, styr.&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tre projekter fra start til slut</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Fra hensigt</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">AI-pensionsplanlægger</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Ét afsnit: en personlig pensionsplanlægningsapp, der rådgiver som en professionel investeringsrådgiver. Efter fuld afdækning og én godkendelse producerede ThinkBrain blueprintet nedenfor.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">blokke</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">dataobjekter</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">flows</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">regler</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">integrationer</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">roller</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 skærme, fra Login til Scenario Modeling og Admin Console over tre køreplanfaser. Agenter gennemførte en plan på 22 trin frem til lancering.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">Fra eksisterende kode</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Et offentligt Spring Boot-API til kæledyr, ordrer og brugere importeret fra GitHub (26 filer). Ingen skrev et designdokument; Think4Ever genskabte ét.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">skærme</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">flows</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">regler</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">objekter</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">roller</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">moduler</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Regler som &ldquo;Brugernavn er unikt&rdquo; og &ldquo;Sessionstoken udløber efter 1t&rdquo; genskabt direkte i klart sprog til bekræftelse.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Produktionshærdning</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Natter beskedapp</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">En React-beskedfrontend bygget med Lovable. Den så færdig ud. Parathedsgennemgangen sagde noget andet.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">parathed</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">karakter</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">filer</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">fejlede</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">advarsler</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">beståede</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Identiteten blev udelukkende leveret fra klienten, så enhver kunne udgive sig for hvem som helst. Sendt direkte til en agent via Fix findings.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Projektets strukturkort udfyldes efter domæne under kodeanalyse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Strukturkort</strong> udfyldes efter domæne, mens Petstore analyseres.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Resumé af en skærm i klart sprog: hvor den hører hjemme, og hvem der bruger den" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Blokresumé</strong>: hvad du kan gøre her, hvem der bruger den, ting at vide.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Dataobjekterne Pet, User, Order, Category og Tag med relationer" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Dataobjekter</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Galleri for Tekniske diagrammer med stack-, sikkerheds-, infrastruktur-, ERD-, DFD- og andre diagramkort" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Tekniske diagrammer</strong>-galleri (Dev mode).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hvad der ændrer sig, når designartefakterne er levende</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Tidspunkt</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Uden et levende blueprint</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Med Think4Evers artefakter</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Kickoff</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Krav i slides og tickets, fortolket forskelligt af hvert team</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Godkendte mål, roller, epics og historier, som hvert senere artefakt udledes af</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Designgennemgang</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Et diagram tegnet én gang, forældet ved næste sprint</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Koncept, flows, data og skærme genereret samlet og holdt forbundet</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Agentsession</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Første del af hver session brugt på at genbeskrive datamodellen og reglerne</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Agenten henter skema, regler og skærme over MCP og bygger op imod dem</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Test</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Testcases reverse-engineered ud fra den kode, der blev skrevet</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Testcases taget ud fra godkendte flows og regelbrudsstier</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Udgivelse</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Go/no-go baseret på mavefornemmelse</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Parathedsscore, karakter og rangerede fund med rettelser givet til agenter</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Ændring &amp; onboarding</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Læs koden, spørg hvem der er tilbage</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Læs resuméer og flows, tjek påvirkning i blueprintet, scan igen for at følge med</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Kilder og noter</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Artefaktbeskrivelser:</strong> think4ever.com-dokumentation (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Create a New Project</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Designer introduction</a>), Think4Ever User Manual v1.1 og vejledningerne <a href="/da/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Byg en applikation ud fra hensigt</a>, <a href="/da/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Omdan eksisterende kode til et levende blueprint</a> og <a href="/da/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Design i Think, kod i Claude</a>.</li>
<li><strong>Eksempler og optællinger:</strong> Hentet fra disse vejledninger, Production Hardening-whitepaperet (Natter) og whitepaperet <em>Én specifikation, hver agent</em> (Claude Code-session). Eksemplet med 24 mod 48 timers refusion stammer fra siden Sådan fungerer det på think4ever.com.</li>
<li><strong>Personaer, resultater og budskaber:</strong> Stammer fra projektets udkast til værdi og differentiering. Personarutinerne og fasekortet er anbefalinger skrevet til denne vejledning, ikke automatiseret produktadfærd.</li>
<li><strong>Skærmbilleder:</strong> Skærmbilleder af tekniske diagrammer og kravdokumenter stammer fra brugermanualen og viser den tidligere Dev-mode-grænseflade.</li>
</ul>
</section>

</div>
