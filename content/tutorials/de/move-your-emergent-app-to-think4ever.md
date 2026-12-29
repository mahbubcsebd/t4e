---
title: 'Holen Sie Ihre Emergent-App zu Think4Ever und erhalten Sie einen Production-Hardening-Bericht'
seoTitle: 'Von Emergent zu Think4Ever: Production Hardening'
date: '2026-12-17'
description: 'Exportieren Sie Ihren Emergent-Code, importieren Sie ihn in Think4Ever und erhalten Sie einen Production-Hardening-Bericht mit Score, Belegen und Korrekturen.'
author: 'Sunil'
category: 'Migration'
readTime: '6 Min. Lesezeit'
hideThumbnail: true
---

<section>
<p class="mt-4">Exportieren Sie Ihren Code einmal, importieren Sie ihn einmal und lassen Sie neun Prüfagenten ihn kontrollieren. Sie erhalten einen Readiness-Score, ein Urteil zu jeder Prüfung und die Dateien hinter jedem Befund.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="Zusammenfassung der Produktionsreife aus einem Beispielbericht: Score 33, Note E, mit 14 nicht bestandenen, 20 Warnungen, 2 bestandenen und 3 nicht zutreffenden Prüfungen" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bevor Sie beginnen</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ein Emergent-Projekt in einem kostenpflichtigen Tarif. Im kostenlosen Tarif zeigt Emergent die Dateien an, gibt sie aber nicht heraus.</li>
<li>Ein GitHub-Konto</li>
<li>Ein Think4Ever-Konto. <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Registrieren Sie sich auf think4ever.com</a>. Der kostenlose Tarif Think Free hat keine Plattformgebühr und enthält 500 Credits und ein Projekt, genutzt mit Ihrem eigenen KI-Schlüssel.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Was übertragen wird</h2>

<p class="mt-4">Nur Ihr Code: der React-Webteil und der Python-Server. Für den Bericht müssen Sie keine MongoDB-Datenbank einrichten.</p>
<p class="mt-4">Datensätze, hochgeladene Dateien, der KI-Schlüssel und die Anmeldeseite von Emergent bleiben bei Emergent.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 1: Den Code aus Emergent holen</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Öffnen Sie in Emergent Ihr Projekt.</li>
<li>Klicken Sie unten links im Nachrichtenfeld auf <strong>+</strong> und wählen Sie <strong>Save to GitHub</strong>.</li>
<li>Erlauben Sie Emergent den Zugriff auf Ihr GitHub-Konto, wählen oder erstellen Sie ein Repository und klicken Sie auf <strong>Save</strong>. Notieren Sie den Branch, falls danach gefragt wird.</li>
<li>Öffnen Sie das Repository auf GitHub. Ist es <strong>öffentlich</strong>, kopieren Sie die Adresse. Ist es <strong>privat</strong>, wählen Sie <strong>Code → Download ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Das Plus-Menü im Nachrichtenfeld von Emergent mit markiertem Save to GitHub" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub finden Sie im +-Menü des Nachrichtenfelds.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 2: Den Code in Think4Ever importieren</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Erstellen Sie in Think4Ever ein neues Projekt. Suchen Sie auf dem ersten Bildschirm <strong>Production hardening</strong> und wählen Sie <strong>Harden a project</strong>.</li>
<li>Wählen Sie, woher der Code kommt:
<ul class="list-disc pl-6 mt-2 space-y-2">
<li><strong>Public GitHub URL</strong> für ein öffentliches Repository. Fügen Sie die Adresse ein und wählen Sie den Branch, in dem Sie gespeichert haben.</li>
<li><strong>Upload a ZIP</strong> für ein privates Repository. Wählen Sie das ZIP aus Schritt 1.</li>
</ul>
</li>
<li>Klicken Sie auf <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Erster Bildschirm von Think4Ever mit markierter Karte Production hardening" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Wählen Sie Production hardening, nicht Analyze existing code.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="Auswahl der zu härtenden Codebasis mit markiertem Upload a ZIP und Public GitHub URL" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Wählen Sie das ZIP oder die öffentliche GitHub-Adresse.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="Projekt als ZIP hochladen, mit gewählter Datei und markierter Schaltfläche Import" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Mit ZIP: Datei wählen, dann Import.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 3: Die Prüfung laufen lassen</h2>

<p class="mt-4">Die Prüfung startet nach dem Import von selbst. Think4Ever erfasst zuerst Ihre App: Technologie (React, Python und MongoDB), Geschäftsabläufe, Rollen, Berechtigungen und Datenobjekte.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="Meldung: Das Konzept wird aus Ihrer Codebasis aufgebaut, direkt danach startet die Production-Hardening-Prüfung" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Danach arbeiten neun Prüfagenten die Checkliste ab, einer je Bereich: Sicherheit, Konfiguration und Umgebung, Zuverlässigkeit und Fehlerbehandlung, Daten und Datenbank, Observability, Leistung und Skalierbarkeit, Build, Deployment und Betrieb, Tests und Qualität sowie Datenschutz und Compliance.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="Laufende Prüfung bei 44 Prozent, fertige Bereiche abgehakt, Ergebnisse erscheinen in der Checkliste" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Die Prüfungen erscheinen, sobald ein Bereich fertig ist. Sie können das Fenster schließen, die Prüfung läuft weiter.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Ihre .env-Werte bleiben außen vor.</strong> Die Prüfagenten sehen nur die Variablennamen. Das gesamte Repository wird nie an das Modell gesendet.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 4: Den Bericht lesen</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Beginnen Sie mit der Zusammenfassung oben. Sie zeigt Score und Note, die Anzahl der Prüfungen je Status und die dringendsten Probleme.</li>
<li>Nutzen Sie die Filter über der Checkliste. Öffnen Sie zuerst <strong>Failed</strong>, dann <strong>Warnings</strong>.</li>
<li>Öffnen Sie eine Prüfung, um den Befund, die betroffenen Dateien und Zeilen und die empfohlene Korrektur zu sehen.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="Berichts-Checkliste mit Filtern für nicht bestanden, Warnungen, bestanden und nicht zutreffend, mit den Sicherheitsprüfungen" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Die Checkliste eines Beispielberichts aus einer anderen App, mit den Filtern oben.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bedeutung der Status</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed (bestanden)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Der Code zeigt, dass die Prüfung erfüllt ist.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning (Warnung)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Teilweise erfüllt, mit einem Schweregrad.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed (nicht bestanden)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Nicht erfüllt, mit einem Schweregrad.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable (nicht zutreffend)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Passt nicht zu Ihrer App. Zählt nicht zum Score.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bedeutung der Noten</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">Note</th><th class="py-3 px-4 font-semibold text-gray-900">Score</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90 und mehr</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75 bis 89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60 bis 74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40 bis 59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">Unter 40</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">So wird der Score berechnet</h3>

<p class="mt-4">Eine bestandene Prüfung zählt eins, eine Warnung einen halben Punkt, eine nicht bestandene null. Der Score ist diese Summe als Prozentsatz aller bewerteten Prüfungen.</p>

<p class="mt-4">Der Beispielbericht hat 2 bestandene, 20 Warnungen und 14 nicht bestandene Prüfungen: (2 + 10) ÷ 36 = <strong>33</strong>. Der Schweregrad ändert den Score nicht. Nutzen Sie ihn, um die Reihenfolge der Korrekturen festzulegen.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Worauf Sie bei einer Emergent-App achten sollten</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Datenbankzugriff:</strong> Behandeln Sie Befunde zum Umgang des Codes mit der MongoDB-Verbindungszeichenfolge oder dem Passwort als dringend.</li>
<li><strong>Anmeldung:</strong> Nutzt Ihre App die Anmeldeseite von Emergent, planen Sie eine eigene. Die Sicherheitsbefunde zeigen, ob Seiten und Daten geschützt sind.</li>
<li><strong>Uploads und zeitgesteuerte Aufgaben:</strong> Befunde zu Zuverlässigkeit und Daten bedeuten hier meist, Dateispeicher zu ergänzen oder die Arbeit zu verlagern.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 5: Die Befunde beheben</h2>

<p class="mt-4">Beheben Sie einen Befund mit <strong>Fix this check</strong> in der geöffneten Prüfung. Oder klicken Sie unten im Bericht auf <strong>Fix findings</strong>, um alle nicht bestandenen Prüfungen sowie kritische und hohe Warnungen zu senden, bis zu 12 auf einmal.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="Eine geöffnete Prüfung mit Befund, Nachweis, Empfehlung und markierter Schaltfläche Fix this check" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Eine geöffnete Prüfung: Befund, Nachweis, Empfehlung und Fix this check.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="Leiste unten im Bericht mit der Zahl der behebbaren Befunde und markierter Schaltfläche Fix findings" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings sendet die wichtigsten gemeinsam.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Wählen Sie, wer korrigiert</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Think4Ever-Agenten (DEV-Modus)</th><th class="py-3 px-4 font-semibold text-gray-900">Ihr eigenes Coding-Tool über MCP</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Ihr Schritt</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Lesen Sie die geplanten Änderungen und klicken Sie auf <strong>Confirm &amp; Apply</strong> oder <strong>Reject</strong>.</td>
<td class="py-3 px-4 text-gray-800 align-top">Kopieren Sie die Korrekturanfrage in Claude Code, Cursor, Codex oder ein anderes MCP-Tool.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Wo sich der Code ändert</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">In Ihrem Think4Ever-Workspace</td>
<td class="py-3 px-4 text-gray-800 align-top">In Ihrer lokalen Kopie</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Kosten</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Think4Ever-Credits</td>
<td class="py-3 px-4 text-gray-800 align-top">Ihr eigenes Abonnement, keine Credits</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Vor der nächsten Prüfung</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Nichts zu tun</td>
<td class="py-3 px-4 text-gray-800 align-top">Importieren Sie den geänderten Code erneut, sonst bewertet die Prüfung den alten.</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="Wie möchten Sie korrigieren: Claude Code, Cursor, Codex oder Think4Ever-Agenten im DEV-Modus" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Wählen Sie Ihr Tool oder die Think4Ever-Agenten.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="Geplante Änderungen Datei für Datei, mit den Schaltflächen Reject und Confirm and Apply" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Der Plan listet jede Datei. Ohne Ihre Bestätigung ändert sich nichts.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Korrekturen erscheinen nicht von selbst in Emergent.</strong> Die Agenten committen nicht für Sie. Speichern Sie die Korrekturen per Commit und Push im Fenster <strong>Version Control</strong>. Wenn Sie weiter in Emergent entwickeln, holen Sie dort den neuesten Stand von GitHub, bevor Sie Save to GitHub erneut nutzen, damit die beiden Kopien nicht in Konflikt geraten.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 6: Erneut ausführen und Bericht exportieren</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Klicken Sie auf <strong>Run again</strong>. Die neue Prüfung zeigt, ob Ihre Korrekturen gewirkt haben.</li>
<li>Vergleichen Sie den neuen Score im Verlauf mit früheren Läufen.</li>
<li>Wiederholen Sie die Schritte 5 und 6, bis Sie mit dem Ergebnis zufrieden sind.</li>
<li>Klicken Sie auf <strong>PDF</strong>, um den Bericht zu exportieren und zu teilen.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="Oberer Teil des Berichts mit Pfeil auf Run again und markierter PDF-Schaltfläche" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again und PDF finden Sie oben rechts im Bericht.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 7: App veröffentlichen</h2>

<p class="mt-4">Ihre App ist noch nicht online. Öffnen Sie <strong>Publish App</strong> (im Dev Mode im Menü <strong>Run</strong>, im Design Mode unter <strong>MCP &amp; Tools</strong>), wählen Sie eine Adresse und klicken Sie auf <strong>Publish</strong>. Das dauert ein bis zwei Minuten, und die App läuft mit HTTPS. Nutzt Ihre App Supabase, verbinden Sie es im selben Fenster. Jedes Projekt, das Sie behalten, verbraucht 90 Credits pro Monat; Think Free enthält ein Projekt ohne Kosten.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Gut zu wissen</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Die Prüfung liest nur Code.</strong> Sie baut, startet und testet Ihre App nicht und sieht Ihre Datenbankeinstellungen nicht. Dateien über 400 KB werden nicht gelesen.</li>
<li><strong>Es ist keine SOC-2-Zertifizierung.</strong> Es ist ein Nachweis dessen, was geprüft wurde. SEC-03, SEC-09, PRIV-01 und PRIV-02 decken Kontrollen ab, die SOC-2- und DSGVO-Prüfungen betrachten.</li>
<li><strong>Sie ersetzt weder Sicherheitsscan noch Penetrationstest.</strong> Nutzen Sie diese zusätzlich zum Bericht.</li>
<li><strong>Sie lässt sich automatisieren.</strong> Rufen Sie <code>POST /v1/projects/{id}/hardening/run</code> mit einem Token mit dem Scope <code>agents:submit</code> auf. Zum Lesen der Ergebnisse ist <code>projects:read</code> nötig.</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Fragen</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Wie lange dauert eine Prüfung?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Das hängt von Ihrem Code ab. Beim Beispielbericht waren es 3 Minuten 45 Sekunden für 86 Dateien.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Wie oft sollte ich sie ausführen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nach jeder Korrekturrunde und vor jedem Release.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Geht das mit dem kostenlosen Emergent-Tarif?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nein. Save to GitHub erfordert einen kostenpflichtigen Emergent-Tarif.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Werden meine Datensätze und Uploads übertragen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nein. Nur der Code wird importiert.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ist Think4Ever mit Emergent verbunden?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nein.</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Weiterlesen</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Dokumentation zu Production Hardening</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">Co-Entwickler und Mitwirkende zu Ihrem Projekt hinzufügen</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Eine Anwendung aus einer Absicht in Think4Ever erstellen</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Ever mit anderen KI-App-Buildern vergleichen</a></li>
</ul>

</section>
