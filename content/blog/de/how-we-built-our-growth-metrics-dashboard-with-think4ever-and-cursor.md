---
title: "Wie wir unser Wachstums-Dashboard mit Think4Ever und Cursor bauten"
seoTitle: "Unser Wachstums-Dashboard mit Think4Ever und Cursor"
description: "System in Think4Ever entwerfen, Build-Brief an Cursor übergeben und Ergebnis am Entwurf prüfen: So entstand unser Growth-Dashboard in zwei Tagen."
date: "17. November 2026"
readTime: "8 Min. Lesezeit"
category: "Produkt"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Jedes interne Werkzeug bei Think4Ever beginnt als Entwurf in Think4Ever und endet als Code, den ein KI-Coding-Agent schreibt. Wir entwerfen das System in Think4Ever und übergeben dann einem passenden Agenten einen Build-Brief: Codex, Claude oder — wie in diesem Beitrag — Cursor.</p>
<p class="mt-4">Hier ist ein konkretes Beispiel: das Dashboard, mit dem unsere Geschäftsleitung das Wachstum von Think4Ever verfolgt. Es folgt demselben Ablauf wie unser Tutorial <a href="/de/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Entwerfen in Think, coden in Codex</a> — nur dass hier Cursor den Code schreibt.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Das fertige Dashboard: jede Datenquelle an einem Ort." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Das fertige Dashboard: jede Datenquelle an einem Ort.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Das Problem: unsere Zahlen lagen an acht Orten</h2>
<p>Unsere Wachstumsdaten verteilten sich über acht Werkzeuge, von denen jedes einen anderen Teil des Funnels maß — mit überschneidenden Zahlen und ohne einfache Möglichkeit zur Bereinigung. Die Geschäftsleitung wollte eine zentrale Sicht darauf, wie Akquise und Konversion laufen und wo die größten Reibungspunkte liegen — vom ersten Anzeigenkontakt bis zur Projekterstellung.</p>
<p class="mt-4">Also nahmen wir uns vor, ein einziges Dashboard zu bauen, das:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>jeden Monat neue Konten und den gesamten Funnel von der Anzeigenimpression bis zur Projekterstellung erfasst</li>
<li>Werbeausgaben nach Plattform sowie Landingpage-Besuche nach Kanal anzeigt</li>
<li>Daten aus HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn und Google Ads abruft</li>
<li>ausschließlich unserem Team den Login per Unternehmens-Single-Sign-On erlaubt</li>
</ul>
<p class="mt-4">Darin hat jede Person genau eine von drei Rollen:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Rolle</th><th class="py-3 px-4 font-bold border-b border-gray-200">Wer</th><th class="py-3 px-4 font-bold border-b border-gray-200">Was sie tun dürfen</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">Das Team, das das Dashboard baut</td><td class="py-3 px-4">Alles: Datenquellen verbinden und synchronisieren, Daten bearbeiten und Kennzahlen für die Leitung aufbereiten</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">Geschäftsleitung und alle, die die Zahlen brauchen</td><td class="py-3 px-4">Jede Kennzahl ansehen</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">Das Marketingteam</td><td class="py-3 px-4">Alles, was Leseberechtigte dürfen, plus den Anzeigen-Uploader: eine Anzeige einmal hochladen und bei Meta, LinkedIn und Google Ads veröffentlichen</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Schritt 1: In Think4Ever entwerfen</h2>
<p>Wir haben nicht im Code-Editor gestartet, sondern in Think4Ever — mit Design from intent.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Das Ziel beschreiben.</strong> Wir hielten fest, welche Metriken wir brauchten, wie sie in Bereiche gegliedert werden, wer das Dashboard nutzt und wie „fertig“ aussieht.</li>
<li><strong>Große Entscheidungen vorab klären.</strong> Think4Ever stellte offene Fragen gleich zu Beginn: wie oft Daten aktualisiert werden, welche Datenbank genutzt wird, wie ein aktiver Nutzer definiert ist und wie jede Datenquelle angebunden wird.</li>
<li><strong>Die Anforderungsfragen beantworten.</strong> In drei Runden legten wir Metrikdefinitionen, Zeiträume und Zugriffsregeln fest. Die KI durfte nur dort entscheiden, wo eine Wahl nicht ins Gewicht fiel.</li>
<li><strong>Den Bauplan genehmigen.</strong> Wir prüften Ziele, Rollen, Regeln, Abläufe und technische Entscheidungen und klickten dann auf Approve &amp; Build.</li>
<li><strong>Die Bildschirme prüfen.</strong> Think4Ever erzeugte alle neun Bildschirme, vom Login bis zu Verlaufsnotizen. Wir prüften sie in Preview Designs und schlossen Lücken, bevor auch nur eine Zeile Code existierte.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Anforderungen: Ziele, Rollen und Funktionen, abgestimmt vor dem ersten Code." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Anforderungen: Ziele, Rollen und Funktionen, abgestimmt vor dem ersten Code.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Der Bauplan in Think4Ever: jeder Bildschirm und jeder Block des Dashboards." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Der Bauplan in Think4Ever: jeder Bildschirm und jeder Block des Dashboards.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="Die neun erzeugten Bildschirme, bereit zur Prüfung." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Die neun erzeugten Bildschirme, bereit zur Prüfung.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Die Ansicht Data Sources wie in Think4Ever entworfen." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Die Ansicht Data Sources wie in Think4Ever entworfen.</figcaption>
</figure>
<p class="mt-4">Das Ergebnis war eine einzige verbindliche Quelle: jede Kennzahl definiert und jeder Bildschirm abgestimmt. Genau das machte den nächsten Schritt so schnell.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Schritt 2: Das Design an Cursor übergeben</h2>
<p>Sobald das Design freigegeben war, ließen wir Cursor den Code schreiben. Cursor liest den Entwurf direkt über MCP aus Think4Ever, sodass bei einer kopierten Spezifikation nichts verloren geht. Unsere <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP-Dokumentation</a> erklärt, wie Claude, Codex und Cursor angebunden werden.</p>
<p class="mt-4"><strong>Cursor einmalig verbinden.</strong> Öffnen Sie im Projekt MCP &amp; Tools und erstellen Sie ein Zugangstoken. Fügen Sie den think4ever-Server zu den MCP-Einstellungen von Cursor hinzu, starten Sie Cursor neu und prüfen Sie, ob die think4ever-Tools geladen sind. Die Schritte entsprechen exakt unserem Tutorial <a href="/de/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Entwerfen in Think, coden in Codex</a>.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="Think4Ever liefert das Setup-Snippet für Cursor. Ihr Token wird nur einmal angezeigt." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever liefert das Setup-Snippet für Cursor. Ihr Token wird nur einmal angezeigt.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="Think4Ever in Cursor verbunden." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever in Cursor verbunden.</figcaption>
</figure>
<p class="mt-4"><strong>Build-Brief kopieren.</strong> Klicken Sie unter UI Designs auf Build UI und kopieren Sie den Brief. Er weist den Agenten an, vor der ersten Codezeile Konzept, technische Anforderungen und Bildschirmentwürfe zu laden.</p>
<p class="mt-4"><strong>In einem leeren Ordner starten.</strong> Wir öffneten einen frischen Ordner in Cursor, fügten den Brief ein und ließen Cursor das Design abrufen.</p>
<p class="mt-4">Daraufhin baute Cursor eine Anwendung mit Node.js und Express, MySQL-Datenbank und schlichtem JavaScript-Frontend. Es band die Datenquellen an und setzte jeden Bildschirm entlang des genehmigten Designs um. Der Build läuft in Cursor und verbraucht daher keine think4ever-Credits.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor baut das Dashboard anhand des think4ever-Entwurfs." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor baut das Dashboard anhand des think4ever-Entwurfs.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Den Code zurückholen</h3>
<p>Um Design und Code im Gleichschritt zu halten, verbanden wir das Projekt über die Versionskontrolle von Think4Ever mit GitHub. Ein Push aus Cursor und ein Pull in Think4Ever genügten, damit Think4Ever den Code las und abbildete, was Cursor gebaut hatte.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Der Code des Dashboards auf GitHub." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Der Code des Dashboards auf GitHub.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="Think4Ever liest den Code wieder ein und verknüpft ihn mit dem Entwurf." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever liest den Code wieder ein und verknüpft ihn mit dem Entwurf.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Wie die Teile zusammenpassen: Jede Quelle landet in einer Datenbank, bevor das Dashboard sie liest." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Wie die Teile zusammenpassen: Jede Quelle landet in einer Datenbank, bevor das Dashboard sie liest.</figcaption>
</figure>
<p class="mt-4">Think4Ever prüfte den Code zudem gegen unsere eigenen Build-Regeln. Es merkte an, dass alle API-Routen in einer einzigen Serverdatei statt in getrennten Ordnern liegen. Für ein internes Tool ist das vorerst in Ordnung, und unsere Production-Hardening-Prüfung zeigt uns rechtzeitig, wann eine Aufteilung vor weiterem Wachstum nötig wird.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Schritt 3: Gegen das Design prüfen</h2>
<p>Weil das Design in Think4Ever liegt, gibt es auf die Frage „Ist es fertig?“ eine klare Antwort. Wir baten Cursor, seine Arbeit gegen den Bauplan zu prüfen:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Jeder entworfene Bildschirm hat eine eigene Seite</li>
<li>Die Metrikdefinitionen im Code stimmen mit den vereinbarten überein</li>
<li>Rollen greifen: Leseberechtigte können keine Daten ändern oder Quellen synchronisieren</li>
<li>Jedes Diagramm besitzt Leer-, Lade- und Fehlerzustände</li>
<li>Tests und Build laufen aus einem frischen Checkout sauber durch</li>
</ul>
<p class="mt-4">Sobald der Code abwich, diskutierten wir nicht mit dem Agenten. Wir wiesen ihn an, die jeweiligen Bildschirme und Regeln erneut aus Think4Ever zu laden und die Lücke zu schließen. Wollten wir etwas ändern, passten wir zuerst das Design an und ließen Cursor anschließend aus dem aktualisierten Brief neu bauen.</p>
<p class="mt-4">Vom ersten Prompt bis zu einem Dashboard, das das Team jeden Tag nutzt, vergingen zwei Tage — inklusive paralleler Änderungen mehrerer Teammitglieder.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ein Design, viele Coding-Agenten</h2>
<p>Das Dashboard ist kein Einzelfall. Jedes interne Tool folgt demselben Kreislauf: in Think4Ever entwerfen, mit dem für die Aufgabe besten KI-Coding-Agenten bauen und das Ergebnis gegen das Design prüfen.</p>
<p class="mt-4">So wählen wir den Agenten passend zum Projekt, ohne unsere Arbeitsweise zu ändern: Cursor, wenn wir im Editor bleiben wollen, Codex für längere autonome Läufe und Claude zum Prüfen und Aufdecken von Logiklücken. Wie Claude Code als Builder eingerichtet wird, zeigt unser Tutorial <a href="/de/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Entwerfen in Think, coden in Claude</a>. Design, Regeln und Checkliste bleiben identisch.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Ein Design in Think4Ever speist jeden Coding-Agenten." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Ein Design in Think4Ever speist jeden Coding-Agenten.</figcaption>
</figure>
<p class="mt-4">Weitere so entstandene Tools sind ein Werkzeug für unser Early-Builders-Programm sowie Research Hub, das verfolgt, was bereits erledigt ist und was noch fehlt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Was wir gelernt haben</h2>
<p><strong>Metriken vor dem Code definieren.</strong> Die meisten Dashboard-Fehler sind Definitionsfehler. Schon in den Anforderungen zu klären, was als aktiver Nutzer zählt, ersparte uns Nacharbeit.</p>
<p class="mt-4"><strong>Das Design ändern, nicht den Prompt.</strong> Wenn sich etwas ändern soll, passen Sie es in Think4Ever an und bauen neu. So bleibt der Entwurf die einzige Quelle der Wahrheit.</p>
<p class="mt-4"><strong>Den Brief aktuell halten.</strong> Kopieren Sie ihn jedes Mal neu, wenn Sie das Design ändern oder das Projekt wechseln — sonst arbeitet der Agent mit einem veralteten Stand.</p>
<p class="mt-4"><strong>Tokens wie Passwörter behandeln.</strong> Halten Sie sie aus Code und Screenshots fern und widerrufen Sie jedes geleakte Token sofort.</p>
<p class="mt-4"><strong>Jedes Tool für seine Stärke einsetzen.</strong> Es gibt heute mehr KI-Agenten denn je. Entscheidend ist zu wissen, welcher zu welcher Aufgabe passt, und alle sauber zu verbinden. Think4Ever macht diese Verbindung leicht und verhindert Kontextverlust.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Selbst ausprobieren</h2>
<p>Greifen Sie sich ein internes Tool, das Sie schon länger vor sich herschieben. Entwerfen Sie es in Think4Ever, verbinden Sie Ihren bevorzugten Coding-Agenten und lassen Sie ihn anhand des Briefs bauen. Sie können <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">kostenlos starten</a> — mit 500 Credits.</p>
<p class="mt-4">Sie möchten die Schritt-für-Schritt-Einrichtung? Sehen Sie sich unser Tutorial <a href="/de/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Entwerfen in Think, coden in Codex</a> an. Dieselben Schritte gelten auch für Cursor.</p>
</section>
</div>
