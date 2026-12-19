---
title: 'Kako preseliti svoju Lovable aplikaciju na Think4Ever i izraditi izvješće Production Hardening'
seoTitle: 'Lovable aplikacija na Think4Ever: Production Hardening'
date: '2026-12-04'
description: 'Prenesite svoju Lovable aplikaciju na Think4Ever. Objavite je s HTTPS-om, sa ili bez baze podataka, poslužiteljskih funkcija i AI-ja, a zatim je ovdje nastavite mijenjati.'
author: 'Sunil'
category: 'Migracija'
readTime: '13 min čitanja'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pregled</h2>

<p class="mt-4">Sada možete na Think4Ever prenijeti projekt koji ste izradili u Lovableu, a Think4Ever ga hostira. <strong>Donesete kod i pritisnete Publish. Think4Ever sve postavlja i pokreće vašu aplikaciju na našoj strani</strong>, na vlastitoj adresi s HTTPS-om. Od tada nastavljate raditi na njoj unutar Think4Evera: tražite promjene svojim riječima, kao u Lovableu, a agenti mijenjaju kod i ažuriraju aplikaciju na mreži.</p>

<p class="mt-4">Lovable aplikacija može se preseliti na dva načina. Koji je vaš, ovisi o tome što aplikacija radi:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Put A</span>
<p class="mt-3 text-lg font-bold text-gray-900">Aplikacija bez baze podataka</p>
<p class="mt-2 text-sm text-gray-600">Ne čuva podatke na poslužitelju: kalkulator, alat, stranica, odredišna stranica.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Treba vam:</strong> samo kod. Nema računa za povezivanje i ništa za unijeti.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Na mreži za:</strong> otprilike minutu.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Put B</span>
<p class="mt-3 text-lg font-bold text-gray-900">Aplikacija s bazom podataka, poslužiteljskim funkcijama ili AI-jem</p>
<p class="mt-2 text-sm text-gray-600">Čuva podatke, prijavljuje ljude, izvodi poslužiteljske funkcije ili koristi Lovableov AI.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Treba vam:</strong> kod i vlastiti Supabase projekt, povezan jednim klikom.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Na mreži za:</strong> otprilike minutu. Tablice i funkcije postavljaju se umjesto vas.</p>
</div>
</div>

<p class="mt-6">Oba puta počinju isto: kod izvadite iz Lovablea i unesete u Think4Ever. Taj je dio opisan jednom. Zatim slijedite put koji odgovara vašoj aplikaciji. Oba završavaju na istom mjestu, aplikacija je na mreži, a mijenjati je, testirati, zaustaviti i pokrenuti možete iz jednog prozora.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Što Think4Ever radi sam</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Prepoznaje da je aplikacija izrađena u Lovableu, o kakvom je Lovable projektu riječ i što joj treba.</li>
<li>Instalira je i gradi onako kako je gradio Lovable.</li>
<li>Predlaže adresu i provjerava je li slobodna.</li>
<li><strong>Samo Put B:</strong> ispunjava adresu i ključ vašeg Supabase projekta, ondje stvara tablice aplikacije i postavlja njezine poslužiteljske funkcije. Pronalazi koje ključeve funkcije čitaju i traži od vas samo njih.</li>
<li><strong>Samo Put B:</strong> zahtjeve koje vaše funkcije šalju Lovableovu AI-ju preusmjerava tako da na njih odgovara Claude.</li>
<li>Gradi aplikaciju, daje joj adresu s HTTPS-om i stavlja je na mrežu.</li>
</ul>

<p class="mt-4">Prije početka registrirajte se na Think4Ever na <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Besplatni plan, Think Free, nema naknade za platformu i uključuje 500 kredita.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 1: Izvadite kod iz Lovablea</h2>

<p class="mt-4">Lovable predaje cijeli projekt preko Gita. To radite jednom, za oba puta.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>U Lovableu otvorite svoj projekt. Otvorite izbornik s nazivom projekta i odaberite <strong>Settings</strong>.</li>
<li>Otvorite <strong>Developer</strong>, zatim <strong>Git</strong> i odaberite <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Lovable postavke: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Pritisnite <strong>Add connection</strong> i dopustite Lovableu da koristi vaš GitHub račun. Lovable stvara repozitorij s kodom vašeg projekta.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Add connection za GitHub u Lovableu" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Repozitorij je sada na vašem GitHub računu. Njegova vam je adresa potrebna u sljedećem koraku. Ako više volite datoteku, otvorite repozitorij na GitHubu i odaberite <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 2: Unesite kod u Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>U Think4Everu pritisnite <strong>Create New Project</strong>. Na prvom zaslonu odaberite <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Odaberite Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Odaberite odakle kod dolazi: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> za privatni ili <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Odaberite odakle kod dolazi" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Zalijepite adresu repozitorija ili odaberite ZIP i pritisnite <strong>Import</strong>. Uvoz traje nekoliko sekundi.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Učitajte projekt kao ZIP i uvezite ga" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kad je kod unesen, prozor <strong>Publish App</strong> otvara se sam. Što će sljedeće tražiti, ovisi o vašoj aplikaciji: nastavite s <strong>Putom A</strong> ako vaša aplikacija ne čuva podatke ili s <strong>Putom B</strong> ako ima bazu podataka, poslužiteljske funkcije ili AI.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Put A: Lovable aplikacija bez baze podataka</h2>

<p class="mt-4">Ovaj primjer seli kalkulator prehrane.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Objavite</h3>

<p class="mt-4">Prvi redak prozora <strong>Publish App</strong> kaže što je pronašao: React aplikaciju, izrađenu u Lovableu. Naziv za adresu već je ispunjen; promijenite ga ako želite. Redak ispod polja odmah kaže je li adresa slobodna. Pritisnite <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Prozor Publish App s nazivom za adresu" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Prozor prikazuje svaki korak. Traje otprilike minutu. Prozor možete zatvoriti; objava se nastavlja.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Napredak objave, korak po korak" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vaša je aplikacija na mreži</h3>

<p class="mt-4">Prozor prikazuje adresu. <strong>Open</strong> otvara aplikaciju, <strong>Copy</strong> kopira adresu.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="Aplikacija je na mreži" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="Kalkulator prehrane na novoj adresi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Kalkulator prehrane, preseljen iz Lovablea, na novoj adresi.</figcaption>
</figure>

<p class="mt-4">Vaša je aplikacija preseljena. Da biste je promijenili, testirali ili zaustavili i pokrenuli, idite na <strong>Nakon preseljenja</strong> u nastavku.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Put B: Lovable aplikacija s bazom podataka, poslužiteljskim funkcijama i AI-jem</h2>

<p class="mt-4">Ovaj primjer seli stranicu koja navodi događaje za programere. Ima četiri tablice, četiri poslužiteljske funkcije, prijavu, a tri njezine funkcije koriste Lovableov AI.</p>

<p class="mt-4"><strong>Što vam treba:</strong> Supabase račun s novim, praznim projektom u njemu. Dovoljan je besplatni. U njega se prijavljujete jednom. Iz njega se ništa ne kopira i nema SQL-a za pokretanje.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Što se seli, a što ostaje</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kod aplikacije</td>
<td class="py-3 px-4 text-gray-800">U vašem Think4Ever projektu. Od sada ga mijenjate ovdje.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tablice, pravila i prijava</td>
<td class="py-3 px-4 text-gray-800">Stvoreni u vašem vlastitom Supabase projektu, jednaki kakvi su bili.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Poslužiteljske funkcije</td>
<td class="py-3 px-4 text-gray-800">Rade u vašem vlastitom Supabase projektu.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovableov AI</td>
<td class="py-3 px-4 text-gray-800">Odgovara samo unutar Lovablea. Iste zahtjeve odgovara Claude, s vašim vlastitim Anthropic ključem.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Redci i korisnički računi u Lovableovoj bazi podataka</td>
<td class="py-3 px-4 text-gray-800">Ostaju ondje; nova baza počinje prazna. Ljudi se ponovno registriraju u preseljenoj aplikaciji.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Povežite svoj Supabase projekt</h3>

<p class="mt-4">Prvi redak prozora <strong>Publish App</strong> kaže što je pronašao: React aplikaciju, izrađenu u Lovableu, sa Supabaseom. Prozor navodi i poslužiteljske funkcije aplikacije i ključeve koje čitaju.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Odaberite adresu.</strong> Naziv je već ispunjen; promijenite ga ako želite. Redak ispod polja odmah kaže je li adresa slobodna.</li>
<li><strong>Pritisnite Connect Supabase.</strong> Otvara se Supabase prozor. Prijavite se ako to traži, odaberite svoju organizaciju i pritisnite <strong>Authorize</strong>. Prozor se zatvara sam.</li>
<li><strong>Odaberite Supabase projekt za ovu aplikaciju:</strong> novi, prazni. Prozor navodi projekte te organizacije.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Odaberite Supabase projekt aplikacije" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Odaberite organizaciju koja ima vaš projekt. Supabase daje pristup za jednu organizaciju odjednom. Ako ste odabrali drugu, pritisnite <strong>Connect again</strong> i ondje odaberite tu organizaciju. Supabase povezujete jednom: vaša sljedeća aplikacija samo pita koji Supabase projekt koristi.</p>

<p class="mt-4">Prozor sada prikazuje vaš Supabase projekt. Njegova adresa i ključ ispunjeni su umjesto vas. Tablice i poslužiteljske funkcije postavljaju se kad objavite.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Supabase projekt povezan, poslužiteljske funkcije navedene" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Unesite ključeve svojih funkcija</h3>

<p class="mt-4">Poslužiteljske funkcije često čitaju ključeve drugih usluga. Think4Ever pronalazi nazive ključeva koje vaše funkcije čitaju, pa se traže samo oni. Pritisnite <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Ključevi vaših funkcija" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Ključ koji unesete ide ravno u vaš Supabase projekt.</strong> Think4Ever ga ne sprema.</li>
<li><strong>Vaš Anthropic ključ</strong> traži se kad funkcija koristi Lovableov AI. Lovableov AI odgovara samo unutar Lovablea; s vašim ključem iste zahtjeve odgovara Claude. Vaše se funkcije ne prepisuju.</li>
<li><strong>Ostali ključevi</strong> su oni koje je vaša aplikacija već imala u Lovableu. U ovom je primjeru to ključ usluge koja čita web-stranice. Unesite one koje vaša aplikacija koristi; funkcija kojoj ključ nedostaje ne radi dok ga ne unesete.</li>
</ul>

<p class="mt-4">Možete najprije objaviti, a ključeve unijeti kasnije: prozor čuva popis i kaže koji ključevi još nisu uneseni.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Objavite</h3>

<p class="mt-4">Pritisnite <strong>Publish</strong>. Think4Ever stvara tablice u vašem Supabase projektu, postavlja funkcije, gradi aplikaciju i stavlja je na mrežu. U ovom je primjeru trajalo manje od minute. Prozor možete zatvoriti; objava se nastavlja.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Objava: tablice i funkcije u vašem Supabase projektu" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vaša je aplikacija na mreži</h3>

<p class="mt-4">Prozor prikazuje adresu, Supabase projekt i da su sve funkcije na mjestu.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="Aplikacija je na mreži sa svojim Supabase projektom i funkcijama" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Ljudi se prijavljuju u vašu aplikaciju? Recite Supabaseu novu adresu.</strong> Prozor pokazuje što unijeti pod <strong>Left for you to do</strong>: u Supabaseu otvorite <strong>Authentication → URL Configuration</strong> i ondje postavite dvije adrese. Bez toga prijava šalje ljude na staru adresu.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Stranica s događajima na novoj adresi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Stranica s događajima, preseljena iz Lovablea, na novoj adresi.</figcaption>
</figure>

<p class="mt-4">U svojem Supabase projektu možete vidjeti što je postavljeno. Tablice aplikacije:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Tablice aplikacije u Supabaseu" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">I njezine poslužiteljske funkcije:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Poslužiteljske funkcije aplikacije u Supabaseu" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Nakon preseljenja: mijenjajte, testirajte i pokrećite aplikaciju</h2>

<p class="mt-4">Od ovdje svaka aplikacija radi na isti način, bez obzira na to kojim je putem stigla.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Promijenite aplikaciju</h3>

<p class="mt-4">Pritisnite gumb <strong>Dev Mode</strong>. Datoteke vaše aplikacije su desno, razgovor s agentom za razvoj (developer agent) je lijevo, a vrh stranice pokazuje gdje je aplikacija na mreži.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode s razgovorom agenta za razvoj" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Zatražite promjenu svojim riječima, kao u Lovableu. Recite promjenu i da je želite na mreži, u jednoj poruci. Za kalkulator prehrane iz Puta A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Dodaj kratki redak ispod naslova u zaglavlju: „Besplatno za sve. Prijava nije potrebna.” Zatim ažuriraj aplikaciju na mreži.</p>
</blockquote>

<p class="mt-4">Agent najprije prikaže što će učiniti. <strong>Ništa se ne mijenja dok ne pritisnete Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="Agent za razvoj prikazuje promjenu prije nego što je primijeni" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Zatim mijenja kod i ažurira aplikaciju na mreži. U ovom je primjeru trajalo otprilike dvije minute.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="Agent izvješćuje da je promjena na mreži" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="Kalkulator s novim retkom ispod naslova" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Aplikacija na svojoj adresi, s promjenom.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Kad promjena traži bazu podataka</h3>

<p class="mt-4">Za aplikaciju iz Puta B radi isto. Za stranicu s događajima:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Dodaj događajima neobavezan tekst „Organizer”: spremi ga s događajem i prikaži na kartici događaja kad je postavljen. Zatim ažuriraj aplikaciju na mreži.</p>
</blockquote>

<p class="mt-4">Ova promjena traži novi stupac u bazi podataka, pa plan ima datoteku za njega. Ništa se ne mijenja dok ne pritisnete <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="Plan uključuje promjenu baze podataka" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Zatim mijenja kod i ažurira aplikaciju na mreži. U ovom je primjeru trajalo nešto više od minute.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="Promjena je dovršena i objavljena" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever je dodao stupac u vaš Supabase projekt tijekom ažuriranja: tablica događaja ima jedan stupac više. <strong>Ništa ne pokrećete ručno.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="Tablica događaja ima jedan stupac više" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kad promjena dira poslužiteljsku funkciju, ta se funkcija ponovno postavlja tijekom ažuriranja. Ostale ostaju kakve jesu. Promjena koja bi uklonila podatke najprije vam se prikaže i izvodi se tek nakon što kažete da.</p>

<p class="mt-4">Ako zatražite promjenu, a ne zatražite da ide na mrežu, agent mijenja samo kod. Na mrežu je stavite kasnije gumbom <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Testirajte aplikaciju</h3>

<p class="mt-4">Pitajte u istom razgovoru i recite što treba provjeriti:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Testiraj aplikaciju na mreži: provjeri da je ispod naslova prikazan redak „Besplatno za sve. Prijava nije potrebna.”, zatim unesi dob 35, visinu 70 i težinu 180 i provjeri da se rezultati izračunavaju.</p>
</blockquote>

<p class="mt-4">Agent za testiranje otvara vašu objavljenu aplikaciju u vlastitom pregledniku, klika po njoj kao osoba i izvješćuje što radi, a što ne. Problem koji pronađe sprema se kao zadatak (issue) koji možete predati agentu za razvoj.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Izvješće agenta za testiranje" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tester radi na aplikaciji koja je na mreži, zato objavite promjenu prije nego što zatražite njezin test. Za aplikaciju s bazom podataka može čitati vašu bazu, ali je ne može mijenjati.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pokrenite, zaustavite i ažurirajte</h3>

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
<td class="py-3 px-4 text-gray-800">Pritisnite <strong>Publish</strong>. Adresa je ista, a za Put B Supabase je i dalje povezan; ne treba ništa ponovno unositi</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Promijeniti ključ druge usluge</td>
<td class="py-3 px-4 text-gray-800">Ključevi vaših poslužiteljskih funkcija: <strong>Enter the keys</strong>. Ostali ključevi: <strong>Settings</strong>, zatim <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> najprije pita za potvrdu. Adresa prestaje odgovarati u roku od otprilike pola minute. Vaš projekt i vaš kod ostaju netaknuti, a za Put B i tablice, funkcije i podaci u Supabaseu.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Potvrda skidanja s mreže" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Da biste aplikaciju ponovno pokrenuli, pritisnite <strong>Publish</strong>. Adresa je zapamćena, kao i Supabase projekt.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Ponovna objava na istoj adresi" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Razumite svoju aplikaciju</h3>

<p class="mt-4">Think4Ever može pročitati kod koji ste donijeli i iz njega izgraditi <strong>živi nacrt</strong> (Living Blueprint) aplikacije: njezine zaslone, poslovne tijekove, podatke, uloge i pravila. Otvorite projekt i pritisnite <strong>Analyze my codebase</strong>. Cjelovit postupak vidi u <a href="/hr/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Kako pretvoriti postojeći kod u živi nacrt</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Izradite izvješće Production Hardening</h2>

<p class="mt-4">Vaša Lovable aplikacija sada je živa na Think4Everu, a mijenjati je i testirati možete iz jednog prozora. Posljednji korak prije pozivanja pravih korisnika jest saznati je li kod spreman za produkciju. Za to služi izvješće Production Hardening.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Što radi Production Hardening</h3>

<p class="mt-4">Pregledava vaš kod prema kontrolnom popisu spremnosti za produkciju s devet stupova: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; te Privacy &amp; Compliance. Radi na kodu iz bilo kojeg izvora: platforme za vibe kodiranje poput Lovablea, agenti za kodiranje ili konvencionalni timovi. Dobivate tri stvari:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pokrenite pregled</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Na Think4Everovu zaslonu za uvod (onboarding) odaberite <strong>Production Hardening</strong>.</li>
<li>Uvezite isti kod koji ste ranije prenijeli: zalijepite javni GitHub URL (možete odabrati granu) ili učitajte ZIP. Koristite repozitorij koji je Lovable stvorio u koraku 1. Ako je privatan, preuzmite ga s GitHuba kao ZIP (<strong>Code → Download ZIP</strong>) i učitajte ga. Privatni repozitoriji moraju se uvesti kao ZIP.</li>
<li>Think4Ever prepoznaje tehnološki stog (na primjer React aplikaciju, uz Supabase za aplikaciju iz Puta B) i analizira kod kako bi preslikao poslovne tijekove, uloge i dozvole te podatkovne objekte. Pregled počinje kad je ta karta spremna.</li>
<li>Po jedan agent recenzent za svaki stup prolazi kroz njegove provjere, a napredak možete pratiti stup po stup. Prozor možete zatvoriti; pregled nastavlja raditi.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Što recenzenti pregledavaju</h3>

<p class="mt-4">Svaki recenzent prima sažetak koncepta, tehnološki profil, stablo datoteka radnog prostora i ključne datoteke, kao što su manifesti ovisnosti, Dockerfile, CI konfiguracija, README i ulazne točke. Može zatražiti dodatne datoteke, do tri kruga od po osam. Vrijednosti u datotekama <code>.env</code> zamjenjuju se samo nazivima varijabli, datoteke veće od 400 KB nikad se ne čitaju, a cijeli se repozitorij nikad ne šalje modelu.</p>

<p class="mt-4">Pregled radi samo na kopiji koda u vašem Think4Ever radnom prostoru. Nikad se ne povezuje s vašim računalom ni s izvornim repozitorijem. Sažetak izvođenja i svaka presuda, s dokazima i preporukom, spremaju se uz vaš projekt.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Vaši ključevi ostaju izvan pregleda.</strong> Ključevi koje ste unijeli za svoje poslužiteljske funkcije otišli su ravno u vaš Supabase projekt i Think4Ever ih ne sprema, a sve vrijednosti u datotekama <code>.env</code> svode se na svoje nazive prije nego što se išta pošalje modelu.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pročitajte izvješće</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ispravite nalaze</h3>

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

<p class="mt-4">Ova opcija troši kredite platforme. Agent piše izravno u datoteke u vašem Think4Ever radnom prostoru i nakon toga pokreće postojeće testove ili lint projekta, ako ih ima. Ne otvara pull request niti commit umjesto vas; commitajte i pushajte iz prozora Version Control (GitHub, GitLab ili Bitbucket). Zatim pritisnite <strong>Update the app</strong> (ili zamolite agenta da promjenu stavi na mrežu) kako bi ispravci stigli na vašu adresu na mreži. Za aplikaciju iz Puta B svaka promjena baze podataka iz plana primjenjuje se tijekom ažuriranja, a sve što bi izbrisalo podatke najprije vam se prikaže.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opcija 2: Vaš vlastiti agent za kodiranje (MCP)</h3>

<p class="mt-4">Kopirajte zahtjev za ispravak u Claude Code, Cursor ili Codex. Sadrži nalaze, dokaze, preporučene ispravke i thinkMCP pozive koje vaš alat može koristiti za dohvat punih rezultata i pravila ocjenjivanja. Vaš alat uređuje vašu lokalnu kopiju koda u okviru vlastite pretplate, pa se Think4Ever krediti ne troše.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Važno:</strong> pregled uvijek provjerava kopiju koda u vašem Think4Ever radnom prostoru. Ako ispravljate lokalno, ponovno uvezite kod ili ga zapišite natrag preko API-ja za datoteke prije nego što ponovno pokrenete pregled. Inače će sljedeće izvođenje ocijeniti stari kod.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Provjerite i održavajte ojačanim</h3>

<p class="mt-4">Nema zasebnog koraka provjere: sljedeći je pregled provjera. Pritisnite <strong>Run again</strong> nakon svakog kruga ispravaka i prije svakog izdanja. Time hvatate regresije, poput tajne koja se vratila u kod ili uklonjene provjere autorizacije. Ranija izvođenja ostaju u povijesti pregleda pa možete uspoređivati ocjene tijekom vremena, a <strong>PDF</strong> izvozi bilo koje izvješće za dijeljenje s timom ili klijentom.</p>

<p class="mt-4">Production Hardening čita kod, ali ne gradi, ne pokreće i ne testira aplikaciju. Dvije ga stvari nadopunjuju:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Agent za testiranje (vidi Testirajte aplikaciju) provjerava aplikaciju na mreži nakon što su ispravci objavljeni.</li>
<li>Penetracijsko testiranje prije većeg izdanja, jer penetracijski test napada aplikaciju koja radi, a to statički pregled ne može.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Što očekivati za svaki put</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Put</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Na što se izvješće obično usredotočuje</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Put A</strong>: bez baze podataka</td>
<td class="py-3 px-4 text-gray-800">Provjere koje traže bazu podataka ili poslužitelj, poput Row Level Security, označene su kao Not applicable i izostavljene iz ocjene. Očekujte da je fokus na konfiguraciji, izgradnji i objavi, performansama i sigurnosti front-enda.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Put B</strong>: Supabase, funkcije, AI</td>
<td class="py-3 px-4 text-gray-800">Cijeli je kontrolni popis u igri. Vaša aplikacija razgovara sa Supabaseom iz preglednika, pa vrijede provjere o bazi podataka izloženoj klijentu, poput Row Level Security. Najprije pročitajte nalaze Security i Data &amp; Database i pažljivo pogledajte kako prijava štiti svaku tablicu i poslužiteljsku funkciju.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Savjet:</strong> nakon ispravljanja nalaza vezanih uz prijavu provjerite jeste li napravili i ručni korak pod <strong>Left for you to do</strong>: postavljanje dviju adresa u Supabaseu pod <strong>Authentication → URL Configuration</strong>. Pregled čita vaš kod, a ne vaše Supabase postavke.</p>
</blockquote>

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
<span>Koji je put moj?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne morate odlučiti unaprijed. Nakon uvoza prozor Publish App kaže što je pronašao. Ako spominje Supabase ili navodi poslužiteljske funkcije, slijedite Put B; inače Put A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Sele li se i podaci iz moje Lovable aplikacije?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne. Tablice, pravila i prijava ponovno se stvaraju u vašem vlastitom Supabase projektu, ali redci i korisnički računi u Lovableovoj bazi podataka ostaju ondje. Nova baza počinje prazna, a ljudi se ponovno registriraju u preseljenoj aplikaciji.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Zašto mi treba Anthropic ključ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Samo ako funkcije vaše aplikacije koriste Lovableov AI. Taj AI odgovara samo unutar Lovablea. S vašim vlastitim Anthropic ključem iste zahtjeve odgovara Claude, a vaše se funkcije ne prepisuju.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Sprema li Think4Ever moje ključeve?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne. Ključ koji unesete za svoje funkcije ide ravno u vaš Supabase projekt. Think4Ever ga ne sprema.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Recite „ažuriraj aplikaciju na mreži”.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Stavite promjenu i zahtjev da se objavi u jednu poruku i agent radi oboje. Objavite prije nego što zatražite test: agent za testiranje uvijek radi na aplikaciji koja je na mreži.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mogu li uvesti privatni repozitorij?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Da. Odaberite <strong>Connect a repository</strong> ili preuzmite repozitorij kao ZIP i odaberite <strong>Upload a ZIP</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Koju adresu dobiva moja aplikacija?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Naziv po vašem izboru na thinkapp.ai s HTTPS-om, na primjer <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Možete povezati i vlastitu domenu pod <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Je li Think4Ever povezan s Lovableom?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne. Napisali smo ovaj vodič kako bismo pomogli graditeljima s Lovablea da svoje aplikacije prenesu na Think4Ever i da na njima nastave raditi ovdje.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Koliko košta?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nema naknade za platformu. Think Free košta 0 $ i uključuje 500 kredita, jedan projekt, a vi donosite vlastiti AI ključ. Ako selite više od jedne aplikacije, paketi kredita Think New počinju od 25 $ za 500 kredita, s neograničenim brojem projekata, a plaćate samo ono što koristite.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mogu li nastaviti graditi s Claude Codeom ili Cursorom?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Da. Povežite ih sa svojim projektom preko Think MCP poslužitelja. Vanjski alati rade u okviru vaše vlastite pretplate i ne troše Think4Ever kredite.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Spremni preseliti svoju aplikaciju?</strong> Počnite besplatno na <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, odaberite <strong>Analyze existing code</strong> i prenesite svoj Lovable projekt.</p>
<p class="mt-6"><a href="/compare/ai-app-builders/" class="text-blue-600 hover:underline">Usporedite Think4Ever s drugim AI graditeljima aplikacija</a></p>
</section>
