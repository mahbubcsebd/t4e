---
title: "Kako pretvoriti postojeći kod u živi nacrt"
date: '2026-10-10'
description: "Saznajte kako Think4Ever analizira vaš postojeći repozitorij i izrađuje cjelovit skup dizajnerskih artefakata koji ostaje usklađen s kodom."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pregled</h2>
<p>Programeri uz AI asistente pišu kod brže nego ikad, često nauštrb arhitekturnog konteksta i poslovnih pravila. Ručni pregledi koda i testiranje hvataju neke probleme, ali ovise o dizajnerskim dokumentima koje netko ručno održava. Think4Ever analizira vaš postojeći repozitorij i izrađuje <strong>živi nacrt</strong>: cjelovit skup dizajnerskih artefakata koji ostaje usklađen s kodom.</p>

<p class="mt-4">Iz vašeg koda Think4Ever gradi:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Specifikacije zahtjeva</strong></li>
<li><strong>Funkcionalnu arhitekturu:</strong> svaki zaslon i tijek, od početka do kraja</li>
<li><strong>Tehničku arhitekturu aplikacije:</strong> frontend UI, backend API-je i podatkovni model, a svaki blok mapiran na svoje datoteke</li>
<li><strong>Kartu koncepta:</strong> kartu sustava sa zaslonima i gradivnim blokovima, uz sažetke jednostavnim jezikom</li>
<li><strong>Poslovne tijekove</strong> i <strong>poslovna pravila</strong></li>
<li><strong>UI dizajne</strong> i <strong>podatkovne objekte</strong></li>
<li><strong>Uloge i dopuštenja</strong>, te karte integracija, API krajnje točke, događaje stanja i životnog ciklusa, poslove, okruženja i konfiguraciju</li>
</ul>

<p class="mt-4">Koristite ga za uvođenje programera, pregled sustava prije njegove izmjene ili za unošenje postojeće aplikacije u Think4Ever kako bi novi rad ostao vjeran dizajnu.</p>

<p class="mt-4">Ovaj vodič prati javni uzorak <a href="https://github.com/OpenAPITools/openapi-petstore" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAPI Petstore</a>, Spring Boot API za ljubimce, narudžbe i korisnike. Analiza postojećeg koda jedna je od dvije polazne točke. Druga je dizajniranje iz namjere, opisano u vodiču <a href="/hr/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Kako izgraditi aplikaciju iz namjere</a>. Obje vode do istog živog nacrta.</p>

<p class="mt-4"><strong>Prvo pogledajte:</strong> cijeli tijek vidite u dvominutnom <a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">videu Code &rarr; Design</a>, koji se nalazi i na početnoj stranici <a href="/hr/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 1: Unesite svoj kod</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Odaberite Analyze existing code.</strong> Kad pokrenete projekt, Think4Ever pita <em>„Što trebate razumjeti ili promijeniti?”</em> Odaberite <strong>Analyze existing code &rarr; Analyze a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-1.jpg" alt="Što trebate razumjeti ili promijeniti?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>Usmjerite Think4Ever na repozitorij.</strong> Ovaj vodič uvozi s javnog GitHub URL-a. Unesite <strong>Repository URL</strong>, na primjer <code>https://github.com/OpenAPITools/openapi-petstore.git</code>, i <strong>Branch</strong>, na primjer <code>main</code>.</li>
<li><strong>Kliknite Import.</strong> Think4Ever preuzima snimku repozitorija u mapu vašeg projekta i počinje mapirati sustav.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-2.jpg" alt="Uvoz s javnog GitHub URL-a" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 2: Pustite Think4Ever da analizira kod</h2>
<p>Think4Ever čita bazu koda datoteku po datoteku i usput gradi koncept, poslovne tijekove, podatkovne objekte i dopuštenja. Traka na vrhu prikazuje napredak, na primjer <strong>0/26 files</strong>. Ostavite stranicu otvorenom: koncept se automatski sinkronizira kad analiza završi.</p>

<p class="mt-4">Dok radi, ispunjava se <strong>Project Structure Map</strong>. Povezani kod grupira se u domene, poput Pet Inventory Management, Order Management i User Account Management. Svaki je nalaz napisan jednostavnim jezikom, označen domenom, ulogom i tehnologijom te povezan s izvornim datotekama iz kojih potječe.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-3.jpg" alt="Project Structure Map" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kad je analiza gotova, imate cjelovit nacrt aplikacije (Application Blueprint) za bazu koda. Sljedeći korak pokazuje kako ga istražiti.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 3: Istražite nacrt</h2>
<p>Nacrt je organiziran u kartice na vrhu projekta: <strong>Requirements</strong>, <strong>Functional Architecture</strong>, <strong>Concept</strong>, <strong>Business Flows</strong>, <strong>Roles &amp; Permissions</strong>, <strong>Business Rules</strong>, <strong>UI Designs</strong> i druge. Za Petstore je Think4Ever pronašao 10 zaslona, 10 poslovnih tijekova, 11 poslovnih pravila, 6 podatkovnih objekata i 4 uloge.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Zasloni i gradivni blokovi</h3>
<p>Kartica <strong>Concept</strong> je karta sustava sa svakim modulom koda i odnosima među blokovima. Počnite s potpunim prikazom za pregled na prvi pogled, a zatim zumirajte bilo koji čvor da biste zašli dublje. Koristite je za razumijevanje dizajna u cjelini, provjeru funkcionalne potpunosti i mapiranje ovisnosti.</p>

<p class="mt-4">Svaki zaslon i blok prikazuje polja, gumbe i poveznice koje sadrži. Petstore je ispao kao četiri modula: API Portal &amp; Auth, Pet Management, Store &amp; Orders i User Management. Prikazan je i put kupca: autorizacija, pregledavanje, pregled ljubimca, narudžba i upravljanje njome.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-4.jpg" alt="Karta sustava na kartici Concept" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Otvorite bilo koji blok da pročitate njegov <strong>Summary</strong>: što možete raditi na zaslonu, gdje se uklapa u aplikaciju, tko ga koristi i što je dobro znati. Sažetak možete kopirati ili ponovno izgraditi.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-5.jpg" alt="Modal sa sažetkom" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Funkcionalna i tehnička arhitektura</h3>
<p>Kartica <strong>Functional Architecture</strong> mapira cjelovit koncept aplikacije: sve zaslone i tijekove, od početka do kraja. Više ne morate čitati kod da biste razumjeli što aplikacija radi.</p>

<p class="mt-4"><strong>Tehnička arhitektura aplikacije</strong> pokriva cijeli stack: frontend UI, backend API-je i podatkovni model. Komponente su grupirane po slojevima, na primjer klijent, web/API poslužitelj, aplikacijski servisi, pohrana podataka, sigurnost i autorizacija te CI/CD i implementacija. Svaki blok navodi svoje tehnologije i povezuje se s konkretnim datotekama, skriptama i konfiguracijskim modulima iza njega. Kliknite grupu da vidite njezino okruženje izvođenja, komponente, izvorne datoteke i odnose.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-6.jpg" alt="Tehnička arhitektura" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Poslovni tijekovi</h3>
<p>Kartica <strong>Business Flows</strong> mapira svaki proces od okidača do ishoda, uključujući putanje uspjeha i neuspjeha te podatke koje svaki korak dotiče. Kliknite tijek da vidite njegov opis, okidač, aktere i numerirane korake. Na primjer, Pet Search &amp; Discovery: provjeri vrijednosti statusa, upitaj repozitorij, a zatim vrati popis ljubimaca ili pogrešku 400.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-7.jpg" alt="Business Flows" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Koristite tijekove za provjeru i dopunu UX interakcija, promjena stanja i poslovne logike, kako bi dizajn bio potpun.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Poslovna pravila</h3>
<p>Kartica <strong>Business Rules</strong> navodi pravila skrivena u kodu, jednostavnim jezikom i kao kratak izraz. Svako pravilo prikazuje svoj tip (ograničenje, validacija ili automatizacija), ozbiljnost, fazu plana razvoja kojoj pripada, objekte i tijekove koje dotiče te što se događa <strong>pri kršenju (on violation)</strong>. Na primjer: „Korisničko ime je jedinstveni poslovni ključ”, što se odbija s pogreškom 400 ako korisničko ime već postoji.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-8.jpg" alt="Business Rules" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kako se aplikacija, poslovanje ili zahtjevi usklađenosti mijenjaju, ovdje dodajte nova pravila kako bi nacrt i dalje bilježio zašto se kod ponaša kako se ponaša.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Podatkovni objekti</h3>
<p>Prikaz <strong>Data Objects</strong> pokazuje polja, tipove i ključeve svakog entiteta te kako su entiteti povezani, primjerice ljubimac koji pripada kategoriji ili više narudžbi po ljubimcu.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-9.jpg" alt="Data Objects" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 4: Mijenjajte sustav s povjerenjem</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Doradite dizajn</h3>
<p>Nacrt se može uređivati. Na kartici <strong>Concept</strong> otvorite blok i kliknite uređivanje kako biste promijenili:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>njegov naziv i opis</li>
<li><strong>fazu plana razvoja</strong> kojoj pripada, na primjer Phase 2: Security &amp; Authorization</li>
<li>njegove <strong>stavke (items)</strong>: polja, gumbe i potvrdne okvire na zaslonu. Koristite <strong>Add New Item</strong> ili <strong>Remove</strong>.</li>
<li>njegove <strong>veze (connections)</strong> s drugim zaslonima, s radnjom koja ih povezuje. Koristite <strong>Add New Connection</strong> ili <strong>Remove</strong>.</li>
</ul>

<p class="mt-4">Zatim kliknite <strong>Save</strong>. Možete i zamoliti ThinkBrain u chatu da napravi promjene umjesto vas.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-10.jpg" alt="Modal Edit Block" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Održite svaku promjenu vjernom namjeri</h3>
<p>Planirajte promjene prema nacrtu prije nego što dotaknete kod. Usporedite predloženu implementaciju s odobrenim poslovnim pravilima i koristite tijekove, podatkovne objekte i arhitekturu da vidite što još promjena zahvaća.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Gradite alatima koje već koristite</h3>
<p><strong>Think MCP Server</strong> čini pregledani nacrt dostupnim vašim alatima za kodiranje putem Model Context Protocola, uključujući Claude Code, Codex, Cursor, VS Code, Gemini CLI, Devin i Windsurf. Koji god alat ili model piše kod, radi prema istom dizajnu. Cjelovito postavljanje s Claude Codeom pogledajte u vodiču <a href="/hr/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Kako dizajnirati u Thinku, a kodirati u Claudeu</a>. Ako želite da aplikaciju izgrade ili prošire Think4Ever agenti, slijedite korak 4 vodiča <a href="/hr/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Kako izgraditi aplikaciju iz namjere</a>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-11.jpg" alt="Think MCP Server" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Jasnoća, koherentnost i kontrola</h3>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Jasnoća</strong> o tome kako cijeli sustav radi, za svaku ulogu</li>
<li><strong>Koherentnost</strong> učinaka svake promjene, provjerenih prema odobrenim poslovnim pravilima</li>
<li><strong>Kontrola</strong> nad radom kroz vaše alate za kodiranje, modele i okruženja</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Savjeti i česta pitanja</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ostavite stranicu otvorenom tijekom analize.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Koncept se automatski sinkronizira kad analiza završi.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Počnite sa sažecima.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Za uvođenje nekoga neka prvo pročita sažetke zaslona i poslovne tijekove, a zatim arhitekturu. Mnogo je brže nego čitati kod.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Provjerite poslovna pravila.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Pravila koja Think4Ever pronađe često su logika koju nitko nije zapisao. Pregledajte ih s vlasnikom poslovanja i ispravite sve što ne odgovara namjeri.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mijenja li Think4Ever moj repozitorij?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Uvoz uzima snimku repozitorija u mapu vašeg Think4Ever projekta. Sam izvorni repozitorij se ne mijenja.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Što ako se kod kasnije promijeni?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Zatražite od Think4Evera novo skeniranje koda. Ažurira strukturu i koncepte kako bi se nacrt ponovno poklapao s kodom.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mogu li krenuti od ideje?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Da. Odaberite <strong>Design from intent</strong>. Pogledajte <a href="/hr/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Kako izgraditi aplikaciju iz namjere</a>.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">Spremni isprobati? Izradite svoj prvi živi nacrt besplatno na <a href="/hr/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> i odaberite <strong>Analyze existing code</strong>.</p>
</section>
