---
title: 'Kako preseliti svoju Anything aplikaciju na Think4Ever'
seoTitle: 'Anything se gasi: preselite svoju aplikaciju na Think4Ever'
date: '2026-12-10'
description: 'Anything (prije Create) se gasi. Prenesite svoju Anything aplikaciju na Think4Ever: izvezite je, povežite vlastitu Neon Postgres bazu podataka, objavite s HTTPS-om, a zatim je ovdje nastavite mijenjati i testirati.'
seoDescription: 'Anything (prije Create) se gasi. Izvezite aplikaciju, povežite vlastitu Neon Postgres bazu, objavite s HTTPS-om i nastavite razvoj na Think4Everu.'
author: 'Sunil'
category: 'Migracija'
readTime: '10 min čitanja'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pregled</h2>

<p class="mt-4">Sada možete prenijeti aplikaciju koju ste izgradili u Anythingu (anything.com) na Think4Ever. To je web aplikacija sa stranicama, vlastitim funkcijama i Postgres bazom podataka. <strong>Donesete izvoz svoje aplikacije, navedete adresu vlastite baze podataka i pritisnete Publish.</strong> Otprilike minutu kasnije aplikacija je na mreži na vlastitoj adresi, sa svojim stranicama, funkcijama i zapisima, a od tada je mijenjate ovdje.</p>
<p class="mt-4">Ovaj vodič prati jedan primjer, web stranicu društvenog fonda s projektima, donacijama i volonterima.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Što vam treba:</strong> izvoz vaše aplikacije iz Anythinga (jedna ZIP datoteka) i vlastita Postgres baza podataka na Neonu. Besplatna je dovoljna. Anything gasi svoj hosting 4. siječnja 2027. i uklanja ono što nije izvezeno 4. ožujka 2027.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Što Think4Ever radi sam</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Prepoznaje da je aplikacija izrađena u Anythingu, gdje god je izvoz stavio njezine datoteke.</li>
<li>Gradi stranice i funkcije aplikacije i pokreće ih zajedno na jednoj adresi, onako kako su radile u Anythingu.</li>
<li>Provjerava adresu vaše baze podataka prije nego što se išta izgradi.</li>
<li>Stavlja zapise vaše aplikacije u vašu bazu podataka, iz izvoza baze podataka iz Anythinga.</li>
<li>Izrađuje tablice za prijavu kad aplikacija ima račune i tajni ključ kojim se prijava potpisuje.</li>
<li>Daje aplikaciji adresu s HTTPS-om i stavlja je na mrežu.</li>
<li>Pita objavljenu aplikaciju je li se pokrenula i odgovara li njezina baza podataka te vas obavještava.</li>
<li>Pokreće promjene baze podataka koje agent kasnije napiše, svaki put kad ažurirate aplikaciju.</li>
</ul>
<p class="mt-4">Registrirajte se na Think4Ever na <a href="/hr/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> prije nego što počnete.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Što se seli, a što ostaje</h2>

<p class="mt-4">Neki dijelovi vaše aplikacije sele se s kodom. Drugi ostaju u Anythingu, a vi ih zamjenjujete nečim vlastitim.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Dio vaše aplikacije</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Nakon selidbe</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kod aplikacije, stranice i funkcije</td>
<td class="py-3 px-4 text-gray-800">U vašem Think4Ever projektu. Odsad ga mijenjate ovdje.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Baza podataka</td>
<td class="py-3 px-4 text-gray-800">Vlastita Postgres baza podataka na Neonu. Anything je koristio istu vrstu, pa aplikacija s njom radi onakva kakva jest.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Zapisi</td>
<td class="py-3 px-4 text-gray-800">Dolaze s aplikacijom: datoteka <code>production.sql</code> iz izvoza stavlja se u vašu bazu podataka pri prvoj objavi.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Računi vaših korisnika</td>
<td class="py-3 px-4 text-gray-800">I oni su zapisi i dolaze s aplikacijom. Ljudi se prijavljuju e-poštom i lozinkom koje su imali.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ugrađeni servisi Anythinga (njegov AI i druge integracije)</td>
<td class="py-3 px-4 text-gray-800">Na njih odgovaraju Anythingovi vlastiti poslužitelji i prestaju kad ih Anything isključi. Prozor navodi one koje vaša aplikacija koristi; agent ovdje može ih zamijeniti vlastitim servisom.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Datoteke koje su učitali vaši korisnici</td>
<td class="py-3 px-4 text-gray-800">Prije učitane datoteke ostaju tamo kamo upućuju njihove poveznice. Za nova učitavanja treba vlastita pohrana; agent je može dodati.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Plaćanja</td>
<td class="py-3 px-4 text-gray-800">U postavke unesite tajni ključ vlastitog Stripe računa. Stripe račun otpustite u Anythingu tek kad aplikacija bude aktivna ovdje.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mobilna aplikacija</td>
<td class="py-3 px-4 text-gray-800">Publish App stavlja web aplikaciju na mrežu. Mobilnu aplikaciju ne gradi.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 1: Izvadite aplikaciju iz Anythinga</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Prijavite se na <strong>anything.com/migrate</strong>, odaberite <strong>Export</strong> i pritisnite <strong>Continue to export</strong>.</li>
<li>Odaberite svoj projekt i pritisnite <strong>Export selected</strong>. Anything vam e-poštom šalje poveznicu na jednu ZIP datoteku s kodom, bazom podataka, resursima i tajnim podacima aplikacije.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Ako imate samo kod aplikacije</strong> (<strong>Code → Download Project</strong>), zapise uzmite zasebno: otvorite preglednik baze podataka u Anythingu i pritisnite <strong>Export database</strong>. ZIP koji dobijete sadrži dvije datoteke; <code>production.sql</code> je ona sa zapisima vaše aktivne aplikacije. Korak 4 pokazuje gdje je dodati.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 2: Nabavite bazu podataka</h2>

<p class="mt-4">Unutar Anythinga bazu podataka vaše aplikacije drži Anything. Ovdje aplikacija koristi Postgres bazu podataka koja je vaša. Ako već imate jednu na Neonu, uzmite njezin connection string i prijeđite na korak 3. Ako ne, besplatna se izradi za dvije minute:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Na <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a> izradite račun i projekt. Bilo koja regija je u redu; najbolja je ona najbliža vašim korisnicima.</li>
<li>Na stranici projekta pritisnite <strong>Connect</strong>, pritisnite <strong>Show password</strong> i kopirajte connection string. Izgleda ovako: <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Koristite novu, praznu bazu podataka.</strong> Zapisi iz izvoza stavljaju se u bazu podataka koja još nema tablice aplikacije.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 3: Unesite izvoz</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>U Think4Everu pritisnite <strong>Create New Project</strong>. Na prvom zaslonu odaberite <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Think4Ever početni zaslon s Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Odaberite <strong>Upload a ZIP</strong>. Ako kod držite u GitHub repozitoriju, umjesto toga odaberite <strong>Public GitHub URL</strong> ili <strong>Connect a repository</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Odaberite Upload a ZIP, Public GitHub URL ili Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Odaberite ZIP izvoza i pritisnite <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Učitavanje projekta kao ZIP-a s odabranom datotekom izvoza" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 4: Objavite</h2>

<p class="mt-4">Kad je izvoz unesen, prozor <strong>Publish App</strong> otvara se sam. Prvi redak kaže što je pronašao: React aplikaciju s vlastitim funkcijama, izrađenu u Anythingu, s PostgreSQL bazom podataka. Ispod njega prozor kaže što dolazi, a što ne. Traži jednu stvar.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="Prozor Publish App prije unosa connection stringa" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Odaberite adresu. Naziv je već ispunjen; promijenite ga ako želite. Redak ispod polja odmah kaže je li adresa slobodna.</li>
<li>Zalijepite connection string iz koraka 2 u <strong>Database connection string</strong>. Ide ravno na mjesto gdje vaša aplikacija radi; Think4Ever ga ne čuva.</li>
<li>Pritisnite <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="Prozor Publish App s ispunjenom adresom i connection stringom" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Connection string se isprobava prije nego što se išta izgradi. Ako je lozinka pogrešna, u njemu je još rezervirano mjesto ili baza podataka nije na Neonu, prozor to odmah kaže i ništa se ne objavljuje.</p>
<p class="mt-4">Prozor prikazuje svaki korak. Traje otprilike minutu. Možete zatvoriti prozor; objava se nastavlja.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="Prozor Publish App s prikazom svakog koraka objave" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ako vaš ZIP ima samo kod</h3>

<p class="mt-4">Prozor tada kaže da zapisi nisu došli s projektom. Pritisnite <strong>Add the database export (.sql)</strong> i odaberite datoteku <code>production.sql</code> iz koraka 1. Stavlja se u vašu bazu podataka kad objavite.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="Prozor Publish App traži izvoz baze podataka kad ZIP ima samo kod" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 5: Vaša aplikacija je na mreži</h2>

<p class="mt-4">Prozor prikazuje adresu. Ispod nje Think4Ever kaže što je pronašao kad je upitao objavljenu aplikaciju: aplikacija odgovara, a odgovara i njezina baza podataka. Sljedeći redak kaže koliko je tablica i zapisa preneseno.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="Aplikacija je na mreži, a njezina baza podataka odgovara" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ako baza podataka ne odgovara, isto mjesto kaže zašto i što promijeniti.</p>
<p class="mt-4">Aplikacija na novoj adresi, sa svojim zapisima:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="Objavljena web stranica društvenog fonda na novoj adresi, sa svojim zapisima" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 6: Promijenite aplikaciju</h2>

<p class="mt-4">Pritisnite gumb <strong>Dev Mode</strong>. Datoteke vaše aplikacije su desno, razgovor s agentom za razvoj (developer agent) je lijevo, a vrh stranice pokazuje gdje je aplikacija na mreži.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode s razgovorom agenta za razvoj i datotekama aplikacije" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Zatražite promjenu svojim riječima, kao u Anythingu. Recite promjenu i da je želite na mreži, u jednoj poruci:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Dodaj lokaciju projektima: novi tekstualni stupac „location” u bazi podataka sa zadanom vrijednošću „Riverside district”. Vrati ga iz funkcija koje čitaju projekte i prikaži ga na svakoj kartici projekta na početnoj stranici, ispod naslova, kao „Location: ...”. Zatim ažuriraj aktivnu aplikaciju.</p>
</blockquote>

<p class="mt-4">Agent prvo prikazuje što će napraviti. <strong>Ništa se ne mijenja dok ne pritisnete Confirm &amp; Apply.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="Popis planiranih promjena, s Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Zatim mijenja kod i ažurira aktivnu aplikaciju. Ova je promjena trebala novi stupac u bazi podataka: agent ga je napisao kao malu SQL datoteku u projektu, a Think4Ever je tu datoteku pokrenuo u vašoj bazi podataka prije nego što je nova verzija otišla na mrežu. Za to se ništa ne upisuje ni ne lijepi. U ovom primjeru trajalo je nešto više od dvije minute.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="Agent za razvoj izvještava da je promjena gotova i aktivna" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Aplikacija na svojoj adresi, s promjenom:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="Aktivna aplikacija prikazuje lokaciju na svakoj kartici projekta" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ako zatražite promjenu bez traženja da ide na mrežu, agent mijenja samo kod. Stavite je na mrežu kasnije putem <strong>Update the app</strong>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 7: Testirajte aplikaciju</h2>

<p class="mt-4">Pitajte u istom razgovoru:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Testiraj aktivnu aplikaciju: otvori početnu stranicu i provjeri prikazuje li svaka od triju kartica projekata „Location: Riverside district”. Zatim otvori stranicu /admin i provjeri prikazuje li nadzorna ploča ukupno prikupljeni iznos i nedavne donacije.</p>
</blockquote>

<p class="mt-4">Agent za testiranje (tester agent) otvara vašu objavljenu aplikaciju u vlastitom pregledniku, prolazi kroz nju klikanjem kao što bi to činila osoba i izvještava što radi, a što ne. Problem koji pronađe sprema se kao problem (issue) koji možete predati agentu za razvoj.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="Agent za testiranje prolazi kroz aktivnu aplikaciju i izvještava o rezultatu" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tester radi na aplikaciji koja je na mreži, pa objavite promjenu prije nego što zatražite njezino testiranje.</p>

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
<td class="py-3 px-4 text-gray-800">Pritisnite <strong>Update the app</strong> ili zatražite od agenta: „ažuriraj aktivnu aplikaciju”</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Zaustaviti aplikaciju</td>
<td class="py-3 px-4 text-gray-800">Pritisnite <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ponovno je pokrenuti nakon zaustavljanja</td>
<td class="py-3 px-4 text-gray-800">Ponovno zalijepite connection string i pritisnite <strong>Publish</strong>. Adresa se pamti, a vaši su zapisi u vašoj bazi podataka</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Vratiti se na ranije stanje datoteka</td>
<td class="py-3 px-4 text-gray-800">Pritisnite <strong>Versions</strong> i odaberite željeno</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Vidjeti zašto ažuriranje nije završilo</td>
<td class="py-3 px-4 text-gray-800">Prozor prikazuje razlog. <strong>Show the build log</strong> otvara cijeli zapisnik</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Koristiti vlastitu domenu</td>
<td class="py-3 px-4 text-gray-800">Upišite je pod <strong>Your own domain</strong> i pritisnite <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Promijeniti bazu podataka ili ključ drugog servisa</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, zatim <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> prvo pita. Adresa prestaje odgovarati u roku od otprilike pola minute. Vaš projekt, vaš kod i zapisi u vašoj bazi podataka ostaju netaknuti.</p>
<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-15.jpg" alt="Dijalog Take the app offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Da ponovno pokrenete aplikaciju, zalijepite connection string i pritisnite <strong>Publish</strong>. Think4Ever ne čuva connection string, pa ga traži još jednom; adresa se pamti.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="Prozor Publish App s gumbom Versions, spreman za ponovnu objavu" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">Pročitajte kako radi u <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">dokumentaciji Production Hardeninga</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Često postavljana pitanja</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kada se Anything gasi?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (prije Create) gasi svoj hosting 4. siječnja 2027. i uklanja ono što nije izvezeno 4. ožujka 2027. Izvezite svoju aplikaciju prije toga.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Što mi treba za selidbu Anything aplikacije?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Izvoz vaše aplikacije iz Anythinga (jedna ZIP datoteka), vlastita Postgres baza podataka na Neonu (besplatna je dovoljna) i Think4Ever račun.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Dolaze li moji zapisi s aplikacijom?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Da. Think4Ever stavlja zapise vaše aplikacije u vašu vlastitu bazu podataka iz izvoza baze podataka iz Anythinga. Kad aplikacija ima račune, izrađuje i tablice za prijavu.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Koliko traje objava Anything aplikacije?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Otprilike minutu nakon što pritisnete Publish. Think4Ever prvo provjerava adresu vaše baze podataka, gradi stranice i funkcije, daje aplikaciji adresu s HTTPS-om i pita objavljenu aplikaciju je li se pokrenula i odgovara li njezina baza podataka.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Usporedite Think4Ever s drugim AI graditeljima aplikacija</a></p>
</section>
