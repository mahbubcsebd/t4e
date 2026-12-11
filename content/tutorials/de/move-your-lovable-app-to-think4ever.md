---
unlisted: true
title: 'Anleitung: Ihre Lovable-App zu Think4Ever umziehen und einen Production-Hardening-Bericht erstellen'
seoTitle: 'Lovable-App umziehen und Production Hardening ausführen'
date: '2026-12-04'
description: 'Ziehen Sie Ihre Lovable-App zu Think4Ever um: mit HTTPS veröffentlichen, mit oder ohne Datenbank, hier weiterentwickeln und per Hardening prüfen.'
author: 'Sunil'
category: 'Migration'
readTime: '13 Min. Lesezeit'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Überblick</h2>

<p class="mt-4">Sie können jetzt ein Projekt, das Sie mit Lovable gebaut haben, zu Think4Ever mitnehmen, und Think4Ever hostet es. <strong>Sie bringen den Code mit und drücken auf Publish. Think4Ever richtet alles ein und betreibt Ihre App auf unserer Seite</strong> – unter einer eigenen Adresse mit HTTPS. Ab dann arbeiten Sie direkt in Think4Ever weiter: Bitten Sie in Ihren eigenen Worten um Änderungen wie gewohnt in Lovable, und die Agenten passen den Code an und aktualisieren die Live-App.</p>

<p class="mt-4">Es gibt zwei Wege, eine Lovable-App umzuziehen. Welcher zu Ihnen passt, hängt davon ab, was die App tut:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Weg A</span>
<p class="mt-3 text-lg font-bold text-gray-900">Eine App ohne Datenbank</p>
<p class="mt-2 text-sm text-gray-600">Sie speichert keine Daten auf einem Server: ein Rechner, ein Tool, eine Website, eine Landingpage.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Sie benötigen:</strong> nur den Code. Es muss kein Konto verbunden und nichts eingetragen werden.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online in:</strong> rund einer Minute.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Weg B</span>
<p class="mt-3 text-lg font-bold text-gray-900">Eine App mit Datenbank, Server-Funktionen oder KI</p>
<p class="mt-2 text-sm text-gray-600">Sie speichert Daten, meldet Nutzer an, führt Server-Funktionen aus oder nutzt die KI von Lovable.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Sie benötigen:</strong> den Code und ein eigenes Supabase-Projekt, verbunden mit einem Klick.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online in:</strong> rund einer Minute. Tabellen und Funktionen werden für Sie eingerichtet.</p>
</div>
</div>

<p class="mt-6">Beide Wege starten gleich: Sie holen den Code aus Lovable heraus und laden ihn in Think4Ever. Dieser Teil wird einmal beschrieben. Danach folgen Sie dem Weg, der zu Ihrer App passt. Beide enden am selben Punkt: einer App, die online läuft und die Sie aus einem einzigen Fenster heraus ändern, testen, stoppen und neu starten können.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Was Think4Ever von selbst erledigt</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Erkennt automatisch, dass die App mit Lovable gebaut wurde, um welchen Lovable-Projekttyp es sich handelt und was sie benötigt.</li>
<li>Installiert Pakete und baut die App genauso wie in Lovable.</li>
<li>Schlägt eine Adresse vor und prüft, ob sie frei ist.</li>
<li><strong>Nur Weg B:</strong> trägt Adresse und Key Ihres Supabase-Projekts ein, legt die Tabellen der App dort an und richtet deren Server-Funktionen ein. Zudem erkennt es, welche Keys die Funktionen lesen, und fragt gezielt nur nach diesen.</li>
<li><strong>Nur Weg B:</strong> sorgt dafür, dass Anfragen Ihrer Funktionen an Lovables KI künftig von Claude beantwortet werden.</li>
<li>Baut die App, gibt ihr eine Adresse mit HTTPS und stellt sie online.</li>
</ul>

<p class="mt-4">Registrieren Sie sich vorab auf <a href="/de/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Der kostenlose Tarif Think Free hat keine Plattformgebühr und enthält 500 Credits.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 1: Den Code aus Lovable herausholen</h2>

<p class="mt-4">Lovable übergibt das gesamte Projekt über Git. Diesen Schritt erledigen Sie für beide Wege einmalig.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Öffnen Sie Ihr Projekt in Lovable. Öffnen Sie das Menü mit dem Projektnamen und wählen Sie <strong>Settings</strong>.</li>
<li>Öffnen Sie <strong>Developer</strong>, dann <strong>Git</strong> und wählen Sie <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Lovable-Einstellungen: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Klicken Sie auf <strong>Add connection</strong> und erlauben Sie Lovable die Nutzung Ihres GitHub-Kontos. Lovable legt ein Repository mit dem Code Ihres Projekts an.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Add connection zu GitHub in Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Das Repository liegt nun in Ihrem GitHub-Konto. Seine Adresse benötigen Sie im nächsten Schritt. Wenn Sie eine Datei bevorzugen, öffnen Sie das Repository auf GitHub und wählen Sie <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 2: Den Code in Think4Ever laden</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Klicken Sie in Think4Ever auf <strong>Create New Project</strong>. Wählen Sie auf dem ersten Bildschirm <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Analyze existing code wählen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Wählen Sie die Herkunft des Codes: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> für ein privates Repository oder <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Herkunft des Codes wählen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Fügen Sie die Repository-Adresse ein oder wählen Sie die ZIP-Datei aus und klicken Sie auf <strong>Import</strong>. Der Import dauert nur wenige Sekunden.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Projekt als ZIP hochladen und importieren" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sobald der Code geladen ist, öffnet sich das Fenster <strong>Publish App</strong> automatisch. Was es als Nächstes abfragt, richtet sich nach Ihrer App: Fahren Sie mit <strong>Weg A</strong> fort, wenn Ihre App keine Daten speichert, oder mit <strong>Weg B</strong>, wenn sie über Datenbank, Server-Funktionen oder KI verfügt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Weg A: Eine Lovable-App ohne Datenbank</h2>

<p class="mt-4">Dieses Beispiel zieht einen Nährwert-Rechner um.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Veröffentlichen (Publish)</h3>

<p class="mt-4">Die erste Zeile des Fensters <strong>Publish App</strong> nennt das Erkennungsergebnis: eine React-App, erstellt mit Lovable. Ein Name für die Adresse ist bereits vorausgefüllt; ändern Sie ihn nach Belieben. Die Zeile unter dem Feld zeigt sofort an, ob die Adresse frei ist. Klicken Sie auf <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Fenster Publish App mit Adressnamen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Das Fenster zeigt jeden Schritt an. Das dauert rund eine Minute. Sie können das Fenster schließen; die Veröffentlichung läuft weiter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Fortschritt beim Veröffentlichen, Schritt für Schritt" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ihre App ist online</h3>

<p class="mt-4">Das Fenster zeigt die Adresse an. <strong>Open</strong> öffnet die App, <strong>Copy</strong> kopiert die Adresse.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="Die App ist online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="Der Nährwert-Rechner unter seiner neuen Adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Der Nährwert-Rechner, umgezogen von Lovable, unter seiner neuen Adresse.</figcaption>
</figure>

<p class="mt-4">Ihre App ist umgezogen. Um sie zu ändern, zu testen oder zu stoppen und neu zu starten, gehen Sie weiter unten zu <strong>Nach dem Umzug</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Weg B: Eine Lovable-App mit Datenbank, Server-Funktionen und KI</h2>

<p class="mt-4">Dieses Beispiel zieht eine Website um, die Events für Entwickler auflistet. Sie hat vier Tabellen, vier Server-Funktionen, Anmeldung, und drei ihrer Funktionen nutzen Lovables KI.</p>

<p class="mt-4"><strong>Was Sie benötigen:</strong> ein Supabase-Konto mit einem neuen, leeren Projekt darin. Ein kostenloser Tarif genügt. Sie melden sich einmalig dort an. Es muss nichts herauskopiert und kein SQL ausgeführt werden.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Was mitzieht und was bleibt</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Code der App</td>
<td class="py-3 px-4 text-gray-800">In Ihrem Think4Ever-Projekt. Ab sofort ändern Sie ihn hier.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tabellen, Regeln und Anmeldung</td>
<td class="py-3 px-4 text-gray-800">Werden in Ihrem eigenen Supabase-Projekt identisch angelegt.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Server-Funktionen</td>
<td class="py-3 px-4 text-gray-800">Laufen in Ihrem eigenen Supabase-Projekt.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovables KI</td>
<td class="py-3 px-4 text-gray-800">Sie antwortet nur innerhalb von Lovable. Dieselben Anfragen beantwortet Claude mit Ihrem eigenen Anthropic-Key.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Zeilen und Nutzerkonten in Lovables Datenbank</td>
<td class="py-3 px-4 text-gray-800">Sie bleiben dort; die neue Datenbank startet leer. Nutzer registrieren sich in der umgezogenen App erneut.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ihr Supabase-Projekt verbinden</h3>

<p class="mt-4">Die erste Zeile des Fensters <strong>Publish App</strong> nennt das Erkennungsergebnis: eine React-App, erstellt mit Lovable, mit Supabase. Das Fenster listet außerdem die Server-Funktionen der App und die von ihnen gelesenen Keys auf.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Adresse wählen.</strong> Ein Name ist bereits vorausgefüllt; ändern Sie ihn nach Wunsch. Die Zeile unter dem Feld zeigt sofort an, ob die Adresse frei ist.</li>
<li><strong>Auf Connect Supabase klicken.</strong> Ein Supabase-Fenster öffnet sich. Melden Sie sich bei Aufforderung an, wählen Sie Ihre Organisation und klicken Sie auf <strong>Authorize</strong>. Das Fenster schließt sich von selbst.</li>
<li><strong>Das Supabase-Projekt für diese App wählen:</strong> das neue, leere Projekt. Das Fenster listet alle Projekte dieser Organisation auf.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Das Supabase-Projekt der App auswählen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Wählen Sie die Organisation, in der Ihr Projekt liegt. Supabase gewährt Zugriff immer nur für eine Organisation gleichzeitig. Haben Sie eine andere gewählt, klicken Sie auf <strong>Connect again</strong> und wählen dort die richtige Organisation. Sie verbinden Supabase einmalig: Bei Ihrer nächsten App fragt Think4Ever nur noch, welches Supabase-Projekt sie nutzt.</p>

<p class="mt-4">Das Fenster zeigt nun Ihr Supabase-Projekt. Adresse und Key werden automatisch eingetragen. Tabellen und Server-Funktionen werden beim Veröffentlichen eingerichtet.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Supabase-Projekt verbunden, Server-Funktionen aufgelistet" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Die Keys Ihrer Funktionen eingeben</h3>

<p class="mt-4">Server-Funktionen lesen oft Keys weiterer Dienste ein. Think4Ever ermittelt die Namen der von Ihren Funktionen gelesenen Keys, sodass Sie gezielt nur nach diesen gefragt werden. Klicken Sie auf <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Keys Ihrer Funktionen" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Jeder eingegebene Key geht direkt an Ihr Supabase-Projekt.</strong> Think4Ever speichert ihn nicht.</li>
<li><strong>Ihr Anthropic-Key</strong> wird abgefragt, sobald eine Funktion Lovables KI nutzt. Lovables KI antwortet nur innerhalb von Lovable; mit Ihrem Key beantwortet Claude dieselben Anfragen. Ihre Funktionen werden nicht umgeschrieben.</li>
<li><strong>Die übrigen Keys</strong> sind jene, die Ihre App bereits in Lovable besaß. In diesem Beispiel ist es der Key eines Dienstes, der Webseiten ausliest. Tragen Sie die von Ihrer App genutzten Keys ein; eine Funktion mit fehlendem Key arbeitet erst nach Eingabe.</li>
</ul>

<p class="mt-4">Sie können auch zuerst veröffentlichen und Keys später eintragen: Das Fenster behält die Liste und markiert, welche Keys noch fehlen.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Veröffentlichen (Publish)</h3>

<p class="mt-4">Klicken Sie auf <strong>Publish</strong>. Think4Ever legt die Tabellen in Ihrem Supabase-Projekt an, richtet die Funktionen ein, baut die App und stellt sie online. In diesem Beispiel dauerte das unter einer Minute. Sie können das Fenster schließen; die Veröffentlichung läuft weiter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Veröffentlichung: Tabellen und Funktionen in Ihrem Supabase-Projekt" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ihre App ist online</h3>

<p class="mt-4">Das Fenster zeigt die Adresse, das Supabase-Projekt und bestätigt, dass alle Funktionen eingerichtet sind.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="Die App ist online mit Supabase-Projekt und Funktionen" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Nutzer melden sich in Ihrer App an? Teilen Sie Supabase die neue Adresse mit.</strong> Das Fenster zeigt unter <strong>Left for you to do</strong>, was einzutragen ist: Öffnen Sie in Supabase <strong>Authentication → URL Configuration</strong> und hinterlegen Sie dort beide Adressen. Ohne diesen Schritt leitet die Anmeldung Nutzer an die alte Adresse weiter.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Die Event-Website unter ihrer neuen Adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Die Event-Website, umgezogen von Lovable, unter ihrer neuen Adresse.</figcaption>
</figure>

<p class="mt-4">In Ihrem Supabase-Projekt sehen Sie, was angelegt wurde. Die Tabellen der App:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Die Tabellen der App in Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Und ihre Server-Funktionen:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Die Server-Funktionen der App in Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Nach dem Umzug: Die App ändern, testen und betreiben</h2>

<p class="mt-4">Ab hier arbeitet jede App gleich – unabhängig davon, welcher Weg sie hergebracht hat.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Die App ändern</h3>

<p class="mt-4">Klicken Sie auf <strong>Dev Mode</strong>. Rechts stehen die Dateien Ihrer App, links der Chat mit dem Developer Agent, und oben auf der Seite steht, unter welcher Adresse die App online ist.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode mit dem Chat des Developer Agents" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bitten Sie in Ihren eigenen Worten um eine Änderung, genau wie in Lovable. Nennen Sie die Änderung und den Wunsch, sie online zu stellen, in einer Nachricht. Für den Nährwert-Rechner aus Weg A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Füge im Header unter dem Titel eine kurze Zeile hinzu: „Free for everyone. No sign-up needed.“ Aktualisiere danach die Live-App.</p>
</blockquote>

<p class="mt-4">Der Agent zeigt zunächst, was er vorhat. <strong>Nichts ändert sich, bis Sie auf Confirm &amp; Apply klicken.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="Der Developer Agent zeigt die Änderung vor dem Anwenden" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Anschließend ändert er den Code und aktualisiert die Live-App. In diesem Beispiel dauerte das rund zwei Minuten.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="Der Agent meldet, dass die Änderung online ist" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="Der Rechner mit der neuen Zeile unter dem Titel" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Die App unter ihrer Adresse mit der Änderung.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Wenn eine Änderung die Datenbank betrifft</h3>

<p class="mt-4">Bei einer App aus Weg B funktioniert es genauso. Für die Event-Website:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Füge Events einen optionalen Text „Organizer“ hinzu: speichere ihn beim Event und zeige ihn auf der Event-Karte an, sobald er gesetzt ist. Aktualisiere danach die Live-App.</p>
</blockquote>

<p class="mt-4">Diese Änderung benötigt eine neue Spalte in der Datenbank, daher enthält der Plan eine Datei dafür. Nichts ändert sich, bis Sie auf <strong>Confirm &amp; Apply</strong> klicken.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="Der Plan enthält eine Datenbankänderung" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Danach ändert er den Code und aktualisiert die Live-App. In diesem Beispiel dauerte es etwas über eine Minute.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="Die Änderung ist abgeschlossen und veröffentlicht" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever hat die Spalte während des Updates direkt in Ihrem Supabase-Projekt angelegt: Die Tabelle „events“ besitzt nun eine Spalte mehr. <strong>Sie führen nichts von Hand aus.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="Die Tabelle events hat eine Spalte mehr" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Betrifft eine Änderung eine Server-Funktion, wird genau diese Funktion beim Update neu eingespielt. Alle anderen bleiben unverändert. Eine Änderung, die Daten löschen würde, wird Ihnen zuvor angezeigt und erst nach Ihrer Bestätigung ausgeführt.</p>

<p class="mt-4">Wenn Sie eine Änderung anfordern, ohne das Liveschalten mitzuverlangen, ändert der Agent nur den Code. Stellen Sie sie später über <strong>Update the app</strong> online.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Die App testen</h3>

<p class="mt-4">Fragen Sie im selben Chat und nennen Sie, was geprüft werden soll:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Teste die Live-App: prüfe, ob unter dem Titel die Zeile „Free for everyone. No sign-up needed.“ steht, gib dann Alter 35, Größe 70 und Gewicht 180 ein und prüfe, ob die Ergebnisse berechnet werden.</p>
</blockquote>

<p class="mt-4">Der Tester-Agent öffnet Ihre veröffentlichte App in einem eigenen Browser, klickt sich wie ein Mensch hindurch und meldet, was funktioniert und was nicht. Ein gefundenes Problem wird als Issue gespeichert, das Sie an den Developer Agent übergeben können.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Bericht des Tester-Agenten" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Der Tester arbeitet auf der App, die online ist – veröffentlichen Sie eine Änderung also zuerst, bevor Sie einen Test beauftragen. Bei einer App mit Datenbank darf er die Datenbank lesen, aber nicht verändern.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Starten, stoppen und aktualisieren</h3>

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
<td class="py-3 px-4 text-gray-800">Auf <strong>Publish</strong> klicken. Die Adresse bleibt gleich, und bei Weg B ist Supabase weiterhin verbunden; nichts muss neu eingetragen werden</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Key eines anderen Dienstes ändern</td>
<td class="py-3 px-4 text-gray-800">Keys Ihrer Server-Funktionen: <strong>Enter the keys</strong>. Andere Keys: <strong>Settings</strong>, dann <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> fragt zuvor nach. Die Adresse antwortet binnen etwa einer halben Minute nicht mehr. Projekt und Code bleiben unangetastet – und bei Weg B ebenso Tabellen, Funktionen und Daten in Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Bestätigung für Take offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Um die App wieder zu starten, klicken Sie auf <strong>Publish</strong>. Sowohl die Adresse als auch das Supabase-Projekt bleiben gespeichert.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Erneut unter derselben Adresse veröffentlichen" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ihre App verstehen</h3>

<p class="mt-4">Think4Ever kann Ihren eingebrachten Code einlesen und daraus den <strong>lebendigen Bauplan</strong> der App erstellen: Ansichten, Geschäftsabläufe, Daten, Rollen und Regeln. Öffnen Sie das Projekt und klicken Sie auf <strong>Analyze my codebase</strong>. Eine vollständige Anleitung finden Sie unter <a href="/de/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Anleitung: Bestehenden Code in einen lebendigen Bauplan verwandeln</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Einen Production-Hardening-Bericht erstellen</h2>

<p class="mt-4">Ihre Lovable-App läuft nun live auf Think4Ever, und Sie können sie aus einem Fenster heraus ändern und testen. Der letzte Schritt vor dem Einladen echter Nutzer besteht darin zu prüfen, ob der Code produktionsreif ist. Genau dafür gibt es den Production-Hardening-Bericht.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Was Production Hardening tut</h3>

<p class="mt-4">Es prüft Ihren Code anhand einer Produktionsreife-Checkliste über neun Säulen hinweg: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; und Privacy &amp; Compliance. Es funktioniert mit Code jeder Herkunft: Vibe-Coding-Plattformen wie Lovable, Coding-Agenten oder klassischen Entwicklerteams. Sie erhalten drei Ergebnisse zurück:</p>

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

<p class="mt-4">Mehr zu Bericht, Säulen und Prüfungen lesen Sie in der <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Dokumentation zu Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Prüfung starten</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Wählen Sie auf dem Startbildschirm von Think4Ever <strong>Production Hardening</strong>.</li>
<li>Importieren Sie denselben Code, den Sie zuvor umgezogen haben: Fügen Sie die öffentliche GitHub-URL ein (Sie können einen Branch wählen) oder laden Sie eine ZIP-Datei hoch. Nutzen Sie das Repository, das Lovable in Schritt 1 erstellt hat. Ist es privat, laden Sie es bei GitHub als ZIP herunter (<strong>Code → Download ZIP</strong>) und laden es hoch. Private Repositorys müssen als ZIP importiert werden.</li>
<li>Think4Ever erkennt den Tech-Stack (etwa eine React-App plus Supabase bei einer Weg-B-App) und analysiert den Code, um Geschäftsabläufe, Rollen und Berechtigungen sowie Datenobjekte zu kartieren. Die Prüfung startet, sobald diese Karte bereitsteht.</li>
<li>Ein Prüfer-Agent pro Säule arbeitet seine Prüfungen ab, und Sie können den Fortschritt Säule für Säule verfolgen. Sie können das Fenster schließen; die Prüfung läuft weiter.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Was die Prüfer ansehen</h3>

<p class="mt-4">Jeder Prüfer erhält die Konzeptzusammenfassung, das Technologieprofil, den Dateibaum des Workspace sowie zentrale Dateien wie Abhängigkeits-Manifeste, Dockerfile, CI-Konfiguration, README und Einstiegspunkte. Er kann weitere Dateien anfordern – bis zu drei Runden à acht Dateien. Werte in <code>.env</code>-Dateien werden durch bloße Variablennamen ersetzt, Dateien über 400 KB werden nie gelesen, und niemals wird das gesamte Repository ans Modell gesendet.</p>

<p class="mt-4">Die Prüfung arbeitet ausschließlich auf der Codekopie in Ihrem Think4Ever-Workspace. Sie verbindet sich niemals mit Ihrem Rechner oder dem ursprünglichen Repository. Die Lauf-Zusammenfassung sowie jedes Urteil mit Beleg und Empfehlung werden in Ihrem Projekt gespeichert.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Ihre Keys bleiben außen vor.</strong> Für Ihre Server-Funktionen eingegebene Keys gingen direkt an Ihr Supabase-Projekt und werden von Think4Ever nicht gespeichert; alle Werte in <code>.env</code>-Dateien werden auf ihre Namen reduziert, bevor etwas ans Modell geht.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bericht lesen</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Befunde beheben</h3>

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

<p class="mt-4">Diese Option verbraucht Plattform-Credits. Der Agent schreibt direkt in die Dateien Ihres Think4Ever-Workspace und führt anschließend vorhandene Tests oder Linter aus, sofern vorhanden. Er öffnet keinen Pull Request und committet nicht automatisch; committen und pushen Sie über das Fenster Version Control (GitHub, GitLab oder Bitbucket). Klicken Sie dann auf <strong>Update the app</strong> (oder bitten Sie den Agenten, die Änderung live zu stellen), damit die Korrekturen auf Ihrer Live-Adresse landen. Bei einer Weg-B-App werden alle Datenbankänderungen im Plan während des Updates angewendet, und alles, was Daten löschen würde, wird Ihnen zuvor angezeigt.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Option 2: Ihr eigener Coding-Agent (MCP)</h3>

<p class="mt-4">Kopieren Sie den Behebungsauftrag in Claude Code, Cursor oder Codex. Er enthält die Befunde, Belege, empfohlenen Korrekturen sowie die thinkMCP-Aufrufe, mit denen Ihr Tool vollständige Ergebnisse und Bewertungsregeln abruft. Ihr Tool bearbeitet Ihre lokale Codekopie über Ihr eigenes Abonnement – es werden also keine Think4Ever-Credits verbraucht.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Wichtig:</strong> Die Prüfung kontrolliert stets die Codekopie in Ihrem Think4Ever-Workspace. Wenn Sie Probleme lokal beheben, importieren Sie den Code neu oder schreiben Sie ihn über die Files-API zurück, bevor Sie die Prüfung erneut starten. Andernfalls bewertet der nächste Lauf den alten Code.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Prüfen und gehärtet halten</h3>

<p class="mt-4">Es gibt keinen gesonderten Verifikationsschritt: Der nächste Prüflauf ist die Verifikation. Klicken Sie nach jeder Korrekturrunde und vor jedem Release auf <strong>Run again</strong>. Das fängt Regressionen ab – etwa ein versehentlich zurückgekehrtes Secret oder eine entfernte Autorisierungsprüfung. Frühere Läufe bleiben im Prüfverlauf erhalten, sodass Sie Scores im Zeitverlauf vergleichen können, und <strong>PDF</strong> exportiert jeden Bericht für Team oder Kunden.</p>

<p class="mt-4">Production Hardening liest den Code, baut, startet oder testet die App jedoch nicht. Zwei Dinge ergänzen ihn sinnvoll:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Der Tester-Agent (siehe „Die App testen“) prüft die Live-App, nachdem Korrekturen veröffentlicht wurden.</li>
<li>Ein Penetrationstest vor einem großen Release, da ein Pentest die laufende Anwendung angreift – etwas, das eine statische Prüfung nicht leisten kann.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Was Sie je Weg erwarten können</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Weg</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Worauf sich der Bericht meist konzentriert</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Weg A</strong>: keine Datenbank</td>
<td class="py-3 px-4 text-gray-800">Prüfungen, die eine Datenbank oder einen Server voraussetzen – etwa Row Level Security –, werden als Not applicable markiert und fließen nicht in den Score ein. Der Schwerpunkt liegt typischerweise auf Konfiguration, Build &amp; Deploy, Performance und Frontend-Sicherheit.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Weg B</strong>: Supabase, Funktionen, KI</td>
<td class="py-3 px-4 text-gray-800">Hier greift die gesamte Checkliste. Ihre App spricht vom Browser aus mit Supabase, daher zählen auch Prüfungen zur clientseitig erreichbaren Datenbank wie Row Level Security. Lesen Sie die Befunde zu Security und Data &amp; Database zuerst und prüfen Sie genau, wie die Anmeldung jede Tabelle und Server-Funktion absichert.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Tipp:</strong> Bestätigen Sie nach dem Beheben anmeldungsbezogener Befunde, dass Sie auch den manuellen Schritt unter <strong>Left for you to do</strong> erledigt haben: beide Adressen in Supabase unter <strong>Authentication → URL Configuration</strong> eintragen. Die Prüfung liest Ihren Code, nicht Ihre Supabase-Einstellungen.</p>
</blockquote>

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
<span>Welcher Weg gilt für mich?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Das müssen Sie nicht vorab entscheiden. Nach dem Import nennt das Fenster Publish App, was es gefunden hat. Erwähnt es Supabase oder listet Server-Funktionen auf, folgen Sie Weg B; andernfalls Weg A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ziehen die Daten in meiner Lovable-App mit um?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nein. Tabellen, Regeln und Anmeldung werden in Ihrem eigenen Supabase-Projekt neu angelegt, aber Zeilen und Nutzerkonten in Lovables Datenbank verbleiben dort. Die neue Datenbank startet leer, und Nutzer registrieren sich in der umgezogenen App erneut.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Wozu brauche ich einen Anthropic-Key?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nur wenn Funktionen Ihrer App Lovables KI nutzen. Diese KI antwortet nur innerhalb von Lovable. Mit Ihrem eigenen Anthropic-Key beantwortet Claude dieselben Anfragen, ohne dass Ihre Funktionen umgeschrieben werden müssen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Speichert Think4Ever meine Keys?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nein. Ein Key, den Sie für Ihre Funktionen eingeben, geht direkt an Ihr Supabase-Projekt. Think4Ever speichert ihn nicht.</p>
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
<p>Schreiben Sie die gewünschte Änderung und die Bitte zum Veröffentlichen in eine einzige Nachricht, dann erledigt der Agent beides. Veröffentlichen Sie, bevor Sie einen Test anfordern: Der Tester-Agent prüft immer die App, die online ist.</p>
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
<p>Ja. Wählen Sie <strong>Connect a repository</strong> oder laden Sie das Repository als ZIP herunter und wählen Sie <strong>Upload a ZIP</strong>.</p>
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
<p>Einen Wunschnamen unter thinkapp.ai mit HTTPS, zum Beispiel <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Unter <strong>Your own domain</strong> können Sie außerdem Ihre eigene Domain verbinden.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ist Think4Ever mit Lovable verbunden?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nein. Wir haben diesen Leitfaden geschrieben, um Lovable-Entwicklern zu helfen, ihre Apps zu Think4Ever zu holen und hier weiterzuentwickeln.</p>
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
<p>Es gibt keine Plattformgebühr. Think Free kostet $0 und enthält 500 Credits, ein Projekt sowie Ihren eigenen KI-Key. Wenn Sie mehr als eine App umziehen, starten Think-New-Credit-Pakete bei $25 für 500 Credits mit unbegrenzten Projekten, und Sie zahlen nur für das, was Sie nutzen.</p>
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

<p class="mt-8 text-gray-600"><strong>Bereit, Ihre App umzuziehen?</strong> Starten Sie kostenlos auf <a href="/de/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, wählen Sie <strong>Analyze existing code</strong> und holen Sie Ihr Lovable-Projekt herüber.</p>
</section>