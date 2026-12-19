---
title: 'Anleitung: Vibe-gecodete Anwendungen produktionsreif machen'
date: '2026-10-15'
seoTitle: "Vibe-gecodete App produktionsreif machen (Checkliste)"
description: 'Prüfen Sie KI-entwickelte Apps auf Sicherheit, Konfiguration, Zuverlässigkeit, Daten und Deployment – und schließen Sie Lücken vor dem Launch.'
category: 'Entwicklung'
readTime: '6 Min. Lesezeit'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">Sie kennen das Warum schon? Direkt zur Schritt-für-Schritt-Anleitung &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">Warum vibe-gecodete Apps nicht enterprise-reif sind</h2>

<p>KI-App-Builder wie Lovable und Emergent verwandeln eine Idee in wenigen Stunden in eine funktionierende App. Dieses Tempo entsteht, indem zunächst nur der <strong>Standardpfad</strong> (Happy Path) gebaut wird: der Ablauf, bei dem jeder Nutzer kooperiert, jeder Dienst antwortet und die Last gering bleibt. Enterprise-Anwendungen müssen dagegen Missbrauch, ausgefallene Abhängigkeiten und Lastspitzen verkraften – und für die Entwickler wartbar bleiben, die sie übernehmen.</p>

<p class="mt-4">Um schnell eine funktionierende Demo auf die Beine zu stellen, nehmen vibe-gecodete Apps häufig Abkürzungen, die in kein Enterprise-System gehören:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Das Frontend spricht direkt mit der Datenbank.</strong> Der Browser liest und schreibt Daten unmittelbar, nur durch Row-Level-Regeln der Datenbank geschützt. Es fehlt eine Serverseite, um Geschäftslogik durchzusetzen, Berechtigungen zu prüfen oder Eingaben zu validieren.</li>
<li><strong>Vertrauen liegt im Browser.</strong> Identität, Rollen oder Preise kommen vom Client – ein Nutzer kann sie also manipulieren.</li>
<li><strong>Secrets und Einstellungen sind hartcodiert.</strong> API-Schlüssel stehen im Code, und die Konfiguration ist nicht nach Umgebungen getrennt.</li>
<li><strong>Fehler werden nicht abgefangen.</strong> Keine Retries, Fallbacks oder verständlichen Fehlermeldungen – stattdessen gelangen Stack-Traces an Nutzer.</li>
<li><strong>Niemand sieht, was passiert.</strong> Keine strukturierten Logs, kein Fehler-Tracking und keine Metriken.</li>
<li><strong>Gebaut für einen einzigen Nutzer.</strong> In-Memory-Zustand bricht zusammen, sobald die App auf mehr als einem Server läuft, und Listen sind nicht paginiert.</li>
<li><strong>Kein Pfad in die Produktion.</strong> Keine versionierten Datenbank-Migrationen, keine CI-Pipeline, keine Backups, keine Tests und kein Runbook.</li>
</ul>

<p class="mt-4">Die eigenen Vorab-Scans der Builder helfen, prüfen jedoch nur die Sicherheitseinstellungen einer einzelnen Plattform. Sie decken die breiteren Enterprise-Anforderungen nicht ab: Konfiguration, Zuverlässigkeit, Daten, Observability, Performance, Deployment, Testing und Datenschutz.</p>

<p class="mt-4"><strong>Think4Ever Production Hardening</strong> schließt genau diese Lücke. Es prüft jede Codebasis – ob aus Lovable, Emergent, von einem Coding-Agenten oder einem klassischen Team – anhand einer Checkliste für Produktionsreife. Sie erhalten einen Score, belegte Nachweise zu jedem Befund sowie Korrekturen, die Sie freigeben, bevor sich irgendetwas ändert.</p>

<p class="mt-4">Weiterführende Lektüre: <a href="/de/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">Vom Prototyp in die Produktion</a> und die <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">Dokumentation zu Production Hardening</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Was Production Hardening prüft</h2>

<p>Die Prüfung deckt neun Säulen ab. Jede besitzt einen eigenen Prüfer-Agenten und einen festen Satz an Prüfungen.</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Säule</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Prüfungen</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Typische Lücken in vibe-gecodeten Apps</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Security</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">Zu freizügige Row-Level Security, fehlende serverseitige Autorisierung, schwache Sessions, offengelegte Secrets, fehlendes Rate-Limiting oder Security-Header</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Data &amp; Database</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Keine versionierten Migrationen, unbegrenzte Verbindungen, fehlende Constraints und Indizes, keine Backups</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Observability</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Kein strukturiertes Logging, keine Korrelations-IDs, kein Fehler-Tracking und keine Metriken</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Reliability &amp; Error Handling</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Unbehandelte Ausnahmen, durchgesickerte Stack-Traces, kein Fallback bei Ausfall einer Abhängigkeit</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Performance &amp; Scalability</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">In-Memory-Zustand, der über Instanzen bricht, nicht paginierte Listen, N+1-Abfragen, langsame Aufgaben im Request</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Build, Deploy &amp; Operations</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Unfixierte Runtimes, keine CI-Pipeline, Container als Root mit eincompilierten Secrets, kein Runbook</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Configuration &amp; Environment</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Hartcodierte Parameter, unvalidierte Umgebungsvariablen, Konfigurationsdrift</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Testing &amp; Quality</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Kaum oder gar keine automatisierte Testabdeckung</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Privacy &amp; Compliance</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">Personenbezogene Daten nicht minimiert oder verschlüsselt, kein Löschpfad, kein Audit-Trail für sensible Aktionen</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Jede Säule verfügt über eine eigene Checkliste mit ID, Anforderung und Standard-Schweregrad. Die Sicherheits-Säule ist die umfangreichste:</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="Checkliste der Säule Security (SEC-01 bis SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Die Checklisten aller neun Säulen finden Sie auf dem Tab <strong>Full checklist</strong>.</p>

<p class="mt-4">Jede Prüfung erhält eines von vier Ergebnissen, zusammen mit Begründung sowie den zugrunde liegenden Dateien und Zeilenbereichen:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed:</strong> die Anforderung ist erfüllt.</li>
<li><strong>Warning:</strong> eine teilweise Lücke, mit Schweregrad.</li>
<li><strong>Failed:</strong> eine klare Lücke, mit Schweregrad.</li>
<li><strong>Not applicable:</strong> die Prüfung trifft auf Ihren Stack nicht zu – etwa Row-Level Security ohne vom Client erreichbare Datenbank.</li>
</ul>

<p class="mt-6">Der <strong>Production Readiness Score</strong> ist der Anteil bestandener Prüfungen an allen anwendbaren Prüfungen (Warnungen zählen halb), bewertet von A bis E:</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">Der Schweregrad verändert den Score nicht. Er legt die Reihenfolge fest, in der Sie Probleme beheben sollten.</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="Bewertungsskala für Produktionsreife (A bis E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>Beispiel aus dem Blog:</strong> Eine mit Lovable gebaute React-Messaging-App namens <strong>Natter</strong> (86 Dateien) wurde in unter sechs Minuten geprüft und erhielt <strong>57 Punkte, Note D</strong>. Der dringendste Befund war, dass die Benutzeridentität vollständig vom Browser geliefert wurde – jeder Nutzer konnte also beliebige andere Nutzer nachahmen. Da die App keine Datenbank hatte, hätte ein auf Row-Level Security fokussierter Scan nichts gefunden.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Production-Hardening-Prüfung von Natter" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">Schritt für Schritt</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">Schritt 1: Härtungsprojekt starten</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Wählen Sie auf dem Startbildschirm von Think4Ever (<em>„What do you need to understand or change?“</em>) die Option <strong>Production hardening &rarr; Harden a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="Production hardening auf dem Startbildschirm auswählen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>Codebasis auf eine von drei Arten einbringen:</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP:</strong> ein lokales Projekt nutzen, ohne ein Versionskontrollkonto zu verbinden</li>
<li><strong>Public GitHub URL:</strong> Link zu einem öffentlichen Repository einfügen und Branch auswählen</li>
<li><strong>Connect a repository:</strong> ein GitHub-, GitLab-, Bitbucket-, Git- oder SVN-Repository mit Zugangsdaten autorisieren</li>
</ul>
<p class="mt-2">Verbinden Sie bei einer Lovable- oder Emergent-App das synchronisierte GitHub-Repository oder exportieren Sie den Code als ZIP.</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="Codebasis zur Härtung einbringen" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Schritt 2: Think4Ever das System kartieren lassen</h3>

<p>Think4Ever erkennt den Tech-Stack und erstellt das Konzept des Projekts: Geschäftsabläufe (mit Rolle, Ansicht und Daten für jeden Schritt), Rollen und Berechtigungen sowie Datenobjekte. Die Prüfungen werden gegen diese Karte bewertet, sodass die Analyse versteht, was die App tun soll – nicht nur, wie der Code aussieht. Die Prüfung startet, sobald diese Karte fertig ist.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="Konzept aus Ihrer Codebasis aufbauen" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Schritt 3: Prüfung ausführen</h3>

<p>Ein Prüfer-Agent je Säule arbeitet seine Prüfungen ab. Jeder Agent liest die Konzeptzusammenfassung, den Dateibaum sowie zentrale Dateien wie Abhängigkeits-Manifeste, das Dockerfile, CI-Konfiguration, README und Einstiegspunkte – und kann bei Bedarf weitere Quelldateien anfordern. Der Fortschritt aktualisiert sich live, und Sie können das Fenster während des Laufs schließen.</p>

<p class="mt-4">Die Prüfung ist ein <strong>statisches Lesen des Quellcodes</strong>. Sie baut, startet oder testet Ihre App nicht aktiv. Werte in <code>.env</code>-Dateien bleiben vor den Prüfern verborgen; diese sehen lediglich die Variablennamen.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="Codebasis auf Produktionsreife prüfen" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Schritt 4: Bericht lesen</h3>

<p>Der Berichtskopf zeigt Score und Note, die Anzahl der Prüfungen je Status, eine verständliche Zusammenfassung der dringendsten Probleme, den erkannten Stack, die Zahl der gescannten Dateien sowie das verwendete Modell. Nutzen Sie <strong>Report Filters</strong>, um fehlgeschlagene, gewarnte, bestandene oder nicht anwendbare Prüfungen zu filtern. Jedes Ergebnis nennt exakt die Dateien und Zeilen, auf denen es basiert.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="Production Readiness Score und Zusammenfassung der Befunde" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Über <strong>PDF</strong> exportieren Sie den Bericht für Ihr Team oder für Prüfer. Vergangene Läufe bleiben im Prüfverlauf erhalten.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="Vollständiger Prüfbericht und Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Schritt 5: Befunde beheben</h3>

<p>Klicken Sie auf <strong>Fix findings</strong>, um jede fehlgeschlagene Prüfung plus Warnungen mit kritischem oder hohem Schweregrad zu beheben (bis zu 12 auf einmal), oder auf <strong>Fix this check</strong> für einen einzelnen Befund. Wählen Sie dann, wer die Änderungen ausführt:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Auf Fix findings klicken" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="Auswählen, wie Befunde behoben werden sollen" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Think4Ever Developer Agent</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Ihr eigener Coding-Agent</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Ablauf</td>
<td class="p-3 border border-gray-200">Läuft im DEV-Modus innerhalb von Think4Ever</td>
<td class="p-3 border border-gray-200">Behebungsauftrag in Claude Code, Cursor oder Codex einfügen</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Kontrolle</td>
<td class="p-3 border border-gray-200">Zeigt einen Plan mit jeder Datei, die angelegt, geändert oder gelöscht wird, samt den behobenen Prüfungen. Nichts ändert sich vor einem Klick auf <strong>Confirm &amp; Apply</strong></td>
<td class="p-3 border border-gray-200">Ihr Tool bearbeitet Ihre lokale Kopie nach seinen eigenen Freigaberegeln</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Kosten</td>
<td class="p-3 border border-gray-200">Verbraucht Think4Ever-Credits</td>
<td class="p-3 border border-gray-200">Nutzt Ihr eigenes Abonnement, keine Think4Ever-Credits</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Ergebnis sichern</td>
<td class="p-3 border border-gray-200">Schreibt direkt in die Workspace-Dateien. Über <strong>Version Control</strong> committen und pushen</td>
<td class="p-3 border border-gray-200">Korrigierten Code vor einem erneuten Prüflauf wieder in Think4Ever importieren</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="Geplante Änderungen prüfen und mit Confirm & Apply bestätigen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Der Behebungsauftrag für externe Tools enthält die Befunde, Belege, Empfehlungen sowie die Think-MCP-Aufrufe zum Abrufen der vollständigen Ergebnisse und Bewertungsregeln.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Schritt 6: Vor jedem Release erneut prüfen</h3>

<p>Klicken Sie nach jeder Korrekturrunde und vor jedem Release auf <strong>Run again</strong>. Der neue Lauf überprüft Ihre Korrekturen und deckt Regressionen auf – etwa ein versehentlich wieder eingechecktes Secret oder eine entfernte Autorisierungsprüfung. Sie können Läufe auch über die REST-API (<code>POST /v1/projects/{id}/hardening/run</code>) oder über MCP starten, beispielsweise aus einer CI-Pipeline.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Empfohlener Weg in die Produktion</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>Führen Sie den eigenen Sicherheitsscan Ihres Builders aus, zum Beispiel die Vorab-Prüfungen von Lovable.</li>
<li>Härten Sie die App mit Think4Ever über alle neun Säulen hinweg.</li>
<li>Wiederholen Sie die Think4Ever-Prüfung vor jedem Release.</li>
<li>Führen Sie vor größeren Releases einen Penetrationstest durch.</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">FAQ</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ersetzt das den eingebauten Scan meines Builders?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nein. Nutzen Sie ihn weiter. Production Hardening deckt alle neun Säulen ab – nicht nur Sicherheit – und funktioniert mit Code jeder Herkunft.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ist der Bericht eine SOC-2-Zertifizierung?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nein. Er liefert den Nachweis darüber, was geprüft und gefunden wurde – hilfreich für SOC-2- und DSGVO-Prüfungen –, ersetzt aber kein Testat unabhängiger Wirtschaftsprüfer.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ersetzt es einen Penetrationstest?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nein. Es liest den Quellcode, ohne die App auszuführen. Führen Sie vor größeren Releases einen Penetrationstest durch.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Was passiert mit meinem Code?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Die Prüfung liest ausschließlich die in Ihren Think4Ever-Workspace importierte Kopie. Sie verbindet sich niemals mit Ihrem Computer oder Ihrem Original-Repository. Prüfer sehen eine Zusammenfassung, den Dateibaum und eine begrenzte Auswahl an Dateien, wobei Werte aus <code>.env</code> verborgen bleiben. Dateien über 400 KB werden nie gelesen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Muss ich alles innerhalb von Think4Ever beheben?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nein. Sie können die Befunde an Claude Code, Cursor oder Codex übergeben und in Ihrer eigenen Umgebung beheben, ohne Think4Ever-Credits zu verbrauchen. Siehe <a href="/de/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Anleitung: In Think entwerfen, in Claude programmieren</a> zum Verbinden Ihres Tools.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Steigt der Score, nachdem ich Probleme behoben habe?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Starten Sie die Prüfung erneut. Jeder Lauf wird mit eigenem Score und Einzelbewertungen gespeichert, sodass Sie Fortschritte verfolgen und Regressionen erkennen können.</p>
</div>
</details>
</div>
</section>

</div>