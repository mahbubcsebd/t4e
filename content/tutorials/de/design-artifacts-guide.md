---
title: "Den Bauplan in der Praxis nutzen"
description: "Wie Sie Design-Artefakte von Think4Ever je SDLC-Phase und Rolle nutzen: Anforderungen, Abläufe, Regeln, Daten, Architektur, UI-Designs und Reifeberichte."
category: "Design & Build"
readTime: "8 Min. Lesezeit"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Überblick</h2>
<p>Jedes Think4Ever-Projekt erzeugt einen lebendigen Bauplan: Anforderungen, Abläufe, Regeln, Daten, Architektur und Ansichten – alles miteinander verknüpft und prüfbar. <strong>Dieser Leitfaden zeigt, was Sie mit diesen Artefakten tun, sobald Sie sie vorliegen haben</strong>: welche Artefakte in welcher Lieferphase zählen, wer welches zuerst öffnen sollte und was dem Team dadurch erspart bleibt.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Lieferpfad:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Geschäftliche Absicht</span>
<span class="text-gray-400">oder</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Bestehender Code</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Lebendiger Bauplan</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Mit jedem Agenten bauen</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Prüfen &amp; härten</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Sicher ändern</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">KI hat Code billig gemacht. Der Bauplan hält ihn richtig.</h2>

<p>Coding-Agenten arbeiten mit dem, was gerade in ihrer Sitzung liegt. Einzelne Personen sehen jeweils ihren eigenen Ausschnitt des Systems. Die Design-Artefakte von Think4Ever sind die gemeinsame verbindliche Grundlage, aus der beide lesen – damit die Entscheidung aus einem Anforderungs-Review exakt dieselbe bleibt, gegen die ein Agent drei Wochen später baut.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Klarheit</h3>
<p class="text-sm text-gray-600">Alle sehen dasselbe System, jeweils in der Ansicht für ihre Rolle: ein Ablauf für den Analysten, ein ERD für den Entwickler, ein Readiness Score für die Führungskraft.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Kohärenz</h3>
<p class="text-sm text-gray-600">Jeder Agent und jeder Entwickler baut auf Basis derselben geprüften Spezifikation, über MCP geladen in Claude Code, Cursor, Codex oder die eigenen Think4Ever-Agenten.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Kontrolle</h3>
<p class="text-sm text-gray-600">Änderungen werden zuerst gegen freigegebene Regeln und Abläufe geprüft – Konflikte fallen im Review auf, nicht erst in der Produktion.</p>
</div>
</div>

<p class="mt-4">Es entstehen dieselben Artefakte, ganz gleich ob Sie mit einem Satz fachlicher Absicht starten (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) oder mit einem Repository (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>). Genau das macht sie über den gesamten Lebenszyklus wertvoll: Neuentwicklungen und übernommene Bestandssysteme werden auf dieselbe Weise beschrieben.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Was im Bauplan steckt und welche Frage jedes Artefakt klärt</h2>

<p>Dreizehn Artefakte in fünf Familien. Jede Karte nennt die Frage, die es beantwortet, wie Sie es einsetzen und wer am meisten davon profitiert.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Absicht <span class="text-sm font-normal text-gray-500 ml-2">Was bauen wir und für wen?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Anforderungen</h4>
<span class="text-xs text-gray-500">Tab &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Haben wir uns auf das Ziel geeinigt, bevor jemand Code schreibt?“</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Enthält</strong> Ziele, Benutzerrollen, Epics, Features und User Stories – von ThinkBrain aus Ihrem Ziel und Ihren Antworten erzeugt und von Ihnen freigegeben.</div>
<div><strong class="text-gray-900 block font-semibold">Nutzen Sie es, um</strong> ungewünschten Umfang abzuwählen, den MVP festzuzurren und jedem späteren Artefakt eine gemeinsame Ausgangsquelle zu geben.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Zielgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Fachbereichsleiter</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Führungskraft</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Konzeptkarte</h4>
<span class="text-xs text-gray-500">Tab &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Was sind die großen Bausteine, und wie hängen sie zusammen?“</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Enthält</strong> Konzeptbausteine für jede Ansicht und jeden Baustein, nach Modulen gruppiert – jeweils mit verständlicher Zusammenfassung, Feldern, Aktionen, Verknüpfungen und Roadmap-Phase.</div>
<div><strong class="text-gray-900 block font-semibold">Nutzen Sie es, um</strong> das Design auf funktionale Vollständigkeit zu prüfen, Abhängigkeiten abzubilden und neue Kolleginnen und Kollegen ohne Codelektüre einzuarbeiten.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Zielgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Architekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Entwickler</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Fachbereichsleiter</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Funktionale Architektur</h4>
<span class="text-xs text-gray-500">Tab &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Was tut diese Anwendung eigentlich Ende-zu-Ende?“</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Enthält</strong> Alle Ansichten und Abläufe Ende-zu-Ende abgebildet als ein einziges Anwendungskonzept.</div>
<div><strong class="text-gray-900 block font-semibold">Nutzen Sie es, um</strong> Stakeholder in einer einzigen Ansicht durch das gesamte Produkt zu führen oder eine übernommene App zu verstehen, ohne den Code zu öffnen.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Zielgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Fachbereichsleiter</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partner</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Verhalten <span class="text-sm font-normal text-gray-500 ml-2">Wie soll es funktionieren, und was muss immer gelten?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Geschäftsabläufe</h4>
<span class="text-xs text-gray-500">Tab &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Was passiert Schritt für Schritt, wenn ein Nutzer dies ausführt?“</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Enthält</strong> Jeden Prozess vom Auslöser bis zum Ergebnis: Akteure, nummerierte Schritte, Entscheidungen, Erfolgs- und Fehlerpfade sowie berührte Daten.</div>
<div><strong class="text-gray-900 block font-semibold">Nutzen Sie es, um</strong> UX-Lücken vor der Entwicklung aufzudecken und Testszenarien direkt aus Erfolgs- und Fehlerpfaden abzuleiten.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Zielgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Fachbereichsleiter</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Entwickler</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Geschäftsregeln</h4>
<span class="text-xs text-gray-500">Tab &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Welche Logik steuert das Geschäft, unabhängig vom Code?“</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Enthält</strong> Klartextbeschreibung und kurzen Ausdruck, Regeltyp, Schweregrad, Roadmap-Phase, verknüpfte Objekte/Abläufe und das Verhalten bei Verstoß.</div>
<div><strong class="text-gray-900 block font-semibold">Nutzen Sie es, um</strong> gemeinsam mit der Fachseite zu prüfen, ungeschriebene Logik festzuhalten und geplante Änderungen gegen die freigegebene Absicht abzugleichen.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Zielgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Fachbereichsleiter</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sicherheit</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Entwickler</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Rollen &amp; Berechtigungen</h4>
<span class="text-xs text-gray-500">Tab &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Wer darf was sehen und tun?“</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Enthält</strong> Benutzertypen und erlaubte Aktionen – sie bilden die Zugriffskontrollliste für Frontend und APIs.</div>
<div><strong class="text-gray-900 block font-semibold">Nutzen Sie es, um</strong> Zugriffsrechte zu klären, bevor Code existiert, und anschließend gezielt dagegen zu testen und zu auditieren.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Zielgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Sicherheit</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Struktur <span class="text-sm font-normal text-gray-500 ml-2">Woraus besteht es, und wohin fließen Daten?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Datenobjekte</h4>
<span class="text-xs text-gray-500">Tab &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Welches sind die zentralen Entitäten dieses Systems?“</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Enthält</strong> Entitäten mit Feldern, Typen und Schlüsseln sowie Beziehungen (z. B. ein Haustier gehört zu einer Kategorie; Bestellungen je Haustier).</div>
<div><strong class="text-gray-900 block font-semibold">Nutzen Sie es, um</strong> jedem Agenten das echte Schema mitzugeben, damit keiner ein eigenes erfindet.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Zielgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Entwickler</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architekt</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Integrationskarten &amp; APIs</h4>
<span class="text-xs text-gray-500">Tab &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Womit kommunizieren wir außerhalb des Systems?“</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Enthält</strong> Externe Systeme (Zahlungen, KI-Modelle, Identitätsdienste), Datenaustauschpunkte, API-Endpunkte, Lebenszyklus-Events und Konfigurationen.</div>
<div><strong class="text-gray-900 block font-semibold">Nutzen Sie es, um</strong> Risiken durch Drittanbieter und Vertragsänderungen früh zu erkennen und Umgebungen zu planen.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Zielgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Architekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sicherheit</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Entwickler</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Technische Architektur &amp; Diagramme</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Wie ist es aufgebaut, und wie bewegen sich die Daten?“</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Enthält</strong> Komponenten nach Schichten verknüpft mit Quelldateien sowie Diagramme (ERD, DFD, Sicherheit, Infrastruktur, Sequenz, Stack).</div>
<div><strong class="text-gray-900 block font-semibold">Nutzen Sie es, um</strong> Designentscheidungen zu prüfen, Prüfer einzuführen und Diagramme dauerhaft im Gleichschritt mit dem Code zu halten.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Zielgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Architekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sicherheit</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Führungskraft</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Erlebnis <span class="text-sm font-normal text-gray-500 ml-2">Was werden die Nutzer sehen?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">UI-Designs</h4>
<span class="text-xs text-gray-500">Tab &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Ist das wirklich das freigegebene Produkt, bevor wir für den Bau bezahlen?“</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Enthält</strong> Eine Ansicht je Konzeptbaustein, interaktive Vorschau aller Ansichten, Desktop-/Tablet-/Mobilansicht sowie gezielte Point-and-Ask-Bearbeitung.</div>
<div><strong class="text-gray-900 block font-semibold">Nutzen Sie es, um</strong> Aussehen und Ablauf frühzeitig abzunehmen; Coding-Agenten bauen Ansicht für Ansicht gegen die geplante UI.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Zielgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Fachbereichsleiter</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Entwickler</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Führungskraft</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Auslieferung &amp; Absicherung <span class="text-sm font-normal text-gray-500 ml-2">Was liefern wir aus, in welcher Reihenfolge, und ist es bereit?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Anforderungsdokumente</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Was sende ich an Stakeholder, die sich nicht einloggen möchten?“</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Enthält</strong> Concept Summary, Functional Spec, Technical Spec und Database Design – jederzeit neu erzeugt aus dem lebendigen Bauplan.</div>
<div><strong class="text-gray-900 block font-semibold">Nutzen Sie es, um</strong> Sponsoren, Kunden und Prüfern formale Spezifikationen zu übergeben, die dem tatsächlich gebauten Stand entsprechen.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Zielgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Führungskraft</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partner</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Fachbereichsleiter</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Roadmap-Phasen &amp; Build-Plan</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Was bauen wir zuerst, und wer setzt es um?“</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Enthält</strong> Aus dem Design abgeleitete Phasen sowie einen prüfbaren Plan, in dem jeder Schritt Seiten, APIs, Agenten und Zielansichten benennt.</div>
<div><strong class="text-gray-900 block font-semibold">Nutzen Sie es, um</strong> in Ausbaustufen auszuliefern, den Plan vorab freizugeben und den Fortschritt Schritt für Schritt zu verfolgen.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Zielgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Fachbereichsleiter</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Führungskraft</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Bericht zur Produktionsreife</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">„Ist diese Anwendung sicher genug für echte Nutzer?“</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Enthält</strong> 39 Prüfungen über 9 Säulen mit Befunden, Readiness Score und Note A&ndash;E sowie Übergabe per „Fix findings“ über MCP.</div>
<div><strong class="text-gray-900 block font-semibold">Nutzen Sie es, um</strong> ein Release abzusichern, Korrekturen nach Schweregrad zu priorisieren und Audit-Nachweise festzuhalten.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Zielgruppe:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Sicherheit</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Führungskraft</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architekt</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Welches Artefakt sich in welcher Phase bewährt</h2>

<p>Der Bauplan ist kein Entwurfsdokument, das nach dem Design im Archiv verschwindet. Die meisten Artefakte arbeiten durch Entwicklung, Test und Änderung aktiv mit.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Legende:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Primär:</strong> das Artefakt steuert hier Entscheidungen
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Unterstützend:</strong> wird herangezogen oder dagegen geprüft
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Artefakt</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Verstehen &amp; definieren</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Entwerfen</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Bauen</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Testen &amp; prüfen</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Release &amp; Härtung</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Betreiben &amp; ändern</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Anforderungen</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Konzeptkarte</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Funktionale Architektur</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Geschäftsabläufe</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Geschäftsregeln</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Rollen &amp; Berechtigungen</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Datenobjekte</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Integrationskarten &amp; APIs</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Technische Architektur &amp; Diagramme</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">UI-Designs</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Anforderungsdokumente</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Roadmap &amp; Build-Plan</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Bericht zur Produktionsreife</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Unterstützend"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Sechs Momente, in denen sich der Bauplan bezahlt macht</h2>

<p>Für jede Phase: die Ausgangssituation, die zu öffnenden Artefakte, die nächsten Schritte und der konkrete Nutzen für das Team. Die Screenshots stammen aus realen Think4Ever-Projekten; klicken Sie auf ein Bild zum Vergrößern.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Phase 1 &middot; Verstehen &amp; definieren</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Ein Geschäftsziel in einen Umfang verwandeln, den alle abzeichnen</h3>
<p class="text-sm italic text-gray-600 mb-4">Sie haben eine Idee, ein Briefing oder ein Jira-Backlog – und einen Raum voller Menschen, von denen jeder sich etwas anderes vorstellt.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Das Ziel als Ergebnis formulieren.</strong> „Kunden können Rückerstattungen anfordern, Manager prüfen Ausnahmen, jede Entscheidung bleibt für den Kunden sichtbar.“ Hängen Sie Spezifikationen an oder importieren Sie aus Jira, falls vorhanden.</li>
<li><strong>Fragen von ThinkBrain beantworten</strong> – in der Anforderungsanalyse. Nutzen Sie <em>Let AI decide</em>, wo Sie unsicher sind, und prüfen Sie die Auswahl später.</li>
<li><strong>Die erzeugten Anforderungen prüfen</strong> – gemeinsam im Team: Ziele, Rollen, Epics, User Stories. Haken Sie ab, was nicht in den Umfang gehört, und klicken Sie auf Approve &amp; Build.</li>
<li><strong>Die Geschäftsregeln laut durchlesen</strong> – zusammen mit der Fachseite. Sie sind genau jene Entscheidungen, die am häufigsten unausgesprochen bleiben.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Was Sie erhalten</span>
Eine freigegebene, verständliche Beschreibung des Produkts, aus der jedes spätere Artefakt und jeder Agent abgeleitet wird. Unstimmigkeiten treten im Review zutage, nicht in einer Sprint-Demo.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Bildschirm zum Entwerfen einer Anwendung mit Frage zum Anwendungsziel, Textfeld für die fachliche Absicht und fertigen Lösungsentwürfen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Beim Ergebnis starten.</strong> Das Zielfeld plus 299 fertige Lösungsentwürfe als Ausgangspunkt.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Anforderungsprüfung mit Liste erzeugter User Stories samt Kontrollkästchen und der Schaltfläche Approve and Build" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Freigeben, bevor gebaut wird.</strong> Rollen, Epics und User Stories – jedes Element einzeln wählbar.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Phase 2 &middot; Entwerfen</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Das gesamte System sehen, bevor Sie für die Entwicklung zahlen</h3>
<p class="text-sm italic text-gray-600 mb-4">Die Anforderungen sind freigegeben. Nun stellt sich die Frage, ob das Design vollständig, konsistent und umsetzbar ist.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Zusammenfassung Concept Ready öffnen.</strong> Sie zählt alles Erstellte: Konzeptbausteine, Datenobjekte, Abläufe, Regeln, Integrationen und Rollen.</li>
<li><strong>Geschäftsabläufe durchgehen</strong> für die wichtigsten Nutzerpfade. Prüfen Sie, ob jede Entscheidung sowohl einen Erfolgs- als auch einen Fehlerpfad hat und jeder Schritt die richtigen Daten berührt.</li>
<li><strong>UI-Ansichten generieren</strong> – eine pro Konzeptbaustein – und auf Preview Designs klicken, um das Produkt als interaktives Mockup durchzuklicken.</li>
<li><strong>Architektur und Datenobjekte prüfen</strong> – gemeinsam mit dem Tech Lead. Korrigieren Sie alles schon hier per Chat oder Direkteingabe, solange Änderungen günstig sind.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Was Sie erhalten</span>
Eine 360-Grad-Sicht auf die Anwendung vor Entwicklungsbeginn: geschäftliche Absicht, technische Spezifikation, Look-and-feel und operative Workflows – verknüpft, sodass jede Änderung an einer Stelle in den übrigen sichtbar wird.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Dialog Concept Ready über der Konzeptkarte mit Zahlen zu Konzeptbausteinen, Datenobjekten, Abläufen, Regeln, Integrationen und Rollen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> Beim Altersvorsorgeplaner-Beispiel entstanden 75 Bauplan-Elemente aus einem Absatz Absicht.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Canvas der Geschäftsabläufe mit Prozessschritten und Verzweigungen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Geschäftsabläufe</strong> mit Entscheidungen und Daten pro Schritt.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="Tab UI Designs mit Raster der erzeugten Ansichten" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>UI-Designs,</strong> eine Ansicht pro Konzeptbaustein.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Phase 3 &middot; Bauen</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Jedem Coding-Agenten dieselbe geprüfte Spezifikation geben</h3>
<p class="text-sm italic text-gray-600 mb-4">Jetzt wird Code geschrieben – möglicherweise von mehreren Personen und mehreren Agenten gleichzeitig.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Wählen, wer baut.</strong> Think4Ever-Agenten auf der Plattform oder Claude Code, Cursor, Codex und andere MCP-Tools über Ihr eigenes Abonnement. Der Bauplan dient in beiden Fällen als maschinenlesbare Spezifikation.</li>
<li><strong>Ihren Agenten einmal verbinden</strong> über MCP &amp; Tools. Er liest anschließend Konzepte, Abläufe, Regeln, Datenobjekte und Ansichten, statt sie zu erraten.</li>
<li><strong>Nach Roadmap-Phase planen.</strong> Markieren Sie nur die jetzt zu bauenden Phasen, klicken Sie auf Draft plan und prüfen Sie Seiten, APIs, Daten, Agenten und Zielansicht jedes Schritts vor Confirm and run.</li>
<li><strong>Ansicht für Ansicht bauen</strong> entlang der geplanten UI. Teams, die UI-Design überspringen, überlassen es dem Coding-Tool, Ansichten zu erfinden – und das merkt man.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Was Sie erhalten</span>
Agenten setzen ein spezifiziertes System um, statt eines zu erraten. In einer Claude-Code-Sitzung zog sich der Agent ein 23-Entitäten-ERD und benannte Regeln aus Think4Ever und programmierte strikt dagegen – ohne jedes Neuerklären.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Dialog Review plan mit Build-Schritten samt Seiten, APIs und Agenten" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Plan prüfen.</strong> Jeder Schritt nennt, was er baut und welcher Agent ihn ausführt. Nichts läuft ohne Ihre Bestätigung.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Auswahldialog zur Bauweise mit Claude Code, Cursor, Codex und Think4Ever Agents" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Ihr Agent, unser Bauplan.</strong> Externe Tools verbrauchen keine Think4Ever-Credits.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Think MCP Server in Verbindung mit Claude Code, Codex, Cursor, VS Code, Gemini CLI und Devin" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> stellt den Bauplan jedem MCP-Client bereit.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Phase 4 &middot; Testen &amp; prüfen</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Gegen das Freigegebene testen, nicht gegen das Programmierte</h3>
<p class="text-sm italic text-gray-600 mb-4">Die App läuft. Eine laufende App ist das Build-Ergebnis, noch kein Nachweis dafür, dass jede Anforderung erfüllt ist.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Abläufe in Testszenarien umwandeln.</strong> Auslöser, Akteure, Schritte und Fehlerpfade jedes Ablaufs bilden ein fertiges Testgerüst.</li>
<li><strong>Den Verstoßpfad jeder Regel testen.</strong> Regeln benennen exakt, was beim Regelbruch passieren muss (Ablehnung mit 400, erneute Authentifizierung, Neuformatierung) – das erwartete Ergebnis steht also bereits fest.</li>
<li><strong>Zugriffe anhand von Roles &amp; permissions prüfen,</strong> eine Rolle nach der anderen.</li>
<li><strong>Gebaute Ansichten mit den UI-Designs vergleichen</strong> und Abweichungen samt verknüpftem Bauplan-Kontext als Aufgaben erfassen.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Was Sie erhalten</span>
Eine lückenlose Nachverfolgbarkeit von der freigegebenen Regel bis zum Testergebnis. Ein eigenes Beispiel von Think4Ever: Ein mit 24 Stunden freigegebenes Rückerstattungsfenster, das mit 48 Stunden implementiert wurde, fällt vor dem Release auf – nicht erst nach einer Kundenbeschwerde.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Liste der Geschäftsregeln mit Regeltyp, Schweregrad, Phase, Ausdruck, verknüpften Objekten und Abläufen sowie Verhalten bei Verstoß" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Geschäftsregeln, Petstore.</strong> „Username is the unique business key“: Ausdruck <code>!exists(user, user.username)</code>, verknüpft mit Registrierung und Profil, Ablehnung mit 400 bei Verstoß.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Detailansicht eines Geschäftsablaufs mit Auslöser, Akteuren und nummerierten Schritten" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Ablaufdetail.</strong> Pet Search &amp; Discovery: Status validieren, abfragen, Liste oder 400 zurückgeben. Das ist ein fertiger Testfall.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Phase 5 &middot; Release &amp; Härtung</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Go/No-Go anhand belastbarer Nachweise entscheiden</h3>
<p class="text-sm italic text-gray-600 mb-4">Jemand muss abzeichnen. Heute ist das oft eine Bauchentscheidung zu Code, den niemand vollständig geprüft hat.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Production Hardening ausführen.</strong> Ein Prüfer-Agent pro Säule liest Konzept, Dateibaum und Code und bewertet 39 Prüfungen.</li>
<li><strong>Zuerst die Zusammenfassung lesen.</strong> Sie benennt die dringendste Korrektur in klarer Sprache noch vor der Checkliste.</li>
<li><strong>Auf Fix findings klicken,</strong> um fehlgeschlagene Prüfungen über MCP an Think4Ever-Agenten oder Ihren eigenen Agenten zu übergeben, und anschließend erneut prüfen.</li>
<li><strong>Die Anforderungsdokumente neu erzeugen,</strong> damit die an Sponsor, Kunde oder Prüfer übergebenen Spezifikationen dem Release entsprechen.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Was Sie erhalten</span>
Einen Readiness Score, eine Note und eine exportierbare Befundliste zur Aufbewahrung – statt einer vagen Zusicherung im Meeting.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Bericht zur Produktionsreife für Natter mit Score 57, Note D, 2 Fehlern, 15 Warnungen, 5 bestandenen Prüfungen und Sicherheits-Checkliste" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Natter-Reifebericht.</strong> 86 Dateien in unter sechs Minuten geprüft: Score 57, Note D. Der wichtigste Befund, SEC-03, ist fehlende serverseitige Autorisierung: Jeder verbundene Nutzer konnte jeden anderen nachahmen.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Seite Requirements Documents mit Karten für Concept Summary, Functional Specification, Technical Specification und Database Design" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Anforderungsdokumente</strong>, jeweils mit Open und Rebuild, neu erzeugt aus dem aktuellen Bauplan.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Phase 6 &middot; Betreiben &amp; ändern</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Ein bestehendes System ändern, ohne es zu beschädigen</h3>
<p class="text-sm italic text-gray-600 mb-4">Die App ist live oder wurde übernommen, und die ursprünglichen Autoren sind vielleicht längst nicht mehr da. Jede Änderung birgt Risiken.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Den Code kartieren.</strong> Wählen Sie Analyze existing code und verweisen Sie auf Repository und Branch. Das Quell-Repository wird nicht verändert.</li>
<li><strong>Mit Zusammenfassungen einarbeiten.</strong> Neue Teammitglieder lesen zuerst die Ansichts-Zusammenfassungen und Geschäftsabläufe, danach die Architektur. Das geht deutlich schneller, als Code zu lesen.</li>
<li><strong>Die Änderung im Bauplan planen.</strong> Bearbeiten Sie Baustein, Elemente, Verknüpfungen oder Phase und prüfen Sie anschließend, welche Abläufe, Regeln und Objekte berührt werden.</li>
<li><strong>Nach externen Änderungen neu scannen.</strong> Wurde Code außerhalb von Think4Ever geändert, bringt ein frischer Scan den Bauplan wieder auf Gleichstand.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Was Sie erhalten</span>
Zurückgewonnene Dokumentation für Systeme ohne Doku, schnelleres Onboarding und Änderungen mit Auswirkungsprüfung vor dem Einspielen.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="Ansicht und Bausteinarchitektur des OpenAPI Petstore gruppiert in Module mit der Customer Journey" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore, aus Code kartiert.</strong> Vier Module und die Customer Journey: autorisieren, stöbern, Haustier ansehen, Bestellung aufgeben und verwalten.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Technische Architektur der Anwendung mit Komponenten nach Schichten gruppiert" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Technische Architektur</strong> nach Schichten, jeder Baustein mit seinen Dateien verknüpft.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Dialog Edit Block mit Phase, Elementen und Verknüpfungen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Baustein bearbeiten</strong>: Phase, Elemente und Verknüpfungen.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Derselbe Bauplan, ein anderer erster Klick</h2>

<p>Die Rollen orientieren sich am Value-and-Differentiation-Konzept des Projekts. Jede Karte nennt die eigentliche Frage der Rolle, welche Artefakte sie zuerst öffnet, eine kurze Routine und was sie anschließend sicher behaupten kann.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Unternehmensführung &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">„Behalten wir Kontrolle und Ertrag bei allem, was wir für KI-Entwicklung ausgeben?“</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Öffnet zuerst:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Bericht zur Produktionsreife</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Anforderungsdokumente</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Roadmap-Phasen</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Readiness Score und Note jedes Release-Kandidaten prüfen.</li>
<li>Die Concept Summary der geförderten Programme lesen.</li>
<li>Roadmap-Phasen vor der Budgetfreigabe einfordern, nicht danach.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Ergebnis:</strong> Eine gesteuerte Quelle über Teams, Dienstleister und Agenten hinweg; Wissen, das im Unternehmen bleibt; sofort vorzeigbare Nachweise für Prüfer oder Kunden.</p>
<p class="text-xs italic text-gray-500 mt-2">„KI-Entwicklung skalieren, ohne die Kontrolle über das Gebaute zu verlieren.“</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Fachbereichsleiter &middot; Product Owner, BA, Delivery Manager</div>
<p class="italic text-sm text-gray-600 mb-4">„Entspricht das Ausgelieferte tatsächlich dem, was wir freigegeben haben?“</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Öffnet zuerst:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Anforderungen</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Geschäftsabläufe</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Geschäftsregeln</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI-Designs</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Anforderungen freigeben und abwählen, was nicht in den Umfang fällt.</li>
<li>Die Hauptabläufe durchgehen und gemeinsam mit Stakeholdern durch die UI-Vorschau klicken.</li>
<li>Schweregrad und Verstoßverhalten jeder Regel prüfen und dann den Build-Plan phasenweise freigeben.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Ergebnis:</strong> Was ausgeliefert wird, entspricht der Freigabe – mit weniger späten Überraschungen und nachvollziehbarer Verbindung von der Regel zum Code.</p>
<p class="text-xs italic text-gray-500 mt-2">„Absicht freigeben. Sicher wissen, was gebaut wurde.“</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Architekt &middot; Tech Lead</div>
<p class="italic text-sm text-gray-600 mb-4">„Wie halte ich das Design intakt, wenn zehn Agenten gleichzeitig Code schreiben?“</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Öffnet zuerst:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Technische Architektur</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Datenobjekte</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Integrationskarten</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Konzeptkarte</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Architektur nach Schichten und das ERD vor Baubeginn prüfen.</li>
<li>Die Agenten des Teams über MCP verbinden, damit alle dieselben Verträge lesen.</li>
<li>Auswirkungen im Bauplan vor jeder Änderungsfreigabe prüfen; vor jedem Release Härtung ausführen.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Ergebnis:</strong> Architektur, die durchgesetzt statt nur dokumentiert wird, sowie sicheres Refactoring und Modernisieren von Bestandssystemen.</p>
<p class="text-xs italic text-gray-500 mt-2">„Ihre Architektur, über jeden Agenten hinweg durchgesetzt.“</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Entwickler</div>
<p class="italic text-sm text-gray-600 mb-4">„Warum erkläre ich dieses Produkt eigentlich jedem Agenten aufs Neue?“</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Öffnet zuerst:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Konzeptkarte &amp; Zusammenfassungen</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Datenobjekte</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Geschäftsregeln</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI-Designs</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Claude Code, Cursor oder Codex einmalig mit dem Projekt verbinden.</li>
<li>Den Agenten bitten, Konzept, Schema und Regeln vor dem Programmieren abzurufen.</li>
<li>Bei übernommenen Repositories zuerst Baustein-Zusammenfassungen und Abläufe lesen.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Ergebnis:</strong> Weniger Nach-Prompting und Nacharbeit, Agenten, die keine Schemas mehr erfinden, und schneller Einstieg in fremden Code ohne zeilenweises Lesen.</p>
<p class="text-xs italic text-gray-500 mt-2">„Schluss damit, jedem Agenten das Produkt neu zu erklären.“</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Sicherheit &middot; Risiko &amp; Compliance</div>
<p class="italic text-sm text-gray-600 mb-4">„Was sollte das System eigentlich tun, und kann ich belegen, dass es das tut?“</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Öffnet zuerst:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Geschäftsabläufe</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Geschäftsregeln</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Rollen &amp; Berechtigungen</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Reifebericht</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Testfälle aus Fehlerpfaden von Abläufen und Regelverstößen ableiten.</li>
<li>Zugriffe Rolle für Rolle gegen die Berechtigungsmatrix testen.</li>
<li>DFDs, Sicherheitsdiagramme und den Härtungsbericht als Prüfnachweis verwenden.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Ergebnis:</strong> Dokumentation, Datenflüsse und verknüpfte Regeln für fremden Code sowie nach Schweregrad geordnete Befunde.</p>
<p class="text-xs italic text-gray-500 mt-2">„Das System prüfen, nicht nur den Diff.“</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Beratungs- &amp; Umsetzungspartner</div>
<p class="italic text-sm text-gray-600 mb-4">„Wie liefere ich ein gesteuertes Ergebnis ab und übergebe es sauber?“</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Öffnet zuerst:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Funktionale Architektur</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Anforderungsdokumente</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Build-Plan</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Das Bestandssystem des Kunden in der ersten Woche kartieren.</li>
<li>Umfang und Phasen direkt am Bauplan abstimmen statt auf Folien.</li>
<li>Den Bauplan samt neu erzeugten Spezifikationen gemeinsam mit dem Code übergeben.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Ergebnis:</strong> Eine wiederholbare Liefermethode als klares Leistungsversprechen – inklusive sauberem Wissenstransfer zum Kunden.</p>
<p class="text-xs italic text-gray-500 mt-2">„Verstehen, kodifizieren, bauen, steuern.“</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Drei Projekte von Anfang bis Ende</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Aus Absicht</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">KI-Altersvorsorgeplaner</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Ein Absatz: eine persönliche Altersvorsorge-App, die wie ein professioneller Investmentbanker berät. Nach vollständiger Analyse und einer Freigabe erzeugte ThinkBrain den folgenden Bauplan.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">Bausteine</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">Datenobjekte</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">Abläufe</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">Regeln</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">Integrationen</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">Rollen</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 Ansichten, von Login bis Szenario-Modellierung und Admin-Konsole über drei Roadmap-Phasen. Agenten schlossen einen 22-Schritte-Plan bis zum Launch ab.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">Aus bestehendem Code</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Eine öffentliche Spring-Boot-API für Haustiere, Bestellungen und Nutzer, importiert aus GitHub (26 Dateien). Niemand hatte ein Designdokument geschrieben; Think4Ever stellte eines wieder her.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">Ansichten</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">Abläufe</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">Regeln</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">Objekte</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">Rollen</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">Module</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Regeln wie „Benutzername ist eindeutig“ und „Sitzungstoken läuft nach 1h ab“ wurden direkt in verständlicher Sprache zur Bestätigung zurückgewonnen.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Produktionshärtung</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Messaging-App Natter</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Ein React-Messaging-Frontend, gebaut mit Lovable. Es wirkte fertig. Die Reifeprüfung zeigte etwas anderes.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">Reife</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">Note</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">Dateien</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">fehlerhaft</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">Warnungen</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">bestanden</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Die Identität kam vollständig vom Client, sodass jeder jede Person nachahmen konnte. Direkt über Fix findings an einen Agenten übergeben.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Projektstrukturkarte füllt sich während der Codeanalyse nach Domänen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Strukturkarte</strong>, füllt sich während der Analyse von Petstore nach Domänen.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Verständliche Zusammenfassung einer Ansicht: wo sie hingehört und wer sie nutzt" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Baustein-Zusammenfassung</strong>: was hier möglich ist, wer sie nutzt, wichtige Hinweise.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Datenobjekte Pet, User, Order, Category und Tag mit Beziehungen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Datenobjekte</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Galerie der technischen Diagramme mit Stack-, Sicherheits-, Infrastruktur-, ERD-, DFD- und weiteren Diagrammkarten" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Galerie technischer Diagramme</strong> (Dev-Modus).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Was sich ändert, wenn Design-Artefakte lebendig sind</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Phase</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Ohne lebendigen Bauplan</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Mit den Artefakten von Think4Ever</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Kick-off</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Anforderungen in Folien und Tickets, von jedem Team anders interpretiert</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Freigegebene Ziele, Rollen, Epics und Stories, aus denen jedes weitere Artefakt abgeleitet wird</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Design-Review</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Einmal gezeichnetes Diagramm, bis zum nächsten Sprint veraltet</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Konzept, Abläufe, Daten und Ansichten gemeinsam erzeugt und vernetzt gehalten</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Agenten-Sitzung</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Der Beginn jeder Sitzung geht für erneutes Erklären von Datenmodell und Regeln drauf</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Der Agent zieht Schema, Regeln und Ansichten über MCP und baut dagegen</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Testen</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Testfälle nachträglich aus dem geschriebenen Code abgeleitet</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Testfälle direkt aus freigegebenen Abläufen und Verstoßpfaden der Regeln entnommen</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Release</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Go/No-Go aus Bauchgefühl</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Readiness Score, Note und priorisierte Befunde, samt Übergabe der Korrekturen an Agenten</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Änderung &amp; Onboarding</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Code lesen und fragen, wer noch im Team ist</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Zusammenfassungen und Abläufe lesen, Auswirkung im Bauplan prüfen, für Gleichstand neu scannen</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Quellen und Hinweise</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Artefaktbeschreibungen:</strong> think4ever.com-Dokumentation (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Neues Projekt erstellen</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Designer-Einführung</a>), Think4Ever-Benutzerhandbuch v1.1 sowie die Anleitungen <a href="/de/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Eine Anwendung aus der Produktabsicht entwickeln</a>, <a href="/de/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Bestehenden Code in einen lebendigen Bauplan verwandeln</a> und <a href="/de/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">In Think entwerfen, in Claude programmieren</a>.</li>
<li><strong>Beispiele und Zahlen:</strong> Entnommen aus diesen Anleitungen, dem Whitepaper zur Produktionshärtung (Natter) sowie dem Whitepaper <em>Eine Spezifikation, jeder Agent</em> (Claude-Code-Sitzung). Das Beispiel zur 24-gegen-48-Stunden-Rückerstattung stammt von der Seite „So funktioniert es“ auf think4ever.com.</li>
<li><strong>Rollen, Ergebnisse und Kernaussagen:</strong> Basieren auf dem Value-and-Differentiation-Konzept des Projekts. Die Rollenroutinen und die Phasen-Matrix sind Empfehlungen für diesen Leitfaden, kein automatisches Produktverhalten.</li>
<li><strong>Screenshots:</strong> Die Screenshots zu technischen Diagrammen und Anforderungsdokumenten stammen aus dem Benutzerhandbuch und zeigen die frühere Dev-Mode-Oberfläche.</li>
</ul>
</section>

</div>