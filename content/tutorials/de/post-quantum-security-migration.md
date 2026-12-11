---
title: 'NSA empfiehlt umgehenden Umstieg auf Post-Quanten-Kryptografie zum Schutz nationaler Sicherheitssysteme'
seoTitle: 'Post-Quanten-Migration: Auf die NSA-PQC-Empfehlung reagieren'
date: '2026-12-07'
description: 'Finden Sie Kryptografie in Ihrem Code, die ein Quantencomputer bricht, sehen Sie Änderungsbedarf samt Fristen und erhalten Sie den geänderten Code direkt.'
author: 'Sunil'
category: 'Sicherheit'
readTime: '8 Min. Lesezeit'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Quelle: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">NSA-Pressemitteilung: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — Die NSA empfiehlt Eigentümern, Betreibern und Anbietern von National Security Systems (NSS), den Umstieg auf Post-Quanten-Kryptografie (PQC) unverzüglich zu beschleunigen. Eine verzögerte Modernisierung gefährdet sensible Informationen, erhöht Kosten und stört missionskritische Systeme.</p>
<p class="mt-4">Unternehmen von Frontier SI haben sich mit der US-Regierung abgestimmt, um jüngste Erkenntnisse verantwortungsvoll offenzulegen, die die Sicherheit einiger derzeit genutzter kryptografischer Systeme betreffen. Diese Bedrohung stellt zusammen mit den bekannten Risiken durch Quantencomputing eine erhebliche Gefahr für kryptografische Verfahren dar, die sensible Daten schützen. NSS, kritische Infrastruktur und nahezu jeder andere Bereich moderner Technologie hängen für sichere Kommunikation und vertrauenswürdige Systeme von Kryptografie ab. Angreifer sammeln bereits heute verschlüsselte Informationen, um sie zu entschlüsseln, sobald die technischen Möglichkeiten dafür bereitstehen.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">Der obige Text ist aus der NSA-Pressemitteilung zitiert. Think4Ever steht in keiner Verbindung zur NSA und wird nicht von ihr unterstützt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Post-Quantum Security Migration in Think4Ever</h2>

<p class="mt-4">Finden Sie die Kryptografie in Ihrem Code, die ein Quantencomputer bricht, sehen Sie, was bis wann geändert werden muss, und erhalten Sie den geänderten Code direkt neben dem Original – samt Begründung für jede Änderung.</p>

<p class="mt-4">RSA, Diffie-Hellman und sämtliche Elliptic-Curve-Verfahren lassen sich durch einen großen Quantencomputer unabhängig von der Schlüssellänge brechen. Heute aufgezeichneter Datenverkehr und gespeicherte Dateien können später entschlüsselt und Signaturen später gefälscht werden. Die Nachfolgestandards sind veröffentlicht (ML-KEM für den Schlüsselaustausch, ML-DSA und SLH-DSA für Signaturen), und das NIST hat Fristen gesetzt: Klassische Verfahren gelten nach 2030 als veraltet und sind nach 2035 nicht mehr zulässig.</p>

<p class="mt-4">Die Migration analysiert eine Codebasis samt Einstellungen und beantwortet vier Fragen:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Wo wird Kryptografie eingesetzt – mit genauer Datei und Zeilennummer?</li>
<li>Welche davon bricht ein Quantencomputer, und welche ist schon heute schwach?</li>
<li>Was ersetzt jeden Einsatz in Ihrer konkreten Programmiersprache und Bibliothek?</li>
<li>Wie sieht der Code nach der Umstellung aus?</li>
</ul>

<p class="mt-4">Das Verfahren läuft in drei Schritten. Ein Scan listet jeden Fundort auf; derselbe Code liefert stets dieselbe Liste. Prüfer-Agenten lesen anschließend den Code rund um die Funde und dokumentieren, was eine bloße Liste nicht zeigen kann: Was schützt jeder Schlüssel, wer steht auf der Gegenseite, was passt künftig nicht mehr? Auf Ihre Aufforderung hin ändern Umstellungs-Agenten schließlich den Code. <strong>Ihr Workspace wird nicht angefasst, bevor Sie es freigeben.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 1: Funktion einschalten</h2>

<p class="mt-4">Die Migration ist eine optionale Funktion und bleibt deaktiviert, bis Sie sie einschalten. Öffnen Sie die Projektliste, gehen Sie zu <strong>API Keys &amp; Usage</strong> und suchen Sie die Karte <strong>Additional capabilities</strong>. Aktivieren Sie <strong>Post-Quantum Security Migration</strong>. Die Einstellung wird sofort gespeichert und gilt für Ihr Konto.</p>

<p class="mt-4">Ab diesem Moment erscheint die Migration an zwei Stellen: als eigener Pfad beim Anlegen eines Projekts sowie in jedem Projekt unter <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Karte Additional capabilities mit aktiviertem Post-Quantum Security Migration" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 2: Mit einem neuen Projekt starten</h2>

<p class="mt-4">Legen Sie ein Projekt an. Der Startbildschirm fragt, was Sie tun möchten; wählen Sie <strong>Migration assessment</strong>. Die Karte nennt alle Migrationen, die Sie eingeschaltet haben.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Startbildschirm eines neuen Projekts mit dem Pfad Migration assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Geben Sie als Nächstes an, woher der Code stammt: aus einem GitHub-Repository, einer ZIP-Datei oder Ihrer eigenen Versionskontrolle. Bei GitHub fügen Sie Adresse und Branch ein und klicken auf die Schaltfläche.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Schritt zur Codequelle mit GitHub-Adresse und Branch" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Mehr ist von Ihnen nicht nötig. Der Code wird importiert, das Projekt liest ihn ein und erstellt seinen Bauplan, und anschließend startet die Migrationsbewertung von selbst mit den Standardvorgaben. Das Fenster öffnet sich nach Abschluss des Scans und füllt sich, während die Prüfer arbeiten.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Migrationsbewertung, die nach dem Import automatisch gestartet ist" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 3: Oder in einem bestehenden Projekt starten</h2>

<p class="mt-4">Öffnen Sie in einem Projekt, das bereits Code enthält, <strong>MCP &amp; Tools</strong> und wählen Sie in der Gruppe <strong>Quality</strong> den Punkt <strong>Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment in der Gruppe Quality unter MCP & Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vor dem ersten Lauf stellt das Fenster zwei Fragen. <strong>Policy</strong> legt das Regelwerk fest, gegen das Ihr Code geprüft wird. Da die Behörden unterschiedliche Vorgaben machen, wählen Sie eines aus:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (Standard): ML-KEM-768 und ML-DSA-65, hybrider Schlüsselaustausch, AES-128 und SHA-256 bleiben zulässig.</li>
<li><strong>CNSA 2.0</strong>, für nationale Sicherheitssysteme der USA: ausschließlich ML-KEM-1024 und ML-DSA-87, AES-256, SHA-384.</li>
<li><strong>European profile</strong>: ein Post-Quanten-Verfahren wird stets zusammen mit einem klassischen Verfahren eingesetzt.</li>
</ul>

<p class="mt-4">Die zweite Frage klärt, <strong>wie lange die Daten geheim bleiben müssen</strong> – eine Angabe, die sich nicht aus dem Code ablesen lässt. Sind Daten auch in zehn Jahren noch schützenswert, bildet heute mitgeschnittener Datenverkehr das Hauptrisiko, und der Schlüsselaustausch hat Vorrang. Wenn Sie es nicht wissen, belassen Sie den Standardwert.</p>

<p class="mt-4">Klicken Sie auf <strong>Start the assessment</strong>. Das dauert wenige Minuten und verändert nichts an Ihrem Code.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Fenster vor dem ersten Lauf mit den beiden Auswahlmöglichkeiten und dem Start-Button" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 4: Das Ergebnis lesen</h2>

<p class="mt-4">Links steht das Gesamturteil. Die Zahl gibt die Bereitschaft von 0 bis 100 an und der Buchstabe die Note; daneben stehen der geschätzte Aufwand sowie die Parameter des Laufs. Die farbigen Kacheln sortieren alle Funde nach Umstellungsaufwand, von leicht bis schwerwiegend:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> standardisierte Post-Quanten- oder Hybridverfahren sowie Laufzeitumgebungen, die sie bereits unterstützen.</li>
<li><strong>Not affected:</strong> symmetrische Chiffren und Hash-Funktionen. Sie werden für ein vollständiges Inventar aufgeführt, zählen aber nicht gegen die Bereitschaft.</li>
<li><strong>Tests &amp; docs:</strong> Tests, Beispiele und Dokumentation. Vom Produktcode getrennt geführt.</li>
<li><strong>Waits:</strong> öffentliche Webzertifikate, Protokolle ohne verabschiedeten Standard, Hardware, Code Dritter. Gefunden und aufgelistet, aber nicht verändert.</li>
<li><strong>Settings:</strong> eine feste Kurvenliste, ein TLS-Versionslimit. Eine Zeile wird geändert oder entfernt.</li>
<li><strong>Upgrade:</strong> eine neuere Version der Laufzeitumgebung oder Bibliothek bietet bereits Post-Quanten-Unterstützung.</li>
<li><strong>Replace:</strong> Signaturen und Schlüsselaustausch mit direktem standardisiertem Gegenstück.</li>
<li><strong>Weak today:</strong> alte Protokollversionen, gebrochene Hashes, zu kurze Schlüssel oder im Code abgelegte Schlüssel. Diese stehen unabhängig von Quantencomputern an erster Stelle.</li>
<li><strong>Redesign:</strong> Public-Key-Verschlüsselung und Key Wrapping. Hier gibt es keinen direkten Ersatz; das Design ändert sich.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Abgeschlossene Bewertung mit dem Gesamturteil links und den Modulen rechts" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 5: Drei Sichten auf dieselben Befunde</h2>

<p class="mt-4"><strong>Quantum status</strong> zeigt, welchen Anteil ein Quantencomputer bricht, was bereits heute schwach ist und was schon sicher ist.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Karte Quantum status" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> ordnet dieselben Funde nach Einsatzzweck: Verbindungen, gespeicherte Daten, Signaturen, Tokens, Schlüssel und Zertifikate sowie Bibliotheken.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="Karte What it protects" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> ordnet sie in den Zeitplan der gewählten Policy ein. Schlüsselaustausch und Verschlüsselung stehen vorn, da heute Mitgeschnittenes später entschlüsselt werden kann; danach folgen Signaturen; Verfahren ohne Standard stehen am Ende. Klicken Sie auf eine beliebige Zeile dieser Karten, zeigt die Liste rechts nur noch die passenden Befunde.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: die Befunde entlang der Fristen der gewählten Policy" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 6: Bibliotheken, der Plan und Größen</h2>

<p class="mt-4"><strong>Libraries and tools</strong> nennt jede gefundene Krypto-Bibliothek, Laufzeitumgebung und jeden Server und gibt an, wodurch Post-Quanten-Unterstützung erreicht wird – häufig durch eine konkrete Versionsnummer.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Libraries and tools mit jeweiligem Zielstand" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> bringt die Aufgaben in Reihenfolge: heute Schwaches entfernen, aktualisieren und Einstellungen öffnen, Schlüsselaustausch und Signaturen ersetzen, Public-Key-Verschlüsselung neu entwerfen sowie Tests und Dokumentation mitziehen. Der letzte Schritt – Zertifikate, Hardware und Zulieferer – wird außerhalb des Codes entschieden.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="Karten What it protects und What comes when" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Post-Quanten-Schlüssel und -Signaturen sind deutlich größer als ihre Vorgänger. Die Tabelle <strong>How much larger keys and signatures become</strong> liefert die konkreten Zahlen, sodass Datenbankspalten, Tokens und Puffer dagegen geprüft werden können.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="Karte What comes when mit Policy-Fristen" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 7: Module und Befunde</h2>

<p class="mt-4">Rechts sind die Module der Codebasis aufgelistet, die aufwendigsten zuerst. Öffnen Sie ein Modul, um die Hinweise des Prüfers zu lesen: wie das Modul Kryptografie einsetzt, welche Risiken mit Datei und Zeilennummer im Code gefunden wurden und in welcher Reihenfolge sie anzugehen sind.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="Ein geöffnetes Modul: Risiken mit Datei und Zeile sowie Handlungsempfehlungen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Der Tab <strong>What was found</strong> ist das vollständige Inventar. Jeder Eintrag zeigt, was gefunden wurde, was daraus wird, wie häufig es vorkommt und wo. Suchen Sie nach Namen, filtern Sie nach Gruppe oder Modul oder springen Sie aus einer der drei Sichten hierher.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, gefiltert auf eine Zeile des Zeitplans" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 8: Den Code ändern</h2>

<p class="mt-4">Unter dem Gesamturteil liegt die Schaltfläche <strong>Convert the code</strong>. Die Umstellung klärt zunächst alles, wovon mehrere Dateien abhängen – etwa das neue Schlüsselformat und welche Datei es definiert. Danach nimmt ein Agent je Datei die Änderungen vor, und ein letzter Durchgang prüft, ob die geänderten Dateien weiter zusammenpassen.</p>

<p class="mt-4">Der Tab <strong>Converted code</strong> zeigt das Ergebnis. Oben stehen die projektweiten Entscheidungen. Links liegen die Dateien, rechts stehen Original und geänderte Fassung direkt nebeneinander.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: projektweite Entscheidungen, Dateien und Vergleich" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Originaler und umgestellter Code im direkten Vergleich" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Über dem Vergleich wird jede Änderung mit ihrer Begründung aufgeführt, und die Prüfhinweise erklären, was bewusst einem Menschen überlassen wurde und warum.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Jede Änderung mit Begründung sowie die Prüfhinweise" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ihr Workspace hat sich bis hierhin noch nicht verändert. Laden Sie jede Fassung als ZIP herunter oder klicken Sie auf <strong>Use the converted code</strong>, um die geänderten Dateien in den Workspace zu übernehmen. <strong>Put the original back</strong> macht diesen Schritt rückgängig.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Schritt 9: Ergebnisse mitnehmen</h2>

<p class="mt-4">Die Schaltfläche <strong>PDF</strong> im Kopf liefert die gesamte Bewertung als Bericht. Unter dem Plan bietet <strong>Take the inventory with you</strong> zwei Dateien: eine Cryptography Bill of Materials im CycloneDX-Format mit Datei und Zeile für jeden Eintrag sowie dasselbe Inventar als Tabellenkalkulation.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Tabelle Libraries and tools, Zeilen zu Tokens und Laufzeit" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Um den Code gegen eine andere Policy zu prüfen, wählen Sie diese unter <strong>Assess again with other choices</strong> und klicken auf <strong>Run again</strong>. Frühere Bewertungen bleiben unten in der Liste erhalten.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Tabelle Libraries and tools, erste Zeilen" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Was abgedeckt ist und was bei Ihnen bleibt</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Die Analyse liest Quellcode und Einstellungen im Projekt. Sie blickt nicht in geschlossene Drittprodukte, Hardware-Module oder Live-Netzwerkverkehr.</li>
<li>Öffentliche Webzertifikate bleiben vorerst klassisch: Keine öffentliche Zertifizierungsstelle stellt derzeit Post-Quanten-Zertifikate für Webserver aus. Zertifikate Ihrer eigenen Zertifizierungsstelle lassen sich hingegen umstellen.</li>
<li>Für SAML, WebAuthn, DNSSEC und Kerberos existiert noch kein verabschiedeter Post-Quanten-Standard. Sie werden gefunden und gelistet, aber nicht geändert.</li>
<li>Wo eine Programmiersprache oder Bibliothek noch keine freigegebene Post-Quanten-Unterstützung bietet, erscheint ein Hinweis statt einer Codeänderung.</li>
<li>Liegt die Gegenseite eines Austauschs außerhalb des Projekts (ein Partner, ein anderes Team, ein Gerät), bleibt der Code bestehen, und ein Hinweis nennt, wer zuerst umstellen muss.</li>
<li>Prüfen Sie den geänderten Code wie jede andere Änderung vor dem Produktivgang – beginnend mit den Prüfhinweisen.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Was geprüft wird</h2>

<p class="mt-4">Vierundsechzig Prüfungen in zehn Gruppen:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Public-Key-Algorithmen im Code:</strong> RSA, Diffie-Hellman, elliptische Kurven; Kurven- und Schlüsselgröße; Verwendungszweck jedes Fundes.</li>
<li><strong>Symmetrische Chiffren, Hashes, Zufallszahlen:</strong> schwache Chiffren und Hashes, Betriebsmodi, die Zufallsquelle für Schlüssel.</li>
<li><strong>Bereits vorhandener Post-Quanten-Code:</strong> Vorstandard-Kyber und -Dilithium, Parametersätze, Aufbau hybrider Verfahren.</li>
<li><strong>Protokolle und Tokens:</strong> TLS-Versionen und -Gruppen, SSH, VPN, JWT, SAML, E-Mail- und Dateiverschlüsselung.</li>
<li><strong>Einstellungen, Infrastruktur, Abhängigkeiten:</strong> Webserver, Datenbanken, Mailserver, Cloud-Schlüssel, Container, Bibliotheksversionen.</li>
<li><strong>Schlüssel und Zertifikate im Repository:</strong> Schlüsseldateien, Schlüsselbefehle, im Code abgelegte Schlüssel, Key Wrapping.</li>
<li><strong>Exposition und Priorität:</strong> „Heute aufgezeichnet, später entschlüsselt“, „später gefälscht“, Fristen der gewählten Policy.</li>
<li><strong>Was die Umstellung bricht:</strong> Feld- und Puffergrößen, Tokens in Cookies, gespeicherte Daten, externe Gegenstellen, Hardware.</li>
<li><strong>Künftige Wechselfähigkeit:</strong> Algorithmusnamen an einer Stelle gebündelt, ein mit den Daten gespeicherter Algorithmus-Marker.</li>
<li><strong>Unterwegs gefundene Altschwächen:</strong> kurze Schlüssel, altes TLS, SHA-1, unsignierte Tokens.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Bereit, Ihren Code zu prüfen?</strong> Starten Sie kostenlos auf <a href="/de/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, schalten Sie <strong>Post-Quantum Security Migration</strong> ein und führen Sie Ihre erste Bewertung durch.</p>
</section>