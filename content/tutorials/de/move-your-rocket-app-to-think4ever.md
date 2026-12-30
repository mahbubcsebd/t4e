---
title: 'Anleitung: Ihre Rocket.new-App zu Think4Ever umziehen'
seoTitle: 'Rocket.new schließt: Ihre App zu Think4Ever umziehen'
date: '2026-12-03'
description: 'Rocket.new schließt am 31.12.2026. Exportieren Sie Ihren Code, veröffentlichen Sie ihn auf Think4Ever mit HTTPS und nutzen Sie Ihre Supabase-Daten weiter.'
author: 'Sunil'
category: 'Migration'
readTime: '10 Min. Lesezeit'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Überblick</h2>

<p class="mt-4">Rocket.new schließt am 31. Dezember 2026. Rocket hat seine Nutzer aufgefordert, Code und Daten bis dahin herunterzuladen, und verkauft keine neuen Tarife mehr (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Verlassen Sie sich nicht darauf, dass Ihre App nach dem 31. Dezember noch auf Rocket online ist. Wenn Sie eine App auf Rocket gebaut haben, braucht sie vor diesem Datum ein neues Zuhause.</p>

<p class="mt-4">Think4Ever übernimmt Ihren vorhandenen Code und bringt ihn in der Regel in ein bis zwei Minuten wieder online. Nichts wird von Grund auf neu generiert: <strong>Sie bringen Ihren Code mit, drücken auf Publish, und Ihre App läuft unter ihrer neuen Adresse mit HTTPS</strong>. Wenn Ihre App ihre Daten in Supabase speichert, bleiben sie in Ihrem eigenen Supabase-Projekt und funktionieren unverändert weiter.</p>

<p class="mt-4">Sobald Ihre App online ist, entwickeln Sie sie einfach in normalen Worten weiter. Der Developer Agent ändert den Code und aktualisiert die Live-App, der Tester-Agent prüft sie wie ein echter Besucher, und Think4Ever kann Ihren Code in einen <strong>lebendigen Bauplan</strong> (Living Blueprint) verwandeln: eine Karte jeder Ansicht, jedes Geschäftsablaufs, jeder Regel und jedes Datenobjekts Ihrer App.</p>

<p class="mt-4">Dieser Leitfaden zeigt drei Wege. Wählen Sie den, der zu Ihrer App passt:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Weg 1: Ihre Rocket-App hat keine Datenbank.</strong> Eine Website, ein Schaufenster oder eine Landingpage. Sie bringen den Code und drücken auf Publish. Es muss kein Konto verbunden und nichts eingegeben werden.</li>
<li><strong>Weg 2: Ihre Rocket-App nutzt eine Supabase-Datenbank.</strong> Sie bringen den Code mit, verbinden Ihr Supabase-Konto mit einem Klick und drücken auf Publish. Ihre Daten werden nicht verschoben.</li>
<li><strong>Weg 3: Sie haben keinen Code zum Mitbringen oder möchten neu starten.</strong> Beschreiben Sie die App in Ihren eigenen Worten. Think4Ever entwirft sie, baut sie mit Next.js und Supabase und stellt sie online.</li>
</ul>

<p class="mt-4">Alle drei Wege enden am selben Punkt: einer App, die online läuft und die Sie aus einem einzigen Fenster heraus ändern, testen, stoppen und neu starten können. Dieser Teil wird nach den drei Wegen einmal beschrieben.</p>

<p class="mt-4"><strong>Warten Sie nicht bis zur letzten Woche.</strong> Exportieren Sie Ihren Code jetzt aus Rocket, auch wenn Sie ihn erst später umziehen. Think4Ever steht in keiner Verbindung zu Rocket; wir haben diesen Leitfaden geschrieben, um Rocket-Entwicklern zu helfen, ihre Apps am Laufen zu halten.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bevor Sie starten: Code aus Rocket herausholen</h2>

<p class="mt-4">Think4Ever importiert den Code Ihrer App in einer von zwei Formen:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Eine ZIP-Datei</strong>, heruntergeladen aus Ihrem Rocket-Projekt.</li>
<li><strong>Ein GitHub-Repository</strong>, falls Sie die GitHub-Synchronisierung in Rocket aktiviert hatten. Sowohl öffentliche als auch private Repositorys funktionieren.</li>
</ul>

<p class="mt-4">Nutzen Sie eine der beiden Möglichkeiten vor dem 31. Dezember. Wenn möglich, nutzen Sie die GitHub-Synchronisierung: Einer ZIP-Datei aus Rocket kann ein Teil des Datenbank-Setups fehlen, und die hochgeladene Datei muss eine .zip-Datei sein. Fehlt etwas, meldet Think4Ever genau was und schlägt vor, wie es sich beheben lässt. Bei Rocket sind Code-Download und GitHub-Synchronisierung bezahlte Tarif-Funktionen. Wenn Sie im kostenlosen Tarif waren und nicht exportieren können, folgen Sie <strong>Weg 3</strong> und beschreiben Sie Ihre App stattdessen.</p>

<p class="mt-4">Wenn Ihre App Supabase nutzt, exportieren Sie aus der Datenbank nichts. Datenbank, Nutzer und Dateien liegen bereits in Ihrem eigenen Supabase-Projekt, und die App verbindet sich von Think4Ever aus wieder damit.</p>

<p class="mt-4">Registrieren Sie sich anschließend auf <a href="/de/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Der kostenlose Tarif Think Free hat keine Plattformgebühr und enthält 500 Credits. Jedes Projekt, das Sie behalten, verbraucht 90 Credits pro Monat. Think Free enthält ein Projekt ohne Kosten.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Weg 1: Eine Rocket-App ohne Datenbank</h2>

<p class="mt-4">Für eine App, die keine Daten auf einem Server speichert: eine Website, ein Schaufenster, eine Landingpage. Dieses Beispiel zieht die Website einer Konditorei um. Vom Import bis zum Online-Gang dauert es wenige Minuten, und es muss kein Konto verbunden werden.</p>

<p class="mt-4"><strong>Was Think4Ever von selbst erledigt:</strong> erkennt den Export aus Rocket, schlägt eine Adresse vor und prüft, ob sie frei ist, baut die App, gibt ihr eine Adresse mit HTTPS und stellt sie online.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Schritt 1: Den Code einbringen</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Analyze existing code wählen.</strong> Klicken Sie auf <strong>Create New Project</strong>. Wählen Sie auf dem ersten Bildschirm <strong>Analyze existing code</strong>.</li>
<li><strong>Herkunft des Codes wählen:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> oder <strong>Connect a repository</strong> für ein privates Repository.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Herkunft des Codes wählen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Repository-Adresse einfügen oder ZIP auswählen und auf Import klicken.</strong> Der Import dauert nur wenige Sekunden.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Repository oder ZIP importieren" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Schritt 2: Veröffentlichen (Publish)</h3>

<p class="mt-4">Sobald der Code geladen ist, öffnet sich das Fenster <strong>Publish App</strong> automatisch. Es weiß bereits, was es gefunden hat: eine Next.js-App von Rocket. Ein Name für die Adresse ist vorausgefüllt; ändern Sie ihn nach Belieben. Die Zeile unter dem Feld zeigt sofort an, ob die Adresse frei ist.</p>

<p class="mt-4"><strong>Other settings</strong> dient für Keys von Diensten, die Ihre App eventuell nutzt, etwa Analytics. Lassen Sie ein Feld leer, wenn Ihre App es nicht benötigt. Klicken Sie auf <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Fenster Publish App mit Adressnamen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Das Fenster zeigt jeden Schritt an. Das dauert ein bis zwei Minuten. Sie können das Fenster schließen; die Veröffentlichung läuft weiter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Fortschritt beim Veröffentlichen, Schritt für Schritt" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Schritt 3: Ihre App ist online</h3>

<p class="mt-4">Das Fenster zeigt die Adresse an. <strong>Open</strong> öffnet die App, <strong>Copy</strong> kopiert die Adresse.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="Die App ist online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="Die Konditorei-Website unter ihrer neuen Adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Die Konditorei-Website, umgezogen von Rocket, unter ihrer neuen Adresse.</figcaption>
</figure>

<p class="mt-4">Ihre App ist umgezogen. Um sie zu ändern, zu testen oder zu stoppen und neu zu starten, gehen Sie weiter unten zu <strong>Nach dem Umzug</strong>. Sollte Ihre App später Daten speichern müssen – etwa über ein Kontaktformular –, bitten Sie den Developer Agent darum: Er bietet Supabase an, und ab dann arbeitet die App wie in Weg 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Weg 2: Eine Rocket-App mit Supabase-Datenbank</h2>

<p class="mt-4">Für eine mit Rocket gebaute App, die ihre Daten in Supabase speichert. Sie arbeitet von einer neuen Adresse aus mit denselben Daten weiter. Dieses Beispiel zieht einen Aufgabenmanager um.</p>

<p class="mt-4"><strong>Ihre Daten ziehen nicht um.</strong> Ihre Datenbank, Ihre Nutzer und Ihre Dateien bleiben in Ihrem eigenen Supabase-Projekt. Durch den Umzug wird darin nichts verändert.</p>

<p class="mt-4"><strong>Was Think4Ever von selbst erledigt:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Erkennt den Export aus Rocket und was die App benötigt.</li>
<li>Trägt Adresse und Key Ihres Supabase-Projekts ein. Es gibt nichts zu kopieren und kein SQL auszuführen.</li>
<li>Belässt die vorhandenen Tabellen und Daten genau so, wie sie sind.</li>
<li>Baut die App, gibt ihr eine Adresse mit HTTPS und stellt sie online.</li>
<li>Benötigt eine spätere Änderung eine neue Tabelle oder Spalte, wird diese während des Updates in Ihrem Supabase-Projekt ergänzt.</li>
</ul>

<p class="mt-4"><strong>Was Sie benötigen:</strong> den Code Ihrer App (die ZIP-Datei aus Rocket oder deren GitHub-Repository) sowie das Supabase-Konto, das Ihre App bereits nutzt. Sie melden sich einmalig bei Supabase an.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Schritt 1: Den Code einbringen</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Klicken Sie auf <strong>Create New Project</strong>. Wählen Sie auf dem ersten Bildschirm <strong>Analyze existing code</strong>.</li>
<li>Wählen Sie die Herkunft des Codes: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> oder <strong>Connect a repository</strong> für ein privates Repository.</li>
<li>Wählen Sie die Datei aus und klicken Sie auf <strong>Import</strong>. Der Import dauert nur wenige Sekunden.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Den Code der App importieren" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Schritt 2: Supabase verbinden und veröffentlichen</h3>

<p class="mt-4">Sobald der Code geladen ist, öffnet sich das Fenster <strong>Publish App</strong> automatisch. Die erste Zeile nennt das Ergebnis: eine Next.js-App von Rocket mit Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Adresse wählen.</strong> Ein Name ist bereits vorausgefüllt; ändern Sie ihn nach Wunsch. Die Zeile unter dem Feld zeigt sofort an, ob die Adresse frei ist.</li>
<li><strong>Auf Connect Supabase klicken.</strong> Ein Supabase-Fenster öffnet sich. Melden Sie sich bei Aufforderung an, wählen Sie Ihre Organisation und klicken Sie auf <strong>Authorize</strong>. Das Fenster schließt sich von selbst.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Supabase aus dem Fenster Publish App heraus verbinden" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Wählen Sie die Organisation, in der das Projekt Ihrer App liegt. Supabase gewährt Zugriff immer nur für eine Organisation gleichzeitig. Haben Sie eine andere gewählt, weist das Fenster darauf hin und bietet <strong>Connect again</strong>.</p>

<p class="mt-4">Das Fenster zeigt nun Ihr Supabase-Projekt. Adresse und Key sind bereits ausgefüllt, und die Tabellen der App werden erkannt. Hat Ihre Organisation mehrere Supabase-Projekte, wählen Sie das von dieser App genutzte Projekt.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Supabase-Projekt verbunden, Tabellen erkannt" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> dient für Keys weiterer Dienste, die Ihre App eventuell nutzt. Lassen Sie Felder leer, die Ihre App nicht benötigt.</li>
<li><strong>Auf Publish klicken.</strong> Das Fenster zeigt jeden Schritt an. Das dauert ein bis zwei Minuten. Sie können das Fenster schließen; die Veröffentlichung läuft weiter.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Die App mit Supabase veröffentlichen" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Schritt 3: Ihre App ist online</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="Der Aufgabenmanager ist online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Der Aufgabenmanager unter seiner neuen Adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Der Aufgabenmanager unter seiner neuen Adresse, mit seinen bisherigen Daten.</figcaption>
</figure>

<p class="mt-4">Sie verbinden Supabase einmalig. Bei der nächsten App fragt Think4Ever nur noch, welches Supabase-Projekt sie verwendet.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Weg 3: Aus einer Beschreibung sauber neu starten</h2>

<p class="mt-4">Für Rocket-Nutzer, die keinen Code zum Exportieren haben oder ihre App lieber sauber neu aufbauen möchten. Sie beschreiben die App; Think4Ever entwirft sie, schreibt sie auf Next.js und Supabase, richtet die Datenbank ein und stellt sie online. Dieses Beispiel ist eine Anmeldeseite für einen Unternehmens-Workshoptag.</p>

<p class="mt-4"><strong>Was Sie benötigen:</strong> ein Supabase-Konto mit einem Projekt darin. Ein kostenloser Tarif genügt. Sie melden sich einmalig dort an; es muss nichts kopiert und kein SQL ausgeführt werden.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Schritt 1: Die App beschreiben</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Klicken Sie auf <strong>Create New Project</strong>. Wählen Sie auf dem ersten Bildschirm <strong>Design from intent</strong>.</li>
<li>Beschreiben Sie in Ihren eigenen Worten, was die App tun soll. Wenn Sie Ihre Rocket-App neu bauen, beschreiben Sie ihre Seiten, was Besucher tun können und was gespeichert wird.</li>
<li>Wählen Sie unter <strong>Where the app will run</strong> die Option <strong>Next.js + Supabase</strong> und klicken Sie auf <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Die App beschreiben und auswählen, wo sie laufen soll" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Die in diesem Beispiel verwendete Beschreibung:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Eine Anmelde-App für einen Unternehmens-Workshoptag. Ein Besucher öffnet die Seite, sieht die Veranstaltung (Name, Datum und Ort) und meldet sich über ein Formular an: Name, E-Mail, welche Session er besucht (Vormittag, Nachmittag oder beide) und eine kurze Notiz. Unter dem Formular sieht jeder die Liste der Anmeldungen, neueste zuerst. Eine zweite Seite, Summary, zeigt, wie viele Personen an jeder Session teilnehmen und wie viele Anmeldungen es insgesamt gibt. Niemand muss sich einloggen.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Schritt 2: Ein paar Fragen beantworten</h3>

<p class="mt-4">Der Assistent liest die Beschreibung und fragt nach Punkten, die offen geblieben sind. Wählen Sie eine Antwort, ergänzen Sie Ihre eigene oder aktivieren Sie <strong>Let AI decide</strong>. Klicken Sie auf <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Rückfragen des Assistenten" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Anschließend zeigt er die Anforderungen, auf deren Basis gebaut wird. Haken Sie alles ab, was Sie nicht wünschen, und klicken Sie auf <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Schritt 3: Der Bauplan und die Ansichts-Designs</h3>

<p class="mt-4">Think4Ever erstellt den Bauplan der App: ihre Ansichten, Geschäftsabläufe, Daten, Rollen und Regeln. Sie können beim Aufbau zusehen; in diesem Beispiel dauerte es unter drei Minuten. Jede Ansicht ist eine Karte mit ihren Texten, Feldern und Schaltflächen.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="Der Bauplan der App" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Öffnen Sie den Tab <strong>UI Designs</strong> und klicken Sie auf <strong>Build UI screens</strong>.</li>
<li>Wählen Sie ein Theme und klicken Sie auf <strong>Create Design</strong>. Die Ansichten erscheinen im Tab, sobald sie fertiggestellt sind.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Ansichts-Designs im Tab UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> öffnet sie als zusammenhängende App, durch die Sie klicken können – auf Desktop, Tablet oder Smartphone.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Schritt 4: Die App bauen</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Klicken Sie auf die Schaltfläche <strong>Dev Mode</strong>.</li>
<li>Klicken Sie im Fenster <strong>What's next?</strong> auf <strong>Develop the app</strong> und wählen Sie <strong>Think4Ever Agents</strong>. Über den Think MCP Server können Sie das Design alternativ auch an Claude Code, Cursor oder Codex übergeben.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Auswählen, wie die App gebaut wird" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Klicken Sie auf <strong>Draft plan</strong>. Prüfen Sie den Plan und klicken Sie auf <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Die Agenten schreiben die gesamte App anhand des Bauplans und der Designs Schritt für Schritt. In diesem Beispiel dauerte das acht Minuten.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Schritt 5: Veröffentlichen (Publish)</h3>

<p class="mt-4">Sobald die App gebaut ist, öffnet sich das Fenster <strong>Publish App</strong> von selbst. Es benötigt zwei Angaben von Ihnen: die Adresse Ihrer App und Ihr Supabase-Projekt. Klicken Sie auf <strong>Connect Supabase</strong>, melden Sie sich an, wählen Sie Ihre Organisation und klicken Sie auf <strong>Authorize</strong> – genau wie in Weg 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Fenster Publish App mit Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Klicken Sie auf <strong>Publish</strong>. Think4Ever legt die Tabellen der App in Ihrem Supabase-Projekt an, baut die App und stellt sie online. Das dauert ein bis zwei Minuten.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="Die Workshop-Anmelde-App unter ihrer Adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Die Workshop-Anmelde-App unter ihrer Adresse. Was Besucher über das Formular senden, wird in Ihrem Supabase-Projekt gespeichert.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Nach dem Umzug: Die App ändern, testen und betreiben</h2>

<p class="mt-4">Ab hier arbeitet jede App gleich – unabhängig davon, welcher Weg sie hergebracht hat.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Die App ändern</h3>

<p class="mt-4">Klicken Sie auf <strong>Dev Mode</strong>. Rechts stehen die Dateien Ihrer App, links der Chat mit dem Developer Agent, und oben auf der Seite steht, unter welcher Adresse die App online ist.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode mit dem Chat des Developer Agents" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bitten Sie in Ihren eigenen Worten um eine Änderung. Nennen Sie die Änderung und den Wunsch, sie online zu stellen, in einer Nachricht:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Füge Aufgaben ein optionales Fälligkeitsdatum hinzu: ein Datumsfeld mit der Beschriftung „Due date“ im Formular für neue Aufgaben, mit der Aufgabe gespeichert und in der Liste neben der Aufgabe angezeigt. Aktualisiere danach die Live-App.</p>
</blockquote>

<p class="mt-4">Der Agent zeigt zunächst, was er vorhat. <strong>Nichts ändert sich, bis Sie auf Confirm &amp; Apply klicken.</strong> Danach ändert er den Code und aktualisiert die Live-App. Eine kleine Änderung ist meist binnen rund zwei Minuten online.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="Der Developer Agent zeigt die Änderung vor dem Anwenden" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Benötigt eine Änderung eine neue Spalte in der Datenbank, legt Think4Ever sie während des Updates direkt in Ihrem Supabase-Projekt an. Sie führen nichts von Hand aus. Die vorhandenen Tabellen und Daten Ihrer App bleiben bei einem Update stets unberührt, und jede Änderung, die Daten entfernen würde, wird Ihnen zuerst gezeigt und erst nach Ihrer Zustimmung ausgeführt.</p>

<p class="mt-4">Wenn Sie eine Änderung anfordern, ohne das Liveschalten mitzuverlangen, ändert der Agent nur den Code. Stellen Sie sie später über <strong>Update the app</strong> online.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Die App testen</h3>

<p class="mt-4">Fragen Sie im selben Chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Teste die Live-App: lege eine Aufgabe mit Fälligkeitsdatum an, prüfe, ob sie mit ihrem Fälligkeitsdatum in der Liste erscheint, und prüfe in der Datenbank, ob sie gespeichert wurde.</p>
</blockquote>

<p class="mt-4">Der Tester-Agent öffnet Ihre veröffentlichte App in einem eigenen Browser, bedient sie wie ein Mensch, prüft die Datenbank und berichtet, was funktioniert und was nicht. Ein gefundenes Problem wird als Issue gespeichert, das Sie an den Developer Agent übergeben können.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Bericht des Tester-Agenten" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Der Tester arbeitet auf der App, die online ist – veröffentlichen Sie eine Änderung also zuerst, bevor Sie einen Test beauftragen. Er öffnet nur Ihre App und darf die Datenbank lesen, nicht aber verändern.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Starten, stoppen und aktualisieren</h3>

<p class="mt-4">Alles befindet sich in einem einzigen Fenster: <strong>Publish App</strong>. Im Dev Mode liegt es im Menü <strong>Run</strong>, im Design Mode unter <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App im Menü Run" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">Auf <strong>Publish</strong> klicken. Die Adresse bleibt gleich, und Supabase ist weiterhin verbunden; nichts muss neu eingetragen werden</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Eine laufende Veröffentlichung abbrechen</td>
<td class="py-3 px-4 text-gray-800">In der Fortschrittsansicht auf <strong>Stop</strong> klicken</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Sehen, ob die App online ist</td>
<td class="py-3 px-4 text-gray-800">Oben im Dev Mode nachsehen oder den Agenten fragen: „is my app online?“</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Key eines anderen Dienstes ändern</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, dann <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> fragt zuvor nach. Die Adresse antwortet binnen etwa einer halben Minute nicht mehr. Ihr Projekt, Ihr Code und Ihre Daten in Supabase bleiben unangetastet. Um die App erneut zu starten, klicken Sie auf <strong>Publish</strong>; Adresse und Supabase-Projekt bleiben gespeichert.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Bestätigung für Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ihre App verstehen</h3>

<p class="mt-4">Think4Ever kann Ihren eingebrachten Code einlesen und daraus den <strong>lebendigen Bauplan</strong> der App erstellen: Ansichten, Geschäftsabläufe, Daten, Rollen und Regeln. Öffnen Sie das Projekt und klicken Sie auf <strong>Analyze my codebase</strong>. Aus dem Bauplan erhalten Sie zudem das Design jeder Ansicht: Öffnen Sie <strong>UI Designs</strong> und klicken Sie auf <strong>Build UI screens</strong>. Eine vollständige Anleitung finden Sie unter <a href="/de/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Anleitung: Bestehenden Code in einen lebendigen Bauplan verwandeln</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tipps und FAQ</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Jetzt exportieren.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket hat seine Nutzer aufgefordert, Code und Daten vor dem 31. Dezember herunterzuladen. Sichern Sie Ihren Code jetzt, auch wenn Sie den Umzug später abschließen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>„Update the live app“ direkt dazusagen.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Schreiben Sie die Änderung und die Bitte zum Veröffentlichen in eine einzige Nachricht, dann erledigt der Agent beides.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Vor dem Testen veröffentlichen.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Der Tester-Agent arbeitet immer auf der App, die online ist.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ist Think4Ever mit Rocket verbunden?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nein. Rocket hat angekündigt, am 31. Dezember 2026 zu schließen, und wir haben diesen Leitfaden geschrieben, um dessen Entwicklern beim Umzug ihrer Apps zu helfen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ziehen meine Daten mit um?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nein. Wenn Ihre App Supabase nutzt, bleiben Datenbank, Nutzer und Dateien in Ihrem eigenen Supabase-Projekt. Think4Ever verbindet die App damit und belässt die vorhandenen Tabellen und Daten unverändert.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kann ich ein privates Repository importieren?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Wählen Sie <strong>Connect a repository</strong> oder laden Sie die von Rocket heruntergeladene ZIP-Datei hoch.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Welche Adresse erhält meine App?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Einen Wunschnamen unter thinkapp.ai mit HTTPS, zum Beispiel <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Unter <strong>Your own domain</strong> können Sie außerdem Ihre eigene Domain verbinden.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Was, wenn meine Rocket-App keine Datenbank hatte und ich später eine brauche?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Bitten Sie den Developer Agent um das Benötigte, zum Beispiel ein Kontaktformular, das Nachrichten speichert. Er bietet Supabase an, und ab dann arbeitet die App wie in Weg 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ich war im kostenlosen Tarif von Rocket und kann den Code nicht exportieren. Kann ich trotzdem umziehen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Folgen Sie Weg 3: Beschreiben Sie, was Ihre App tut, und Think4Ever entwirft und baut sie mit Next.js und Supabase neu.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Was kostet es?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Es gibt keine Plattformgebühr. Think Free kostet $0 und enthält 500 Credits, ein Projekt sowie Ihren eigenen KI-Key. Wenn Sie mehr als eine App umziehen, starten Think-New-Credit-Pakete bei $25 für 500 Credits mit bis zu 10 Projekten, und Sie zahlen nur für das, was Sie nutzen. Jedes Projekt, das Sie behalten, verbraucht 90 Credits pro Monat.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kann ich weiterhin mit Claude Code oder Cursor bauen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Verbinden Sie diese über den Think MCP Server mit Ihrem Projekt. Externe Tools laufen über Ihr eigenes Abonnement und verbrauchen keine Think4Ever-Credits.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Bereit, Ihre App umzuziehen?</strong> Starten Sie kostenlos auf <a href="/de/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, wählen Sie <strong>Analyze existing code</strong> und bringen Sie Ihre Rocket-App noch vor dem 31. Dezember herüber.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Häufige Fragen</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Wann schließt Rocket.new, und was kann ich noch tun?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new schließt am 31. Dezember 2026. Rocket hat seine Nutzer aufgefordert, Code und Daten bis dahin herunterzuladen, und verkauft keine neuen Tarife mehr. Bis zum 31. Dezember können Sie Ihren Code noch exportieren; verlassen Sie sich aber nicht darauf, dass Ihre App danach noch auf Rocket online ist.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Wie hole ich meinen Code aus Rocket.new?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Laden Sie eine ZIP-Datei aus Ihrem Rocket-Projekt herunter oder nutzen Sie die GitHub-Synchronisierung und importieren Sie das Repository, öffentlich oder privat. Die GitHub-Synchronisierung ist die sicherere Wahl, weil einer ZIP-Datei von Rocket ein Teil der Datenbank-Einrichtung fehlen kann. Bei Rocket sind Code-Download und GitHub-Synchronisierung Funktionen bezahlter Tarife; im kostenlosen Tarif beschreiben Sie stattdessen Ihre App (Weg 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Verliere ich meine Supabase-Daten beim Umzug?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nein. Datenbank, Nutzer und Dateien liegen bereits in Ihrem eigenen Supabase-Projekt. Die App verbindet sich von Think4Ever aus erneut damit, Ihre Daten bleiben also an Ort und Stelle und funktionieren unverändert.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Wie lange dauert der Umzug, und wird meine App neu gebaut?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Meist ein bis zwei Minuten. Nichts wird von Grund auf neu erzeugt: Sie bringen Ihren Code mit, klicken auf Veröffentlichen, und Ihre App läuft unter ihrer neuen Adresse mit HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Ever mit anderen KI-App-Buildern vergleichen</a></p>
</section>
