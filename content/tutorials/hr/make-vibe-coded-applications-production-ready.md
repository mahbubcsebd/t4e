---
title: 'Kako vibe-coded aplikacije učiniti spremnima za produkciju'
date: '2026-10-15'
seoTitle: "Vibe-coded aplikacija za produkciju (kontrolna lista)"
description: 'Provjerite aplikaciju izgrađenu uz AI s obzirom na sigurnost, konfiguraciju, pouzdanost, podatke i implementaciju te ispravite što nedostaje prije lansiranja.'
category: 'Razvoj'
readTime: '6 min čitanja'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">Već znate zašto? Preskočite na upute korak po korak &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">Zašto vibe-coded aplikacije nisu spremne za poduzeća</h2>

<p>AI graditelji aplikacija poput Lovablea i Emergenta mogu ideju pretvoriti u radnu aplikaciju za nekoliko sati. Ta brzina dolazi iz gradnje <strong>idealnog scenarija</strong>: tijeka u kojem se svi korisnici ponašaju kako treba, svaki servis odgovara, a promet je malen. Aplikacije za poduzeća moraju preživjeti zlouporabu, neuspjele ovisnosti i nagle skokove prometa te ostati održive za inženjere koji ih naslijede.</p>

<p class="mt-4">Kako bi demo brzo proradio, vibe-coded aplikacije često idu prečacima koji ne pripadaju sustavu za poduzeća:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Frontend razgovara izravno s bazom podataka.</strong> Preglednik čita i piše podatke izravno, zaštićen samo pravilima na razini redaka u bazi. Nema poslužiteljskog sloja koji bi provodio poslovnu logiku, provjeravao dopuštenja ili validirao unos.</li>
<li><strong>Povjerenje živi u pregledniku.</strong> Identitet, uloge ili cijene dolaze od klijenta, pa ih korisnik može promijeniti.</li>
<li><strong>Tajni podaci i postavke su ugrađeni u kod.</strong> API ključevi nalaze se u kodu, a konfiguracija nije odvojena po okruženjima.</li>
<li><strong>Kvarovi nisu obrađeni.</strong> Nema ponovnih pokušaja, rezervnih rješenja ni prijateljskih poruka o pogrešci, a stack traceovi cure korisnicima.</li>
<li><strong>Nitko ne vidi što se događa.</strong> Nema strukturiranih zapisnika, praćenja pogrešaka ni metrika.</li>
<li><strong>Izgrađena je za jednog korisnika.</strong> Stanje u memoriji puca kad aplikacija radi na više od jednog poslužitelja, a popisi nisu podijeljeni na stranice.</li>
<li><strong>Nema puta do produkcije.</strong> Nema verzioniranih migracija baze podataka, CI cjevovoda, sigurnosnih kopija, testova ni runbooka.</li>
</ul>

<p class="mt-4">Vlastita skeniranja graditelja prije objave pomažu, ali provjeravaju sigurnosne postavke jedne platforme. Ne pokrivaju šire zahtjeve poduzeća: konfiguraciju, pouzdanost, podatke, observabilnost, performanse, implementaciju, testiranje i privatnost.</p>

<p class="mt-4"><strong>Think4Ever Production Hardening</strong> popunjava tu prazninu. Provjerava svaku bazu koda, bila ona iz Lovablea, Emergenta, agenta za kodiranje ili tradicionalnog tima, prema kontrolnoj listi spremnosti za produkciju. Dobivate ocjenu, citirane dokaze za svaki nalaz i ispravke koje odobravate prije nego što se išta promijeni.</p>

<p class="mt-4">Dodatno štivo: <a href="/hr/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">Od prototipa do produkcije</a> i <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">dokumentacija Production Hardeninga</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Što Production Hardening provjerava</h2>

<p>Pregled obuhvaća devet stupova. Svaki ima vlastitog agenta recenzenta i skup provjera.</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Stup</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Provjere</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Tipični nedostaci u vibe-coded aplikacijama</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Sigurnost</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">Popustljiva sigurnost na razini redaka, nema autorizacije na poslužitelju, slabe sesije, izloženi tajni podaci, nema ograničavanja učestalosti zahtjeva ni sigurnosnih zaglavlja</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Podaci i baza podataka</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Nema verzioniranih migracija, neograničene veze, nedostaju ograničenja i indeksi, nema sigurnosnih kopija</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Observabilnost</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Nema strukturiranog zapisivanja, korelacijskih ID-ova, praćenja pogrešaka ni metrika</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Pouzdanost i obrada pogrešaka</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Neobrađeni izuzeci, procurjeli stack traceovi, nema rezervnog rješenja kad ovisnost zakaže</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Performanse i skalabilnost</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Stanje u memoriji koje puca kroz više instanci, popisi bez straničenja, N+1 upiti, spor rad unutar zahtjeva</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Izgradnja, implementacija i operacije</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Nefiksirana okruženja izvođenja, nema CI cjevovoda, kontejneri koji rade kao root s ugrađenim tajnim podacima, nema runbooka</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Konfiguracija i okruženje</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Ugrađeni parametri, nevalidirane varijable okruženja, odstupanje konfiguracije</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Testiranje i kvaliteta</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Malo ili nimalo automatiziranih testova</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Privatnost i usklađenost</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">Osobni podaci nisu minimizirani ni šifrirani, nema puta brisanja, nema revizijskog traga za osjetljive radnje</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Svaki stup ima vlastitu kontrolnu listu s ID-om, onim što provjera zahtijeva i zadanom ozbiljnošću. Stup Sigurnost najveći je:</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="Kontrolna lista stupa Sigurnost (SEC-01 do SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kontrolne liste svih devet stupova nalaze se na kartici <strong>Full checklist</strong>.</p>

<p class="mt-4">Svaka provjera dobiva jedan od četiri rezultata, s obrazloženjem te datotekama i rasponima redaka na kojima se temelji:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed:</strong> provjera je ispunjena.</li>
<li><strong>Warning:</strong> djelomičan nedostatak, s ozbiljnošću.</li>
<li><strong>Failed:</strong> jasan nedostatak, s ozbiljnošću.</li>
<li><strong>Not applicable:</strong> provjera se ne odnosi na vaš stack, na primjer sigurnost na razini redaka kad nema baze izložene klijentu.</li>
</ul>

<p class="mt-6"><strong>Production Readiness Score</strong> je udio primjenjivih provjera koje prolaze, pri čemu upozorenja vrijede pola, ocijenjen razredima od A do E:</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">Ozbiljnost ne mijenja ocjenu. Određuje redoslijed ispravljanja.</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="Ljestvica ocjenjivanja spremnosti za produkciju (od A do E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>Primjer s bloga:</strong> React aplikacija za razmjenu poruka izgrađena u Lovableu, <strong>Natter</strong> (86 datoteka), pregledana je za manje od šest minuta i ocijenjena s <strong>57, razred D</strong>. Najhitniji nalaz bio je da je identitet korisnika u cijelosti dolazio iz preglednika, pa je svaki korisnik mogao glumiti drugoga. Budući da aplikacija nije imala bazu podataka, skeniranje usmjereno na sigurnost na razini redaka ne bi pronašlo ništa.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Production Hardening pregled aplikacije Natter" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">Korak po korak</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">Korak 1: Pokrenite projekt hardeninga</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Na Think4Ever zaslonu za uvođenje (<em>„Što trebate razumjeti ili promijeniti?”</em>) odaberite <strong>Production hardening &rarr; Harden a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="Odaberite Production hardening na zaslonu za uvođenje" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>Unesite bazu koda na jedan od tri načina:</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP:</strong> koristite lokalni projekt bez povezivanja računa za kontrolu izvornog koda</li>
<li><strong>Public GitHub URL:</strong> zalijepite poveznicu na javni repozitorij i odaberite granu</li>
<li><strong>Connect a repository:</strong> autorizirajte GitHub, GitLab, Bitbucket, Git ili SVN repozitorij podacima za prijavu</li>
</ul>
<p class="mt-2">Za Lovable ili Emergent aplikaciju povežite GitHub repozitorij s kojim se sinkronizira ili izvezite kod kao ZIP.</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="Unesite bazu koda za hardening" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Korak 2: Pustite Think4Ever da mapira sustav</h3>

<p>Think4Ever prepoznaje tehnološki stack i gradi koncept projekta: poslovne tijekove (s ulogom, zaslonom i podacima za svaki korak), uloge i dopuštenja te podatkovne objekte. Provjere se ocjenjuju prema toj karti, pa pregled razumije što aplikacija treba raditi, a ne samo kako kod izgleda. Pregled čeka dok karta ne bude gotova.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="Izgradnja koncepta iz vaše baze koda" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Korak 3: Pokrenite pregled</h3>

<p>Po jedan agent recenzent za svaki stup prolazi kroz svoje provjere. Svaki agent čita sažetak koncepta, stablo datoteka i ključne datoteke poput manifesta ovisnosti, Dockerfilea, CI konfiguracije, README-a i ulaznih točaka, a može zatražiti i dodatne izvorne datoteke. Napredak se ažurira uživo i možete zatvoriti prozor dok radi.</p>

<p class="mt-4">Pregled je <strong>statičko čitanje izvornog koda</strong>. Ne gradi, ne pokreće i ne testira vašu aplikaciju. Vrijednosti u datotekama <code>.env</code> skrivene su od recenzenata, koji vide samo nazive varijabli.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="Pregled vaše baze koda za produkciju" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Korak 4: Pročitajte izvješće</h3>

<p>Zaglavlje izvješća prikazuje ocjenu i razred, broj provjera u svakom statusu, sažetak najhitnijih problema jednostavnim jezikom, prepoznati stack, broj skeniranih datoteka i korišteni model. Pomoću <strong>Report Filters</strong> prikažite neuspjele provjere, upozorenja, uspješne ili neprimjenjive. Svaki rezultat citira datoteke i retke na kojima se temelji.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="Ocjena spremnosti za produkciju i sažetak nalaza" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pomoću <strong>PDF</strong> izvezite izvješće za svoj tim ili revizore. Prethodna pokretanja ostaju u povijesti pregleda.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="Cjelovito izvješće pregleda i Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Korak 5: Ispravite nalaze</h3>

<p>Kliknite <strong>Fix findings</strong> da ispravite svaku neuspjelu provjeru plus kritična upozorenja i upozorenja visoke ozbiljnosti, do 12 odjednom, ili <strong>Fix this check</strong> za jedan nalaz. Zatim odaberite tko obavlja posao:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Kliknite Fix findings" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="Odaberite kako želite ispraviti nalaze" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Think4Ever developer agent</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Vaš vlastiti agent za kodiranje</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Kako</td>
<td class="p-3 border border-gray-200">Radi u DEV načinu unutar Think4Evera</td>
<td class="p-3 border border-gray-200">Kopirajte zahtjev za ispravak u Claude Code, Cursor ili Codex</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Kontrola</td>
<td class="p-3 border border-gray-200">Prikazuje plan sa svakom datotekom koju će izraditi, promijeniti ili obrisati i provjerama koje svaka promjena ispravlja. Ništa se ne mijenja dok ne kliknete <strong>Confirm &amp; Apply</strong></td>
<td class="p-3 border border-gray-200">Vaš alat uređuje vašu lokalnu kopiju prema vlastitim pravilima odobravanja</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Trošak</td>
<td class="p-3 border border-gray-200">Troši Think4Ever kredite</td>
<td class="p-3 border border-gray-200">Koristi vašu vlastitu pretplatu, bez Think4Ever kredita</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Spremanje rezultata</td>
<td class="p-3 border border-gray-200">Piše u datoteke radnog prostora. Spremite i pošaljite iz <strong>Version Control</strong></td>
<td class="p-3 border border-gray-200">Ponovno uvezite ispravljeni kod u Think4Ever prije ponovnog pokretanja pregleda</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="Pregledajte planirane promjene i Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Zahtjev za ispravak za vanjske alate uključuje nalaze, dokaze, preporuke i Think MCP pozive koji dohvaćaju potpune rezultate i pravila ocjenjivanja.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Korak 6: Ponovno pokrenite prije svakog izdanja</h3>

<p>Kliknite <strong>Run again</strong> nakon svakog kruga ispravaka i prije svakog izdanja. Novo pokretanje provjerava vaše ispravke i hvata regresije, poput tajnog podatka koji se ponovno uvukao ili provjere autorizacije koja je uklonjena. Pokretanja možete započeti i putem REST API-ja (<code>POST /v1/projects/{id}/hardening/run</code>) ili preko MCP-a, na primjer iz CI cjevovoda.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Preporučeni put do produkcije</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>Pokrenite sigurnosno skeniranje svog graditelja, na primjer Lovableove provjere prije objave.</li>
<li>Ojačajte aplikaciju Think4Everom kroz svih devet stupova.</li>
<li>Ponovno pokrenite Think4Ever pregled prije svakog izdanja.</li>
<li>Prije većih izdanja provedite penetracijski test.</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Česta pitanja</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Zamjenjuje li ovo ugrađeno skeniranje mog graditelja?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne. Nastavite ga koristiti. Production Hardening pokriva svih devet stupova, a ne samo sigurnost, i radi s kodom iz bilo kojeg izvora.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Je li izvješće SOC 2 certifikacija?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne. To su dokazi o tome što je provjereno i pronađeno, što pomaže pri SOC 2 i GDPR pregledima, ali nije potvrda neovisnog revizora.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Zamjenjuje li penetracijski test?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne. Čita izvorni kod bez pokretanja aplikacije. Prije većih izdanja provedite penetracijski test.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Što se događa s mojim kodom?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Pregled čita samo kopiju uvezenu u vaš Think4Ever radni prostor. Nikada se ne povezuje s vašim računalom ni izvornim repozitorijem. Recenzenti vide sažetak, stablo datoteka i ograničen skup datoteka, uz skrivene vrijednosti iz <code>.env</code>. Datoteke veće od 400 KB nikada se ne čitaju.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Moram li sve ispravljati unutar Think4Evera?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne. Nalaze možete poslati Claude Codeu, Cursoru ili Codexu i ispraviti ih u vlastitom okruženju bez trošenja Think4Ever kredita. Za povezivanje alata pogledajte <a href="/hr/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Kako dizajnirati u Thinku, a kodirati u Claudeu</a>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hoće li ocjena porasti nakon što sve ispravim?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ponovno pokrenite pregled. Svako se pokretanje sprema s vlastitom ocjenom i presudama, pa možete pratiti napredak i uočiti regresije.</p>
</div>
</details>
</div>
</section>

</div>
