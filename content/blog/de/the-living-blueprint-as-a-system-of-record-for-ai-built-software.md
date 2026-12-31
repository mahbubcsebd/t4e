---
title: "Kontext ist nicht Absicht: Der lebendige Bauplan als verbindliche Informationsquelle für KI-entwickelte Software"
seoTitle: "Kontext ist nicht Absicht: der lebendige Bauplan für KI-Code"
description: "Wie ein lebendiger, freigegebener Bauplan KI-Coding-Agenten ergänzt – und warum er eine andere Kategorie ist als Code-Suche und Repository-Wikis."
date: "20. Oktober 2026"
readTime: "8 Min. Lesezeit"
category: "Architektur"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kontext ist nicht Absicht: Der lebendige Bauplan als verbindliche Informationsquelle für KI-entwickelte Software</h2>
<p class="text-lg font-medium text-gray-700 mb-6">Wie ein lebendiger, freigegebener Bauplan KI-Coding-Agenten ergänzt – und warum er eine andere Kategorie ist als Code-Suche und automatisch generierte Repository-Wikis. Verstehen Sie ihn als lebendige Dokumentation für KI-entwickelte Software.</p>

<p>KI hat Code billig gemacht. Sie hat Code nicht automatisch richtig gemacht.</p>

<p class="mt-4">Ein Entwickler kann Claude Code oder Cursor heute nach einer Rabattfunktion auf dem Bestellbildschirm fragen und hat innerhalb einer einzigen Sitzung einen funktionierenden Endpunkt, eine UI und Tests. Der schwierige Teil hat sich verlagert. Die Frage lautet nicht mehr „Können wir das schreiben?“, sondern „Ist das genau das, was wir vereinbart haben zu bauen, passt es zum Rest des Systems und können wir nachweisen, dass es produktionssicher ist?“ Coding-Agenten arbeiten mit dem, was gerade in ihrer Sitzung liegt. Einzelne Personen sehen jeweils ihren eigenen Ausschnitt des Systems. Keiner von beiden verfügt über eine gemeinsame, freigegebene Informationsquelle darüber, was das System eigentlich sein soll.</p>

<p class="mt-4">Diese verbindliche Quelle nennt Think4Ever den <strong>lebendigen Bauplan</strong> (Living Blueprint). Dieser Beitrag erklärt, was darin steckt, was jede Rolle in einem Lieferteam damit tut, wie er sich in bereits genutzte Coding-Agenten einklinkt und warum er eine eigene Kategorie gegenüber Code-Intelligence-Tools wie Sourcegraph und DeepWiki bildet – obwohl alle drei Fragen zu einer Codebasis beantworten können.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Was der lebendige Bauplan ist</h2>
<p>Jedes Think4Ever-Projekt erzeugt denselben Satz verknüpfter, prüfbarer Artefakte – ganz gleich, ob es mit einem Satz fachlicher Absicht startet (<strong>Design from intent</strong>) oder mit einem bestehenden Repository (<strong>Analyze existing code</strong>). Es gibt dreizehn Artefakte in fünf Familien:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Familie</th>
<th class="px-6 py-3 border border-gray-200">Artefakte</th>
<th class="px-6 py-3 border border-gray-200">Welche Frage sie klärt</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Absicht</td>
<td class="px-6 py-4 border border-gray-200">Anforderungen, Konzeptkarte, Funktionale Architektur</td>
<td class="px-6 py-4 border border-gray-200">Was bauen wir und für wen?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Verhalten</td>
<td class="px-6 py-4 border border-gray-200">Geschäftsabläufe, Geschäftsregeln, Rollen und Berechtigungen</td>
<td class="px-6 py-4 border border-gray-200">Wie soll es funktionieren, und was muss immer gelten?</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Struktur</td>
<td class="px-6 py-4 border border-gray-200">Datenobjekte, Integrationskarten und APIs, Technische Architektur und Diagramme</td>
<td class="px-6 py-4 border border-gray-200">Woraus besteht es, und wohin fließen Daten?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Erlebnis</td>
<td class="px-6 py-4 border border-gray-200">UI-Designs</td>
<td class="px-6 py-4 border border-gray-200">Was werden die Nutzer sehen?</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Auslieferung und Absicherung</td>
<td class="px-6 py-4 border border-gray-200">Anforderungsdokumente, Roadmap und Build-Plan, Bericht zur Produktionsreife</td>
<td class="px-6 py-4 border border-gray-200">Was liefern wir aus, in welcher Reihenfolge, und ist es bereit?</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Drei Eigenschaften machen ihn zu weit mehr als reiner Dokumentation:</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>Er wird freigegeben, nicht nur generiert.</strong> Anforderungen werden von ThinkBrain aus Ihrem Ziel und Ihren Antworten erstellt und anschließend von Menschen geprüft, geschärft und freigegeben. Geschäftsregeln werden in verständlicher Sprache und als kurzer Ausdruck festgehalten – samt Typ, Schweregrad und Verhalten bei Verstoß. Eine Regel wie „Benutzername ist der eindeutige fachliche Schlüssel“ trägt den Ausdruck <code>!exists(user, user.username)</code>, verknüpft sich mit den Registrierungs- und Profilabläufen und legt bei Verstoß eine 400-Ablehnung fest. Das kann ein Fachverantwortlicher unterschreiben und ein Tester ausführen.</li>
<li><strong>Er ist vernetzt.</strong> Konzeptbausteine verweisen auf Ansichten, Abläufe, Datenobjekte und Regeln. Ändern Sie einen Baustein, sehen Sie sofort, welche Abläufe, Regeln und Objekte betroffen sind – noch bevor eine Zeile Code geschrieben wird.</li>
<li><strong>Er lebt in beide Richtungen.</strong> Ausgehend vom Code stellt er den Bauplan für Systeme wieder her, die nie einen hatten. Ausgehend von der Absicht erzeugt er den Bauplan vor dem Code. In beiden Fällen bringt ein erneuter Scan nach externen Codeänderungen den Bauplan wieder auf Gleichstand, und Anforderungsdokumente werden mit einem Klick auf „Rebuild“ aus dem aktuellen Stand neu erzeugt.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="Concept-Ready-Zusammenfassung: Ein Absatz mit der Produktabsicht erzeugte 75 Bauplan-Elemente für einen KI-Altersvorsorgeplaner" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Concept-Ready-Zusammenfassung: Ein Absatz mit der Produktabsicht erzeugte 75 Bauplan-Elemente für einen KI-Altersvorsorgeplaner.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ein Bauplan, sechs Rollen</h2>
<p>Dieselben Artefakte dienen ganz unterschiedlichen Menschen. Unterschiedlich ist lediglich der erste Klick.</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Entwickler: „Schluss damit, jedem Agenten das Produkt neu zu erklären.“</h3>
<p>Der größte Zeitfresser für Entwickler sind die ersten zwanzig Minuten jeder Agenten-Sitzung: Datenmodell, Regeln und Ansichten erneut beschreiben – und dann den Agenten einfangen, wenn er ein Schema erfindet oder einen Aufrufer bricht. Ist der Bauplan über MCP angebunden, zieht sich der Agent Konzept, Datenobjekte, Regeln und geplante UI direkt, statt zu raten. Bei einem übernommenen Repository liest der Entwickler Bausteindokumentation und Geschäftsabläufe, bevor er Code anfasst.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Öffnet zuerst:</strong> Konzeptkarte und Zusammenfassungen, Datenobjekte, Geschäftsregeln, UI-Designs. <strong>Ergebnis:</strong> weniger Nach-Prompting und Nacharbeit, Agenten, die keine Schemas mehr erfinden, und schnelleres Onboarding – direkt im gewohnten Editor.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Architekten und Tech Leads: „Ihre Architektur, über jeden Agenten hinweg durchgesetzt.“</h3>
<p>Wenn zehn Agenten parallel Code schreiben, driftet die Architektur mit jeder Sitzung ein Stück weiter ab, und einmal gezeichnete Diagramme sind bis zum nächsten Sprint veraltet. Der Bauplan macht ERD, API-Verträge, Integrationskarte und benannte Regeln zur verbindlichen Quelle, die jeder Agent liest. Auswirkungen werden vor Freigabe einer Änderung im Bauplan geprüft, und vor jedem Release läuft die Produktionshärtung.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Öffnet zuerst:</strong> Technische Architektur, Datenobjekte, Integrationskarten, Konzeptkarte. <strong>Ergebnis:</strong> Architektur, die durchgesetzt statt nur dokumentiert wird, sowie sichereres Refactoring und Modernisieren von Bestandssystemen.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Produkt- und Fachbereichsleiter: „Absicht freigeben. Sicher wissen, was gebaut wurde.“</h3>
<p>Anforderungen driften zwischen Folien, Tickets und Code auseinander, und selten lässt sich prüfen, ob das Ausgelieferte dem Freigegebenen entspricht. Manager arbeiten in klarer Sprache: Ziele, Abläufe mit Erfolgs- und Fehlerpfaden, Regeln mit Schweregraden und eine klickbare UI-Vorschau. Sie geben den Build-Plan Phase für Phase frei, und jede Regel bleibt bis zum Code rückverfolgbar.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Öffnet zuerst:</strong> Anforderungen, Geschäftsabläufe, Geschäftsregeln, UI-Designs. <strong>Ergebnis:</strong> Ausgeliefert wird, was freigegeben wurde – mit deutlich weniger späten Überraschungen.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA, Sicherheit, Risiko und Compliance: „Das System prüfen, nicht nur den Diff.“</h3>
<p>Prüfer sollen zunehmend KI-generierten Code abnehmen, den niemand dokumentiert hat. Der Bauplan liefert ihnen Geschäftsabläufe, deren Fehlerpfade fertige Testskizzen sind, Regeln samt erwartetem Verhalten bei Verstößen, eine Rollen-und-Berechtigungsmatrix zum schrittweisen Testen pro Rolle, Datenfluss- und Sicherheitsdiagramme sowie einen Reifebericht mit nach Schweregrad geordneten Befunden.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Öffnet zuerst:</strong> Geschäftsabläufe, Geschäftsregeln, Rollen und Berechtigungen, Reifebericht. <strong>Ergebnis:</strong> belastbare Nachweise für Review und Audit sowie Transparenz über Code, den sie nicht selbst geschrieben haben.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Unternehmensführung: „KI-Entwicklung skalieren, ohne die Kontrolle zu verlieren.“</h3>
<p>CIOs, CTOs und CFOs finanzieren KI-Tools und externe Teams oft ohne klaren Überblick, ob das Ergebnis konsistent oder sicher ist – während Systemwissen in Köpfen, bei Dienstleistern und in Chatverläufen steckt. Der Bauplan schafft eine einheitliche, gesteuerte Quelle über Teams, Dienstleister und Agenten hinweg. Entscheider prüfen den Readiness Score und die Note jedes Release-Kandidaten, lesen die Concept Summary und fordern Roadmap-Phasen vor der Budgetfreigabe statt danach an.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Öffnet zuerst:</strong> Bericht zur Produktionsreife, Anforderungsdokumente, Roadmap-Phasen. <strong>Ergebnis:</strong> Rendite auf KI-Investitionen bei voller Kontrolle – und Wissen, das im Unternehmen bleibt.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Beratungs- und Umsetzungspartner: „Verstehen, kodifizieren, bauen, steuern.“</h3>
<p>Partner wiederholen die Systemanalyse bei jedem Projekt und verlieren Kontext zwischen Beratungs- und Umsetzungsteams. Mit dem Bauplan kartieren sie das Bestandssystem eines Kunden in der ersten Woche, einigen sich direkt am Bauplan statt auf Folien über den Umfang und übergeben Bauplan sowie neu erstellte Spezifikationen gemeinsam mit dem Code.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Öffnet zuerst:</strong> Funktionale Architektur, Anforderungsdokumente, Build-Plan. <strong>Ergebnis:</strong> eine wiederholbare Methode mit klarem Ergebnisnutzen und echtem Wissenstransfer zum Kunden.</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">Eine Änderung, jede Rolle im Bilde</h3>
<p class="text-sm leading-relaxed text-gray-700">Alle Rollen treffen bei einer einzigen Änderung zusammen. Eine Sales-Operations-Managerin gibt eine Regel frei: Jede Bestellung mit mehr als 15 % Rabatt benötigt die Freigabe einer Vertriebsleitung, und diese Freigabe wird an der Bestellung protokolliert. Wochen später bittet ein Entwickler Claude Code, Mengenrabatte für Partnerbestellungen über die API hinzuzufügen; der Agent liest die Regel über Think MCP. Sein Vorschlag wendet auf dem API-Pfad automatisch Rabatte bis zu 25 % an, woraufhin Think4Ever den Konflikt markiert und die Auswirkungen auf Pricing-API, Bestellansicht, Freigabe-Benachrichtigungen und Tests zeigt. Der Architekt prüft die Auswirkung, korrigiert sie und gibt sie frei. Geschäftsführung und Sicherheit sehen die Entscheidung protokolliert, und die Härtung läuft vor dem Release erneut. Nichts muss neu erklärt werden, und nichts geht ohne Freigabe live.</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Wie der Bauplan Claude Code und Cursor ergänzt</h2>
<p>Think4Ever versucht nicht, den Coding-Agenten zu ersetzen. Claude Code beantwortet „Wie schreibe ich diesen Code?“ Think4Ever beantwortet „Was soll dieses System sein?“ Beide verbinden sich über das Model Context Protocol, den offenen Standard, den sowohl <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a> als auch <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> für den Zugriff auf externe Tools und Datenquellen verwenden [<a href="#source-1" aria-label="1 – Anthropic, „Connect Claude Code to tools via MCP“ — https://code.claude.com/docs/en/mcp" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor), „Model Context Protocol (MCP)“ — https://docs.grok.com/build/agents-window/mcp" class="text-blue-600 hover:underline">2</a>].</p>

<p class="mt-4"><strong>Die Mechanik.</strong> Sie verbinden Ihren Agenten einmalig über <em>MCP &amp; Tools</em> mit einem Projekt. Think MCP stellt den Bauplan anschließend jedem MCP-Client bereit: Claude Code, Cursor, Codex, Windsurf und weiteren. Der Agent liest Konzepte, Abläufe, Regeln, Datenobjekte und Ansichten als strukturierte Daten. Externe Agenten laufen über Ihr eigenes Abonnement und verbrauchen keine Think4Ever-Credits.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCP stellt den Bauplan jedem MCP-Client bereit" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCP stellt den Bauplan jedem MCP-Client bereit.</figcaption>
</figure>

<p><strong>Was sich in der Praxis ändert.</strong> In einer dokumentierten Claude-Code-Sitzung bat der Entwickler den Agenten, die UI lokal aufzubauen. Der Agent entwarf nichts frei Hand: Er zog 21 fertige Ansichten als strukturierte Daten samt Seiten-Markup, globalem Stylesheet und schriftlichem Designvertrag – und hatte sofort eine navigierbare App auf localhost. Als Nächstes nach den Server-Methoden gefragt, zog er ein 23-Entitäten-ERD und die benannten Geschäftsregeln und programmierte strikt dagegen – ohne jedes Neuerklären. Eine gekürzte, simulierte Fassung dieser Sitzung finden Sie in <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">Eine Spezifikation, jeder Agent: Das agentische Entwickler-Ökosystem mit Think4Ever und MCP vereinen</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">Wo welches Tool am stärksten ist</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Aufgabenbereich</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Lebendiger Bauplan</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Code schreiben, refaktorieren und testen</td>
<td class="px-6 py-4 border border-gray-200">Primär</td>
<td class="px-6 py-4 border border-gray-200">Liefert die Spezifikation, gegen die gebaut wird</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Gedächtnis des Produkts</td>
<td class="px-6 py-4 border border-gray-200">In jeder Sitzung ein frischer Kontext, plus vom Entwickler gepflegte Instruktionsdateien: <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a> für Claude Code, <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> für Cursor [<a href="#source-3" aria-label="3 – Anthropic, „How Claude remembers your project (CLAUDE.md and auto memory)“ — https://code.claude.com/docs/en/memory" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor), „Rules“ — https://docs.grok.com/build/agents-window/rules" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">Ein persistentes, geprüftes Modell, das jeder Agent und jeder Mensch teilt</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Wer lesen und ändern darf</td>
<td class="px-6 py-4 border border-gray-200">Entwickler</td>
<td class="px-6 py-4 border border-gray-200">Entwickler, Architekten, Manager, QA, Sicherheit, Führungskräfte, Partner</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Geschäftsregeln und Abnahmekriterien</td>
<td class="px-6 py-4 border border-gray-200">Was auch immer im Prompt oder im Code steht</td>
<td class="px-6 py-4 border border-gray-200">Benannte, freigegebene Regeln mit Schweregrad und Verstoßverhalten</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Planung der Arbeit</td>
<td class="px-6 py-4 border border-gray-200">Agent plant pro Aufgabe</td>
<td class="px-6 py-4 border border-gray-200">Ein Build-Plan nach Roadmap-Phase, jeder Schritt benennt Seiten, APIs, Daten, Agent und Zielansicht; nichts läuft vor Bestätigung</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Release-Reife</td>
<td class="px-6 py-4 border border-gray-200">Tests, die der Agent schreibt</td>
<td class="px-6 py-4 border border-gray-200">39 Prüfungen über 9 Säulen, bewertet von A bis E, mit Übergabe über „Fix findings“ zurück an Ihren Agenten per MCP</td>
</tr>
</tbody>
</table>
</div>

<p>Der Regelkreis funktioniert in beide Richtungen. Härtungsbefunde gehen über <em>Fix findings</em> direkt an Claude Code oder Cursor. Außerhalb von Think4Ever geänderter Code wird neu gescannt, damit der Bauplan aktuell bleibt. Teams behalten ihren bevorzugten Editor, Agenten und ihr Modell; der Bauplan ist das, was konstant bleibt, wenn diese wechseln.</p>

<p class="mt-4"><strong>Ein Praxistipp aus dem Leitfaden:</strong> Bauen Sie Bildschirm für Bildschirm entlang der geplanten UI. Teams, die das UI-Design überspringen, überlassen es dem Coding-Tool, Ansichten zu erfinden – und das sieht man.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Abgrenzung zu Code-Suche und Repository-Wikis</h2>
<p>Sourcegraph und DeepWiki sind starke Produkte, und sie beantworten echte Fragen. Es lohnt sich jedoch, genau zu unterscheiden, welche Fragen das jeweils sind.</p>

<p class="mt-4"><strong>Sourcegraph</strong> ist eine Enterprise-Plattform für Code-Suche und Code-Intelligence. Der <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Enterprise-Tarif</a> deckt „Suche und Navigation über Ihre gesamte Codebasis“ ab, ergänzt durch <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a> („ein agentisches Code-Suchtool, das natürlichsprachliche Fragen zu Ihrer Codebasis versteht“), <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a> für „groß angelegte Codeänderungen über viele Repositories und Code-Hosts hinweg“ sowie einen <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP-Server</a>, der Agenten wie <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>, Codex und <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> mit der Code-Suche der Instanz verbindet – in Single-Tenant-Cloud oder Self-Hosted ab 16.000 US-Dollar pro Jahr [<a href="#source-5" aria-label="5 – Sourcegraph, „Pricing (Enterprise plan)“ — https://sourcegraph.com/pricing" class="text-blue-600 hover:underline">5</a>–<a href="#source-8" aria-label="8 – Sourcegraph, „Sourcegraph MCP Server“ — https://sourcegraph.com/docs/api/mcp" class="text-blue-600 hover:underline">8</a>]. Lautet die Frage „Wo wird diese Funktion über 4.000 Repositories hinweg aufgerufen?“ oder „Ändere diesen API-Aufruf überall“, ist Sourcegraph genau dafür gebaut.</p>

<p class="mt-4"><strong>DeepWiki</strong> von Cognition (dem Team hinter Devin) <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">startete im Mai 2025</a>, um „jedes öffentliche GitHub-Repo kostenlos in aktuelle Dokumentation zu verwandeln, mit der man sprechen kann“ [<a href="#source-9" aria-label="9 – Cognition, „DeepWiki (announcement, May 2025)“ — https://cognition.com/blog/deepwiki" class="text-blue-600 hover:underline">9</a>]. Laut <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Devins Dokumentation</a> „erzeugt es automatisch Architekturdiagramme, Dokumentation und Links zum Quellcode“ [<a href="#source-10" aria-label="10 – Devin Docs, „DeepWiki“ — https://docs.devin.ai/work-with-devin/deepwiki" class="text-blue-600 hover:underline">10</a>]. Sein <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP-Server</a> gibt Agenten drei Werkzeuge (<code>read_wiki_structure</code>, <code>read_wiki_contents</code> und <code>ask_question</code>) und ist für öffentliche Repositories kostenlos; private Repositories laufen über ein Devin-Konto [<a href="#source-11" aria-label="11 – Devin Docs, „DeepWiki MCP“ — https://docs.devin.ai/work-with-devin/deepwiki-mcp" class="text-blue-600 hover:underline">11</a>]. Lautet die Frage „Hilf mir, dieses Repository schnell zu verstehen“, ist DeepWiki kaum zu schlagen.</p>

<p class="mt-6">Beide sind <strong>Kontext-Engines</strong>. Sie lesen den vorhandenen Code, durchsuchen ihn oder fassen ihn zusammen. Der lebendige Bauplan ist eine <strong>verbindliche Informationsquelle für Absicht</strong>. Der Unterschied zeigt sich an fünf Stellen.</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>Beschreibend versus normativ.</strong> Eine Kontext-Engine sagt Ihnen, was der Code tut. Der Bauplan sagt außerdem, was das System tun soll – so wie es die dafür verantwortlichen Personen freigegeben haben. Wenn der Code Partnerrabatte bis zu 25 % automatisch genehmigt, die freigegebene Regel sie jedoch ohne Freigabe durch das Management bei 15 % deckelt, meldet eine Kontext-Engine korrekt 25 %. Der Bauplan schlägt wegen des Konflikts Alarm.</li>
<li><strong>Abgeleitet versus eigenständig gepflegt.</strong> Ein aus Code generiertes Wiki wird immer nur aus Code neu erzeugt; es kann keine Entscheidung tragen, die sich im Code noch nicht widerspiegelt. Bauplan-Artefakte werden von Fachverantwortlichen, Architekten und Sicherheitsteams geprüft, bearbeitet und freigegeben – und sie bleiben bestehen, wenn sich Code ändert.</li>
<li><strong>Nur Bestand versus beide Richtungen.</strong> Code-Intelligence braucht vorhandenen Code. Der Bauplan kann mit einem Absatz Produktabsicht starten, bevor eine einzige Zeile existiert (im Altersvorsorgeplaner-Beispiel: 23 Konzeptbausteine, 20 Datenobjekte, 11 Geschäftsabläufe, 9 Geschäftsregeln, 8 Integrationen und 4 Rollen), oder aus einem bestehenden Repository heraus. Beides mündet in dasselbe Modell.</li>
<li><strong>Entwicklerzielgruppe versus jede Rolle.</strong> Suchergebnisse und codeverknüpfte Wikis sind für Entwickler geschrieben. Der Bauplan präsentiert dasselbe System als Ablauf für den Analysten, als Regeln für den Fachverantwortlichen, als Berechtigungsmatrix für die Sicherheit, als ERD für den Entwickler und als Reifegradnote für die Führungskraft.</li>
<li><strong>Antworten versus Governance.</strong> Kontext-Engines helfen Ihnen, eine Frage zu beantworten oder eine Änderung vorzunehmen. Der Bauplan ergänzt die Schritte rund um die Änderung: Auswirkungsanalyse vor der Ausführung, ein freigegebener Build-Plan bevor Agenten laufen und ein Produktionsreife-Gate mit exportierbaren Nachweisen vor dem Release.</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">Die Spalten zu Sourcegraph und DeepWiki fassen die oben zitierten Anbieterseiten zusammen [<a href="#sources" class="text-blue-600 hover:underline">5–11</a>], geprüft am 19. Oktober 2026. „Nein“ bedeutet, dass auf diesen Seiten keine derartige Funktion beschrieben ist.</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Dimension</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Lebendiger Bauplan</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ausgangspunkt</td>
<td class="px-6 py-4 border border-gray-200">Bestehender Code auf Enterprise-Skala</td>
<td class="px-6 py-4 border border-gray-200">Ein bestehendes Repository</td>
<td class="px-6 py-4 border border-gray-200">Fachliche Absicht oder bestehender Code</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kernergebnis</td>
<td class="px-6 py-4 border border-gray-200">Suchergebnisse, Code-Graph, großflächige Änderungen</td>
<td class="px-6 py-4 border border-gray-200">Generiertes Wiki, Diagramme, quellcodeverknüpfte Q&amp;A</td>
<td class="px-6 py-4 border border-gray-200">13 verknüpfte Artefakte: Anforderungen, Abläufe, Regeln, Rollen, Daten, Architektur, UI, Pläne, Reife</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Quelle der Wahrheit</td>
<td class="px-6 py-4 border border-gray-200">Der Code</td>
<td class="px-6 py-4 border border-gray-200">Der Code</td>
<td class="px-6 py-4 border border-gray-200">Freigegebene Absicht, synchron gehalten mit dem Code</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Geschäftsregeln</td>
<td class="px-6 py-4 border border-gray-200">Im Code auffindbar, wenn man danach sucht</td>
<td class="px-6 py-4 border border-gray-200">Erklärt, sofern im Code vorhanden</td>
<td class="px-6 py-4 border border-gray-200">Erstklassige Artefakte, freigegeben, mit Schweregrad und Verstoßverhalten</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Primäre Nutzer</td>
<td class="px-6 py-4 border border-gray-200">Entwickler, Plattformteams</td>
<td class="px-6 py-4 border border-gray-200">Entwickler</td>
<td class="px-6 py-4 border border-gray-200">Jede Lieferrolle</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Bedient Agenten über MCP</td>
<td class="px-6 py-4 border border-gray-200">Ja</td>
<td class="px-6 py-4 border border-gray-200">Ja</td>
<td class="px-6 py-4 border border-gray-200">Ja</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Freigabe und Auswirkung vor Änderung</td>
<td class="px-6 py-4 border border-gray-200">Nein</td>
<td class="px-6 py-4 border border-gray-200">Nein</td>
<td class="px-6 py-4 border border-gray-200">Ja</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Release-Reife-Gate</td>
<td class="px-6 py-4 border border-gray-200">Nein</td>
<td class="px-6 py-4 border border-gray-200">Nein</td>
<td class="px-6 py-4 border border-gray-200">39 Prüfungen, 9 Säulen, Note A bis E</td>
</tr>
</tbody>
</table>
</div>

<p>Agenten Kontext über MCP bereitzustellen ist heute verbreitet, und der Bauplan beansprucht dies nicht exklusiv für sich. Sein entscheidender Mehrwert liegt darin, dass der übermittelte Kontext exakt jener Kontext ist, den das Fachgeschäft freigegeben hat.</p>

<p class="mt-4">Diese Tools greifen zudem ineinander. Ein Unternehmen kann Sourcegraph nutzen, um einen großen Codebestand zu durchsuchen, DeepWiki, um sich in einer Open-Source-Abhängigkeit zu orientieren, und den lebendigen Bauplan als gesteuerte Spezifikation für die Produkte, die es baut und weiterentwickelt. Die Suche zeigt, was da ist. Der Bauplan sagt, was da sein sollte – und prüft die Differenz vor der Auslieferung.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Wie das über den gesamten Lebenszyklus aussieht</h2>
<p>Der Bauplan ist kein Entwurfsdokument, das nach der Designphase in der Schublade landet. Die meisten Artefakte arbeiten durch Entwicklung, Test und Änderung hindurch aktiv weiter.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Phase</th>
<th class="px-6 py-3 border border-gray-200">Ohne lebendigen Bauplan</th>
<th class="px-6 py-3 border border-gray-200">Mit den Artefakten von Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kick-off</td>
<td class="px-6 py-4 border border-gray-200">Anforderungen in Folien und Tickets, von jedem Team anders interpretiert</td>
<td class="px-6 py-4 border border-gray-200">Freigegebene Ziele, Rollen, Epics und Stories, aus denen jedes weitere Artefakt abgeleitet wird</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Design-Review</td>
<td class="px-6 py-4 border border-gray-200">Einmal gezeichnetes Diagramm, bis zum nächsten Sprint veraltet</td>
<td class="px-6 py-4 border border-gray-200">Konzept, Abläufe, Daten und Ansichten gemeinsam erzeugt und vernetzt gehalten</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Agenten-Sitzung</td>
<td class="px-6 py-4 border border-gray-200">Der Beginn jeder Sitzung geht für erneutes Erklären von Datenmodell und Regeln drauf</td>
<td class="px-6 py-4 border border-gray-200">Der Agent zieht Schema, Regeln und Ansichten über MCP und baut dagegen</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Testen</td>
<td class="px-6 py-4 border border-gray-200">Testfälle nachträglich aus dem geschriebenen Code abgeleitet</td>
<td class="px-6 py-4 border border-gray-200">Testfälle direkt aus freigegebenen Abläufen und Verstoßpfaden der Regeln entnommen</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Release</td>
<td class="px-6 py-4 border border-gray-200">Go/No-Go aus Bauchgefühl</td>
<td class="px-6 py-4 border border-gray-200">Readiness Score, Note und priorisierte Befunde, samt Übergabe der Korrekturen an Agenten</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Änderung und Onboarding</td>
<td class="px-6 py-4 border border-gray-200">Code lesen und fragen, wer noch im Team ist</td>
<td class="px-6 py-4 border border-gray-200">Zusammenfassungen und Abläufe lesen, Auswirkung im Bauplan prüfen, für Gleichstand neu scannen</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Zwei Beispiele aus dem Leitfaden zu Design-Artefakten machen das greifbar:</p>

<div class="space-y-4">
<p><strong>Einen Bauplan aus Code wiederherstellen.</strong> Der öffentliche OpenAPI Petstore, eine Spring-Boot-API ohne Designdokument, wurde aus GitHub importiert (26 Dateien). Think4Ever gewann 10 Ansichten, 10 Geschäftsabläufe, 11 Geschäftsregeln, 6 Datenobjekte, 4 Rollen und 4 Module zurück. Regeln wie „Sitzungstoken läuft eine Stunde nach Ausstellung ab“ erschienen in klarer Sprache – bereit für einen Fachverantwortlichen zur Bestätigung oder Korrektur. Das Quell-Repository blieb unverändert.</p>

<p><strong>Ein Release an Nachweise binden.</strong> Natter, eine mit Lovable gebaute React-Messaging-App, wirkte fertig. Die Reifeprüfung las 86 Dateien in unter sechs Minuten und bewertete sie mit 57 Punkten, Note D. Der wichtigste Befund war eine fehlende serverseitige Autorisierung: Die Identität wurde vom Client geliefert, sodass jeder Nutzer sich als beliebige Person ausgeben konnte. Der Befund ging über „Fix findings“ an einen Agenten statt in die Produktion.</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Bericht zur Produktionsreife für Natter: 86 Dateien, Score 57, Note D" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Bericht zur Produktionsreife für Natter: 86 Dateien, Score 57, Note D.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Erste Schritte</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>Einstiegspunkt wählen.</strong> Starten Sie für ein neues Produkt bei der Absicht oder richten Sie <em>Analyze existing code</em> für ein bestehendes System auf ein Repository und einen Branch.</li>
<li><strong>Prüfen und freigeben.</strong> Gehen Sie Anforderungen, Abläufe und Regeln mit den jeweils Verantwortlichen durch. Lesen Sie die Regeln gemeinsam mit der Fachseite laut durch – sie sind die Entscheidungen, die am häufigsten implizit bleiben.</li>
<li><strong>Agenten verbinden.</strong> Hinterlegen Sie Think MCP einmalig in Claude Code, Cursor oder Codex und bitten Sie den Agenten, Konzept, Schema und Regeln vor dem Schreiben von Code abzurufen.</li>
<li><strong>Release absichern.</strong> Führen Sie die Produktionshärtung aus, senden Sie fehlgeschlagene Prüfungen an Ihren Agenten zurück und erzeugen Sie die Anforderungsdokumente neu, damit die Spezifikationen zum ausgelieferten Stand passen.</li>
</ol>

<p class="mt-6">Den vollständigen Walkthrough mit Screenshots für jede Phase und Rolle finden Sie im <a href="/de/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">Leitfaden zu Design-Artefakten</a>.</p>

<p class="mt-4 font-semibold text-gray-800">KI-Agenten schreiben den Code. Der lebendige Bauplan hält ihn konsistent und steuerbar.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Quellen</h2>
<p class="text-xs text-gray-400 mb-4">Die Anbieterseiten wurden am 19. Oktober 2026 geprüft.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic, „<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Connect Claude Code to tools via MCP</a>“ — <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor), „<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>“ — <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic, „<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How Claude remembers your project (CLAUDE.md and auto memory)</a>“ — <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor), „<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rules</a>“ — <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph, „<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pricing (Enterprise plan)</a>“ — <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph, „<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>“ — <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph, „<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>“ — <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph, „<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>“ — <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition, „<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (announcement, May 2025)</a>“ — <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Devin Docs, „<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>“ — <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Devin Docs, „<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>“ — <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever, „<a href="/de/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">Den Bauplan in der Praxis nutzen (Leitfaden zu Design-Artefakten)</a>“ — <a href="/de/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>