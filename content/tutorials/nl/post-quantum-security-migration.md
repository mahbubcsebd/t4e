---
title: 'NSA adviseert directe overstap naar post-quantumcryptografie voor nationale veiligheidssystemen'
seoTitle: 'Post-quantum security-migratie: reageren op het NSA-advies'
date: '2026-12-07'
description: 'Vind de cryptografie in uw code die een kwantumcomputer breekt, zie wat wanneer moet veranderen en bekijk de nieuwe code naast het origineel.'
author: 'Sunil'
category: 'Beveiliging'
readTime: '8 min leestijd'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Bron: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Persbericht van de NSA: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — De NSA adviseert eigenaren, beheerders en leveranciers van National Security Systems (NSS) om de overgang naar post-quantumcryptografie (PQC) onmiddellijk te versnellen. Uitstel van modernisering stelt gevoelige informatie bloot, verhoogt kosten en verstoort bedrijfskritieke missiesystemen.</p>
<p class="mt-4">Frontier SI-bedrijven hebben met de Amerikaanse overheid samengewerkt om recente ontdekkingen verantwoord te melden die de veiligheid raken van enkele cryptografische systemen die momenteel in gebruik zijn. Deze dreiging vormt, samen met de bestaande zorgen rond kwantumcomputing, een aanzienlijk risico voor cryptografische systemen die gevoelige informatie beschermen. NSS, kritieke infrastructuur en vrijwel elk ander facet van moderne technologie zijn voor veilige communicatie en betrouwbare systemen afhankelijk van cryptografie. Kwaadwillenden verzamelen nu al versleutelde gegevens om deze te ontsleutelen zodra de benodigde rekenkracht beschikbaar komt.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">Bovenstaande tekst is vertaald en geciteerd uit het persbericht van de NSA. Think4Ever is niet gelieerd aan de NSA en wordt niet door de NSA onderschreven.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Post-Quantum Security Migration in Think4Ever</h2>

<p class="mt-4">Vind de cryptografie in uw code die een kwantumcomputer breekt, zie wat er moet veranderen en voor wanneer, en bekijk de gewijzigde code naast het origineel, met de reden voor elke wijziging.</p>

<p class="mt-4">RSA, Diffie-Hellman en elk elliptische-curve-algoritme kunnen door een grote kwantumcomputer worden gebroken, bij elke sleutellengte. Verkeer en bestanden die vandaag worden vastgelegd kunnen later worden ontsleuteld, en handtekeningen kunnen later worden vervalst. De vervangende standaarden zijn gepubliceerd (ML-KEM voor sleuteluitwisseling, ML-DSA en SLH-DSA voor handtekeningen), en NIST heeft de termijnen vastgesteld: de klassieke algoritmen worden na 2030 uitgefaseerd en zijn na 2035 niet meer toegestaan.</p>

<p class="mt-4">De migratie leest een codebase en de instellingen daarvan en beantwoordt vier vragen:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Waar wordt cryptografie gebruikt, met bestand en regelnummer?</li>
<li>Welk deel daarvan breekt een kwantumcomputer en wat is vandaag al zwak?</li>
<li>Wat vervangt elk gebruik binnen de taal en bibliotheek die u hebt?</li>
<li>Hoe ziet de code eruit na de aanpassing?</li>
</ul>

<p class="mt-4">Het proces werkt in drie stappen. Een scan inventariseert elke verwijzing; dezelfde code levert altijd dezelfde lijst op. Reviewer-agents lezen vervolgens de code rond de bevindingen en leggen vast wat een platte lijst niet laat zien: wat elke sleutel beschermt, wie aan de andere kant staat en wat niet meer past. Ten slotte passen conversie-agents op uw verzoek de code aan. <strong>Uw werkruimte wordt niet aangeraakt totdat u daartoe opdracht geeft.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 1: Schakel de functie in</h2>

<p class="mt-4">De migratie is een optionele mogelijkheid en staat uit totdat u deze inschakelt. Open de projectenlijst, ga naar <strong>API Keys &amp; Usage</strong> en zoek de kaart <strong>Additional capabilities</strong>. Zet <strong>Post-Quantum Security Migration</strong> aan. De instelling wordt direct opgeslagen en hoort bij uw account.</p>

<p class="mt-4">Vanaf dat moment verschijnt de migratie op twee plekken: als pad bij het aanmaken van een project en binnen elk project onder <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Kaart Additional capabilities met Post-Quantum Security Migration ingeschakeld" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 2: Start met een nieuw project</h2>

<p class="mt-4">Maak een project aan. Het startscherm vraagt wat u wilt doen; kies <strong>Migration assessment</strong>. De kaart vermeldt de migraties die u hebt ingeschakeld.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Startscherm van een nieuw project met het pad Migration assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Geef vervolgens aan waar de code vandaan komt: een GitHub-repository, een ZIP-bestand of uw eigen versiebeheer. Plak voor GitHub het adres en de branch en klik op de knop.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Stap Code source met een GitHub-adres en branch" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Meer is er niet van u nodig. De code wordt geïmporteerd, het project leest deze in en bouwt de blueprint, waarna de migratiebeoordeling vanzelf start met de standaardkeuzes. Het venster opent zodra de scan gereed is en wordt aangevuld terwijl de reviewers werken.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Migratiebeoordeling die vanzelf is gestart na het importeren" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 3: Of start in een bestaand project</h2>

<p class="mt-4">Open in een project dat al code bevat <strong>MCP &amp; Tools</strong> en kies <strong>Migration Assessment</strong> in de groep <strong>Quality</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment in de groep Quality van MCP en Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vóór de eerste run vraagt het venster twee keuzes. <strong>Policy</strong> is de regelset waartegen de code wordt getoetst. De autoriteiten hanteren verschillende richtlijnen, dus kiest u er één:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (standaard): ML-KEM-768 en ML-DSA-65, hybride sleuteluitwisseling; AES-128 en SHA-256 blijven toegestaan.</li>
<li><strong>CNSA 2.0</strong>, voor Amerikaanse nationale veiligheidssystemen: alleen ML-KEM-1024 en ML-DSA-87, AES-256, SHA-384.</li>
<li><strong>European profile</strong>: een post-quantumalgoritme wordt altijd gecombineerd met een klassiek algoritme.</li>
</ul>

<p class="mt-4">De tweede keuze is <strong>hoe lang de gegevens geheim moeten blijven</strong>, iets wat niet uit de code af te lezen is. Als de gegevens over tien jaar nog gevoelig zijn, vormt vandaag opgenomen verkeer het grootste risico en heeft sleuteluitwisseling prioriteit. Weet u het niet, laat dan de standaard staan.</p>

<p class="mt-4">Druk op <strong>Start the assessment</strong>. Dit duurt enkele minuten en wijzigt niets aan uw code.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Venster vóór de eerste run met de twee keuzes en de startknop" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 4: Lees het resultaat</h2>

<p class="mt-4">Links staat het eindoordeel. Het getal is de readiness-score van 0 tot 100 en de letter is het cijfer; daarnaast staan de geschatte inspanning en de keuzes waarmee de run is uitgevoerd. De gekleurde tegels ordenen alle bevindingen naar de aard van de benodigde aanpassing, van licht naar ingrijpend:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> standaard post-quantum- of hybride algoritmen, en runtimes die deze al ondersteunen.</li>
<li><strong>Not affected:</strong> symmetrische cijfers en hashes. Ze worden vermeld voor een complete inventaris en tellen niet mee in de readiness-score.</li>
<li><strong>Tests &amp; docs:</strong> tests, voorbeelden en documentatie. Apart gehouden van de productiecode.</li>
<li><strong>Waits:</strong> openbare webcertificaten, protocollen zonder afgeronde standaard, hardware en code van derden. Gevonden en gelijst, niet gewijzigd.</li>
<li><strong>Settings:</strong> een vaste curve-lijst, een TLS-versielimiet. Eén regel wordt aangepast of verwijderd.</li>
<li><strong>Upgrade:</strong> een nieuwere versie van de runtime of bibliotheek biedt al post-quantumondersteuning.</li>
<li><strong>Replace:</strong> handtekeningen en sleuteluitwisseling met een gestandaardiseerde tegenhanger.</li>
<li><strong>Weak today:</strong> verouderde protocolversies, gebroken hashes, te korte sleutels, sleutels die in de code staan. Deze komen als eerste aan de beurt, ongeacht kwantumcomputers.</li>
<li><strong>Redesign:</strong> publieke-sleutelencryptie en key wrapping. Hiervoor bestaat geen een-op-een vervanger; het ontwerp verandert.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Afgeronde beoordeling met het oordeel links en de modules rechts" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 5: Drie invalshoeken op dezelfde bevindingen</h2>

<p class="mt-4"><strong>Quantum status</strong> laat zien welk deel van het gevondene een kwantumcomputer breekt, welk deel vandaag al zwak is en welk deel al veilig is.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Kaart Quantum status" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> ordent dezelfde bevindingen op doel: verbindingen, opgeslagen data, handtekeningen, tokens, sleutels en certificaten, bibliotheken.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="Kaart What it protects" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> plaatst ze op de kalender van het gekozen beleid. Sleuteluitwisseling en encryptie gaan voorop, omdat wat vandaag wordt onderschept later kan worden ontsleuteld; handtekeningen volgen; wat nog geen standaard heeft staat achteraan. Klik op een willekeurige regel in deze kaarten en de lijst rechts toont uitsluitend de bijbehorende bevindingen.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: de bevindingen afgezet tegen de termijnen van het gekozen beleid" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 6: Bibliotheken, het plan en omvangen</h2>

<p class="mt-4"><strong>Libraries and tools</strong> noemt elke aangetroffen cryptobibliotheek, runtime en server en geeft aan wat post-quantumondersteuning biedt: vaak een versienummer.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Bibliotheken en tools, elk met het vervangingsdoel" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> zet het werk in volgorde: verwijder wat vandaag zwak is, upgrade en ruim instellingen op, vervang sleuteluitwisseling en handtekeningen, herontwerp publieke-sleutelencryptie en werk tests en documentatie bij. De laatste stap — certificaten, hardware en leveranciers — wordt buiten de code beslist.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="Kaarten What it protects en What comes when" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Post-quantumsleutels en -handtekeningen zijn aanzienlijk groter dan de varianten die zij vervangen. De tabel <strong>How much larger keys and signatures become</strong> toont de omvang in getallen, zodat databasekolommen, tokens en buffers daarop kunnen worden gecontroleerd.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="Kaart What comes when met de beleidsdata" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 7: Modules en bevindingen</h2>

<p class="mt-4">Rechts staan de modules van de codebase, met de zwaarste bovenaan. Open een module om de notities van de reviewer te lezen: wat de module met cryptografie doet, de risico's die in de code zijn gevonden met bestand en regel, en de aanpakvolgorde.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="Een geopende module: risico's met bestand en regel, en vervolgstappen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Het tabblad <strong>What was found</strong> bevat de volledige inventaris. Elke regel toont wat het is, wat het wordt, hoe vaak het voorkomt en waar. Zoek op naam, filter op groep of module, of spring hierheen vanuit een van de drie overzichten.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, gefilterd op één regel uit de kalender" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 8: Pas de code aan</h2>

<p class="mt-4">Onder het eindoordeel staat de knop <strong>Convert the code</strong>. De conversie legt eerst vast waar meerdere bestanden van afhankelijk zijn, zoals het nieuwe sleutelformaat en welk bestand dit definieert. Vervolgens voert één agent per bestand de wijzigingen door en controleert een laatste ronde of de aangepaste bestanden nog op elkaar aansluiten.</p>

<p class="mt-4">Het tabblad <strong>Converted code</strong> toont het resultaat. Bovenaan staan de keuzes voor het hele project. Links staan de bestanden; rechts staan het origineel en de aangepaste versie naast elkaar.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: keuzes voor het gehele project, de bestanden en de vergelijking" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Originele en geconverteerde code naast elkaar" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Boven de vergelijking staat elke wijziging met bijbehorende reden vermeld, en in de reviewnotities leest u wat bewust aan een mens is overgelaten en waarom.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Elke wijziging met reden en de reviewnotities" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Uw werkruimte is tot dusver ongewijzigd gebleven. Download een van beide versies als ZIP of klik op <strong>Use the converted code</strong> om de gewijzigde bestanden in de werkruimte te plaatsen. Met <strong>Put the original back</strong> maakt u dat ongedaan.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Stap 9: Neem de uitkomsten mee</h2>

<p class="mt-4">De knop <strong>PDF</strong> in de koptekst levert de volledige beoordeling als rapport op. Onder het plan biedt <strong>Take the inventory with you</strong> twee bestanden: een cryptografie-inventaris (CBOM) in CycloneDX-formaat, met bestand en regelnummer voor elke vermelding, en dezelfde inventaris als spreadsheet.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Tabel Libraries and tools, rijen voor tokens en runtimes" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Wilt u de code toetsen aan een ander beleid, selecteer dat dan onder <strong>Assess again with other choices</strong> en klik op <strong>Run again</strong>. Eerdere beoordelingen blijven onderaan in de lijst staan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Tabel Libraries and tools, eerste rijen" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Wat wel wordt gedekt en wat bij u blijft</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Het systeem leest broncode en instellingen binnen het project. Het kijkt niet in gesloten producten van derden, hardwaremodules of live netwerkverkeer.</li>
<li>Openbare webcertificaten blijven voorlopig klassiek: geen enkele publieke certificeringsinstantie geeft post-quantumcertificaten voor webservers uit. Certificaten van uw eigen CA kunnen wel overstappen.</li>
<li>SAML, WebAuthn, DNSSEC en Kerberos hebben nog geen definitieve post-quantumstandaard. Ze worden gevonden en vermeld, niet aangepast.</li>
<li>Waar een taal of bibliotheek nog geen uitgebrachte post-quantumondersteuning heeft, volgt een notitie en geen codewijziging.</li>
<li>Wanneer de tegenpartij van een gegevensuitwisseling buiten het project ligt (een partner, een ander team, een apparaat), blijft de code staan en geeft een notitie aan wie als eerste moet migreren.</li>
<li>Controleer de gewijzigde code zoals u elke andere wijziging vóór livegang zou reviewen, te beginnen met de reviewnotities.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Wat wordt gecontroleerd</h2>

<p class="mt-4">Vierenzestig controles in tien groepen:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Publieke-sleutelalgoritmen in de code:</strong> RSA, Diffie-Hellman, elliptische curves; curve en sleutellengte; het doel van elk gebruik.</li>
<li><strong>Symmetrische cijfers, hashes, willekeurigheid:</strong> zwakke cijfers en hashes, modi, de willekeurbron voor sleutels.</li>
<li><strong>Reeds aanwezige post-quantumcode:</strong> pre-standaard Kyber en Dilithium, parametersets, hoe hybriden zijn opgebouwd.</li>
<li><strong>Protocollen en tokens:</strong> TLS-versies en groepen, SSH, VPN, JWT, SAML, e-mail- en bestandsencryptie.</li>
<li><strong>Instellingen, infrastructuur, afhankelijkheden:</strong> webservers, databases, mailservers, cloudsleutels, containers, bibliotheekversies.</li>
<li><strong>Sleutels en certificaten in de repository:</strong> sleutelbestanden, sleutelopdrachten, sleutels in code, key wrapping.</li>
<li><strong>Blootstelling en prioriteit:</strong> nu-opgenomen-later-ontsleuteld, later-vervalst, termijnen van het gekozen beleid.</li>
<li><strong>Wat door de wijziging breekt:</strong> veld- en buffergroottes, tokens in cookies, opgeslagen data, andere partijen, hardware.</li>
<li><strong>Wederom kunnen aanpassen:</strong> algoritmenamen op één centrale plek, een algoritme-aanduiding opgeslagen bij de data.</li>
<li><strong>Oude zwakheden onderweg:</strong> korte sleutels, verouderde TLS, SHA-1, tokens zonder handtekening.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Klaar om uw code te controleren?</strong> Start gratis op <a href="/nl/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, schakel <strong>Post-Quantum Security Migration</strong> in en start uw eerste beoordeling.</p>
</section>
