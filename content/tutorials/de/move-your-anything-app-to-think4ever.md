---
title: 'Anleitung: Ihre Anything-App zu Think4Ever umziehen'
seoTitle: 'Anything schließt: Ihre App zu Think4Ever umziehen'
date: '2026-12-10'
description: 'Anything (früher Create) wird eingestellt. Ziehen Sie Ihre Anything-App zu Think4Ever um: exportieren, Neon Postgres verbinden und mit HTTPS veröffentlichen.'
author: 'Sunil'
category: 'Migration'
readTime: '10 Min. Lesezeit'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Überblick</h2>

<p class="mt-4">Sie können jetzt eine App, die Sie mit Anything (anything.com) gebaut haben, zu Think4Ever mitnehmen. Es ist eine Web-App mit Seiten, eigenen Funktionen und einer Postgres-Datenbank. <strong>Sie bringen den Export Ihrer App mit, geben die Adresse einer eigenen Datenbank an und drücken auf Publish.</strong> Etwa eine Minute später ist die App unter ihrer eigenen Adresse online – samt Seiten, Funktionen und Datensätzen – und ab dann entwickeln Sie sie hier weiter.</p>
<p class="mt-4">Dieser Leitfaden folgt einem konkreten Beispiel: der Website eines Gemeinschaftsfonds mit Projekten, Spenden und Freiwilligen.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Was Sie benötigen:</strong> den Export Ihrer App aus Anything (eine ZIP-Datei) und eine eigene Postgres-Datenbank bei Neon. Ein kostenloser Tarif genügt. Anything schaltet sein Hosting am 4. Januar 2027 ab und löscht alles Nicht-Exportierte am 4. März 2027.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Was Think4Ever von selbst erledigt</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Erkennt automatisch, dass die App mit Anything erstellt wurde – unabhängig davon, wo der Export seine Dateien abgelegt hat.</li>
<li>Baut die Seiten sowie die Funktionen der App und führt sie gemeinsam unter einer Adresse aus, genau wie in Anything.</li>
<li>Prüft die Adresse Ihrer Datenbank, bevor irgendetwas gebaut wird.</li>
<li>Überträgt die Datensätze Ihrer App aus dem Datenbank-Export von Anything in Ihre Datenbank.</li>
<li>Legt bei Apps mit Benutzerkonten die Anmeldetabellen sowie das Secret zum Signieren der Anmeldung an.</li>
<li>Gibt der App eine Adresse mit HTTPS und stellt sie online.</li>
<li>Fragt die veröffentlichte App ab, ob sie gestartet ist und ob die Datenbank antwortet, und meldet Ihnen das Ergebnis.</li>
<li>Führt Datenbankänderungen, die der Agent später schreibt, bei jeder Aktualisierung der App automatisch aus.</li>
</ul>
<p class="mt-4">Registrieren Sie sich vorab auf <a href="/de/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> bei Think4Ever.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Was mitzieht und was bleibt</h2>

<p class="mt-4">Einige Teile Ihrer App ziehen mit dem Code um. Andere verbleiben in Anything, und Sie ersetzen sie durch eigene Dienste.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Teil Ihrer App</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Nach dem Umzug</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Code der App, Seiten und Funktionen</td>
<td class="py-3 px-4 text-gray-800">In Ihrem Think4Ever-Projekt. Ab sofort ändern Sie ihn hier.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Die Datenbank</td>
<td class="py-3 px-4 text-gray-800">Eine eigene Postgres-Datenbank bei Neon. Anything nutzte denselben Datenbanktyp, daher läuft die App unverändert damit.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Die Datensätze</td>
<td class="py-3 px-4 text-gray-800">Sie ziehen mit um: Die Datei <code>production.sql</code> aus dem Export wird beim ersten Publish in Ihre Datenbank eingespielt.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Konten Ihrer Nutzer</td>
<td class="py-3 px-4 text-gray-800">Sie sind ebenfalls Datensätze und ziehen mit um. Nutzer melden sich mit ihrer bisherigen E-Mail-Adresse und ihrem Passwort an.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Eingebaute Dienste von Anything (KI und weitere Integrationen)</td>
<td class="py-3 px-4 text-gray-800">Sie laufen über Anythings eigene Server und enden, sobald Anything diese abschaltet. Das Fenster nennt die von Ihrer App genutzten Dienste; der Agent hier kann sie durch eigene Dienste ersetzen.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Von Nutzern hochgeladene Dateien</td>
<td class="py-3 px-4 text-gray-800">Zuvor hochgeladene Dateien bleiben dort erreichbar, wohin ihre Links verweisen. Für neue Uploads brauchen Sie eigenen Speicherplatz; der Agent kann diesen einrichten.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Zahlungen</td>
<td class="py-3 px-4 text-gray-800">Hinterlegen Sie den Secret Key Ihres eigenen Stripe-Kontos in den Einstellungen. Trennen Sie das Stripe-Konto bei Anything erst, wenn die App hier live ist.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Die mobile App</td>
<td class="py-3 px-4 text-gray-800">Publish App stellt die Web-App online. Die mobile App wird dadurch nicht gebaut.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 1: Ihre App aus Anything herausholen</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Melden Sie sich unter <strong>anything.com/migrate</strong> an, wählen Sie <strong>Export</strong> und klicken Sie auf <strong>Continue to export</strong>.</li>
<li>Wählen Sie Ihr Projekt aus und klicken Sie auf <strong>Export selected</strong>. Anything sendet Ihnen per E-Mail einen Link zu einer ZIP-Datei mit Code, Datenbank, Assets und Secrets der App.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Wenn Sie nur den Code der App haben</strong> (<strong>Code → Download Project</strong>), sichern Sie die Datensätze separat: Öffnen Sie in Anything den Datenbank-Viewer und klicken Sie auf <strong>Export database</strong>. Die gelieferte ZIP-Datei enthält zwei Dateien; <code>production.sql</code> ist die Datei mit den Datensätzen Ihrer Live-App. Schritt 4 zeigt, wo Sie diese hinzufügen.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 2: Eine Datenbank anlegen</h2>

<p class="mt-4">Innerhalb von Anything verwaltet Anything Ihre App-Datenbank. Hier nutzt die App eine Postgres-Datenbank, die Ihnen gehört. Wenn Sie bereits eine bei Neon haben, kopieren Sie deren Connection String und springen zu Schritt 3. Andernfalls ist eine kostenlose in zwei Minuten erstellt:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Legen Sie auf <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a> ein Konto und ein Projekt an. Jede Region funktioniert; am besten wählen Sie die Region in der Nähe Ihrer Nutzer.</li>
<li>Klicken Sie auf der Projektseite auf <strong>Connect</strong>, dann auf <strong>Show password</strong> und kopieren Sie den Connection String. Er sieht etwa so aus: <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Verwenden Sie eine neue, leere Datenbank.</strong> Die Datensätze des Exports werden in eine Datenbank eingespielt, in der noch keine Tabellen der App existieren.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 3: Den Export importieren</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Klicken Sie in Think4Ever auf <strong>Create New Project</strong>. Wählen Sie auf dem ersten Bildschirm <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Der Think4Ever-Startbildschirm mit Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Wählen Sie <strong>Upload a ZIP</strong>. Liegt Ihr Code in einem GitHub-Repository, wählen Sie stattdessen <strong>Public GitHub URL</strong> oder <strong>Connect a repository</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Wählen Sie Upload a ZIP, Public GitHub URL oder Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Wählen Sie das ZIP Ihres Exports aus und klicken Sie auf <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Projekt als ZIP mit ausgewählter Export-Datei hochladen" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 4: Veröffentlichen (Publish)</h2>

<p class="mt-4">Sobald der Export geladen ist, öffnet sich das Fenster <strong>Publish App</strong> automatisch. Die erste Zeile nennt, was erkannt wurde: eine React-App mit eigenen Funktionen, gebaut mit Anything, mit einer PostgreSQL-Datenbank. Darunter zeigt das Fenster, was mitkommt und was nicht. Es fragt nur nach einer Angabe.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="Das Fenster Publish App vor Eingabe des Connection Strings" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Wählen Sie die Adresse. Ein Name ist bereits vorausgefüllt; ändern Sie ihn nach Wunsch. Die Zeile unter dem Feld zeigt sofort an, ob die Adresse frei ist.</li>
<li>Fügen Sie den Connection String aus Schritt 2 in <strong>Database connection string</strong> ein. Er wandert direkt dorthin, wo Ihre App läuft; Think4Ever speichert ihn nicht.</li>
<li>Klicken Sie auf <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="Das Fenster Publish App mit eingetragener Adresse und Connection String" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Der Connection String wird geprüft, bevor irgendetwas gebaut wird. Ist das Passwort falsch, steht noch ein Platzhalter darin oder liegt die Datenbank nicht bei Neon, meldet das Fenster dies sofort und veröffentlicht nichts.</p>
<p class="mt-4">Das Fenster zeigt jeden Schritt an. Das dauert rund eine Minute. Sie können das Fenster schließen; die Veröffentlichung läuft im Hintergrund weiter.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="Das Fenster Publish App zeigt jeden Schritt der Veröffentlichung" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Wenn Ihre ZIP-Datei nur den Code enthält</h3>

<p class="mt-4">Das Fenster meldet dann, dass keine Datensätze mit dem Projekt mitkamen. Klicken Sie auf <strong>Add the database export (.sql)</strong> und wählen Sie die Datei <code>production.sql</code> aus Schritt 1. Sie wird beim Veröffentlichen in Ihre Datenbank eingespielt.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="Das Fenster Publish App bittet um den Datenbank-Export, wenn die ZIP nur Code enthält" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 5: Ihre App ist online</h2>

<p class="mt-4">Das Fenster zeigt die Adresse an. Darunter nennt Think4Ever das Ergebnis seiner Prüfung der veröffentlichten App: Die App antwortet, und ihre Datenbank antwortet ebenfalls. Die nächste Zeile verrät, wie viele Tabellen und Datensätze übertragen wurden.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="Die App ist online und ihre Datenbank antwortet" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Antwortet die Datenbank nicht, nennt dieselbe Stelle den Grund und was Sie anpassen müssen.</p>
<p class="mt-4">Die App unter ihrer neuen Adresse, mitsamt ihren Datensätzen:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="Die veröffentlichte Website des Gemeinschaftsfonds unter ihrer neuen Adresse mit ihren Datensätzen" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 6: Die App ändern</h2>

<p class="mt-4">Klicken Sie auf die Schaltfläche <strong>Dev Mode</strong>. Rechts stehen die Dateien Ihrer App, links der Chat mit dem Developer Agent, und oben auf der Seite sehen Sie, unter welcher Adresse die App online ist.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode mit dem Chat des Developer Agents und den Dateien der App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bitten Sie in Ihren eigenen Worten um eine Änderung, genau wie in Anything. Nennen Sie die Änderung und den Wunsch, sie live zu schalten, in einer einzigen Nachricht:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Füge Projekten einen Standort hinzu: eine neue Textspalte „location“ in der Datenbank mit dem Standardwert „Riverside district“. Gib sie in den Funktionen zurück, die Projekte laden, und zeige sie auf jeder Projektkarte der Startseite unter dem Titel als „Location: ...“ an. Aktualisiere danach die Live-App.</p>
</blockquote>

<p class="mt-4">Der Agent zeigt zunächst, was er vorhat. <strong>Nichts ändert sich, bis Sie auf Confirm &amp; Apply klicken.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="Die Liste geplanter Änderungen mit Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Danach ändert er den Code und aktualisiert die Live-App. Diese Änderung erforderte eine neue Tabellenspalte in der Datenbank: Der Agent schrieb sie als kleine SQL-Datei im Projekt, und Think4Ever führte diese Datei in Ihrer Datenbank aus, bevor die neue Version online ging. Nichts muss abgetippt oder kopiert werden. In diesem Beispiel dauerte es etwas über zwei Minuten.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="Der Developer Agent meldet, dass die Änderung erledigt und live ist" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Die App unter ihrer Adresse mit der Änderung:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="Die Live-App zeigt auf jeder Projektkarte den Standort" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Wenn Sie eine Änderung anfordern, ohne das Liveschalten mitzuverlangen, ändert der Agent nur den Code. Stellen Sie sie später über <strong>Update the app</strong> online.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 7: Die App testen</h2>

<p class="mt-4">Fragen Sie direkt im selben Chat:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Teste die Live-App: Öffne die Startseite und prüfe, ob jede der drei Projektkarten „Location: Riverside district“ anzeigt. Öffne dann die Seite /admin und prüfe, ob das Dashboard die Gesamtsumme der Spenden und die jüngsten Spenden anzeigt.</p>
</blockquote>

<p class="mt-4">Der Tester-Agent öffnet Ihre veröffentlichte App in einem eigenen Browser, klickt sich wie ein Mensch hindurch und berichtet, was funktioniert und was nicht. Ein gefundenes Problem wird als Issue gespeichert, das Sie direkt an den Developer Agent übergeben können.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="Der Tester-Agent klickt durch die Live-App und meldet das Ergebnis" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Der Tester arbeitet auf der App, die online ist – veröffentlichen Sie eine Änderung also zuerst, bevor Sie sie testen lassen.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 8: Starten, stoppen und aktualisieren</h2>

<p class="mt-4">Alles befindet sich in einem einzigen Fenster: <strong>Publish App</strong>. Im Dev Mode liegt es im Menü <strong>Run</strong>, im Design Mode unter <strong>MCP &amp; Tools</strong>.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Sie möchten</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Tun Sie Folgendes</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">App starten (online stellen)</td>
<td class="py-3 px-4 text-gray-800">Auf <strong>Publish</strong> klicken</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Eine Codeänderung online stellen</td>
<td class="py-3 px-4 text-gray-800">Auf <strong>Update the app</strong> klicken oder den Agenten bitten: „update the live app“</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">App stoppen</td>
<td class="py-3 px-4 text-gray-800">Auf <strong>Take offline</strong> klicken</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Nach einem Stopp erneut starten</td>
<td class="py-3 px-4 text-gray-800">Den Connection String erneut einfügen und auf <strong>Publish</strong> klicken. Die Adresse bleibt gemerkt, und Ihre Datensätze liegen in Ihrer Datenbank</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Zu einem früheren Dateistand zurückkehren</td>
<td class="py-3 px-4 text-gray-800">Auf <strong>Versions</strong> klicken und den gewünschten Stand wählen</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Sehen, warum ein Update nicht fertig wurde</td>
<td class="py-3 px-4 text-gray-800">Das Fenster nennt den Grund. <strong>Show the build log</strong> öffnet das vollständige Protokoll</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ihre eigene Domain nutzen</td>
<td class="py-3 px-4 text-gray-800">Unter <strong>Your own domain</strong> eintragen und auf <strong>Connect</strong> klicken</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Datenbank oder Key eines Dienstes ändern</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, dann <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> fragt zuvor nach. Die Adresse antwortet binnen etwa einer halben Minute nicht mehr. Ihr Projekt, Ihr Code und die Datensätze in Ihrer Datenbank bleiben unangetastet.</p>
<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-15.jpg" alt="Dialog Take the app offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Um die App erneut zu starten, fügen Sie den Connection String ein und klicken auf <strong>Publish</strong>. Think4Ever speichert den Connection String nicht und fragt deshalb noch einmal danach; die Adresse bleibt gespeichert.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="Das Fenster Publish App mit dem Button Versions, bereit für erneutes Veröffentlichen" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">Lesen Sie in der <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Dokumentation zu Production Hardening</a>, wie es funktioniert.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Häufige Fragen</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Wann stellt Anything den Betrieb ein?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (früher Create) schaltet sein Hosting am 4. Januar 2027 ab und entfernt am 4. März 2027, was nicht exportiert wurde. Exportieren Sie Ihre App vorher.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Was brauche ich, um meine Anything-App umzuziehen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Den Export Ihrer App aus Anything (eine ZIP-Datei), eine eigene Postgres-Datenbank bei Neon (eine kostenlose genügt) und ein Think4Ever-Konto.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kommen meine Datensätze mit der App mit?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Think4Ever legt die Datensätze Ihrer App aus dem Datenbank-Export von Anything in Ihrer eigenen Datenbank ab. Hat die App Konten, erstellt es auch die Tabellen für die Anmeldung.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Wie lange dauert das Veröffentlichen einer Anything-App?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Etwa eine Minute nach dem Klick auf Veröffentlichen. Think4Ever prüft zuerst die Adresse Ihrer Datenbank, baut die Seiten und Funktionen, gibt der App eine Adresse mit HTTPS und fragt die veröffentlichte App, ob sie gestartet ist und ob ihre Datenbank antwortet.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Ever mit anderen KI-App-Buildern vergleichen</a></p>
</section>
