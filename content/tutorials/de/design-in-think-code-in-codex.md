---
title: 'Anleitung: In Think entwerfen, in Codex programmieren'
date: '2026-10-15'
description: 'Erfahren Sie, wie Sie Ihre App in Think4Ever entwerfen, OpenAI Codex über MCP anbinden und Ihr Projekt direkt lokal aus dem Bauplan bauen.'
category: 'Entwicklung'
readTime: '5 Min. Lesezeit'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Überblick</h2>
<p>Sie entwerfen die Anwendung in Think4Ever – von der fachlichen Absicht bis zum freigegebenen Bauplan und den UI-Ansichten. Danach baut OpenAI Codex sie auf Ihrem Computer und liest das Design über MCP aus Think4Ever aus. Think4Ever bleibt die verbindliche Design-Quelle, während Codex den Code schreibt und testet – über Ihr eigenes OpenAI-Abonnement.</p>

<p class="mt-4">Dieser Leitfaden folgt einem realen Beispiel, <strong>AppointFlow</strong>: einem Terminbuchungssystem, das Kunden mit Dienstleistern verbindet – mit getrennten Dashboards für Kunden, Anbieter und Administratoren. Er behandelt:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Die App aus der Produktabsicht entwerfen und den Bauplan freigeben</li>
<li>Ein Design-Theme wählen und die UI-Ansichten generieren</li>
<li>Codex mit Think4Ever verbinden</li>
<li>Codex ein Build-Briefing übergeben und das Ergebnis überprüfen</li>
</ul>

<p class="mt-4">Derselbe Ablauf funktioniert mit Claude Code. Siehe <a href="/de/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Anleitung: In Think entwerfen, in Claude programmieren</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bevor Sie starten</h2>
<p>Sie benötigen:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Ein Think4Ever-Konto</li>
<li>Codex installiert und mit Ihrem OpenAI-Konto angemeldet</li>
<li>Node.js, damit Codex die npx-Bridge zur Verbindung mit Think4Ever ausführen kann</li>
<li>Einen leeren Ordner auf Ihrem Computer für die Anwendung</li>
</ul>

<p class="mt-4">Halten Sie Zugriffstokens aus Screenshots und aus Ihrer Versionskontrolle fern.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Schritt 1: Die App in Think4Ever entwerfen</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Design from intent wählen.</strong> Erstellen Sie ein Projekt und wählen Sie <strong>Design from intent &rarr; Design a system</strong>. Dieser Weg verwandelt ein Geschäftsziel in ein prüfbares Systemdesign, bevor eine Zeile Code geschrieben wird.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="Design from intent in Think4Ever wählen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Das Geschäftsziel beschreiben.</strong> Beschreiben Sie, was die Anwendung leisten soll: die Benutzer, Hauptabläufe, fachliche Vorgaben, den gewünschten Tech-Stack, Integrationen und wie Erfolg aussieht. Hängen Sie Spezifikationen oder Mockups an, sofern relevant. Klicken Sie dann auf <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="Das Geschäftsziel beschreiben" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Erste Entscheidungen klären.</strong> Think4Ever markiert Konflikte und offene Punkte in Ihrer Beschreibung, etwa einen Stack-Widerspruch, den ORM, das Zahlungsmodell oder Benachrichtigungskanäle. Wählen Sie für jeden Punkt die gewünschte Option, damit das Design nicht auf stillen Annahmen beruht, und klicken Sie auf <strong>Submit</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="Erste Entscheidungen klären" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Runden der Anforderungsanalyse durchlaufen.</strong> Jede Runde stellt gezieltere Fragen – zum Beispiel wie Buchungszeitfenster erzeugt werden, wie Anzahlungen funktionieren oder ob Kunden als Gäste buchen können. Wählen Sie die passende Option, ergänzen Sie mit <strong>Add new item</strong> eine eigene Antwort oder markieren Sie <strong>Let AI decide</strong> nur dann, wenn die Entscheidung wirklich zweitrangig ist. Klicken Sie nach jeder Runde auf <strong>Submit Answers</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="Anforderungsanalyse Runde 1" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="Anforderungsanalyse Runde 2" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>Bauplan freigeben.</strong> Prüfen Sie die zusammengestellten Ziele, Rollen, Regeln, Abläufe und technischen Entscheidungen. Korrigieren Sie alles Unvollständige oder Widersprüchliche und klicken Sie dann auf <strong>Approve &amp; Build</strong>. Damit wird die Produktdefinition in den generierten Bauplan überführt.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="Bauplan freigeben" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Theme wählen.</strong> Wählen Sie das visuelle Design-Theme, das zum Produkt passt. Klicken Sie auf <strong>Full Demo</strong>, um ein Theme zu erkunden, und anschließend auf <strong>Select Theme</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="Theme wählen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>UI generieren.</strong> Starten Sie die UI-Erstellung und warten Sie, bis sie abgeschlossen ist. Ansichten erscheinen, sobald sie fertiggestellt sind. AppointFlow erhielt 21 Ansichten für Kunden-, Anbieter- und Admin-Abläufe.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="UI-Ansichten generieren" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>Ansichten prüfen.</strong> Öffnen Sie <strong>UI Designs</strong> und kontrollieren Sie sowohl die Galerie als auch das interaktive <strong>Preview Designs</strong>-Mockup über alle wichtigen Abläufe hinweg. Beheben Sie fehlende Ansichten oder Produktentscheidungen direkt in Think4Ever, bevor Sie programmieren.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="UI-Ansichten prüfen" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Schritt 2: Codex mit Think4Ever verbinden</h2>

<p>Sie verbinden sich einmalig. Danach kann jede Codex-Sitzung auf Ihrem Computer Ihre Think4Ever-Designs lesen.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Öffnen Sie in Ihrem Think4Ever-Projekt <strong>MCP &amp; Tools &rarr; Codex</strong>.</li>
<li>Klicken Sie auf <strong>Create token</strong> und kopieren Sie das Token sofort – es wird nur einmal angezeigt. Später können Sie Tokens unter <strong>API &rarr; Access Tokens</strong> verwalten oder widerrufen.</li>
<li>Kopieren Sie den erzeugten Konfigurationsblock in Ihre Codex-Konfigurationsdatei <code>~/.codex/config.toml</code>. Codex erreicht den HTTP-Server von Think4Ever über die mcp-remote-Bridge. Der Block sieht mit Ihrer eigenen Serveradresse und Ihrem Token wie folgt aus:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>[mcp_servers.think4ever]
command = "npx"
args = [
  "-y", "mcp-remote",
  "https://YOUR_THINK_CELL/mcp",
  "--header", "Authorization: Bearer tf_YOUR_TOKEN"
]</code></pre>
</div>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li>Speichern Sie die Datei und starten Sie Codex neu. Die Think4Ever-Tools werden in der neuen Sitzung geladen.</li>
<li>Verbindung prüfen: Bitten Sie Codex, seine Think4Ever-Tools aufzulisten oder Ihr aktives Projekt zu nennen.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="MCP & Tools – Codex-Bereich in Think4Ever" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Committen Sie das Token niemals in Ihr Repository.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Schritt 3: Codex das Build-Briefing geben</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Build mit Codex wählen.</strong> Klicken Sie unter UI Designs auf <strong>Build UI</strong>. Wählen Sie unter <strong>How do you want to build it?</strong> die Option <strong>Codex</strong>. Codex baut lokal auf Ihrem Rechner über Ihr OpenAI-Abonnement, es werden also keine Think4Ever-Credits verbraucht.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="Codex in UI Designs auswählen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Briefing kopieren.</strong> Das Codex-Panel fasst die einmalige Verbindung zusammen (samt Link zu <strong>Open the connection guide</strong>) und zeigt ein projektspezifisches Build-Briefing. Klicken Sie auf <strong>Copy the brief</strong>. Das Briefing nennt Projekt und Konzept und weist Codex an, vor dem Schreiben von Code das aktive Konzept, die technischen Anforderungen, jeden Konzeptbaustein und jedes UI-Design zu laden. Kopieren Sie es neu, wann immer Sie das Projekt wechseln oder das Konzept neu bauen.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Build-Briefing aus dem Codex-Panel kopieren" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Leeren Projektordner öffnen.</strong> Erstellen oder wählen Sie in Codex einen leeren Ordner und öffnen Sie ihn als Projekt-Root. Codex schreibt dort die Anwendung und seine Projektinstruktionen hinein.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Leeren Projektordner in Codex öffnen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Briefing einfügen und absenden.</strong> Starten Sie eine neue Aufgabe, fügen Sie das gesamte Briefing ein und senden Sie es ab. Lassen Sie Codex das Design aus Think4Ever laden, bevor es Dateien anlegt. Das Briefing weist Codex außerdem an, bei unklaren Spezifikationen nachzufragen statt zu raten und seinen Code vor Abschluss gegen die Härtungs-Checkliste von Think4Ever zu prüfen.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="Briefing einfügen und an Codex senden" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Schritt 4: Die App bauen und überprüfen</h2>

<p>Codex erstellt das Grundgerüst der Anwendung, installiert Abhängigkeiten, führt Prüfungen aus und vergleicht das Ergebnis mit dem Think4Ever-Design. Bestätigen Sie jeden Befehl nur dann, wenn er zu Ihrem Projekt und Ihrer Umgebung passt.</p>

<p class="mt-4">Prüfen Sie nach Abschluss, dass:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Der Tech-Stack den technischen Anforderungen in Think4Ever entspricht</li>
<li>Jede wichtige Ansicht aus Think4Ever über eine Route oder einen App-Zustand erreichbar ist</li>
<li>Rollen, Berechtigungen, Validierung, Fehlerzustände und Geschäftsregeln im Code durchgesetzt sind</li>
<li>Layout, Formulare, Navigation und responsives Verhalten den UI-Designs entsprechen</li>
<li>Tests und Production-Build bestehen und die App aus einem sauberen Checkout startet</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">Nützliche Folge-Prompts</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>„Compare the current app with every Think UI design and list the remaining differences before changing code.“</em></li>
<li><em>„Run the tests and production build, fix failures, then summarize the commands and results.“</em></li>
<li><em>„Reload the Think role definitions and check every route for missing permission enforcement.“</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Fehlerbehebung</h2>

<p class="mt-4"><strong>Codex sieht die Think4Ever-Tools nicht.</strong> Starten Sie Codex nach einer Änderung an <code>config.toml</code> neu. Startet die Bridge nicht, prüfen Sie, ob Node.js und npx installiert sind.</p>

<p class="mt-4"><strong>Authentifizierungsfehler.</strong> Erstellen Sie ein neues Token in Think4Ever, ersetzen Sie das alte in <code>config.toml</code> und starten Sie Codex neu. Widerrufen Sie jedes Token, das offengelegt wurde.</p>

<p class="mt-4"><strong>Codex öffnet das falsche Design.</strong> Kopieren Sie ein frisches Build-Briefing und prüfen Sie dessen Projekt- und Konzept-IDs.</p>

<p class="mt-4"><strong>Die App driftet vom Design weg.</strong> Bitten Sie Codex, die relevanten Think4Ever-Ansichten und Geschäftsregeln neu zu laden, bevor weiterer Code geändert wird.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Referenzen</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/de/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Anleitung: In Think entwerfen, in Claude programmieren</a> – derselbe Workflow mit Claude Code</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAI Codex MCP-Dokumentation</a></li>
</ul>
</section>

</div>