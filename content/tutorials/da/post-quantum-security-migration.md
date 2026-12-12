---
title: 'NSA anbefaler hurtig overgang til post-kvante-kryptografi'
seoTitle: 'Post-kvante-sikkerhedsmigrering: NSA PQC-anbefalingen'
date: '2026-12-07'
description: 'Find den kryptografi i din kode, en kvantecomputer bryder, se hvad der skal ændres hvornår, og få den opdaterede kode side om side med originalen.'
author: 'Sunil'
category: 'Sikkerhed'
readTime: '8 min læsning'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Kilde: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">NSA-pressemeddelelse: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — NSA råder ejere, operatører og leverandører af National Security Systems (NSS) til omgående at fremskynde overgangen til post-kvante-kryptografi (PQC). At udskyde moderniseringen udsætter følsomme oplysninger for risiko, øger omkostningerne og forstyrrer kritiske missionssystemer.</p>
<p class="mt-4">Frontier SI-virksomheder har været i dialog med den amerikanske regering for ansvarligt at offentliggøre nye opdagelser, der påvirker sikkerheden i visse kryptografiske systemer, som er i brug i dag. Denne trussel udgør sammen med de eksisterende bekymringer om kvantecomputere en alvorlig trussel mod kryptografiske systemer, der beskytter følsomme oplysninger. NSS, kritisk infrastruktur og næsten enhver anden del af moderne teknologi er afhængig af kryptografi til sikker kommunikation og betroede systemer. Modstandere indsamler allerede krypterede oplysninger nu for at dekryptere dem, så snart mulighederne bliver tilgængelige.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">Teksten ovenfor er citeret og oversat fra NSA's pressemeddelelse. Think4Ever er hverken tilknyttet eller godkendt af NSA.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Post-kvante-sikkerhedsmigrering i Think4Ever</h2>

<p class="mt-4">Find den kryptografi i din kode, som en kvantecomputer kan bryde, se hvad der skal ændres og hvornår, og få den ændrede kode side om side med originalen med en begrundelse for hver ændring.</p>

<p class="mt-4">RSA, Diffie-Hellman og enhver elliptisk-kurve-algoritme kan brydes af en stor kvantecomputer ved enhver nøglestørrelse. Trafik og filer, der gemmes i dag, kan dekrypteres senere, og signaturer kan forfalskes senere. Standarderne, der erstatter dem, er offentliggjort (ML-KEM til nøgleudveksling, ML-DSA og SLH-DSA til signaturer), og NIST har fastsat datoerne: de klassiske algoritmer udfases efter 2030 og er ikke tilladt efter 2035.</p>

<p class="mt-4">Migreringen læser en kodebase og dens indstillinger og besvarer fire spørgsmål:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Hvor bruges kryptografi, med fil og linje?</li>
<li>Hvilke dele kan en kvantecomputer bryde, og hvilke er allerede svage i dag?</li>
<li>Hvad erstatter hver anvendelse i det programmeringssprog og bibliotek, du bruger?</li>
<li>Hvordan ser koden ud efter ændringen?</li>
</ul>

<p class="mt-4">Den arbejder i tre trin. En scanning lister hver reference; den samme kode giver altid den samme liste. Gennemgangsagenter læser derefter koden omkring fundene og skriver det ned, en liste ikke kan vise: hvad hver nøgle beskytter, hvem der er på den anden side, og hvad der ikke længere vil passe. Til sidst ændrer konverteringsagenter koden på din anmodning. <strong>Dit arbejdsområde røres ikke, før du siger til.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 1: Slå den til</h2>

<p class="mt-4">Migreringen er en valgfri funktion og er slået fra, indtil du aktiverer den. Åbn projektlisten, gå til <strong>API Keys &amp; Usage</strong> og find kortet <strong>Additional capabilities</strong>. Slå <strong>Post-Quantum Security Migration</strong> til. Indstillingen gemmes med det samme og tilhører din konto.</p>

<p class="mt-4">Fra dette øjeblik vises migreringen to steder: som en vej, når du opretter et projekt, og inde i hvert projekt under <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Kortet Additional capabilities med Post-Quantum Security Migration slået til" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 2: Start med et nyt projekt</h2>

<p class="mt-4">Opret et projekt. Startskærmen spørger, hvad du vil gøre; vælg <strong>Migration assessment</strong>. Kortet viser navnene på de migreringer, du har slået til.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Startskærmen i et nyt projekt med vejen Migration assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Angiv derefter, hvor koden kommer fra: et GitHub-repository, en ZIP-fil eller din egen versionsstyring. For GitHub indsætter du adressen og grenen og trykker på knappen.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Trinnet for kodekilde med en GitHub-adresse og en gren" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Du behøver ikke gøre mere. Koden importeres, projektet læser den og opbygger sit blueprint, og derefter starter migreringsvurderingen af sig selv med standardvalgene. Vinduet åbner, når scanningen er færdig, og fyldes ud, mens gennemgangsagenterne arbejder.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Migreringsvurdering der startede af sig selv efter importen" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 3: Eller start i et projekt, du allerede har</h2>

<p class="mt-4">I et projekt, der allerede har kode, åbner du <strong>MCP &amp; Tools</strong> og vælger <strong>Migration Assessment</strong> i gruppen <strong>Quality</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment i gruppen Quality under MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Før den første kørsel spørger vinduet om to ting. <strong>Policy</strong> er det regelsæt, koden kontrolleres op imod. Myndighederne er ikke helt enige indbyrdes, så du vælger ét:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (standard): ML-KEM-768 og ML-DSA-65, hybrid nøgleudveksling, AES-128 og SHA-256 er fortsat acceptable.</li>
<li><strong>CNSA 2.0</strong>, til amerikanske nationale sikkerhedssystemer: kun ML-KEM-1024 og ML-DSA-87, AES-256, SHA-384.</li>
<li><strong>European profile</strong>: en post-kvante-algoritme bruges altid sammen med en klassisk algoritme.</li>
</ul>

<p class="mt-4">Det andet er, <strong>hvor længe dataene skal forblive hemmelige</strong>, hvilket ikke kan læses ud af koden. Hvis dataene stadig er følsomme om ti år, er trafik opfanget i dag den største risiko, og nøgleudveksling kommer først. Hvis du ikke ved det, så behold standarden.</p>

<p class="mt-4">Tryk på <strong>Start the assessment</strong>. Det tager få minutter og ændrer intet i din kode.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Vinduet før første kørsel med de to valg og startknappen" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 4: Læs resultatet</h2>

<p class="mt-4">Venstre side er dommen. Tallet er parathedsscoren fra 0 til 100, og bogstavet er karakteren; ved siden af vises den estimerede indsats og de valg, kørslen blev udført med. De farvede felter sorterer alt det fundne efter, hvor omfattende flytningen er, fra let til tungt:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> standardiserede post-kvante- eller hybride algoritmer samt runtimes, der allerede understøtter dem.</li>
<li><strong>Not affected:</strong> symmetriske krypteringer og hashes. De vises, så oversigten er komplet, men tæller ikke med i parathedsscoren.</li>
<li><strong>Tests &amp; docs:</strong> tests, eksempler og dokumentation. Holdes adskilt fra produktionskoden.</li>
<li><strong>Waits:</strong> offentlige webcertifikater, protokoller uden færdig standard, hardware og tredjepartskode. Fundet og listet, men ikke ændret.</li>
<li><strong>Settings:</strong> en fast kurveliste, en TLS-versionsgrænse. Én linje ændres eller fjernes.</li>
<li><strong>Upgrade:</strong> en nyere version af runtime eller bibliotek har allerede post-kvante-understøttelse.</li>
<li><strong>Replace:</strong> signaturer og nøgleudveksling med et standardiseret modstykke.</li>
<li><strong>Weak today:</strong> gamle protokolversioner, brudte hashes, korte nøgler og nøgler gemt sammen med koden. Disse kommer først, uanset hvad der sker med kvantecomputere.</li>
<li><strong>Redesign:</strong> asymmetrisk kryptering (public-key encryption) og key wrapping. Der findes ingen direkte erstatning; designet skal ændres.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Færdig vurdering med dommen til venstre og modulerne til højre" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 5: Tre visninger af de samme fund</h2>

<p class="mt-4"><strong>Quantum status</strong> viser, hvor meget af det fundne en kvantecomputer kan bryde, hvor meget der er svagt i dag, og hvor meget der allerede er sikkert.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Kortet Quantum status" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> sorterer de samme fund efter formål: forbindelser, lagrede data, signaturer, tokens, nøgler og certifikater samt biblioteker.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="Kortet What it protects" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> placerer dem i tidslinjen for den valgte policy. Nøgleudveksling og kryptering kommer først, fordi det der opfanges i dag kan dekrypteres senere; signaturer følger efter; og det uden færdig standard ligger til sidst. Klik på en hvilken som helst linje i disse kort, så viser listen til højre kun de matchende fund.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: fundene holdt op imod datoerne i den valgte policy" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 6: Biblioteker, planen og størrelser</h2>

<p class="mt-4"><strong>Libraries and tools</strong> navngiver hvert kryptobibliotek, hver runtime og hver server, der blev fundet, og angiver hvad der giver det post-kvante-understøttelse: ofte et versionsnummer.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Biblioteker og værktøjer, hver med hvad det bliver til" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> sætter arbejdet i rækkefølge: fjern det der er svagt i dag, opgradér og frigør indstillinger, erstat nøgleudveksling og signaturer, redesigner asymmetrisk kryptering, og opdatér tests og dokumentation. Det sidste trin – certifikater, hardware og leverandører – besluttes uden for koden.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="Kortene What it protects og What comes when" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Post-kvante-nøgler og -signaturer er meget større end dem, de erstatter. Tabellen <strong>How much larger keys and signatures become</strong> viser tallene, så databasekolonner, tokens og buffere kan tjekkes op imod dem.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="Kortet What comes when med policydatoerne" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 7: Moduler og fund</h2>

<p class="mt-4">Højre side lister kodebasens moduler med de sværeste først. Åbn ét for at læse gennemgangsnoterne: hvad modulet gør med kryptografi, risici fundet i koden med fil og linje samt rækkefølgen af arbejdet.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="Et åbnet modul: risici med fil og linje samt hvad der skal gøres" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Fanen <strong>What was found</strong> er den fulde oversigt. Hver post viser hvad det er, hvad det bliver til, hvor ofte det forekommer, og hvor. Søg efter navn, filtrér efter gruppe eller modul, eller gå hertil fra én af de tre visninger.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found filtreret til én linje i kalenderen" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 8: Ændr koden</h2>

<p class="mt-4">Under dommen findes knappen <strong>Convert the code</strong>. Konverteringen afklarer først det, som mere end én fil afhænger af, for eksempel det nye nøgleformat og hvilken fil der definerer det. Derefter laver én agent pr. fil ændringerne, og et sidste gennemløb kontrollerer, at de ændrede filer stadig passer sammen.</p>

<p class="mt-4">Fanen <strong>Converted code</strong> viser resultatet. Øverst vises de beslutninger, der er truffet for hele projektet. Til venstre ses filerne; til højre ses originalen og den ændrede version side om side.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: beslutninger for hele projektet, filerne og sammenligningen" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Original og konverteret kode side om side" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Over sammenligningen er hver ændring listet med sin begrundelse, og gennemgangsnoterne fortæller, hvad der blev overladt til et menneske og hvorfor.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Hver ændring med begrundelse og gennemgangsnoterne" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Dit arbejdsområde er endnu ikke ændret. Download én af versionerne som ZIP, eller tryk på <strong>Use the converted code</strong> for at lægge de ændrede filer ind i arbejdsområdet. <strong>Put the original back</strong> fortryder dette.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Trin 9: Tag den med dig</h2>

<p class="mt-4">Knappen <strong>PDF</strong> i toppen giver hele vurderingen som rapport. Under planen tilbyder <strong>Take the inventory with you</strong> to filer: en kryptografisk stykliste (CBOM) i CycloneDX-format med fil og linje for hver post samt den samme oversigt som et regneark.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Tabellen Libraries and tools, rækker for token og runtime" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">For at tjekke koden op imod en anden policy vælger du den under <strong>Assess again with other choices</strong> og trykker på <strong>Run again</strong>. Tidligere vurderinger forbliver i listen nederst.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Tabellen Libraries and tools, første rækker" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hvad den dækker, og hvad den overlader til dig</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Den læser kildekode og indstillinger i projektet. Den ser ikke ind i lukkede tredjepartsprodukter, hardwaremoduler eller live netværkstrafik.</li>
<li>Offentlige webcertifikater forbliver klassiske indtil videre: ingen offentlig certifikatudsteder (CA) udsteder post-kvante-certifikater til webservere endnu. Certifikater fra din egen certifikatmyndighed kan flyttes.</li>
<li>SAML, WebAuthn, DNSSEC og Kerberos har endnu ingen færdig post-kvante-standard. De findes og listes, men ændres ikke.</li>
<li>Hvor et programmeringssprog eller bibliotek endnu ikke har frigivet post-kvante-understøttelse, er resultatet en note, ikke en ændring.</li>
<li>Når den anden side af en udveksling ikke er i projektet (en partner, et andet team, en enhed), bliver koden stående, og en note angiver, hvem der skal flytte først.</li>
<li>Gennemgå den ændrede kode, som du ville gennemgå enhver ændring før den går live, og start med gennemgangsnoterne.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hvad der kontrolleres</h2>

<p class="mt-4">Fireogtres kontroller i ti grupper:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Asymmetriske algoritmer (public-key) i koden:</strong> RSA, Diffie-Hellman, elliptiske kurver; kurve og nøglestørrelse; hvad hver anvendelse bruges til.</li>
<li><strong>Symmetriske krypteringer, hashes, tilfældighed:</strong> svage krypteringer og hashes, tilstande (modes), kilden til tilfældighed for nøgler.</li>
<li><strong>Eksisterende post-kvante-kode:</strong> præ-standard Kyber og Dilithium, parametersæt, hvordan hybrider er opbygget.</li>
<li><strong>Protokoller og tokens:</strong> TLS-versioner og grupper, SSH, VPN, JWT, SAML, e-mail- og filkryptering.</li>
<li><strong>Indstillinger, infrastruktur, afhængigheder:</strong> webservere, databaser, mailservere, cloudnøgler, containere, biblioteksversioner.</li>
<li><strong>Nøgler og certifikater i repositoriet:</strong> nøglefiler, nøglekommandoer, nøgler indskrevet i kode, key wrapping.</li>
<li><strong>Eksponering og prioritering:</strong> opfanget-nu-dekrypteret-senere, forfalsket-senere, datoer for den valgte policy.</li>
<li><strong>Hvad ændringen vil påvirke:</strong> felt- og bufferstørrelser, tokens i cookies, lagrede data, andre parter, hardware.</li>
<li><strong>Evne til at skifte igen:</strong> algoritmenavne ét sted, en algoritmemarkør gemt sammen med dataene.</li>
<li><strong>Gamle svagheder fundet undervejs:</strong> korte nøgler, gammel TLS, SHA-1, tokens uden signatur.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Klar til at tjekke din kode?</strong> Start gratis på <a href="/da/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, slå <strong>Post-Quantum Security Migration</strong> til, og kør din første vurdering.</p>
</section>
