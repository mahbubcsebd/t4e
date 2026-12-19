---
title: "Anleitung: Bestehenden Code in einen lebendigen Bauplan verwandeln"
seoTitle: "Bestehenden Code in einen lebendigen Bauplan verwandeln"
date: '2026-10-10'
description: "Erfahren Sie, wie Think4Ever Ihr bestehendes Repository analysiert und vollständige Design-Artefakte erzeugt, die mit dem Code synchron bleiben."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Überblick</h2>
<p>Entwickler schreiben mit KI-Assistenten schneller Code als je zuvor – oft zulasten von Architekturkontext und Geschäftsregeln. Manuelle Code-Reviews und Tests fangen manches ab, stützen sich aber auf Designdokumente, die jemand von Hand aktuell halten muss. Think4Ever analysiert Ihr bestehendes Repository und erstellt einen <strong>lebendigen Bauplan</strong> (Living Blueprint): einen vollständigen Satz an Design-Artefakten, der mit dem Code aktuell bleibt.</p>

<p class="mt-4">Aus Ihrem Code baut Think4Ever:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Anforderungsspezifikationen</strong></li>
<li><strong>Funktionale Architektur:</strong> jede Ansicht und jeden Ablauf, Ende-zu-Ende</li>
<li><strong>Technische Anwendungsarchitektur:</strong> Frontend-UI, Backend-APIs und Datenmodell, jeder Baustein verknüpft mit seinen Dateien</li>
<li><strong>Konzeptkarte:</strong> eine Systemkarte aller Ansichten und Bausteine, mit verständlichen Zusammenfassungen</li>
<li><strong>Geschäftsabläufe</strong> und <strong>Geschäftsregeln</strong></li>
<li><strong>UI-Designs</strong> und <strong>Datenobjekte</strong></li>
<li><strong>Rollen &amp; Berechtigungen</strong> sowie Integrationskarten, API-Endpunkte, Zustands- und Lebenszyklus-Events, Jobs, Umgebungen und Konfigurationen</li>
</ul>

<p class="mt-4">Nutzen Sie ihn, um Entwickler einzuarbeiten, ein System vor einer Änderung zu prüfen oder eine bestehende App in Think4Ever zu holen, damit künftige Änderungen zum Design passen.</p>

<p class="mt-4">Dieser Leitfaden folgt dem öffentlichen Beispiel <a href="https://github.com/OpenAPITools/openapi-petstore" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAPI Petstore</a>, einer Spring-Boot-API für Haustiere, Bestellungen und Nutzer. Bestehenden Code zu analysieren ist einer von zwei Einstiegspunkten. Der andere ist das Entwerfen aus der Produktabsicht, beschrieben in <a href="/de/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Anleitung: Eine Anwendung aus der Produktabsicht entwickeln</a>. Beide führen zu demselben lebendigen Bauplan.</p>

<p class="mt-4"><strong>Zuerst ansehen:</strong> Sehen Sie den gesamten Ablauf im zweiminütigen Video <a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Code &rarr; Design</a>, ebenfalls auf der Startseite <a href="/de/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 1: Ihren Code einbringen</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Analyze existing code wählen.</strong> Wenn Sie ein Projekt starten, fragt Think4Ever: <em>„What do you need to understand or change?“</em> Wählen Sie <strong>Analyze existing code &rarr; Analyze a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-1.jpg" alt="Was möchten Sie verstehen oder verändern?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>Think4Ever auf das Repository verweisen.</strong> Dieser Leitfaden importiert über eine öffentliche GitHub-URL. Geben Sie die <strong>Repository URL</strong> ein, zum Beispiel <code>https://github.com/OpenAPITools/openapi-petstore.git</code>, sowie den <strong>Branch</strong>, zum Beispiel <code>main</code>.</li>
<li><strong>Auf Import klicken.</strong> Think4Ever lädt einen Schnappschuss des Repositorys in Ihren Projektordner herunter und beginnt mit dem Kartieren des Systems.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-2.jpg" alt="Über eine öffentliche GitHub-URL importieren" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 2: Think4Ever den Code analysieren lassen</h2>
<p>Think4Ever liest die Codebasis Datei für Datei ein und baut dabei Konzept, Geschäftsabläufe, Datenobjekte und Berechtigungen auf. Ein Balken oben zeigt den Fortschritt, zum Beispiel <strong>0/26 Dateien</strong>. Lassen Sie die Seite geöffnet: Das Konzept synchronisiert sich automatisch, sobald die Analyse abgeschlossen ist.</p>

<p class="mt-4">Währenddessen füllt sich die <strong>Project Structure Map</strong>. Zusammengehöriger Code wird in Domänen gruppiert, etwa Pet Inventory Management, Order Management und User Account Management. Jeder Befund wird in verständlicher Sprache verfasst, nach Domäne, Rolle und Technologie getaggt und mit den zugehörigen Quelldateien verknüpft.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-3.jpg" alt="Project Structure Map" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Nach Abschluss der Analyse liegt ein vollständiger Anwendungs-Bauplan für die Codebasis vor. Der nächste Schritt zeigt, wie Sie ihn erkunden.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 3: Den Bauplan erkunden</h2>
<p>Der Bauplan ist in Tabs oben im Projekt gegliedert: <strong>Requirements</strong>, <strong>Functional Architecture</strong>, <strong>Concept</strong>, <strong>Business Flows</strong>, <strong>Roles &amp; Permissions</strong>, <strong>Business Rules</strong>, <strong>UI Designs</strong> und weitere. Beim Petstore fand Think4Ever 10 Ansichten, 10 Geschäftsabläufe, 11 Geschäftsregeln, 6 Datenobjekte und 4 Rollen.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ansichten und Bausteine</h3>
<p>Der Tab <strong>Concept</strong> ist eine Systemkarte jedes Codemoduls und seiner Verknüpfungen. Beginnen Sie mit der Gesamtansicht für den Überblick und zoomen Sie dann in jeden Knoten hinein, um Details zu prüfen. Nutzen Sie ihn, um das Design als Ganzes zu verstehen, funktionale Vollständigkeit zu prüfen und Abhängigkeiten abzubilden.</p>

<p class="mt-4">Jede Ansicht und jeder Baustein zeigt seine Felder, Schaltflächen und Verknüpfungen. Der Petstore ergab vier Module: API Portal &amp; Auth, Pet Management, Store &amp; Orders sowie User Management. Ebenso wird die Customer Journey abgebildet: autorisieren, stöbern, Haustier ansehen, Bestellung aufgeben und verwalten.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-4.jpg" alt="Systemkarte im Tab Concept" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Öffnen Sie einen beliebigen Baustein, um seine <strong>Summary</strong> zu lesen: was auf der Ansicht möglich ist, wo sie in die App gehört, wer sie nutzt und wichtige Hinweise. Sie können die Zusammenfassung kopieren oder neu erstellen.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-5.jpg" alt="Summary-Modal" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Funktionale und technische Architektur</h3>
<p>Der Tab <strong>Functional Architecture</strong> kartiert das komplette Anwendungskonzept: alle Ansichten und Abläufe Ende-zu-Ende. Sie müssen keinen Code mehr lesen, um zu verstehen, was die Anwendung tut.</p>

<p class="mt-4">Die <strong>technische Anwendungsarchitektur</strong> deckt den gesamten Stack ab: Frontend-UI, Backend-APIs und Datenmodell. Komponenten sind nach Schichten gruppiert, etwa Client, Web-/API-Server, Application Services, Datenspeicher, Security &amp; Authorization sowie CI/CD &amp; Deployment. Jeder Baustein listet seine Technologien auf und verweist auf die zugehörigen Dateien, Skripte und Konfigurationsmodule. Klicken Sie auf eine Gruppe, um Runtime, Komponenten, Quelldateien und Beziehungen einzusehen.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-6.jpg" alt="Technische Architektur" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Geschäftsabläufe</h3>
<p>Der Tab <strong>Business Flows</strong> bildet jeden Prozess vom Auslöser bis zum Ergebnis ab – inklusive Erfolgs- und Fehlerpfaden sowie der Daten, die jeder Schritt berührt. Klicken Sie auf einen Ablauf, um Beschreibung, Auslöser, Akteure und nummerierte Schritte zu sehen. Zum Beispiel Pet Search &amp; Discovery: Statuswerte validieren, Repository abfragen und anschließend die Haustierliste oder einen 400-Fehler zurückgeben.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-7.jpg" alt="Business Flows" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Nutzen Sie die Abläufe, um UX-Interaktionen, Zustandswechsel und Geschäftslogik zu prüfen und zu vervollständigen, sodass das Design rund ist.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Geschäftsregeln</h3>
<p>Der Tab <strong>Business Rules</strong> listet die im Code verborgenen Regeln auf – in verständlicher Sprache und als kurzer Ausdruck. Jede Regel zeigt ihren Typ (Constraint, Validierung oder Automatisierung), ihren Schweregrad, ihre Roadmap-Phase, die berührten Objekte und Abläufe sowie das Verhalten <strong>on violation</strong>. Zum Beispiel: „Username is the unique business key“, der bei bereits vorhandenem Benutzernamen mit einem 400-Fehler abgelehnt wird.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-8.jpg" alt="Business Rules" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Wenn sich Anwendung, Fachlogik oder Compliance-Vorgaben ändern, ergänzen Sie hier neue Regeln, damit der Bauplan stets dokumentiert, warum der Code sich so verhält.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Datenobjekte</h3>
<p>Die Ansicht <strong>Data Objects</strong> zeigt Felder, Typen und Schlüssel jeder Entität sowie ihre Beziehungen – etwa ein Haustier, das zu einer Kategorie gehört, oder mehrere Bestellungen je Haustier.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-9.jpg" alt="Data Objects" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 4: Das System souverän verändern</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Design verfeinern</h3>
<p>Der Bauplan ist editierbar. Öffnen Sie im Tab <strong>Concept</strong> einen Baustein und klicken Sie auf Bearbeiten, um Folgendes anzupassen:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>seinen Namen und seine Beschreibung</li>
<li>die <strong>Roadmap-Phase</strong>, zu der er gehört, zum Beispiel Phase 2: Security &amp; Authorization</li>
<li>seine <strong>Items</strong>: Felder, Schaltflächen und Kontrollkästchen auf der Ansicht. Nutzen Sie <strong>Add New Item</strong> oder <strong>Remove</strong>.</li>
<li>seine <strong>Connections</strong> zu anderen Ansichten samt verknüpfender Aktion. Nutzen Sie <strong>Add New Connection</strong> oder <strong>Remove</strong>.</li>
</ul>

<p class="mt-4">Klicken Sie anschließend auf <strong>Save</strong>. Alternativ können Sie auch ThinkBrain im Chat um Änderungen bitten.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-10.jpg" alt="Dialog Edit Block" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Jede Änderung an der Absicht ausrichten</h3>
<p>Planen Sie Änderungen am Bauplan, bevor Sie Code anfassen. Gleichen Sie eine geplante Umsetzung mit den freigegebenen Geschäftsregeln ab und prüfen Sie über Abläufe, Datenobjekte und Architektur, was sonst noch betroffen ist.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mit den Tools bauen, die Sie bereits nutzen</h3>
<p>Der <strong>Think MCP Server</strong> stellt den geprüften Bauplan Ihren Coding-Tools über das Model Context Protocol bereit – darunter Claude Code, Codex, Cursor, VS Code, Gemini CLI, Devin und Windsurf. Ganz gleich, welches Tool oder Modell den Code schreibt, es arbeitet auf Basis desselben Designs. Die komplette Einrichtung mit Claude Code zeigt <a href="/de/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Anleitung: In Think entwerfen, in Claude programmieren</a>. Wenn stattdessen Think4Ever-Agenten die App bauen oder erweitern sollen, folgen Sie Schritt 4 von <a href="/de/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Anleitung: Eine Anwendung aus der Produktabsicht entwickeln</a>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-11.jpg" alt="Think MCP Server" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Klarheit, Kohärenz und Kontrolle</h3>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Klarheit</strong> darüber, wie das gesamte System funktioniert – für jede Rolle</li>
<li><strong>Kohärenz</strong> bei den Auswirkungen jeder Änderung, geprüft gegen freigegebene Geschäftsregeln</li>
<li><strong>Kontrolle</strong> über die Arbeit hinweg über Ihre Coding-Tools, Modelle und Umgebungen</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tipps und FAQ</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Seite während der Analyse geöffnet lassen.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Das Konzept synchronisiert sich automatisch, sobald die Analyse beendet ist.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mit den Zusammenfassungen beginnen.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Lassen Sie neue Teammitglieder beim Onboarding zuerst die Ansichts-Zusammenfassungen und Geschäftsabläufe lesen, danach die Architektur. Das geht deutlich schneller, als den Code zu lesen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Geschäftsregeln prüfen.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Die Regeln, die Think4Ever findet, sind oft genau jene Logik, die niemand aufgeschrieben hat. Gehen Sie sie mit dem Fachverantwortlichen durch und korrigieren Sie alles, was nicht zur Absicht passt.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Verändert Think4Ever mein Repository?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Beim Import wird ein Schnappschuss des Repositorys in Ihren Think4Ever-Projektordner übernommen. Das Quell-Repository selbst bleibt unverändert.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Was, wenn sich der Code später ändert?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Bitten Sie Think4Ever um einen erneuten Scan des Codes. Struktur und Konzepte werden aktualisiert, sodass der Bauplan wieder zum Code passt.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kann ich stattdessen mit einer Idee starten?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Wählen Sie <strong>Design from intent</strong>. Siehe <a href="/de/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Anleitung: Eine Anwendung aus der Produktabsicht entwickeln</a>.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">Bereit zum Ausprobieren? Erstellen Sie Ihren ersten lebendigen Bauplan kostenlos auf <a href="/de/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> und wählen Sie <strong>Analyze existing code</strong>.</p>
</section>