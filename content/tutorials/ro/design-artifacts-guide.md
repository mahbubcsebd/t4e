---
title: "Blueprintul la treabă"
description: "Cum folosiți artefactele de design generate de Think4Ever, pe faze ale ciclului de dezvoltare și pe roluri: cerințe, fluxuri, reguli, date, arhitectură, designuri UI și rapoarte de pregătire."
seoDescription: "Cum folosiți artefactele de design Think4Ever pe faze și roluri: cerințe, fluxuri, reguli, date, arhitectură, UI și rapoarte de pregătire."
category: "Design și construire"
readTime: "8 min de citit"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Prezentare generală</h2>
<p>Fiecare proiect Think4Ever produce un blueprint viu: cerințe, fluxuri, reguli, date, arhitectură și ecrane, toate conectate și toate care pot fi revizuite. <strong>Acest ghid explică ce faceți cu aceste artefacte după ce le aveți</strong>: care contează în fiecare fază a livrării, cine ar trebui să deschidă care artefact și ce economisește echipa.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Parcursul livrării:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Intenție de business</span>
<span class="text-gray-400">sau</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Cod existent</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Blueprint viu</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Construire cu orice agent</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Verificare și securizare</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Modificare în siguranță</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">AI a făcut codul ieftin. Blueprintul îl ține corect.</h2>

<p>Agenții de programare lucrează cu ce se află în sesiunea lor. Oamenii văd fiecare câte o felie din sistem. Artefactele de design ale Think4Ever sunt evidența comună din care citesc și unii, și alții, deci decizia luată într-o revizuire a cerințelor este aceeași pe baza căreia construiește un agent trei săptămâni mai târziu.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Claritate</h3>
<p class="text-sm text-gray-600">Toți văd același sistem, în perspectiva potrivită rolului lor: un flux pentru analist, un ERD pentru inginer, un scor de pregătire pentru lider.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Coerență</h3>
<p class="text-sm text-gray-600">Fiecare agent și fiecare dezvoltator construiește pe baza aceleiași specificații revizuite, preluată prin MCP în Claude Code, Cursor, Codex sau în agenții proprii ai Think4Ever.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Control</h3>
<p class="text-sm text-gray-600">Modificările sunt verificate mai întâi față de regulile și fluxurile aprobate, deci un conflict apare în revizuire, nu în producție.</p>
</div>
</div>

<p class="mt-4">Aceleași artefacte rezultă indiferent dacă porniți de la o propoziție de intenție de business (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) sau de la un depozit (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>). Tocmai de aceea sunt utile pe tot ciclul de viață: construcțiile noi și sistemele moștenite ajung descrise la fel.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ce conține blueprintul și la ce întrebare răspunde fiecare artefact</h2>

<p>Treisprezece artefacte în cinci familii. Fiecare card numește întrebarea pe care o lămurește, cum se folosește și cui îi folosește cel mai mult.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Intenție <span class="text-sm font-normal text-gray-500 ml-2">Ce construim și pentru cine?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Cerințe</h4>
<span class="text-xs text-gray-500">filă &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Am căzut de acord asupra obiectivului înainte să scrie cineva cod?”</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Conține</strong> Obiective, roluri de utilizator, epic-uri, funcții și povești de utilizator, generate de ThinkBrain pe baza obiectivului și a răspunsurilor dumneavoastră, apoi aprobate de dumneavoastră.</div>
<div><strong class="text-gray-900 block font-semibold">Folosiți-l pentru</strong> a debifa domeniul nedorit, a fixa MVP-ul și a oferi fiecărui artefact ulterior o singură sursă din care derivă.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Public:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Manager de business</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lider</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Harta de concepte</h4>
<span class="text-xs text-gray-500">filă &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Care sunt piesele mari și cum se conectează?”</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Conține</strong> Blocuri de concept pentru fiecare ecran și element de construcție, grupate pe module, fiecare cu un rezumat în limbaj simplu, câmpuri, acțiuni, conexiuni și fază de roadmap.</div>
<div><strong class="text-gray-900 block font-semibold">Folosiți-l pentru</strong> a verifica dacă designul este complet funcțional, a cartografia dependențele și a integra pe cineva fără a citi cod.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Public:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arhitect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Dezvoltator</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Manager de business</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Arhitectură funcțională</h4>
<span class="text-xs text-gray-500">filă &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Ce face de fapt această aplicație, de la un capăt la altul?”</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Conține</strong> Toate ecranele și fluxurile cartografiate de la un capăt la altul, ca un singur concept de aplicație.</div>
<div><strong class="text-gray-900 block font-semibold">Folosiți-l pentru</strong> a plimba părțile interesate prin întregul produs dintr-o singură privire sau a înțelege o aplicație moștenită fără a deschide codul.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Public:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Manager de business</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arhitect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partener</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Comportament <span class="text-sm font-normal text-gray-500 ml-2">Cum ar trebui să funcționeze și ce trebuie să fie mereu adevărat?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Fluxuri de business</h4>
<span class="text-xs text-gray-500">filă &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Ce se întâmplă, pas cu pas, când un utilizator face asta?”</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Conține</strong> Fiecare proces de la declanșator la rezultat: actori, pași numerotați, decizii, căi de succes și de eșec și datele atinse.</div>
<div><strong class="text-gray-900 block font-semibold">Folosiți-l pentru</strong> a găsi lacunele de UX înainte de construire și a deriva scenarii de test direct din căile de succes și de eșec.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Public:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Manager de business</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Dezvoltator</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Reguli de business</h4>
<span class="text-xs text-gray-500">filă &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Ce logică guvernează afacerea, independent de cod?”</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Conține</strong> Limbaj simplu și expresie scurtă, tipul regulii, severitate, faza de roadmap, obiecte și fluxuri legate și comportamentul la încălcare.</div>
<div><strong class="text-gray-900 block font-semibold">Folosiți-l pentru</strong> a revizui împreună cu responsabilul de business, a prinde logica pe care nu a notat-o nimeni și a verifica modificările propuse față de intenția aprobată.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Public:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Manager de business</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Securitate</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Dezvoltator</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Roluri și permisiuni</h4>
<span class="text-xs text-gray-500">filă &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Cine poate vedea și face ce?”</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Conține</strong> Tipuri de utilizatori și acțiuni permise, formând lista de control al accesului pentru front-end și API-uri.</div>
<div><strong class="text-gray-900 block font-semibold">Folosiți-l pentru</strong> a stabili accesul înainte să existe cod, apoi a testa și a audita în raport cu el.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Public:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Securitate</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arhitect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Structură <span class="text-sm font-normal text-gray-500 ml-2">Din ce este făcut și încotro merg datele?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Obiecte de date</h4>
<span class="text-xs text-gray-500">filă &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Care sunt substantivele acestui sistem?”</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Conține</strong> Entități cu câmpuri, tipuri și chei, și relații (de exemplu, un animal aparține unei categorii; comenzi pe animal).</div>
<div><strong class="text-gray-900 block font-semibold">Folosiți-l pentru</strong> a oferi fiecărui agent schema reală, ca niciunul să nu inventeze una.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Public:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Dezvoltator</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arhitect</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Hărți de integrare și API-uri</h4>
<span class="text-xs text-gray-500">filă &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Cu ce comunicăm în afara sistemului?”</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Conține</strong> Sisteme externe (plăți, modele AI, identitate), puncte de schimb de date, endpoint-uri API, evenimente de ciclu de viață și configurare.</div>
<div><strong class="text-gray-900 block font-semibold">Folosiți-l pentru</strong> a depista devreme riscurile terților și schimbările de contract și a planifica mediile.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Public:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arhitect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Securitate</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Dezvoltator</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Arhitectură tehnică și diagrame</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Cum este construit și cum circulă datele?”</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Conține</strong> Componente pe straturi, legate de fișierele sursă, plus diagrame (ERD, DFD, securitate, infrastructură, secvență, stack).</div>
<div><strong class="text-gray-900 block font-semibold">Folosiți-l pentru</strong> a revizui deciziile de design, a informa auditorii și a ține diagramele permanent aliniate cu codul.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Public:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arhitect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Securitate</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lider</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Experiență <span class="text-sm font-normal text-gray-500 ml-2">Ce vor vedea oamenii?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Designuri UI</h4>
<span class="text-xs text-gray-500">filă &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Acesta este produsul pe care l-am aprobat, înainte să plătim pentru construirea lui?”</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Conține</strong> Un ecran pentru fiecare bloc de concept, previzualizare interactivă a tuturor ecranelor, vizualizări desktop/tabletă/mobil, modificări prin indicare și cerere.</div>
<div><strong class="text-gray-900 block font-semibold">Folosiți-l pentru</strong> a obține devreme aprobarea pentru aspect și flux; agenții de programare construiesc ecran cu ecran pe baza UI-ului planificat.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Public:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Manager de business</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Dezvoltator</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lider</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Livrare și asigurare <span class="text-sm font-normal text-gray-500 ml-2">Ce livrăm, în ce ordine și este gata?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Documente de cerințe</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Ce trimit părții interesate care nu se va autentifica?”</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Conține</strong> Concept Summary, Functional Spec, Technical Spec și Database Design, regenerate din blueprintul viu.</div>
<div><strong class="text-gray-900 block font-semibold">Folosiți-l pentru</strong> a preda sponsorilor, clienților și auditorilor specificații formale care corespund cu ce este construit în realitate.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Public:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Lider</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partener</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Manager de business</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Faze de roadmap și plan de construire</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Ce construim primul și cine îl construiește?”</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Conține</strong> Faze derivate din design și un plan care poate fi revizuit, în care fiecare pas numește paginile, API-urile, agentul și ecranul țintă.</div>
<div><strong class="text-gray-900 block font-semibold">Folosiți-l pentru</strong> a lansa pe felii, a aproba planul înainte să ruleze ceva și a urmări progresul pas cu pas.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Public:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Manager de business</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arhitect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lider</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Raport de pregătire pentru producție</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Este sigur să fie pus în fața utilizatorilor reali?”</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Conține</strong> 39 de verificări pe 9 piloni, cu constatări, scor de pregătire și notă de la A la E, cu predarea Fix findings prin MCP.</div>
<div><strong class="text-gray-900 block font-semibold">Folosiți-l pentru</strong> a condiționa o lansare, a prioritiza remedierile după severitate și a păstra dovezi despre ce a fost auditat.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Public:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Securitate</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lider</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arhitect</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ce artefact își merită locul în ce fază</h2>

<p>Blueprintul nu este un livrabil al fazei de design care ajunge pe raft. Majoritatea artefactelor continuă să lucreze pe tot parcursul construirii, testării și modificării.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Legendă:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Principal:</strong> artefactul conduce deciziile aici
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">De sprijin:</strong> consultat sau verificat
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Artefact</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Descoperire și definire</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Design</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Construire</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Testare și verificare</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Lansare și securizare</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Operare și modificare</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Cerințe</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Harta de concepte</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Arhitectură funcțională</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Fluxuri de business</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Reguli de business</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Roluri și permisiuni</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Obiecte de date</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Hărți de integrare și API-uri</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Arhitectură tehnică și diagrame</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Designuri UI</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Documente de cerințe</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Roadmap și plan de construire</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Raport de pregătire pentru producție</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="De sprijin"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principal"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Șase momente în care blueprintul se răsplătește</h2>

<p>Pentru fiecare fază: momentul în care vă aflați, artefactele de deschis, ce să faceți cu ele și ce primește echipa înapoi. Ecranele provin din proiecte Think4Ever reale; faceți clic pe oricare pentru a-l mări.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Faza 1 &middot; Descoperire și definire</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Transformați un obiectiv de business într-un domeniu pe care îl semnează toți</h3>
<p class="text-sm italic text-gray-600 mb-4">Aveți o idee, un brief sau un backlog Jira și o sală de oameni care își imaginează fiecare altceva.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Scrieți obiectivul ca pe un rezultat.</strong> „Clienții pot cere rambursări, managerii revizuiesc excepțiile, iar fiecare decizie rămâne vizibilă pentru client.” Atașați specificații sau importați din Jira, dacă le aveți.</li>
<li><strong>Răspundeți la întrebările lui ThinkBrain</strong> în Requirements Analysis. Folosiți <em>Let AI decide</em> acolo unde nu sunteți sigur și revizuiți alegerea lui mai târziu.</li>
<li><strong>Revizuiți împreună cerințele generate</strong>: obiective, roluri, epic-uri, povești de utilizator. Debifați ce este în afara domeniului, apoi Approve &amp; Build.</li>
<li><strong>Citiți regulile de business cu voce tare</strong> împreună cu responsabilul de business. Sunt deciziile lăsate cel mai des implicite.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ce obțineți</span>
O definiție aprobată, în limbaj simplu, a produsului, din care derivă fiecare artefact ulterior și fiecare agent. Dezacordurile ies la suprafață într-o revizuire, nu într-un demo de sprint.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Ecranul Design an application care întreabă ce ar trebui să realizeze aplicația, cu o casetă pentru obiectivul de business și designuri de soluții gata făcute" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Porniți de la rezultat.</strong> Caseta pentru obiectiv, plus 299 de designuri de soluții gata făcute de la care puteți porni.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Revizuirea cerințelor, cu povești de utilizator generate, casete de bifare și un buton Approve and Build" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Aprobați înainte de a construi ceva.</strong> Roluri, epic-uri și povești de utilizator, fiecare bifabilă.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Faza 2 &middot; Design</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Vedeți întregul sistem înainte de a plăti pentru construirea lui</h3>
<p class="text-sm italic text-gray-600 mb-4">Cerințele sunt aprobate. Acum întrebarea este dacă designul este complet, consecvent și realizabil.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Deschideți rezumatul Concept Ready.</strong> Numără ce a fost creat: blocuri de concept, obiecte de date, fluxuri, reguli, integrări și roluri.</li>
<li><strong>Parcurgeți fluxurile de business</strong> ale parcursurilor principale. Verificați că fiecare decizie are atât o cale de succes, cât și una de eșec și că fiecare pas atinge datele potrivite.</li>
<li><strong>Generați ecranele UI</strong>, câte unul pe bloc de concept, și faceți clic pe Preview Designs pentru a naviga prin produs ca printr-o machetă.</li>
<li><strong>Revizuiți arhitectura și obiectele de date</strong> împreună cu liderul tehnic. Corectați orice aici, prin chat sau editare directă, cât timp este încă ieftin.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ce obțineți</span>
O imagine la 360 de grade a aplicației înainte de dezvoltare: intenția de business, specificația tehnică, aspectul și fluxurile operaționale, conectate astfel încât o schimbare într-una apare în celelalte.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Dialogul Concept Ready deasupra hărții de concepte, cu numărul de blocuri de concept, obiecte de date, fluxuri, reguli, integrări și roluri" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> Pentru exemplul de planificare a pensionării, 75 de elemente de blueprint dintr-un singur paragraf de intenție.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Canvasul fluxurilor de business, cu pașii procesului și ramificațiile" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Fluxuri de business</strong> cu decizii și date pentru fiecare pas.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="Fila UI Designs cu o grilă de ecrane generate" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Designuri UI,</strong> câte un ecran pe bloc de concept.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Faza 3 &middot; Construire</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Dați fiecărui agent de programare aceeași specificație revizuită</h3>
<p class="text-sm italic text-gray-600 mb-4">Urmează să se scrie cod, posibil de mai mulți oameni și mai mulți agenți deodată.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Alegeți cine construiește.</strong> Agenții Think4Ever de pe platformă sau Claude Code, Cursor, Codex și alte instrumente MCP, pe propriul abonament. În ambele cazuri, blueprintul este o specificație care poate fi citită de mașini.</li>
<li><strong>Conectați-vă agentul o singură dată</strong> prin MCP &amp; Tools. Apoi citește conceptele, fluxurile, regulile, obiectele de date și ecranele, în loc să le ghicească.</li>
<li><strong>Planificați pe faze de roadmap.</strong> Bifați doar fazele de construit acum, faceți clic pe Draft plan și revizuiți paginile, API-urile, datele, agentul și ecranul țintă ale fiecărui pas înainte de Confirm and run.</li>
<li><strong>Construiți ecran cu ecran</strong> pe baza UI-ului planificat. Echipele care sar peste designul UI lasă instrumentul de programare să inventeze ecranele, iar asta se vede.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ce obțineți</span>
Agenții implementează un sistem specificat, nu generează unul. Într-o sesiune Claude Code, agentul a preluat din Think4Ever un ERD cu 23 de entități și reguli denumite și a programat pe baza lor, fără explicații repetate.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Dialogul Review plan cu pașii de construire, paginile, API-urile și agenții" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Revizuiți planul.</strong> Fiecare pas numește ce construiește și ce agent o face. Nimic nu rulează până nu confirmați.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Dialogul How do you want to build it, cu Claude Code, Cursor, Codex și Think4Ever Agents" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Agentul dumneavoastră, blueprintul nostru.</strong> Instrumentele externe nu consumă credite Think4Ever.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Think MCP Server conectat la Claude Code, Codex, Cursor, VS Code, Gemini CLI și Devin" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> oferă blueprintul oricărui client MCP.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Faza 4 &middot; Testare și verificare</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Testați față de ce a fost aprobat, nu față de ce a fost programat</h3>
<p class="text-sm italic text-gray-600 mb-4">Aplicația rulează. O aplicație care rulează este rezultatul construirii, nu dovada că fiecare cerință este îndeplinită.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Transformați fluxurile în scenarii de test.</strong> Declanșatorul, actorii, pașii și căile de eșec ale fiecărui flux sunt un schelet de test gata făcut.</li>
<li><strong>Testați calea de încălcare a fiecărei reguli.</strong> Regulile spun exact ce trebuie să se întâmple când sunt încălcate (respingere cu un 400, reautentificare, reformatare), deci rezultatul așteptat este deja scris.</li>
<li><strong>Verificați accesul față de Roluri și permisiuni,</strong> câte un rol pe rând.</li>
<li><strong>Comparați ecranele construite cu designurile UI</strong> și înregistrați diferențele ca sarcini, cu contextul din blueprint atașat.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ce obțineți</span>
O legătură trasabilă de la regula aprobată la rezultatul testului. Exemplul propriu al site-ului Think4Ever: un termen de rambursare aprobat la 24 de ore, dar implementat la 48, este semnalat înainte de lansare, nu după o reclamație a unui client.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Lista regulilor de business, cu tipul regulii, severitatea, faza, expresia, obiectele și fluxurile legate și comportamentul la încălcare" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Reguli de business, Petstore.</strong> „Username este cheia unică de business”: expresia <code>!exists(user, user.username)</code>, legată de înregistrare și de profil, respinsă cu un 400 la încălcare.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Panoul de detalii al unui flux de business, cu declanșator, actori și pași numerotați" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Detaliul fluxului.</strong> Pet Search &amp; Discovery: validează statusul, interoghează, returnează lista sau un 400. Acesta este un caz de test.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Faza 5 &middot; Lansare și securizare</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Decideți go sau no-go pe baza dovezilor</h3>
<p class="text-sm italic text-gray-600 mb-4">Cineva trebuie să dea aprobarea. Astăzi, aceasta este adesea o decizie din instinct, pe cod pe care nu l-a revizuit nimeni integral.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Rulați Production Hardening.</strong> Câte un agent revizor pentru fiecare pilon citește conceptul, arborele de fișiere și codul, apoi notează 39 de verificări.</li>
<li><strong>Citiți mai întâi rezumatul.</strong> Numește în limbaj simplu cea mai urgentă remediere, înaintea listei de verificare.</li>
<li><strong>Faceți clic pe Fix findings</strong> pentru a preda verificările eșuate agenților Think4Ever sau propriului agent prin MCP, apoi rulați din nou.</li>
<li><strong>Reconstruiți documentele de cerințe</strong> pentru ca specificațiile predate sponsorului, clientului sau auditorului să corespundă lansării.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ce obțineți</span>
Un scor de pregătire, o notă și o listă de constatări pe care le puteți exporta și păstra, în loc de o asigurare dată într-o ședință.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Raportul de pregătire pentru producție al aplicației Natter, cu scor 57, nota D, 2 failed, 15 warnings, 5 passed și o listă de verificare pentru securitate" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Raportul de pregătire Natter.</strong> 86 de fișiere revizuite în mai puțin de șase minute: scor 57, nota D. Constatarea principală, SEC-03, este lipsa autorizării pe server: orice utilizator conectat ar putea să se dea drept oricine.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Pagina Requirements Documents, cu cardurile Concept Summary, Functional Specification, Technical Specification și Database Design" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Documente de cerințe</strong>, fiecare cu Open și Rebuild, regenerate din blueprintul curent.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Faza 6 &middot; Operare și modificare</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Modificați un sistem existent fără să-l stricați</h3>
<p class="text-sm italic text-gray-600 mb-4">Aplicația este live sau moștenită, iar oamenii care au scris-o pot fi plecați. Fiecare modificare este un risc.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Cartografiați codul.</strong> Alegeți Analyze existing code și indicați depozitul și ramura. Depozitul sursă nu este modificat.</li>
<li><strong>Integrați oamenii cu ajutorul rezumatelor.</strong> Noii membri ai echipei citesc mai întâi rezumatele ecranelor și fluxurile de business, apoi arhitectura. Este mult mai rapid decât citirea codului.</li>
<li><strong>Planificați modificarea în blueprint.</strong> Editați blocul, elementele, conexiunile sau faza lui, apoi verificați ce fluxuri, reguli și obiecte atinge.</li>
<li><strong>Scanați din nou după modificări din exterior.</strong> Dacă s-a schimbat cod în afara Think4Ever, o nouă scanare readuce blueprintul în aliniere.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ce obțineți</span>
Documentație recuperată pentru sisteme care nu aveau, integrare mai rapidă și modificări verificate din punct de vedere al impactului înainte să ajungă în producție.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="Ecranele și arhitectura pe blocuri ale OpenAPI Petstore, grupate în module, cu parcursul clientului" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore, cartografiat din cod.</strong> Patru module și parcursul clientului: autorizare, navigare, vizualizarea unui animal, plasarea și gestionarea unei comenzi.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Arhitectura tehnică a aplicației, cu componente grupate pe straturi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Arhitectura tehnică</strong> pe straturi, fiecare bloc legat de fișierele lui.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Dialogul Edit Block, cu faza, elementele și conexiunile" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Editarea unui bloc</strong>: fază, elemente și conexiuni.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Același blueprint, alt prim clic</h2>

<p>Personajele urmează schița Value and Differentiation a proiectului. Fiecare panou spune ce întreabă de fapt persoana, ce artefacte să deschidă mai întâi, o scurtă rutină și ce poate afirma după aceea.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Lider de business &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">„Primim control și randament din ce cheltuim pe dezvoltarea cu AI?”</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Deschideți mai întâi:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Raport de pregătire pentru producție</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Documente de cerințe</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Faze de roadmap</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Verificați scorul și nota de pregătire pentru fiecare candidat de lansare.</li>
<li>Citiți Concept Summary pentru programele pe care le sponsorizați.</li>
<li>Cereți fazele de roadmap înainte de buget, nu după.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Rezultat:</strong> O evidență guvernată comună pentru echipe, furnizori și agenți; cunoaștere care rămâne în companie; dovezi gata când întreabă auditorii sau clienții.</p>
<p class="text-xs italic text-gray-500 mt-2">„Scalați dezvoltarea cu AI fără a pierde controlul asupra a ce se construiește.”</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Manager de business &middot; Product owner, BA, manager de livrare</div>
<p class="italic text-sm text-gray-600 mb-4">„Ce se livrează va corespunde cu ce am aprobat?”</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Deschideți mai întâi:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Cerințe</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Fluxuri de business</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Reguli de business</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Designuri UI</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Aprobați cerințele și debifați ce este în afara domeniului.</li>
<li>Parcurgeți fluxurile principale și navigați prin previzualizarea UI împreună cu părțile interesate.</li>
<li>Revizuiți severitatea fiecărei reguli și comportamentul la încălcare, apoi aprobați planul de construire pe faze.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Rezultat:</strong> Ce se livrează corespunde cu ce a fost aprobat, cu mai puține surprize târzii și o legătură trasabilă de la regulă la cod.</p>
<p class="text-xs italic text-gray-500 mt-2">„Aprobați intenția. Aflați că a fost construită.”</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Arhitect &middot; Lider tehnic</div>
<p class="italic text-sm text-gray-600 mb-4">„Cum păstrez designul intact când zece agenți scriu cod?”</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Deschideți mai întâi:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arhitectură tehnică</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Obiecte de date</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Hărți de integrare</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Harta de concepte</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Revizuiți arhitectura pe straturi și ERD-ul înainte de a începe construirea.</li>
<li>Conectați agenții echipei prin MCP, ca să citească aceleași contracte.</li>
<li>Verificați impactul în blueprint înainte de a aproba o modificare; rulați hardening înainte de fiecare lansare.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Rezultat:</strong> O arhitectură impusă, nu doar documentată, și refactorizare și modernizare sigure ale sistemelor moștenite.</p>
<p class="text-xs italic text-gray-500 mt-2">„Arhitectura dumneavoastră, impusă tuturor agenților.”</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Dezvoltator</div>
<p class="italic text-sm text-gray-600 mb-4">„De ce explic acest produs din nou fiecărui agent?”</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Deschideți mai întâi:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Harta de concepte și rezumate</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Obiecte de date</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Reguli de business</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Designuri UI</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Conectați Claude Code, Cursor sau Codex la proiect o singură dată.</li>
<li>Cereți agentului să preia conceptul, schema și regulile înainte de a scrie cod.</li>
<li>Pe un depozit moștenit, citiți mai întâi rezumatele blocurilor și fluxurile.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Rezultat:</strong> Mai puține reformulări de prompturi și refaceri, agenți care nu mai inventează scheme și integrare în cod necunoscut fără a-l citi linie cu linie.</p>
<p class="text-xs italic text-gray-500 mt-2">„Nu mai explicați produsul din nou fiecărui agent.”</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Securitate &middot; Risc și conformitate</div>
<p class="italic text-sm text-gray-600 mb-4">„Ce trebuia să facă asta și pot dovedi că face?”</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Deschideți mai întâi:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Fluxuri de business</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Reguli de business</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Roluri și permisiuni</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Raport de pregătire</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Derivați cazuri de test din căile de eșec ale fluxurilor și din încălcările regulilor.</li>
<li>Testați accesul câte un rol pe rând, față de matricea de permisiuni.</li>
<li>Folosiți DFD-urile, diagramele de securitate și raportul de hardening ca dovezi de revizuire.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Rezultat:</strong> Documentație, fluxuri de date și reguli legate pentru cod pe care nu l-au scris ei, și constatări ordonate după severitate.</p>
<p class="text-xs italic text-gray-500 mt-2">„Revizuiți sistemul, nu doar diferența.”</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Partener de consultanță și livrare</div>
<p class="italic text-sm text-gray-600 mb-4">„Cum livrez un rezultat guvernat și îl predau curat?”</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Deschideți mai întâi:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arhitectură funcțională</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Documente de cerințe</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Plan de construire</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Cartografiați sistemul existent al clientului în prima săptămână.</li>
<li>Stabiliți domeniul și fazele pe blueprint, nu în prezentări.</li>
<li>Predați blueprintul și specificațiile reconstruite împreună cu codul.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Rezultat:</strong> O metodă de livrare repetabilă, pe care o pot vinde ca rezultat, cu cunoaștere transferată curat către client.</p>
<p class="text-xs italic text-gray-500 mt-2">„Înțelegeți, codificați, construiți, guvernați.”</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Trei proiecte, de la început la sfârșit</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Din intenție</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Planificator de pensionare cu AI</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Un singur paragraf: o aplicație personală de planificare a pensionării, care oferă sfaturi ca un bancher de investiții profesionist. După o descoperire completă și o singură aprobare, ThinkBrain a produs blueprintul de mai jos.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">blocuri</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">obiecte de date</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">fluxuri</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">reguli</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">integrări</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">roluri</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 de ecrane, de la Login la Scenario Modeling și Admin Console, pe trei faze de roadmap. Agenții au finalizat un plan în 22 de pași până la lansare.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">Din cod existent</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Un API public Spring Boot pentru animale, comenzi și utilizatori, importat de pe GitHub (26 de fișiere). Nimeni nu a scris un document de design; Think4Ever a recuperat unul.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ecrane</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">fluxuri</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">reguli</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">obiecte</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">roluri</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">module</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Reguli precum „Username este unic” și „Tokenul de sesiune expiră după 1h” au fost recuperate direct în limbaj simplu, pentru confirmare.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Production hardening</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Aplicația de mesagerie Natter</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Un front-end de mesagerie React, construit cu Lovable. Părea terminat. Revizuirea de pregătire a spus altceva.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">pregătire</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">notă</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">fișiere</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">failed</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">warnings</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">passed</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Identitatea era furnizată în întregime de client, deci oricine se putea da drept oricine. Predat direct unui agent prin Fix findings.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Project Structure Map care se completează pe domenii în timpul analizei codului" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Harta structurii</strong> se completează pe domenii în timp ce Petstore este analizat.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Rezumatul în limbaj simplu al unui ecran: unde se încadrează și cine îl folosește" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Rezumatul blocului</strong>: ce puteți face aici, cine îl folosește, lucruri de știut.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Obiectele de date Pet, User, Order, Category și Tag, cu relațiile lor" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Obiecte de date</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Galeria Technical Diagrams, cu carduri de stack, securitate, infrastructură, ERD, DFD și alte diagrame" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Galeria <strong>Technical Diagrams</strong> (Dev mode).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ce se schimbă când artefactele de design sunt vii</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Moment</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Fără un blueprint viu</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Cu artefactele Think4Ever</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Kick-off</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Cerințe în prezentări și tichete, interpretate diferit de fiecare echipă</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Obiective, roluri, epic-uri și povești aprobate, din care derivă fiecare artefact ulterior</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Revizuirea designului</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">O diagramă desenată o dată, depășită până la următorul sprint</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Concept, fluxuri, date și ecrane generate împreună și ținute conectate</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Sesiunea cu agentul</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Prima parte a fiecărei sesiuni se pierde redescriind modelul de date și regulile</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Agentul preia schema, regulile și ecranele prin MCP și construiește pe baza lor</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Testare</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Cazuri de test deduse prin inginerie inversă din codul scris</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Cazuri de test preluate din fluxurile aprobate și din căile de încălcare a regulilor</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Lansare</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Go/no-go din încredere</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Scor de pregătire, notă și constatări ordonate, cu remedierile predate agenților</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Modificare și integrare</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Citiți codul, întrebați pe cine a mai rămas</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Citiți rezumatele și fluxurile, verificați impactul în blueprint, scanați din nou ca să rămâneți aliniat</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Surse și note</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Descrierile artefactelor:</strong> documentația think4ever.com (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Create a New Project</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Designer introduction</a>), manualul de utilizare Think4Ever v1.1 și ghidurile practice <a href="/ro/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Cum să construiți o aplicație pornind de la intenție</a>, <a href="/ro/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Cum să transformați codul existent într-un blueprint viu</a> și <a href="/ro/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Proiectați în Think, programați în Claude</a>.</li>
<li><strong>Exemple și numere:</strong> Preluate din acele ghiduri, din cartea albă Production Hardening (Natter) și din cartea albă <em>One Spec, Every Agent</em> (sesiunea Claude Code). Exemplul rambursării de 24 versus 48 de ore provine de pe pagina How it works de pe think4ever.com.</li>
<li><strong>Personaje, rezultate și mesaje:</strong> Provin din schița Value and Differentiation a proiectului. Rutinele personajelor și harta fazelor sunt recomandări scrise pentru acest ghid, nu comportament automat al produsului.</li>
<li><strong>Capturi de ecran:</strong> Capturile cu diagrame tehnice și cu documentele de cerințe provin din manualul de utilizare și arată interfața anterioară din Dev mode.</li>
</ul>
</section>

</div>
