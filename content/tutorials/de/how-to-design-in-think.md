---
title: 'Anleitung: In Think entwerfen, in Claude programmieren'
date: '2026-10-07'
description: 'Erfahren Sie, wie Sie Claude Code über den Think-MCP-Server mit Ihrem Think4Ever-Bauplan verbinden und Ihr Projekt bauen, testen und synchron halten.'
author: 'Sunil'
category: 'Entwicklung'
readTime: '5 Min. Lesezeit'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Überblick</h2>
<p>Think4Ever hält das Design Ihres Projekts vor: Konzepte, Anforderungen, Abläufe, UI-Ansichten und Aufgaben. Claude Code schreibt den Code. Der Think-MCP-Server verbindet beide, sodass Claude Code Ihr Think-Design liest und dagegen baut.</p>

<p class="mt-4">Dieser Leitfaden zeigt Ihnen, wie Sie:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>ein Claude-Code-Projekt in etwa zwei Minuten mit Think4Ever verbinden</li>
<li>auswählen, wie und wo der Code gebaut wird</li>
<li>die App auf einer öffentlichen Think4Ever-URL bauen, testen und ausführen</li>
<li>Think4Ever und Ihren Code synchron halten</li>
</ul>

<p class="mt-4">Dieselben Schritte funktionieren mit jedem Coding-Agenten, der MCP unterstützt, etwa Cursor oder OpenAI Codex.</p>

<p class="mt-4"><strong>Für wen sich das eignet.</strong> Wenn Sie allein an einem kleinen Projekt arbeiten, reicht Claude Code womöglich für sich. Nutzen Sie Think4Ever gemeinsam mit Claude Code, sobald mehrere Entwickler an einem Projekt arbeiten oder Sie die zugrunde liegenden Geschäftsabläufe sichtbar und steuerbar halten müssen. Think4Ever bewahrt das gemeinsame „Gehirn“ des Projekts, sodass Teammitglieder parallel aus ihren eigenen Claude-Code-Sitzungen arbeiten können.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Wie die Komponenten zusammenspielen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Wie die Komponenten zusammenspielen</figcaption>
</figure>

<p>Claude Code liest das Design aus Ihrem Think4Ever-Projekt und schreibt den Code in den Think4Ever-Workspace, wo die App läuft.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bevor Sie starten</h2>
<p>Sie benötigen:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Ein Think4Ever-Konto und ein Projekt mit vorliegendem Konzept (Anforderungen, Abläufe und idealerweise UI-Ansichten)</li>
<li>Claude Code installiert unter Windows oder macOS</li>
<li>Einen leeren Ordner auf Ihrem Computer für dieses Projekt</li>
<li>Optional: Git oder eine andere Versionskontrolle, falls Sie den Code in Ihrem eigenen Repository halten möchten</li>
</ul>

<p class="mt-4"><strong>Tipp:</strong> Entwerfen Sie die UI-Ansichten in Think4Ever, bevor Sie mit dem Programmieren starten. Die Demo-App übersprang diesen Schritt, sodass Claude Code die Ansichten selbst entwarf. Wenn Ansichten zuerst in Think4Ever geplant werden, wird die App Ansicht für Ansicht dagegen gebaut – und das Ergebnis wirkt deutlich stimmiger.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Schritt 1: Claude Code mit Think4Ever verbinden</h2>
<p>Sie verbinden sich einmal pro Projekt. Das dauert rund zwei Minuten.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Erstellen Sie einen Ordner für das Projekt auf Ihrem Computer, öffnen Sie ein Terminal, wechseln Sie mit <code>cd</code> hinein und starten Sie Claude Code.</li>
<li>Öffnen Sie in Think4Ever Ihr Projekt und wählen Sie <strong>MCP &amp; Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="Menü MCP & Tools" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Klicken Sie auf <strong>Create token</strong> und kopieren Sie das Token sofort. Es wird nur einmal angezeigt. Später können Sie Tokens unter <strong>API → Access Tokens</strong> verwalten oder widerrufen.</li>
<li>Kopieren Sie den Befehl <strong>Add the server</strong> von derselben Seite. Er sieht folgendermaßen aus:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="Seite MCP Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>Fügen Sie den Befehl in Ihr Terminal oder in Claude Code ein und lassen Sie ihn ausführen. Claude Code bestätigt, dass der Think4Ever-MCP-Server hinzugefügt und verbunden ist.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Terminal-Einrichtung mit Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Starten Sie Claude Code im selben Ordner neu. Tools eines neuen MCP-Servers werden erst in einer neuen Sitzung geladen. Mit <code>/mcp</code> können Sie prüfen, ob sie geladen sind.</li>
<li>Verbindung prüfen: Fragen Sie Claude Code zum Beispiel <em>„Siehst du mein Think4Ever-Projekt?“</em> Es sollte Ihren Projektnamen nennen.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Verbindung mit Claude Code prüfen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Um die Einrichtung im Team zu teilen, bietet dieselbe Seite auch <code>--scope user</code> (in jedem Projekt verfügbar) sowie eine <code>.mcp.json</code>-Datei, die Sie ins Repo committen können. Legen Sie Ihr Token niemals in einer Datei ab, die Sie committen. Lassen Sie die gemeinsame Datei das Token aus einer Umgebungsvariablen lesen, und jede Person erstellt ihr eigenes Token.</p>

<p class="mt-4">Sobald die Verbindung steht, kann Claude Code die Think-MCP-Tools nutzen, um Ihr Projekt zu lesen und zu bearbeiten:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Bereich</th><th class="px-6 py-3 border border-gray-200">Was der Agent tun kann</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Projects</td><td class="px-6 py-4 border border-gray-200">Projekte auflisten, abrufen, erstellen und aktualisieren</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Concept</td><td class="px-6 py-4 border border-gray-200">Aktives Konzept abrufen, Technologieoptionen auflisten</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Tasks</td><td class="px-6 py-4 border border-gray-200">Aufgaben auflisten, einzelne Aufgabe abrufen</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Files</td><td class="px-6 py-4 border border-gray-200">Dateibaum abrufen, Dateien durchsuchen, in Dateien suchen, suchen und ersetzen, Dateien löschen</td></tr>
</tbody>
</table>
</div>

<p>Um alle Tools zu sehen, öffnen Sie in Ihrem Think4Ever-Projekt <strong>MCP &amp; Tools → Tools &amp; Test</strong> und klicken Sie auf <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="Liste der MCP-Tools" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Schritt 2: Auswählen, wie gebaut wird</h2>
<p>Fragen Sie Claude Code, wie Sie dieses Projekt entwickeln können – zum Beispiel: <em>„Welche Entwicklungsoptionen haben wir?“</em> Sie müssen nicht extra lokal oder Cloud angeben. Der Think-MCP-Server teilt Claude Code die Optionen bereits mit, und es listet sie für Sie auf.</p>

<p class="mt-4">In jedem Szenario entwerfen Sie in Think4Ever. Was sich ändert, ist lediglich, wer den Code schreibt und wo er läuft.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Szenario</th>
<th class="px-6 py-3 border border-gray-200">Wer baut</th>
<th class="px-6 py-3 border border-gray-200">Wo es läuft</th>
<th class="px-6 py-3 border border-gray-200">KI-Nutzung</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. In Think4Ever entwerfen, in Think4Ever bauen</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever-Agenten (Developer, Database, Security, Test Cases und weitere) schreiben den Code aus Ihrem Design</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever Cloud</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever-KI-Credits</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. In Think4Ever entwerfen, lokal mit Claude Code bauen</td>
<td class="px-6 py-4 border border-gray-200">Claude Code liest das Design über MCP und baut die App in Ihrem lokalen Ordner</td>
<td class="px-6 py-4 border border-gray-200">Ihr Rechner. Sie betreiben App-Server, Datenbank und Dienste lokal (z. B. Node und MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Ihr Claude-Code-Tarif</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. In Think4Ever entwerfen, über Claude Code in der Think4Ever Cloud bauen (empfohlen)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code liest das Design und schreibt den Code direkt in Ihren Think4Ever-Workspace</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever-Cloud-Tools: App-Server, Datenbank, Dienste und eine öffentliche URL</td>
<td class="px-6 py-4 border border-gray-200">Ihr Claude-Code-Tarif</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code verwendet dafür mitunter eigene Bezeichnungen. In der Demo nannte es diese „Develop inside Think4Ever“ (Szenario 1), „Develop locally with me“ (Szenario 2) und „Hybrid“ (Szenario 3).</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Entwicklungsoptionen in Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Empfohlen: Szenario 3.</strong> Claude Code übernimmt das Programmieren über Ihren eigenen Tarif, und Think4Ever hält Design, gehostete App und Datenbank zentral an einem Ort für Ihr Team.</p>

<p class="mt-4">Bei Szenario 3 fragt Claude Code anschließend, <strong>wie der Code innerhalb von Think4Ever gebaut werden soll</strong>. Wählen Sie <strong>I write it into Think4Ever</strong>. Claude Code schreibt dann jede Datei direkt in Ihren Think4Ever-Workspace. Die anderen Optionen übergeben das Programmieren an Think4Ever-Agenten – das entspricht Szenario 1 und verbraucht Think4Ever-KI-Credits.</p>

<p class="mt-4">Falls Claude Code dennoch beginnt, Dateien lokal anzulegen, sagen Sie ihm <em>„not locally“</em>. Es fragt dann, ob das lokale Grundgerüst gelöscht werden soll, und wechselt zum Schreiben direkt in Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Auswahl, wie Code gebaut wird" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Schritt 3: Die App bauen, testen und ausführen</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Entwicklung starten.</strong> Weisen Sie Claude Code an, mit dem Bauen zu beginnen. Es schreibt Dateien in Ihr Think4Ever-Projekt, und Sie können im Datei-Explorer verfolgen, wie sie nach und nach erscheinen.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Entstehende Dateien in Think4Ever beobachten" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Dienst starten.</strong> Bitten Sie Claude Code, den Service zu starten. Think4Ever hostet die App und stellt eine öffentliche URL bereit, die jeder öffnen kann. Teilen Sie diese URL mit Claude Code.</li>
<li><strong>Claude Code testen lassen.</strong> Claude Code öffnet die öffentliche URL in einem Browser, prüft die Seiten und behebt gefundene Fehler. Das gesamte Debugging erfolgt direkt in Claude Code.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code testet die App" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Demodaten hinzufügen.</strong> Eine neue App ist leer. Bitten Sie Claude Code um <em>„also add demo data“</em>. In der Demo legte es ein Seed-Skript mit Demo-Künstlern und Tracks samt Coverbildern an.</li>
<li><strong>Auch Think4Ever Probleme beheben lassen.</strong> Der Think4Ever-Agent kann Fehler in dem von Claude Code eingereichten Code erkennen. Übergeben Sie diese aus Think4Ever heraus zur Behebung – so arbeiten zwei Agenten am selben Projekt.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever und Claude Code arbeiten zusammen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Prüfen und iterieren.</strong> Öffnen Sie die öffentliche URL, kontrollieren Sie die App und bitten Sie Claude Code um gewünschte Design- oder Feature-Änderungen.</li>
</ol>

<p class="mt-4"><strong>Steuern, wie intensiv Claude Code nachdenkt.</strong> In Claude Code können Sie die Denkintensität (z. B. high, medium oder max) festlegen. Ein höherer Wert bedeutet gründlicheres Nachdenken bei jedem Schritt und entsprechend mehr Token-Verbrauch.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tipps und Fehlerbehebung</h2>

<p class="mt-4"><strong>Claude Code baut lokal, obwohl ich „in Think4Ever bauen“ vorgegeben habe.</strong> Claude Code befolgt Anweisungen nicht immer streng. Es baut und testet manchmal zuerst auf Ihrem Rechner und überträgt erst danach in Think4Ever. Wenn Sie das nicht wünschen, sagen Sie zu Beginn klar: <em>„Do not run anything locally. Build and run only inside Think4Ever.“</em> Erinnern Sie daran, falls es davon abweicht.</p>

<p class="mt-4"><strong>Zwei Agenten überschreiben gegenseitig ihren Code.</strong> Lassen Sie Claude Code und den Think4Ever-Agenten niemals gleichzeitig dieselben Dateien ändern. Warten Sie, bis einer fertig ist, oder stoppen Sie einen, bevor der andere startet.</p>

<p class="mt-4"><strong>Die App in Think4Ever zeigt meine letzten Änderungen nicht an.</strong> Möglicherweise deployt Claude Code noch oder hat lokal gebaut und noch nicht übertragen. Warten Sie, bis das Deployment abgeschlossen ist, und starten Sie die App dann erneut in Think4Ever.</p>

<p class="mt-4"><strong>Verbindungen zeigen nach dem Umzug des Codes auf eine lokale Datenbank.</strong> Code, der ursprünglich für Ihren Rechner geschrieben wurde (Datenbanklinks, Verbindungsstrings), muss angepasst werden, bevor er in Think4Ever läuft. Bitten Sie Claude Code, diese für die Think4Ever-Umgebung zu korrigieren.</p>

<p class="mt-4"><strong>Das Konzept in Think4Ever ist nach dem Programmieren veraltet.</strong> Bitten Sie Think4Ever um einen erneuten Scan des Codes. Dadurch werden Projektstruktur und Konzepte wieder abgeglichen.</p>

<p class="mt-4"><strong>Versionskontrolle.</strong> Sie haben zwei Möglichkeiten: Halten Sie den Code lokal und binden Sie Git oder SVN von Ihrem Rechner aus an, oder nutzen Sie die Versionskontrolle von Think4Ever. Wählen Sie das Modell, das zu Ihrem Team passt.</p>

<p class="mt-4"><strong>Im Team arbeiten.</strong> Geben Sie Teammitgliedern Zugriff auf das Think4Ever-Projekt. Jedes Teammitglied verbindet seine eigene Claude-Code-Sitzung (Schritt 1) und arbeitet parallel, ohne die Arbeit der anderen zu beeinträchtigen.</p>

<p class="mt-4"><strong>Weitere Coding-Agenten.</strong> Cursor, OpenAI Codex und andere Agenten mit MCP-Unterstützung verbinden sich auf dieselbe Weise und erhalten dieselben Think-MCP-Tools.</p>
</section>

</div>