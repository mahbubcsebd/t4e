---
title: 'Kako preseliti svoju Emergent aplikaciju na Think4Ever i izraditi izvješće Production Hardening'
seoTitle: 'Emergent aplikacija na Think4Ever: Production Hardening'
date: '2026-12-09'
description: "Prenesite aplikaciju izrađenu u Emergentu na Think4Ever. Povežite vlastitu MongoDB bazu podataka, objavite s HTTPS-om, a zatim provedite pregled Production Hardening prije dolaska pravih korisnika."
author: 'Sunil'
category: 'Migracija'
readTime: '11 min čitanja'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pregled</h2>

<p class="mt-4">Sada možete na Think4Ever prenijeti aplikaciju koju ste izradili u Emergentu. To je web aplikacija s vlastitim poslužiteljem i MongoDB bazom podataka. <strong>Donesete kod, date adresu vlastite baze podataka i pritisnete Publish.</strong> Otprilike minutu poslije aplikacija je na mreži na vlastitoj adresi, stranice i poslužitelj zajedno, a od tada je mijenjate ovdje.</p>

<p class="mt-4">Ovaj vodič prati jedan primjer, ploču zadataka za tim.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Što vam treba:</strong> kod vaše aplikacije u GitHub repozitoriju (Emergent ga ondje sprema) i vlastita MongoDB baza podataka. Dovoljna je besplatna na MongoDB Atlasu.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Što Think4Ever radi sam</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Prepoznaje da je aplikacija izrađena u Emergentu, s web dijelom i dijelom poslužitelja.</li>
<li>Pronalazi koje pakete dio poslužitelja stvarno koristi i instalira ih.</li>
<li>Pokreće dio poslužitelja na istoj adresi kao i stranice, kao što je radio u Emergentu.</li>
<li>Odabire naziv baze podataka i stvara tajnu kojom aplikacija potpisuje prijavu.</li>
<li>Provjerava adresu vaše baze podataka prije nego što se išta izgradi.</li>
<li>Gradi aplikaciju, daje joj adresu s HTTPS-om i stavlja je na mrežu.</li>
<li>Pita objavljenu aplikaciju je li se dio poslužitelja pokrenuo i odgovara li baza podataka, te vam javlja.</li>
</ul>

<p class="mt-4">Prije početka registrirajte se na Think4Ever na <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Što se seli, a što ostaje</h2>

<p class="mt-4">Neki dijelovi vaše aplikacije sele se s kodom. Drugi ostaju u Emergentu, a vi ih zamjenjujete nečim vlastitim.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Dio vaše aplikacije</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Nakon preseljenja</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kod aplikacije, web dio i dio poslužitelja</td>
<td class="py-3 px-4 text-gray-800">U vašem Think4Ever projektu. Od sada ga mijenjate ovdje.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Baza podataka</td>
<td class="py-3 px-4 text-gray-800">Vlastita MongoDB baza podataka. Aplikacija ondje sama postavlja ono što joj treba.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Zapisi i učitane datoteke koji su u Emergentu</td>
<td class="py-3 px-4 text-gray-800">Ostaju ondje: Emergent ne dopušta pristup svojoj bazi podataka izvana. Nova baza počinje prazna.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergentov AI ključ</td>
<td class="py-3 px-4 text-gray-800">Radi samo unutar Emergenta. Unosite vlastiti ključ AI usluge koju vaša aplikacija koristi; prozor kaže koju.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Prijava preko Emergentove stranice</td>
<td class="py-3 px-4 text-gray-800">Ta stranica pripada Emergentu i ne seli se. Zamolite agenta ovdje da doda vašu vlastitu prijavu.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 1: Izvadite kod iz Emergenta</h2>

<p class="mt-4">Emergent predaje cijeli projekt preko GitHuba. To radite jednom.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>U Emergentu otvorite svoj projekt. Pritisnite gumb <strong>+</strong> dolje lijevo u okviru za poruke i odaberite <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Izbornik + u Emergentu s opcijom Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Dopustite Emergentu da koristi vaš GitHub račun, odaberite ili stvorite repozitorij i pritisnite <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Repozitorij je sada na vašem GitHub računu. Njegova vam je adresa potrebna u koraku 3. Ako više volite datoteku, otvorite repozitorij na GitHubu i odaberite <strong>Code</strong>, zatim <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> dio je Emergentovih plaćenih planova. Na besplatnom planu Emergent prikazuje datoteke, ali ih ne predaje.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 2: Nabavite bazu podataka</h2>

<p class="mt-4">Unutar Emergenta bazu podataka vaše aplikacije drži Emergent. Ovdje aplikacija koristi MongoDB bazu koja je vaša. Ako je već imate, uzmite njezin connection string i prijeđite na korak 3. Ako ne, besplatna se napravi za nekoliko minuta:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Na <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> stvorite račun i klaster te odaberite <strong>Free</strong>. MongoDB Atlas stvara korisnika baze podataka i jednom prikazuje njegovu lozinku: spremite je.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Otvorite <strong>Network Access</strong>, pritisnite <strong>Add IP Address</strong>, unesite <code>0.0.0.0/0</code> i pritisnite <strong>Confirm</strong>. Vaša aplikacija radi na poslužitelju bez stalnih adresa, pa baza podataka mora prihvaćati veze s bilo kuda; štite je korisničko ime i lozinka.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Add IP Access List Entry u MongoDB Atlasu s 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Otvorite svoj klaster, pritisnite <strong>Connect</strong>, odaberite <strong>Drivers</strong> i kopirajte connection string. Umjesto <code>&lt;db_password&gt;</code> stavite lozinku korisnika baze podataka.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Povezivanje s klasterom pomoću connection stringa Drivers" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 3: Unesite kod u Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>U Think4Everu pritisnite <strong>Create New Project</strong>. Na prvom zaslonu odaberite <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Odaberite Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Odaberite odakle kod dolazi: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> za privatni ili <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Odaberite odakle kod dolazi" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Zalijepite adresu repozitorija ili odaberite ZIP i pritisnite <strong>Import</strong>. Uvoz traje nekoliko sekundi.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Učitajte svoj projekt kao ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 4: Objavite</h2>

<p class="mt-4">Kad je kod unesen, prozor <strong>Publish App</strong> otvara se sam. Prvi redak kaže što je pronašao: React aplikaciju s Python poslužiteljem, izrađenu u Emergentu, s MongoDB-om. Ispod njega prozor kaže što ne dolazi sa sobom. Traži jednu stvar.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Prozor Publish App prije unosa connection stringa" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Odaberite adresu. Naziv je već ispunjen; promijenite ga ako želite. Redak ispod polja odmah kaže je li adresa slobodna.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Zalijepite connection string iz koraka 2 u polje <strong>MongoDB connection string</strong>. Ide ravno na mjesto gdje vaša aplikacija radi; Think4Ever ga ne sprema.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Pritisnite <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Prozor Publish App s unesenim connection stringom" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Connection string se pregledava prije nego što se išta izgradi. Ako je u njemu još rezervirano mjesto za lozinku ili je to adresa koju je Emergent koristio unutar vlastitog stroja, prozor to odmah kaže i ništa se ne objavljuje.</p>

<p class="mt-4">Prozor prikazuje svaki korak. Traje otprilike minutu. Prozor možete zatvoriti; objava se nastavlja.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Napredak objave: priprema, čitanje, slanje, izgradnja, na mreži" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 5: Vaša je aplikacija na mreži</h2>

<p class="mt-4">Prozor prikazuje adresu. Ispod nje Think4Ever kaže što je pronašao kad je upitao objavljenu aplikaciju: dio poslužitelja odgovara, a odgovara i njegova baza podataka.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="Aplikacija je na mreži, a njezin poslužitelj i baza podataka odgovaraju" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ako baza podataka ne odgovara, isto mjesto kaže zašto i što promijeniti, najčešće pravilo iz koraka 2 pod <strong>Network Access</strong> ili lozinku u connection stringu.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Ploča zadataka na novoj adresi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Aplikacija na novoj adresi.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 6: Promijenite aplikaciju</h2>

<p class="mt-4">Pritisnite gumb <strong>Dev Mode</strong>. Datoteke vaše aplikacije su desno, razgovor s agentom za razvoj (developer agent) je lijevo, a vrh stranice pokazuje gdje je aplikacija na mreži.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode s razgovorom agenta za razvoj i datotekama aplikacije" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Zatražite promjenu svojim riječima, kao u Emergentu. Recite promjenu i da je želite na mreži, u jednoj poruci:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Dodaj zadacima prioritet: Low, Normal ili High. Neka se bira pri dodavanju zadatka (prema zadanome Normal), neka se sprema sa zadatkom i prikazuje uz vlasnika na popisu. Zatim ažuriraj aplikaciju na mreži.</p>
</blockquote>

<p class="mt-4">Agent najprije prikaže što će učiniti. <strong>Ništa se ne mijenja dok ne pritisnete Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Plan agenta, s gumbom Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Zatim mijenja kod i ažurira aplikaciju na mreži. Ova je promjena zahvatila oba dijela aplikacije: dio poslužitelja sada uz svaki zadatak čuva prioritet, a web dio ga traži i prikazuje. U ovom je primjeru trajalo otprilike dvije minute.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="Agent izvješćuje o promjenama dijela poslužitelja i web dijela" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Ploča zadataka s novim poljem prioriteta" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Aplikacija na svojoj adresi, s promjenom.</figcaption>
</figure>

<p class="mt-4">Ako zatražite promjenu, a ne zatražite da ide na mrežu, agent mijenja samo kod. Na mrežu je stavite kasnije gumbom <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 7: Testirajte aplikaciju</h2>

<p class="mt-4">Pitajte u istom razgovoru:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Testiraj aplikaciju na mreži: dodaj zadatak s naslovom „Nazvati dobavljača”, vlasnikom „Anna”, bilo kojim rokom i prioritetom High. Provjeri da se na popisu pojavljuje sa svojim prioritetom, zatim ga označi završenim i provjeri da se broji pod Done.</p>
</blockquote>

<p class="mt-4">Agent za testiranje otvara vašu objavljenu aplikaciju u vlastitom pregledniku, klika po njoj kao osoba i izvješćuje što radi, a što ne. Problem koji pronađe sprema se kao zadatak (issue) koji možete predati agentu za razvoj.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="Agent za testiranje klika po aplikaciji na mreži i izvješćuje o rezultatu" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tester radi na aplikaciji koja je na mreži, zato objavite promjenu prije nego što zatražite njezin test.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 8: Pokrenite, zaustavite i ažurirajte</h2>

<p class="mt-4">Sve je u jednom prozoru, <strong>Publish App</strong>. U Dev Modeu nalazi se u izborniku <strong>Run</strong>; u Design Modeu pod <strong>MCP &amp; Tools</strong>.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Želite</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Učinite ovo</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Pokrenuti aplikaciju (staviti je na mrežu)</td>
<td class="py-3 px-4 text-gray-800">Pritisnite <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Staviti promjenu koda na mrežu</td>
<td class="py-3 px-4 text-gray-800">Pritisnite <strong>Update the app</strong> ili recite agentu: „ažuriraj aplikaciju na mreži”</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Zaustaviti aplikaciju</td>
<td class="py-3 px-4 text-gray-800">Pritisnite <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ponovno je pokrenuti nakon zaustavljanja</td>
<td class="py-3 px-4 text-gray-800">Ponovno zalijepite connection string i pritisnite <strong>Publish</strong>. Adresa i naziv baze podataka su zapamćeni, pa su vaši zapisi ondje</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Vratiti se na raniji status datoteka</td>
<td class="py-3 px-4 text-gray-800">Pritisnite <strong>Versions</strong> i odaberite željeni</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Vidjeti zašto se ažuriranje nije dovršilo</td>
<td class="py-3 px-4 text-gray-800">Prozor prikazuje razlog. <strong>Show the build log</strong> otvara cijeli zapisnik</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Koristiti vlastitu domenu</td>
<td class="py-3 px-4 text-gray-800">Upišite je pod <strong>Your own domain</strong> i pritisnite <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Promijeniti bazu podataka ili ključ druge usluge</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, zatim <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> najprije pita za potvrdu. Adresa prestaje odgovarati u roku od otprilike pola minute. Vaš projekt, vaš kod i zapisi u vašoj bazi podataka ostaju netaknuti.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Potvrda Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Da biste aplikaciju ponovno pokrenuli, zalijepite connection string i pritisnite <strong>Publish</strong>. Think4Ever ne sprema connection string, pa ga traži još jednom; adresa je zapamćena.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App nakon što je aplikacija skinuta s mreže" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 9: Što ovdje radi drukčije</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Dio poslužitelja vaše aplikacije radi dok odgovara na zahtjev. Posao koji se izvodio na vlastitom mjeraču vremena ili stalno otvorena veza ovdje ne rade; prozor to kaže prije objave ako ih vaša aplikacija ima.</li>
<li>Datoteke koje aplikacija sprema na disk svojeg poslužitelja ovdje su privremene. Učitavanja koja moraju ostati trebaju uslugu za pohranu; agent je može dodati.</li>
<li>Ključ koji dio poslužitelja čita pri pokretanju prikazan je u prozoru kao zasebno polje. Unesite ga prije objave: bez njega se dio poslužitelja možda neće pokrenuti, a prozor tada imenuje ključ.</li>
</ul>

<p class="mt-4">Dio poslužitelja s vrlo teškim bibliotekama (strojno učenje, preglednik) može biti prevelik za rad ovdje. Prozor to kaže, zajedno s veličinom.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 10: Ojačajte aplikaciju za produkciju</h2>

<p class="mt-4">Vaša je aplikacija na mreži i testirali ste je. Prije nego što adresu date pravim korisnicima, provjerite je li kod spreman za njih. Emergent vam je brzo dao aplikaciju koja radi; Production Hardening kaže što je potrebno da radi sigurno i pouzdano.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Što radi Production Hardening</h3>

<p class="mt-4">Pregledava vaš kod prema kontrolnom popisu spremnosti za produkciju s devet stupova: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; te Privacy &amp; Compliance. Dobivate tri stvari:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>ocjenu spremnosti za produkciju (Production Readiness Score) i razred,</li>
<li>presudu za svaku provjeru, s dokazima koje je pronašao u vašem kodu,</li>
<li>zahtjeve za ispravke koje možete predati Think4Everovu agentu za razvoj ili vlastitom agentu za kodiranje.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Izvješće Production Hardening: ocjena spremnosti, prepoznata tehnologija i prve provjere stupa Security" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Više o izvješću, njegovim stupovima i provjerama pročitajte u <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">dokumentaciji Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Pokrenite pregled</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Na Think4Everovu zaslonu za uvod (onboarding) odaberite <strong>Production Hardening</strong>.</li>
<li>Uvezite isti kod koji ste ranije prenijeli: zalijepite javni GitHub URL (možete odabrati granu) ili učitajte ZIP. Ako je repozitorij koji je Emergent stvorio za vas privatan, preuzmite ga s GitHuba kao ZIP (<strong>Code → Download ZIP</strong>) i učitajte ga. Privatni repozitoriji moraju se uvesti kao ZIP.</li>
<li>Think4Ever prepoznaje tehnološki stog (za ovu aplikaciju, React web dio s Python poslužiteljem i MongoDB-om) i analizira kod kako bi preslikao poslovne tijekove, uloge i dozvole te podatkovne objekte. Pregled počinje kad je ta karta spremna.</li>
<li>Po jedan agent recenzent za svaki stup prolazi kroz njegove provjere, a napredak možete pratiti stup po stup. Prozor možete zatvoriti; pregled nastavlja raditi.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Što recenzenti pregledavaju</h3>

<p class="mt-4">Svaki recenzent prima sažetak koncepta, tehnološki profil, stablo datoteka radnog prostora i ključne datoteke, kao što su manifesti ovisnosti, Dockerfile, CI konfiguracija, README i ulazne točke. Može zatražiti dodatne datoteke, do tri kruga od po osam. Vrijednosti u datotekama <code>.env</code> zamjenjuju se samo nazivima varijabli, datoteke veće od 400 KB nikad se ne čitaju, a cijeli se repozitorij nikad ne šalje modelu.</p>

<p class="mt-4">Pregled radi samo na kopiji koda u vašem Think4Ever radnom prostoru. Nikad se ne povezuje s vašim računalom ni s izvornim repozitorijem. Sažetak izvođenja i svaka presuda, s dokazima i preporukom, spremaju se uz vaš projekt.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Vaše tajne ostaju izvan pregleda.</strong> Think4Ever nikad ne sprema vaš MongoDB connection string, a svi ključevi u datotekama <code>.env</code> svode se na svoje nazive prije nego što se išta pošalje modelu.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Pročitajte izvješće</h3>

<p class="mt-4">Svaka provjera završava jednim od četiri statusa:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Status</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Što znači</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Recenzent je pronašao dokaz da je provjera ispunjena.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Djelomično ispunjena. Nosi ozbiljnost koja govori koliko se brzo treba pozabaviti njome.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Nije ispunjena. Nosi ozbiljnost (zadanu za provjeru, koju recenzent može prilagoditi određenom nalazu).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Provjera se ne može primijeniti na prepoznati stog pa se preskače prije nego što se pokrene ijedan recenzent. Provjera koja završi bez presude bilježi se kao pogreška i također je navedena ovdje.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Svaki rezultat objašnjava obrazloženje i navodi točne datoteke i raspone redaka na kojima se temelji, pa možete otvoriti kod i sami vidjeti problem. Filtrima iznad kontrolnog popisa prikažite samo neuspjele, upozorenja, prošle ili neprimjenjive provjere. Počnite s <strong>Failed</strong>.</p>

<p class="mt-4">Zaglavlje izvješća sažima izvođenje: ocjena i razred, brojevi po statusu, sažetak najhitnijih problema običnim jezikom, kad je izvođenje počelo i koliko je trajalo, prepoznati stog, broj pregledanih datoteka te model i broj korištenih poziva modelu.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Kako se izračunava ocjena</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Ocjena = 100 × (Passed + 0,5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Rezultat se zaokružuje na cijeli broj. Neprimjenjive provjere i provjere bez presude izostavljaju se, pa mala aplikacija nije kažnjena za značajke koje nema. Ozbiljnost ne mijenja ocjenu; samo određuje redoslijed ispravljanja. Na primjer, 25 prošlih, 6 upozorenja i 4 neuspjele daju 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Ispravite nalaze</h3>

<p class="mt-4">Možete ispraviti sve odjednom ili jedan po jedan nalaz:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> predaje sve neuspjele provjere plus upozorenja kritične i visoke ozbiljnosti, do 12 odjednom.</li>
<li><strong>Fix this check</strong>, uz bilo koji rezultat, predaje samo taj jedan nalaz.</li>
</ul>

<p class="mt-4">U oba slučaja zatim birate tko će napraviti ispravak.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opcija 1: Think4Everov agent za razvoj</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Agent čita datoteke navedene kao dokaz.</li>
<li>Prije nego što išta promijeni, prikazuje plan: svaku datoteku koju će stvoriti, ažurirati ili izbrisati, što svaka promjena radi i koje provjere rješava.</li>
<li>Pritisnite <strong>Confirm &amp; Apply</strong> za nastavak ili <strong>Reject</strong> za odbacivanje plana. Ništa se ne mijenja dok ne potvrdite.</li>
</ol>

<p class="mt-4">Ova opcija troši kredite platforme. Agent piše izravno u datoteke u vašem Think4Ever radnom prostoru i nakon toga pokreće postojeće testove ili lint projekta, ako ih ima. Ne otvara pull request niti commit umjesto vas; commitajte i pushajte iz prozora Version Control (GitHub, GitLab ili Bitbucket). Zatim pritisnite <strong>Update the app</strong> u prozoru <strong>Publish App</strong> (ili zamolite agenta da promjenu stavi na mrežu) kako bi ispravci stigli na vašu adresu na mreži.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opcija 2: Vaš vlastiti agent za kodiranje (MCP)</h3>

<p class="mt-4">Kopirajte zahtjev za ispravak u Claude Code, Cursor ili Codex. Sadrži nalaze, dokaze, preporučene ispravke i thinkMCP pozive koje vaš alat može koristiti za dohvat punih rezultata i pravila ocjenjivanja. Vaš alat uređuje vašu lokalnu kopiju koda u okviru vlastite pretplate, pa se Think4Ever krediti ne troše.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Važno:</strong> pregled uvijek provjerava kopiju koda u vašem Think4Ever radnom prostoru. Ako ispravljate lokalno, ponovno uvezite kod ili ga zapišite natrag preko API-ja za datoteke prije nego što ponovno pokrenete pregled. Inače će sljedeće izvođenje ocijeniti stari kod.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Provjerite i održavajte ojačanim</h3>

<p class="mt-4">Nema zasebnog koraka provjere: sljedeći je pregled provjera. Pritisnite <strong>Run again</strong> nakon svakog kruga ispravaka i prije svakog izdanja. Time hvatate regresije, poput tajne koja se vratila u kod ili uklonjene provjere autorizacije. Ranija izvođenja ostaju u povijesti pregleda pa možete uspoređivati ocjene tijekom vremena, a <strong>PDF</strong> izvozi bilo koje izvješće za dijeljenje s timom ili klijentom.</p>

<p class="mt-4">Production Hardening čita kod, ali ne gradi, ne pokreće i ne testira aplikaciju. Dvije ga stvari nadopunjuju:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Agent za testiranje (vidi Testirajte aplikaciju) provjerava aplikaciju na mreži nakon što su ispravci objavljeni.</li>
<li>Penetracijsko testiranje prije većeg izdanja, jer penetracijski test napada aplikaciju koja radi, a to statički pregled ne može.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Na što obratiti pozornost u Emergent aplikaciji</h3>

<p class="mt-4">Neki dijelovi ovog preseljenja zaslužuju dodatnu pozornost pri čitanju izvješća:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Baza podataka.</strong> Mrežno pravilo vaše MongoDB baze otvoreno je za <code>0.0.0.0/0</code>, pa je štite korisničko ime i lozinka baze podataka. Svaki nalaz o tome kako se postupa s connection stringom ili vjerodajnicama smatrajte hitnim.</li>
<li><strong>Prijava.</strong> Emergentova stranica za prijavu nije se preselila s vašom aplikacijom. Ako ste od agenta za razvoj zatražili da doda vlastitu, nalazi Security pokazat će štiti li ona doista rute i podatke.</li>
<li><strong>Učitavanja i pozadinski poslovi.</strong> Datoteke spremljene na disk poslužitelja privremene su, a poslovi na mjeraču vremena ne rade (korak 9). Nalazi Reliability i Data u tim područjima obično znače dodavanje usluge za pohranu ili premještanje posla.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Dobro je znati</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ne zamjenjuje sigurnosno skeniranje same platforme. Nastavite ga koristiti; Production Hardening dodaje ostalih osam stupova i radi na kodu iz bilo kojeg izvora.</li>
<li>Izvješće nije SOC 2 certifikat. To je dokaz što je provjereno i što je pronađeno. SOC 2 je potvrda neovisnog revizora. Provjere SEC-03, SEC-09, PRIV-01 i PRIV-02 pokrivaju kontrole koje ispitaju SOC 2 i GDPR pregledi.</li>
<li>Automatizirajte ga. Pokrenite izvođenje s <code>POST /v1/projects/{id}/hardening/run</code> pomoću pristupnog tokena s opsegom <code>agents:submit</code> (čitanje pregleda traži <code>projects:read</code>). Tokeni se mogu ograničiti na određene projekte. <code>get_hardening_checklist</code> s <code>include_instructions</code> vraća kontrolni popis i pravila ocjenjivanja putem API-ja ili MCP-a.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Savjeti i česta pitanja</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mogu li preseliti svoju Emergent aplikaciju na besplatnom planu?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergentov <strong>Save to GitHub</strong> dio je njegovih plaćenih planova. Na besplatnom planu Emergent prikazuje datoteke, ali ih ne predaje, pa kod ne možete izvaditi preko GitHuba.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hoće li moji zapisi i učitane datoteke doći sa sobom?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne. Emergent ne dopušta pristup svojoj bazi podataka izvana, pa zapisi i učitane datoteke ostaju ondje. Nova MongoDB baza počinje prazna, a aplikacija u njoj sama postavlja ono što joj treba.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Zašto baza podataka prihvaća veze s 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Vaša aplikacija radi na poslužitelju bez stalnih adresa, pa baza podataka mora prihvaćati veze s bilo kuda. Štite je korisničko ime i lozinka baze podataka.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Sprema li Think4Ever moj connection string?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne. Ide ravno na mjesto gdje vaša aplikacija radi. Zato ga Think4Ever traži ponovno kad aplikaciju pokrenete nakon zaustavljanja.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Moja je prijava dolazila iz Emergenta. Što sada?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergentova stranica za prijavu pripada Emergentu i ne seli se. Zamolite agenta za razvoj u Think4Everu da doda vašu vlastitu prijavu.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Spremni prenijeti svoju aplikaciju?</strong> Počnite besplatno na <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, odaberite <strong>Analyze existing code</strong> i prenesite svoj Emergent projekt.</p>
<p class="mt-6"><a href="/compare/ai-app-builders/" class="text-blue-600 hover:underline">Usporedite Think4Ever s drugim AI graditeljima aplikacija</a></p>
</section>
