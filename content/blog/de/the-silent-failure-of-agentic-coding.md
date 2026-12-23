---
title: "Spec Drift: Das stille Scheitern der agentischen Programmierung"
seoTitle: "Spec Drift: das stille Scheitern agentischer Programmierung"
description: "Kontext ist keine Konformität: Warum Coding-Agenten Design als Leitplanke brauchen und Gap Analysis den Code an Ihre Absicht zurückbindet."
date: "23. November 2026"
readTime: "6 Min. Lesezeit"
category: "Produkt"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Einem Coding-Agenten detaillierten Kontext – selbst ein vollständiges Design – zu geben, bedeutet nicht automatisch, dass er die gewünschte Anwendung baut. Er wird etwas Lauffähiges bauen und sich dabei unmerklich von der Spezifikation entfernen. Wir nennen das Spec Drift, und der Agent selbst wird Sie nicht darauf hinweisen.</p>
<p class="mt-4">Um genau das aufzudecken, haben wir unsere neueste Funktion entwickelt: Think4Ever Gap Analysis. Das hat sie in einem realen Projekt gefunden.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Was wir gefunden haben</h2>
<p>Wir haben ein reales Kundenprojekt über den Think-MCP-Server mit Claude Code verbunden. Das komplette Design lag für den Agenten bereit: über 100 Ansichten, 34 Geschäftsabläufe, 92 Geschäftsregeln, 26 Rollen und 126 Datenobjekte. Claude Code las alles ein und baute die App Phase für Phase.</p>
<p class="mt-4">Anschließend haben wir den Code gegen das Design gemessen. Die erste Analyse einer Phase fand 72 % des Designs im Code wieder. Die erste Analyse der nächsten Phase fand 8 %.</p>
<p class="mt-4">Das lag weder an einem schwachen Prompt noch an einer fehlenden Spezifikation. Der Agent hatte alles. Die Lücken sind genau jene Sorte, die fertig aussieht, es aber nicht ist:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ansichten und Felder fehlten, während die Hauptansichten funktionierten.</li>
<li>Abläufe, die beim Standardpfad endeten – Ausnahmen, Freigaben und Folgeschritte wurden nie gebaut.</li>
<li>Geschäftsregeln wurden nicht durchgesetzt, obwohl sie im Design standen, das der Agent gelesen hatte.</li>
<li>Funktionen mit den richtigen Namen und leeren Rümpfen, die in einer Zusammenfassung wie fertig wirken.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Warum das passiert</h2>
<p>Das ist keine Schwäche eines einzelnen Tools. So arbeiten heutige Coding-Agenten:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Sie optimieren auf „es läuft“.</strong> Compiler, Tests und Browser signalisieren dem Agenten, dass der Code funktioniert. Nichts signalisiert ihm, dass der Code vollständig ist.</li>
<li><strong>Der Kontext driftet – also driftet der Code von der Spezifikation weg.</strong> Ein echtes Design ist umfangreich. Über eine lange Sitzung hinweg fallen Teile aus dem Arbeitsgedächtnis des Agenten, und plausible Annahmen füllen die Lücken. Kontextdrift ist die Ursache; Spec Drift ist das Ergebnis.</li>
<li><strong>„Fertig“ wird selbst erklärt.</strong> Der Agent entscheidet selbst, wann er aufhört, und bewertet seine eigene Arbeit.</li>
</ul>
<p class="mt-4">Geschwindigkeit und Kontext sind noch lange keine Konformität. Spec Drift geschieht still: Ohne unabhängige Prüfung gegen das Design bleibt die Lücke zwischen „es läuft“ und „es entspricht unserer Absicht“ unsichtbar, bis echte Nutzer darauf stoßen.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Design ist die Leitplanke</h2>
<p>Das ist das stärkste Argument dafür, zuerst zu entwerfen. Ohne Design ist agentisches Programmieren Ad-hoc-Arbeit: Der Agent erfindet Ansichten, Daten und Abläufe unterwegs, und niemand kann sagen, was fehlt, weil nichts definiert, was eigentlich da sein müsste.</p>
<p class="mt-4">Mit einem Design in Think4Ever hat „fertig“ eine klare Definition. Doch das Design an den Agenten zu übergeben liefert ihm nur Kontext. Eine belastbare Architektur braucht zusätzlich eine Feedbackschleife, die den Code gegen das Design misst und die Lücken zurückmeldet. Genau das fügt Gap Analysis hinzu.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Think4Ever Gap Analysis im Überblick</h2>
<p>Gap Analysis ist unsere neueste Think4Ever-Funktion. Sie zeigt, was gebaut ist und was noch fehlt: Sie vergleicht Ihr Think4Ever-Design mit dem Code in Ihrem Projekt und versieht jeden einzelnen Teil mit einer Prozentangabe.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Jeder Teil des Designs wird bewertet:</strong> Ansichten bis hin zu jedem Feld und Button, Geschäftsabläufe Schritt für Schritt, Datenobjekte, Geschäftsregeln, API-Endpunkte, Rollen und mehr. Rot heißt überwiegend fehlend, Orange teilweise gebaut, Grün fertig gebaut.</li>
<li><strong>Jeder Wert hat eine Begründung:</strong> Was gefunden wurde, was fehlt und die betroffene Codestelle direkt mit markierter Lücke.</li>
<li><strong>Befunde werden zu Aufgaben:</strong> „Create tasks from the findings“ legt jede Lücke auf das Aufgabenboard – inklusive Unteraufgabe für jeden fehlenden Punkt.</li>
<li><strong>Direkt aus Ihrem Coding-Agenten nutzbar:</strong> Claude Code, Cursor oder Codex können über MCP eine Analyse starten, die Lücken auslesen und sie beheben – zum Beispiel mit „Close the gaps of this task and check it again“.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Der geschlossene Regelkreis</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">Entwerfen &rarr; Bauen &rarr; Code zurückholen &rarr; Gap Analysis &rarr; Aufgaben &rarr; Beheben &rarr; Erneut prüfen</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>In Think4Ever entwerfen:</strong> Konzept, Abläufe, Daten, Regeln und UI-Ansichten.</li>
<li><strong>Bauen</strong> – mit Claude Code über MCP, mit Cursor, Codex oder den Think4Ever-Agenten.</li>
<li><strong>Den Code zurückholen</strong> in Think4Ever und Gap Analysis gegen das Design ausführen.</li>
<li><strong>Die Aufgabenliste erstellen</strong> direkt aus den Befunden.</li>
<li><strong>Die Aufgaben an Claude Code übergeben</strong>, beheben lassen und den korrigierten Code zurückspielen.</li>
<li><strong>Erneut prüfen</strong> und wiederholen, bis die entscheidenden Bereiche grün sind.</li>
</ol>
<p class="mt-4">Der Coding-Agent erledigt die Arbeit. Das Design entscheidet, wann sie fertig ist.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">In der Praxis: Ein reales Projekt durch den Zyklus</h2>
<p>Die folgenden Ansichten stammen aus einem realen Kundenprojekt, einem Fertigungs-ERP, das in Think4Ever entworfen und von Claude Code über MCP durch genau diesen Zyklus programmiert wurde. Identifizierende Details sind unkenntlich gemacht.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Phase</th><th class="py-3 px-4 font-bold border-b border-gray-200">Erste Analyse</th><th class="py-3 px-4 font-bold border-b border-gray-200">Nach Schließen der Lücken</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Phase 2</td><td class="py-3 px-4">72 %</td><td class="py-3 px-4">94 % einen Tag später</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Phase 3</td><td class="py-3 px-4">8 %</td><td class="py-3 px-4">87 %, dann 95 % zwei Tage später</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Gap Analysis in Think4Ever: Jede Analyse wird nach Datum und Phase gespeichert, inklusive Bewertung für jeden Teil des Designs." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Jede Analyse wird nach Datum und Phase gespeichert: Phase 3 stieg von 8 % auf 87 % und dann 95 %, Phase 2 von 72 % auf 94 %.</figcaption>
</figure>
<p class="mt-4">Bei 95 % war jedes einzelne der 90 Elemente dieser Phase gebaut. Dennoch deckte die Analyse auf, was am meisten zählt: Geschäftsregeln. Das Bestätigen eines Zuschnittplans sperrte diesen nicht wie entworfen, und für die Regel „keine Farbmischung in einer Lage“ fehlte im Code ein Ablehnungspfad. Das sind genau die Lücken, die in einer Demo durchgehen und in der Produktion scheitern – und das eigene „Fertig“-Gefühl des Agenten hatte sie nicht gemeldet.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="Das 95-%-Ergebnis der Gap Analysis: 90 Elemente geprüft, die verbleibenden Regellücken in der Zusammenfassung ausgewiesen." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Die 95-%-Analyse: 90 Elemente gegen über 1.100 Dateien geprüft, die verbleibenden Regellücken klar in der Zusammenfassung ausgewiesen.</figcaption>
</figure>
<p class="mt-4">Aus den 65 verbleibenden offenen Punkten entstanden 65 Aufgaben mit 53 Unteraufgaben – ganz ohne Agentenlauf oder Credit-Verbrauch. Die Aufgaben gehen zur Behebung an Claude Code, der Code kommt zurück, und Gap Analysis prüft erneut.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="Der Dialog „Create tasks from the findings“, der 65 offene Punkte in 65 Aufgaben mit 53 Unteraufgaben umwandelt." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Create tasks from the findings: Jede Lücke wird zu einer konkreten Aufgabe für das Team oder den Coding-Agenten.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Das Fazit</h2>
<p>Bitten Sie keinen Coding-Agenten um ein Urteil darüber, ob er genau das gebaut hat, was Sie beabsichtigt haben. Geben Sie ihm ein Design vor und messen Sie den Code anschließend jedes Mal gegen genau dieses Design.</p>
<p class="mt-4">Coding-Agenten sind schnell und leistungsfähig, und ein Design über MCP macht sie deutlich besser. Doch selbst mit vollständigem Kontext liefern sie nicht zuverlässig die beabsichtigte Anwendung. Das Design definiert, was „fertig“ bedeutet. Gap Analysis misst es, verwandelt Lücken in Aufgaben und schließt den Kreislauf, bis der Code dem Design entspricht.</p>
<p class="mt-4">Testen Sie Think4Ever Gap Analysis in Ihrem eigenen Projekt: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Mehr erfahren</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Dokumentation zur Gap Analysis</a>: Analyse starten, Ergebnisse lesen und Lücken schließen</li>
<li><a href="/de/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Tutorial: In Think entwerfen, in Claude programmieren</a>: Claude Code über MCP mit Ihrem Think4Ever-Design verbinden</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP mit Claude Code</a>: Einrichtung und Werkzeuge</li>
<li><a href="/de/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">Whitepaper: Think Design, den KI-Coding-Harness neu denken</a>: Warum Design das Fundament bildet</li>
<li><a href="/de/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Architekturgeführte agentische Entwicklung mit Think4Ever</a></li>
<li><a href="/de/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">Den Bauplan in der Praxis nutzen</a>: Design-Artefakte von Think4Ever über den gesamten SDLC einsetzen</li>
</ul>
</section>
</div>