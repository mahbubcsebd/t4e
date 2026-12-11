---
unlisted: true
title: 'Anleitung: Ihre Emergent-App zu Think4Ever umziehen und einen Production-Hardening-Bericht erstellen'
seoTitle: 'Emergent-App umziehen und Production Hardening ausführen'
date: '2026-12-09'
description: 'Ziehen Sie Ihre Emergent-App zu Think4Ever um: MongoDB verbinden, mit HTTPS veröffentlichen, hier testen und mit Production Hardening absichern.'
author: 'Sunil'
category: 'Migration'
readTime: '11 Min. Lesezeit'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Überblick</h2>

<p class="mt-4">Sie können jetzt eine App, die Sie mit Emergent gebaut haben, zu Think4Ever mitnehmen. Es ist eine Web-App mit eigenem Server und einer MongoDB-Datenbank. <strong>Sie bringen den Code mit, geben die Adresse einer eigenen Datenbank an und drücken auf Publish.</strong> Etwa eine Minute später ist die App unter ihrer eigenen Adresse online – Seiten und Server gemeinsam – und ab dann entwickeln Sie sie hier weiter.</p>

<p class="mt-4">Dieser Leitfaden folgt einem konkreten Beispiel: einem Aufgabenboard für ein Team.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Was Sie benötigen:</strong> den Code Ihrer App in einem GitHub-Repository (Emergent speichert ihn dort) sowie eine eigene MongoDB-Datenbank. Eine kostenlose Datenbank bei MongoDB Atlas genügt.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Was Think4Ever von selbst erledigt</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Erkennt automatisch, dass die App mit Emergent gebaut wurde – samt Web-Teil und Server-Teil.</li>
<li>Ermittelt, welche Pakete der Server-Teil wirklich verwendet, und installiert genau diese.</li>
<li>Führt den Server-Teil unter derselben Adresse wie die Seiten aus, genau wie in Emergent.</li>
<li>Wählt den Namen der Datenbank und erzeugt das Secret, mit dem die App ihre Anmeldung signiert.</li>
<li>Prüft die Adresse Ihrer Datenbank, bevor irgendetwas gebaut wird.</li>
<li>Baut die App, gibt ihr eine Adresse mit HTTPS und stellt sie online.</li>
<li>Fragt die veröffentlichte App ab, ob der Server-Teil gestartet ist und die Datenbank antwortet, und meldet Ihnen das Ergebnis.</li>
</ul>

<p class="mt-4">Registrieren Sie sich vorab auf <a href="/de/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> bei Think4Ever.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Was mitzieht und was bleibt</h2>

<p class="mt-4">Einige Teile Ihrer App ziehen mit dem Code um. Andere verbleiben in Emergent, und Sie ersetzen sie durch eigene Dienste.</p>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Code der App, Web-Teil und Server-Teil</td>
<td class="py-3 px-4 text-gray-800">In Ihrem Think4Ever-Projekt. Ab sofort ändern Sie ihn hier.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Die Datenbank</td>
<td class="py-3 px-4 text-gray-800">Eine eigene MongoDB-Datenbank. Die App richtet dort alles Benötigte selbst ein.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Datensätze und hochgeladene Dateien aus Emergent</td>
<td class="py-3 px-4 text-gray-800">Sie bleiben dort: Emergent lässt keinen Zugriff von außen auf seine Datenbank zu. Die neue Datenbank startet leer.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergents KI-Schlüssel</td>
<td class="py-3 px-4 text-gray-800">Er funktioniert nur innerhalb von Emergent. Sie hinterlegen einen eigenen Key für den KI-Dienst Ihrer App; das Fenster nennt den passenden Dienst.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Anmeldung über Emergents eigene Seite</td>
<td class="py-3 px-4 text-gray-800">Diese Seite gehört zu Emergent und zieht nicht mit um. Bitten Sie den Agenten hier, eine eigene Anmeldung hinzuzufügen.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 1: Den Code aus Emergent herausholen</h2>

<p class="mt-4">Emergent übergibt das gesamte Projekt über GitHub. Diesen Schritt machen Sie einmalig.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Öffnen Sie Ihr Projekt in Emergent. Klicken Sie links unten am Nachrichtenfeld auf <strong>+</strong> und wählen Sie <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Das +-Menü in Emergent mit Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Erlauben Sie Emergent die Nutzung Ihres GitHub-Kontos, wählen oder erstellen Sie ein Repository und klicken Sie auf <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Das Repository liegt nun in Ihrem GitHub-Konto. Seine Adresse benötigen Sie in Schritt 3. Wenn Sie lieber eine Datei verwenden, öffnen Sie das Repository auf GitHub und wählen Sie <strong>Code</strong> und anschließend <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> gehört zu den bezahlten Tarifen von Emergent. Im kostenlosen Tarif zeigt Emergent die Dateien zwar an, gibt sie aber nicht heraus.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 2: Eine Datenbank anlegen</h2>

<p class="mt-4">Innerhalb von Emergent verwaltet Emergent Ihre App-Datenbank. Hier nutzt die App eine MongoDB-Datenbank, die Ihnen gehört. Wenn Sie bereits eine haben, übernehmen Sie deren Connection String und springen zu Schritt 3. Andernfalls ist eine kostenlose in wenigen Minuten angelegt:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Legen Sie auf <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> ein Konto sowie einen Cluster an und wählen Sie <strong>Free</strong>. MongoDB Atlas erstellt für Sie einen Datenbankbenutzer und zeigt dessen Passwort einmalig an: Bewahren Sie es auf.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Öffnen Sie <strong>Network Access</strong>, klicken Sie auf <strong>Add IP Address</strong>, tragen Sie <code>0.0.0.0/0</code> ein und klicken Sie auf <strong>Confirm</strong>. Ihre App läuft auf einem Host ohne feste IP-Adressen, daher muss die Datenbank Verbindungen von überall zulassen; Benutzername und Passwort schützen den Zugang.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="IP-Zugriffsregeln in MongoDB Atlas mit 0.0.0.0/0 hinzufügen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Öffnen Sie Ihren Cluster, klicken Sie auf <strong>Connect</strong>, wählen Sie <strong>Drivers</strong> und kopieren Sie den Connection String. Setzen Sie anstelle von <code>&lt;db_password&gt;</code> das Passwort des Datenbankbenutzers ein.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Verbindung zum Cluster über den Drivers-Connection-String" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 3: Den Code in Think4Ever laden</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Klicken Sie in Think4Ever auf <strong>Create New Project</strong>. Wählen Sie auf dem ersten Bildschirm <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Analyze existing code wählen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Wählen Sie die Herkunft des Codes: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> für ein privates Repository oder <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Herkunft des Codes wählen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Fügen Sie die Repository-Adresse ein oder wählen Sie die ZIP-Datei aus und klicken Sie auf <strong>Import</strong>. Der Import dauert nur wenige Sekunden.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Projekt als ZIP hochladen" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 4: Veröffentlichen (Publish)</h2>

<p class="mt-4">Sobald der Code geladen ist, öffnet sich das Fenster <strong>Publish App</strong> automatisch. Die erste Zeile nennt das Ergebnis der Erkennung: eine React-App mit Python-Server, erstellt mit Emergent, mit MongoDB. Darunter erläutert das Fenster, was nicht mitkommt. Es fragt lediglich nach einer Angabe.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Das Fenster Publish App vor Eingabe des Connection Strings" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Wählen Sie die Adresse. Ein Name ist bereits eingetragen; passen Sie ihn nach Belieben an. Die Zeile unter dem Feld zeigt sofort, ob die Adresse frei ist.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Fügen Sie den Connection String aus Schritt 2 in <strong>MongoDB connection string</strong> ein. Er gelangt direkt dorthin, wo Ihre App läuft; Think4Ever speichert ihn nicht.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Klicken Sie auf <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Das Fenster Publish App mit eingetragenem Connection String" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Der Connection String wird geprüft, bevor irgendetwas gebaut wird. Steht noch der Passwort-Platzhalter darin oder handelt es sich um die interne Adresse, die Emergent auf seinem eigenen Server genutzt hat, meldet das Fenster dies sofort und veröffentlicht nichts.</p>

<p class="mt-4">Das Fenster zeigt jeden Schritt an. Das dauert rund eine Minute. Sie können das Fenster schließen; die Veröffentlichung läuft weiter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Fortschritt beim Veröffentlichen: vorbereiten, lesen, senden, bauen, online" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 5: Ihre App ist online</h2>

<p class="mt-4">Das Fenster zeigt die Adresse an. Darunter nennt Think4Ever das Ergebnis seiner Prüfung der veröffentlichten App: Der Server-Teil antwortet, und auch die Datenbank antwortet.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="Die App ist online und ihr Server sowie ihre Datenbank antworten" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Antwortet die Datenbank nicht, steht an derselben Stelle die Ursache samt Korrekturhinweis – meist die Regel aus Schritt 2 unter <strong>Network Access</strong> oder das Passwort im Connection String.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Das Aufgabenboard unter seiner neuen Adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Die App unter ihrer neuen Adresse.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 6: Die App ändern</h2>

<p class="mt-4">Klicken Sie auf <strong>Dev Mode</strong>. Rechts sehen Sie die Dateien Ihrer App, links den Chat mit dem Developer Agent, und ganz oben steht die Adresse, unter der die App online ist.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode mit Chat des Developer Agents und App-Dateien" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bitten Sie in Ihren eigenen Worten um eine Änderung, genau wie in Emergent. Nennen Sie die Änderung und den Wunsch, sie online zu stellen, in einer Nachricht:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Füge Aufgaben eine Priorität hinzu: Low, Normal oder High. Sie soll beim Hinzufügen einer Aufgabe gewählt werden (Standard: Normal), mit der Aufgabe gespeichert und in der Liste neben dem Verantwortlichen angezeigt werden. Aktualisiere danach die Live-App.</p>
</blockquote>

<p class="mt-4">Der Agent zeigt zunächst, was er vorhat. <strong>Nichts ändert sich, bis Sie auf Confirm &amp; Apply klicken.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Der Plan des Agenten mit Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Anschließend ändert er den Code und aktualisiert die Live-App. Diese Änderung betraf beide Teile der App: Der Server-Teil speichert fortan die Priorität bei jeder Aufgabe, und der Web-Teil fragt sie ab und zeigt sie an. In diesem Beispiel dauerte das rund zwei Minuten.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="Der Agent meldet die Änderungen an Server-Teil und Web-Teil" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Das Aufgabenboard mit dem neuen Prioritätsfeld" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Die App unter ihrer Adresse mit der Änderung.</figcaption>
</figure>

<p class="mt-4">Wenn Sie eine Änderung anfordern, ohne das Liveschalten mitzuverlangen, ändert der Agent nur den Code. Stellen Sie sie später über <strong>Update the app</strong> online.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 7: Die App testen</h2>

<p class="mt-4">Fragen Sie direkt im selben Chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Teste die Live-App: Lege eine Aufgabe mit dem Titel „Call the supplier“, dem Verantwortlichen „Anna“, einem beliebigen Fälligkeitsdatum und der Priorität High an. Prüfe, ob sie mit ihrer Priorität in der Liste erscheint, markiere sie dann als erledigt und prüfe, ob sie unter Done gezählt wird.</p>
</blockquote>

<p class="mt-4">Der Tester-Agent öffnet Ihre veröffentlichte App in einem eigenen Browser, klickt sich wie ein Mensch hindurch und meldet, was funktioniert und was nicht. Ein gefundenes Problem wird als Issue gespeichert, das Sie an den Developer Agent übergeben können.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="Der Tester-Agent klickt durch die Live-App und meldet das Ergebnis" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Der Tester arbeitet auf der App, die online ist – veröffentlichen Sie eine Änderung also zuerst, bevor Sie einen Test beauftragen.</p>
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
<td class="py-3 px-4 text-gray-800">Den Connection String erneut einfügen und auf <strong>Publish</strong> klicken. Adresse und Datenbankname bleiben gemerkt, Ihre Datensätze sind also vorhanden</td>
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
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Bestätigung für Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Um die App erneut zu starten, fügen Sie den Connection String ein und klicken auf <strong>Publish</strong>. Think4Ever speichert den Connection String nicht und fragt deshalb noch einmal danach; die Adresse bleibt gespeichert.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App nach dem Herunterfahren der App" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 9: Was hier anders funktioniert</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Der Server-Teil Ihrer App läuft immer dann, wenn er eine Anfrage beantwortet. Jobs auf eigenem Timer oder dauerhaft offen gehaltene Live-Verbindungen laufen hier nicht; das Fenster weist vor dem Veröffentlichen darauf hin, wenn Ihre App solche nutzt.</li>
<li>Dateien, die Ihre App auf der lokalen Festplatte ihres Servers speichert, sind hier nur temporär. Uploads, die dauerhaft bleiben müssen, brauchen einen Storage-Dienst; der Agent kann einen solchen ergänzen.</li>
<li>Ein Key, den der Server-Teil beim Start einliest, erscheint im Fenster als eigenes Feld. Tragen Sie ihn vor dem Veröffentlichen ein: Ohne ihn startet der Server-Teil womöglich nicht, und das Fenster benennt dann den fehlenden Key.</li>
</ul>

<p class="mt-4">Ein Server-Teil mit sehr großen Bibliotheken (Machine Learning, ein Browser) kann zu umfangreich sein, um hier zu laufen. Das Fenster meldet dies inklusive Größenangabe.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 10: App für die Produktion härten</h2>

<p class="mt-4">Ihre App ist online und getestet. Bevor Sie die Adresse an echte Nutzer weitergeben, prüfen Sie, ob der Code bereit für sie ist. Emergent hat Ihnen schnell eine funktionierende App geliefert; Production Hardening zeigt Ihnen, was für einen sicheren und zuverlässigen Betrieb nötig ist.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Was Production Hardening tut</h3>

<p class="mt-4">Es prüft Ihren Code anhand einer Produktionsreife-Checkliste über neun Säulen hinweg: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; und Privacy &amp; Compliance. Sie erhalten drei Ergebnisse zurück:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>einen Production Readiness Score samt Note,</li>
<li>ein Urteil zu jeder Prüfung inklusive konkreter Belegstellen im Code,</li>
<li>Behebungsaufträge für den Think4Ever Developer Agent oder Ihren eigenen Coding-Agenten.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Der Production-Hardening-Bericht: Readiness Score, erkannte Technologie und die ersten Prüfungen der Säule Security" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Mehr zu Bericht, Säulen und Prüfungen erfahren Sie in der <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Dokumentation zu Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Prüfung starten</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Wählen Sie auf dem Startbildschirm von Think4Ever <strong>Production Hardening</strong>.</li>
<li>Importieren Sie denselben Code, den Sie zuvor umgezogen haben: fügen Sie die öffentliche GitHub-URL ein (Sie können einen Branch wählen) oder laden Sie eine ZIP-Datei hoch. Ist das von Emergent erstellte Repository privat, laden Sie es bei GitHub als ZIP herunter (<strong>Code → Download ZIP</strong>) und laden es hoch. Private Repositorys müssen als ZIP importiert werden.</li>
<li>Think4Ever erkennt den Tech-Stack (bei dieser App ein React-Web-Teil mit Python-Server und MongoDB) und analysiert den Code, um Geschäftsabläufe, Rollen und Berechtigungen sowie Datenobjekte zu kartieren. Die Prüfung startet, sobald diese Karte bereitsteht.</li>
<li>Ein Prüfer-Agent pro Säule arbeitet seine Prüfungen ab, und Sie können den Fortschritt Säule für Säule verfolgen. Sie können das Fenster schließen; die Prüfung läuft weiter.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Was die Prüfer ansehen</h3>

<p class="mt-4">Jeder Prüfer erhält die Konzeptzusammenfassung, das Technologieprofil, den Dateibaum des Workspace sowie zentrale Dateien wie Abhängigkeits-Manifeste, Dockerfile, CI-Konfiguration, README und Einstiegspunkte. Er kann weitere Dateien anfordern – bis zu drei Runden à acht Dateien. Werte in <code>.env</code>-Dateien werden durch bloße Variablennamen ersetzt, Dateien über 400 KB werden nie gelesen, und niemals wird das gesamte Repository ans Modell gesendet.</p>

<p class="mt-4">Die Prüfung arbeitet ausschließlich auf der Codekopie in Ihrem Think4Ever-Workspace. Sie verbindet sich niemals mit Ihrem Rechner oder dem ursprünglichen Repository. Die Lauf-Zusammenfassung sowie jedes Urteil mit Beleg und Empfehlung werden in Ihrem Projekt gespeichert.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Ihre Secrets bleiben außen vor.</strong> Ihr MongoDB-Connection-String wird von Think4Ever niemals gespeichert, und alle Schlüssel in <code>.env</code>-Dateien werden auf ihre Namen reduziert, bevor etwas ans Modell geht.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Bericht lesen</h3>

<p class="mt-4">Jede Prüfung endet mit einem von vier Status:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Status</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Bedeutung</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Der Prüfer fand Belege dafür, dass die Anforderung erfüllt ist.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Teilweise erfüllt. Trägt einen Schweregrad, der zeigt, wie dringend Sie handeln sollten.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Nicht erfüllt. Trägt einen Schweregrad (Standardwert der Prüfung, den der Prüfer für den konkreten Befund anpassen kann).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Die Prüfung trifft auf den erkannten Stack nicht zu und wird vorab übersprungen. Eine Prüfung ohne Ergebnis wird als Fehler erfasst und ebenfalls hier gelistet.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Jedes Ergebnis erklärt die Begründung und nennt die exakten Dateien und Zeilenbereiche, sodass Sie die Stelle im Code selbst öffnen können. Nutzen Sie die Filter oberhalb der Checkliste, um nur fehlgeschlagene, gewarnte, bestandene oder nicht anwendbare Prüfungen anzuzeigen. Beginnen Sie mit <strong>Failed</strong>.</p>

<p class="mt-4">Der Berichtskopf fasst den Lauf zusammen: Score und Note, Anzahlen je Status, eine verständliche Zusammenfassung der dringendsten Probleme, Startzeit und Laufzeit, erkannter Stack, Zahl der gescannten Dateien sowie das verwendete Modell samt Anzahl der Modellaufrufe.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Wie der Score berechnet wird</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Score = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Das Ergebnis wird auf eine ganze Zahl gerundet. Nicht anwendbare Prüfungen und Prüfungen ohne Ergebnis bleiben außen vor, damit eine kleine App nicht für fehlende Funktionen abgestraft wird. Der Schweregrad beeinflusst den Score nicht; er bestimmt nur die Bearbeitungsreihenfolge. Beispiel: 25 bestanden, 6 Warnungen und 4 fehlgeschlagen ergeben 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Befunde beheben</h3>

<p class="mt-4">Sie können alles auf einmal oder einen einzelnen Befund nach dem anderen beheben:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> übergibt alle fehlgeschlagenen Prüfungen plus Warnungen mit kritischem und hohem Schweregrad, bis zu 12 auf einmal.</li>
<li><strong>Fix this check</strong> neben einem Ergebnis übergibt gezielt genau diesen einen Befund.</li>
</ul>

<p class="mt-4">In beiden Fällen wählen Sie anschließend, wer die Korrektur ausführt.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Option 1: Developer Agent von Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Der Agent liest die als Beleg genannten Dateien.</li>
<li>Bevor er etwas ändert, zeigt er einen Plan: jede Datei, die er neu anlegt, aktualisiert oder löscht, was jede Änderung bewirkt und welche Prüfungen sie behebt.</li>
<li>Klicken Sie auf <strong>Confirm &amp; Apply</strong>, um fortzufahren, oder auf <strong>Reject</strong>, um den Plan zu verwerfen. Nichts ändert sich vor Ihrer Bestätigung.</li>
</ol>

<p class="mt-4">Diese Option verbraucht Plattform-Credits. Der Agent schreibt direkt in die Dateien Ihres Think4Ever-Workspace und führt anschließend vorhandene Tests oder Linter aus, sofern vorhanden. Er öffnet keinen Pull Request und committet nicht automatisch; committen und pushen Sie über das Fenster Version Control (GitHub, GitLab oder Bitbucket). Klicken Sie dann im Fenster <strong>Publish App</strong> auf <strong>Update the app</strong> (oder bitten Sie den Agenten, die Änderung live zu stellen), damit die Korrekturen auf Ihrer Live-Adresse landen.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Option 2: Ihr eigener Coding-Agent (MCP)</h3>

<p class="mt-4">Kopieren Sie den Behebungsauftrag in Claude Code, Cursor oder Codex. Er enthält die Befunde, Belege, empfohlenen Korrekturen sowie die thinkMCP-Aufrufe, mit denen Ihr Tool vollständige Ergebnisse und Bewertungsregeln abruft. Ihr Tool bearbeitet Ihre lokale Codekopie über Ihr eigenes Abonnement – es werden also keine Think4Ever-Credits verbraucht.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Wichtig:</strong> Die Prüfung kontrolliert stets die Codekopie in Ihrem Think4Ever-Workspace. Wenn Sie Probleme lokal beheben, importieren Sie den Code neu oder schreiben Sie ihn über die Files-API zurück, bevor Sie die Prüfung erneut starten. Andernfalls bewertet der nächste Lauf den alten Code.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Prüfen und gehärtet halten</h3>

<p class="mt-4">Es gibt keinen gesonderten Verifikationsschritt: Der nächste Prüflauf ist die Verifikation. Klicken Sie nach jeder Korrekturrunde und vor jedem Release auf <strong>Run again</strong>. Das fängt Regressionen ab – etwa ein versehentlich zurückgekehrtes Secret oder eine entfernte Autorisierungsprüfung. Frühere Läufe bleiben im Prüfverlauf erhalten, sodass Sie Scores im Zeitverlauf vergleichen können, und <strong>PDF</strong> exportiert jeden Bericht für Team oder Kunden.</p>

<p class="mt-4">Production Hardening liest den Code, baut, startet oder testet die App jedoch nicht. Zwei Dinge ergänzen ihn sinnvoll:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Der Tester-Agent (siehe „Die App testen“) prüft die Live-App, nachdem Korrekturen veröffentlicht wurden.</li>
<li>Ein Penetrationstest vor einem großen Release, da ein Pentest die laufende Anwendung angreift – etwas, das eine statische Prüfung nicht leisten kann.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Worauf Sie bei einer Emergent-App besonders achten sollten</h3>

<p class="mt-4">Einige Punkte dieses Umzugs verdienen beim Lesen des Berichts besondere Aufmerksamkeit:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Die Datenbank.</strong> Ihre MongoDB-Netzwerkregel ist für <code>0.0.0.0/0</code> offen, sodass Benutzername und Passwort die Datenbank allein schützen. Behandeln Sie jeden Befund zum Umgang mit dem Connection String oder Zugangsdaten als dringend.</li>
<li><strong>Anmeldung.</strong> Emergents Anmeldeseite zog nicht mit Ihrer App um. Wenn Sie den Developer Agent gebeten haben, eine eigene Anmeldung hinzuzufügen, zeigen die Security-Befunde, ob Routen und Daten wirklich dadurch geschützt sind.</li>
<li><strong>Uploads und Hintergrundaufgaben.</strong> Auf der Festplatte des Servers gespeicherte Dateien sind temporär, und zeitgesteuerte Jobs laufen nicht (Schritt 9). Befunde unter Reliability und Data weisen dort meist darauf hin, einen Storage-Dienst anzubinden oder diese Aufgaben auszulagern.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Gut zu wissen</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Es ersetzt nicht den Sicherheitsscan Ihrer ursprünglichen Plattform. Nutzen Sie ihn weiter; Production Hardening ergänzt die anderen acht Säulen und funktioniert mit Code jeder Herkunft.</li>
<li>Der Bericht ist keine SOC-2-Zertifizierung. Er belegt, was geprüft und gefunden wurde. SOC 2 ist ein Testat eines unabhängigen Prüfers. Die Prüfungen SEC-03, SEC-09, PRIV-01 und PRIV-02 decken Kontrollen ab, die bei SOC-2- und DSGVO-Audits untersucht werden.</li>
<li>Automatisierbar: Starten Sie einen Lauf über <code>POST /v1/projects/{id}/hardening/run</code> mit einem Access Token mit Scope <code>agents:submit</code> (zum Lesen eines Berichts genügt <code>projects:read</code>). Tokens lassen sich auf einzelne Projekte begrenzen. <code>get_hardening_checklist</code> mit <code>include_instructions</code> liefert Checkliste und Bewertungsregeln über API oder MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tipps und FAQ</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kann ich meine Emergent-App im kostenlosen Tarif umziehen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergents Funktion <strong>Save to GitHub</strong> gehört zu den kostenpflichtigen Tarifen. Im kostenlosen Tarif zeigt Emergent die Dateien an, gibt sie aber nicht heraus – Sie können den Code dann nicht über GitHub mitnehmen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ziehen meine Datensätze und hochgeladenen Dateien mit um?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nein. Emergent erlaubt keinen Zugriff von außen auf seine Datenbank, daher bleiben Datensätze und hochgeladene Dateien dort. Die neue MongoDB-Datenbank startet leer, und die App richtet darin alles Nötige selbst ein.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Warum akzeptiert die Datenbank Verbindungen von 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ihre App läuft auf einem Host ohne feste Adressen, daher muss die Datenbank Verbindungen von überall entgegennehmen. Benutzername und Passwort der Datenbank sichern den Zugang.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Speichert Think4Ever meinen Connection String?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nein. Er geht direkt an die Laufzeitumgebung Ihrer App. Deshalb fragt Think4Ever erneut danach, wenn Sie die App nach einem Stopp wieder starten.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Meine Anmeldung kam von Emergent. Was nun?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Die Anmeldeseite von Emergent gehört zu Emergent und zieht nicht mit um. Bitten Sie den Developer Agent in Think4Ever, eine eigene Anmeldung zu ergänzen.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Bereit, Ihre App umzuziehen?</strong> Starten Sie kostenlos auf <a href="/de/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, wählen Sie <strong>Analyze existing code</strong> und bringen Sie Ihr Emergent-Projekt herüber.</p>
</section>