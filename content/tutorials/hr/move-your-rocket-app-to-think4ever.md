---
title: 'Kako preseliti svoju Rocket.new aplikaciju na Think4Ever'
seoTitle: 'Rocket.new se zatvara: preselite aplikaciju na Think4Ever'
date: '2026-12-03'
description: 'Rocket.new se zatvara 31. prosinca 2026. Izvezite svoj kod, objavite ga na Think4Everu s HTTPS-om, zadržite Supabase podatke, a zatim aplikaciju mijenjajte, testirajte i pokrećite.'
seoDescription: 'Rocket.new se zatvara 31. prosinca 2026. Izvezite kod, objavite ga na Think4Everu s HTTPS-om, zadržite Supabase podatke, a zatim mijenjajte i testirajte.'
author: 'Sunil'
category: 'Migracija'
readTime: '10 min čitanja'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pregled</h2>

<p class="mt-4">Rocket.new se zatvara 31. prosinca 2026. Zamolio je korisnike da prije tog datuma preuzmu svoj kod i podatke i više ne prodaje nove planove (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Ne računajte na to da će vaša aplikacija nakon 31. prosinca i dalje biti online na Rocketu. Ako ste aplikaciju izradili na Rocketu, prije toga treba joj novi dom.</p>

<p class="mt-4">Think4Ever uzima kod koji već imate i vraća ga na mrežu, obično za jednu do dvije minute. Ništa se ne generira ispočetka: <strong>donesete kod, pritisnete Publish i vaša aplikacija radi na novoj adresi s HTTPS-om</strong>. Ako vaša aplikacija čuva podatke u Supabaseu, oni ostaju u vašem vlastitom Supabase projektu i aplikacija nastavlja raditi s istim podacima.</p>

<p class="mt-4">Kad je aplikacija na mreži, nastavljate je graditi traženjem običnim riječima. Agent za razvoj mijenja kod i ažurira aplikaciju na mreži, agent za testiranje provjerava je kao posjetitelj, a Think4Ever vaš kod može pretvoriti u <strong>živi nacrt</strong> (Living Blueprint): kartu svakog zaslona, poslovnog tijeka, pravila i podatkovnog objekta u vašoj aplikaciji.</p>

<p class="mt-4">Ovaj vodič pokriva tri puta. Odaberite onaj koji odgovara vašoj aplikaciji:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Put 1: Vaša Rocket aplikacija nema bazu podataka.</strong> Stranica, web-trgovina ili odredišna stranica. Donesete kod i pritisnete Publish. Nema računa za povezivanje i ništa za unijeti.</li>
<li><strong>Put 2: Vaša Rocket aplikacija koristi Supabase bazu podataka.</strong> Donesete kod, jednim klikom povežete svoj Supabase račun i pritisnete Publish. Vaši se podaci ne sele.</li>
<li><strong>Put 3: Nemate kod za prenijeti ili želite početi iznova.</strong> Opišite aplikaciju svojim riječima. Think4Ever je dizajnira, gradi na Next.js-u i Supabaseu i stavlja na mrežu.</li>
</ul>

<p class="mt-4">Sva tri puta završavaju na istom mjestu: aplikacija je na mreži, a mijenjati je, testirati, zaustaviti i pokrenuti možete iz jednog prozora. Taj je dio opisan jednom, nakon tri puta.</p>

<p class="mt-4"><strong>Ne čekajte posljednji tjedan.</strong> Izvezite svoj kod iz Rocketa odmah, čak i ako ga preselite kasnije. Think4Ever nije povezan s Rocketom; napisali smo ovaj vodič kako bismo pomogli graditeljima s Rocketa da njihove aplikacije nastave raditi.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Prije početka: izvadite kod iz Rocketa</h2>

<p class="mt-4">Think4Ever uvozi kod vaše aplikacije u jednom od dva oblika:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>ZIP</strong> preuzet iz vašeg Rocket projekta.</li>
<li><strong>GitHub repozitorij</strong>, ako ste u Rocketu uključili GitHub sinkronizaciju. Radi i javni i privatni repozitorij.</li>
</ul>

<p class="mt-4">Iskoristite jedno od njih prije 31. prosinca. Ako možete, koristite GitHub sinkronizaciju: ZIP iz Rocketa može propustiti dio postavki baze podataka, a datoteka koju učitavate mora biti .zip. Ako nešto nedostaje, Think4Ever kaže što, a kad se može popraviti, predlaže kako. Na Rocketu su preuzimanje koda i GitHub sinkronizacija značajke plaćenih planova. Ako ste bili na Rocketovu besplatnom planu i ne možete izvesti, slijedite <strong>Put 3</strong> i opišite svoju aplikaciju.</p>

<p class="mt-4">Ako vaša aplikacija koristi Supabase, iz baze podataka ne izvozite ništa. Baza podataka, vaši korisnici i vaše datoteke već su u vašem vlastitom Supabase projektu, a aplikacija se na njega ponovno povezuje s Think4Evera.</p>

<p class="mt-4">Zatim se registrirajte na Think4Ever na <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Besplatni plan, Think Free, nema naknade za platformu i uključuje 500 kredita. Svaki projekt koji zadržite troši 90 kredita mjesečno. Think Free uključuje jedan projekt bez naknade.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Put 1: Rocket aplikacija bez baze podataka</h2>

<p class="mt-4">Za aplikaciju koja ne čuva podatke na poslužitelju: stranicu, web-trgovinu, odredišnu stranicu. Ovaj primjer seli stranicu slastičarnice. Od uvoza do mreže traje nekoliko minuta i nema računa za povezivanje.</p>

<p class="mt-4"><strong>Što Think4Ever radi sam:</strong> prepoznaje izvoz iz Rocketa, predlaže adresu i provjerava je li slobodna, gradi aplikaciju, daje joj adresu s HTTPS-om i stavlja je na mrežu.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Korak 1: Unesite kod</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Odaberite Analyze existing code.</strong> Pritisnite <strong>Create New Project</strong>. Na prvom zaslonu odaberite <strong>Analyze existing code</strong>.</li>
<li><strong>Odaberite odakle kod dolazi:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> ili <strong>Connect a repository</strong> za privatni.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Odaberite odakle kod dolazi" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Zalijepite adresu repozitorija ili odaberite ZIP i pritisnite Import.</strong> Uvoz traje nekoliko sekundi.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Uvezite repozitorij ili ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Korak 2: Objavite</h3>

<p class="mt-4">Kad je kod unesen, prozor <strong>Publish App</strong> otvara se sam. Već zna što je pronašao: Next.js aplikaciju, s Rocketa. Naziv za adresu je ispunjen; promijenite ga ako želite. Redak ispod polja odmah kaže je li adresa slobodna.</p>

<p class="mt-4"><strong>Other settings</strong> služe za ključeve usluga koje vaša aplikacija možda koristi, na primjer analitiku. Ostavite polje prazno ako ga vaša aplikacija ne koristi. Pritisnite <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Prozor Publish App s nazivom za adresu" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Prozor prikazuje svaki korak. Traje jednu do dvije minute. Prozor možete zatvoriti; objava se nastavlja.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Napredak objave, korak po korak" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Korak 3: Vaša je aplikacija na mreži</h3>

<p class="mt-4">Prozor prikazuje adresu. <strong>Open</strong> otvara aplikaciju, <strong>Copy</strong> kopira adresu.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="Aplikacija je na mreži" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="Slastičarnica na novoj adresi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Slastičarnica, preseljena s Rocketa, na novoj adresi.</figcaption>
</figure>

<p class="mt-4">Vaša je aplikacija preseljena. Da biste je promijenili, testirali ili zaustavili i pokrenuli, idite na <strong>Nakon preseljenja</strong> u nastavku. Ako vaša aplikacija kasnije treba spremati podatke, na primjer kontaktni obrazac, zatražite to od agenta za razvoj: ponudit će Supabase, a od tada aplikacija radi kao u Putu 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Put 2: Rocket aplikacija sa Supabase bazom podataka</h2>

<p class="mt-4">Za aplikaciju izrađenu na Rocketu koja čuva podatke u Supabaseu. Nastavlja raditi s istim podacima s nove adrese. Ovaj primjer seli upravitelja zadataka.</p>

<p class="mt-4"><strong>Vaši se podaci ne sele.</strong> Vaša baza podataka, vaši korisnici i vaše datoteke ostaju u vašem vlastitom Supabase projektu. Preseljenje ništa u njemu ne mijenja.</p>

<p class="mt-4"><strong>Što Think4Ever radi sam:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Prepoznaje izvoz iz Rocketa i što aplikaciji treba.</li>
<li>Ispunjava adresu i ključ vašeg Supabase projekta. Nema se što kopirati i nema SQL-a za pokretanje.</li>
<li>Ostavlja tablice i podatke koji su ondje kakvi jesu.</li>
<li>Gradi aplikaciju, daje joj adresu s HTTPS-om i stavlja je na mrežu.</li>
<li>Kasnije, kad promjena traži novu tablicu ili stupac, dodaje ga u vaš Supabase projekt tijekom ažuriranja.</li>
</ul>

<p class="mt-4"><strong>Što vam treba:</strong> kod vaše aplikacije (ZIP iz Rocketa ili njegov GitHub repozitorij) i Supabase račun koji vaša aplikacija već koristi. U Supabase se prijavljujete jednom.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Korak 1: Unesite kod</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pritisnite <strong>Create New Project</strong>. Na prvom zaslonu odaberite <strong>Analyze existing code</strong>.</li>
<li>Odaberite odakle kod dolazi: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> ili <strong>Connect a repository</strong> za privatni.</li>
<li>Odaberite datoteku i pritisnite <strong>Import</strong>. Uvoz traje nekoliko sekundi.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Uvezite kod aplikacije" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Korak 2: Povežite Supabase i objavite</h3>

<p class="mt-4">Kad je kod unesen, prozor <strong>Publish App</strong> otvara se sam. Prvi redak kaže što je pronašao: Next.js aplikaciju, s Rocketa, sa Supabaseom.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Odaberite adresu.</strong> Naziv je već ispunjen; promijenite ga ako želite. Redak ispod polja odmah kaže je li adresa slobodna.</li>
<li><strong>Pritisnite Connect Supabase.</strong> Otvara se Supabase prozor. Prijavite se ako to traži, odaberite svoju organizaciju i pritisnite <strong>Authorize</strong>. Prozor se zatvara sam.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Povezivanje Supabasea iz prozora Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Odaberite organizaciju koja ima projekt vaše aplikacije. Supabase daje pristup za jednu organizaciju odjednom. Ako ste odabrali drugu, prozor to kaže i nudi <strong>Connect again</strong>.</p>

<p class="mt-4">Prozor sada prikazuje vaš Supabase projekt. Njegova adresa i ključ ispunjeni su umjesto vas, a tablice aplikacije pronađene su na svojem mjestu. Ako organizacija ima više Supabase projekata, odaberite onaj koji ova aplikacija koristi.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Supabase projekt povezan, tablice pronađene" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> služe za ključeve drugih usluga koje vaša aplikacija možda koristi. Ostavite polje prazno ako ga vaša aplikacija ne koristi.</li>
<li><strong>Pritisnite Publish.</strong> Prozor prikazuje svaki korak. Traje jednu do dvije minute. Prozor možete zatvoriti; objava se nastavlja.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Objava aplikacije sa Supabaseom" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Korak 3: Vaša je aplikacija na mreži</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="Upravitelj zadataka je na mreži" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Upravitelj zadataka na novoj adresi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Upravitelj zadataka na novoj adresi, s podacima koje je imao prije.</figcaption>
</figure>

<p class="mt-4">Supabase povezujete jednom. Sljedeća aplikacija koju donesete samo pita koji Supabase projekt koristi.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Put 3: Počnite iznova iz opisa</h2>

<p class="mt-4">Za graditelje s Rocketa koji nemaju kod za izvoz ili bi radije čisto ponovno izgradili svoju aplikaciju. Vi opišete aplikaciju; Think4Ever je dizajnira, piše na Next.js-u i Supabaseu, postavlja njezinu bazu podataka i stavlja je na mrežu. Ovaj je primjer stranica za prijavu na radionički dan tvrtke.</p>

<p class="mt-4"><strong>Što vam treba:</strong> Supabase račun s projektom u njemu. Dovoljan je besplatni. U njega se prijavljujete jednom; iz njega se ništa ne kopira i nema SQL-a za pokretanje.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Korak 1: Opišite aplikaciju</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pritisnite <strong>Create New Project</strong>. Na prvom zaslonu odaberite <strong>Design from intent</strong>.</li>
<li>Napišite što aplikacija treba raditi, svojim riječima. Ako ponovno gradite svoju Rocket aplikaciju, opišite što radi: njezine stranice, što posjetitelji mogu raditi i što sprema.</li>
<li>Pod <strong>Where the app will run</strong> odaberite <strong>Next.js + Supabase</strong> i pritisnite <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Opišite aplikaciju i odaberite gdje će raditi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Opis korišten u ovom primjeru:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Aplikacija za prijavu na radionički dan tvrtke. Posjetitelj otvori stranicu, vidi događaj (njegov naziv, datum i mjesto) i prijavljuje se obrascem: ime, e-adresa, kojem terminu se pridružuje (jutarnjem, popodnevnom ili oboma) i kratka napomena. Ispod obrasca svi vide popis prijava, najnovije prve. Druga stranica, Summary, prikazuje koliko se ljudi pridružuje svakom terminu i ukupan broj prijava. Nitko se ne prijavljuje.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Korak 2: Odgovorite na nekoliko pitanja</h3>

<p class="mt-4">Asistent čita opis i pita o onome što je ostalo otvoreno. Odaberite odgovor, dodajte vlastiti ili označite <strong>Let AI decide</strong>. Pritisnite <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Pitanja asistenta" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Zatim prikazuje zahtjeve prema kojima će graditi. Odznačite sve što ne želite i pritisnite <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Korak 3: Nacrt i dizajni zaslona</h3>

<p class="mt-4">Think4Ever gradi nacrt aplikacije: njezine zaslone, poslovne tijekove, podatke, uloge i pravila. Možete gledati kako se gradi; u ovom je primjeru trajalo manje od tri minute. Svaki je zaslon kartica s njegovim tekstovima, poljima i gumbima.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="Nacrt aplikacije" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Otvorite karticu <strong>UI Designs</strong> i pritisnite <strong>Build UI screens</strong>.</li>
<li>Odaberite temu i pritisnite <strong>Create Design</strong>. Zasloni se pojavljuju u kartici kako se dovršavaju.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Dizajni zaslona u kartici UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> ih otvara kao jednu aplikaciju kroz koju možete klikati, na računalu, tabletu ili telefonu.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Korak 4: Izgradite aplikaciju</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pritisnite gumb <strong>Dev Mode</strong>.</li>
<li>U prozoru <strong>What's next?</strong> pritisnite <strong>Develop the app</strong> i odaberite <strong>Think4Ever Agents</strong>. Dizajn možete predati i Claude Codeu, Cursoru ili Codexu preko Think MCP poslužitelja.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Odaberite kako izgraditi aplikaciju" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Pritisnite <strong>Draft plan</strong>. Pregledajte plan i pritisnite <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Agenti pišu cijelu aplikaciju iz nacrta i dizajna, korak po korak. U ovom je primjeru trajalo osam minuta.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Korak 5: Objavite</h3>

<p class="mt-4">Kad je aplikacija izgrađena, prozor <strong>Publish App</strong> otvara se sam. Treba dvije stvari od vas: adresu vaše aplikacije i vaš Supabase projekt. Pritisnite <strong>Connect Supabase</strong>, prijavite se, odaberite svoju organizaciju i pritisnite <strong>Authorize</strong>, kao u Putu 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Prozor Publish App sa Supabaseom" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pritisnite <strong>Publish</strong>. Think4Ever stvara tablice aplikacije u vašem Supabase projektu, gradi aplikaciju i stavlja je na mrežu. Traje jednu do dvije minute.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="Aplikacija za prijavu na radionicu na svojoj adresi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Aplikacija za prijavu na radionicu na svojoj adresi. Ono što posjetitelji pošalju obrascem sprema se u vaš Supabase projekt.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Nakon preseljenja: mijenjajte, testirajte i pokrećite aplikaciju</h2>

<p class="mt-4">Od ovdje svaka aplikacija radi na isti način, bez obzira na to kojim je putem stigla.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Promijenite aplikaciju</h3>

<p class="mt-4">Pritisnite gumb <strong>Dev Mode</strong>. Datoteke vaše aplikacije su desno, razgovor s agentom za razvoj (developer agent) je lijevo, a vrh stranice pokazuje gdje je aplikacija na mreži.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode s razgovorom agenta za razvoj" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Zatražite promjenu svojim riječima. Recite promjenu i da je želite na mreži, u jednoj poruci:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Dodaj zadacima neobavezan rok: polje za datum s oznakom „Due date” u obrascu za novi zadatak, spremljeno sa zadatkom i prikazano uz zadatak na popisu. Zatim ažuriraj aplikaciju na mreži.</p>
</blockquote>

<p class="mt-4">Agent najprije prikaže što će učiniti. <strong>Ništa se ne mijenja dok ne pritisnete Confirm &amp; Apply.</strong> Zatim mijenja kod i ažurira aplikaciju na mreži. Mala promjena obično je na mreži za otprilike dvije minute.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="Agent za razvoj prikazuje promjenu prije nego što je primijeni" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kad promjena traži novi stupac u bazi podataka, Think4Ever ga dodaje u vaš Supabase projekt tijekom ažuriranja. Ništa ne pokrećete ručno. Ažuriranje nikad ne dira tablice i podatke koje je vaša aplikacija već imala, a promjena koja bi uklonila podatke najprije vam se prikaže i izvodi se tek nakon što kažete da.</p>

<p class="mt-4">Ako zatražite promjenu, a ne zatražite da ide na mrežu, agent mijenja samo kod. Na mrežu je stavite kasnije gumbom <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Testirajte aplikaciju</h3>

<p class="mt-4">Pitajte u istom razgovoru:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Testiraj aplikaciju na mreži: dodaj zadatak s rokom, provjeri da se na popisu prikazuje sa svojim rokom i provjeri u bazi podataka da je spremljen.</p>
</blockquote>

<p class="mt-4">Agent za testiranje otvara vašu objavljenu aplikaciju u vlastitom pregledniku, koristi je kao osoba, zagleda u bazu podataka i izvješćuje što radi, a što ne. Problem koji pronađe sprema se kao zadatak (issue) koji možete predati agentu za razvoj.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Izvješće agenta za testiranje" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tester radi na aplikaciji koja je na mreži, zato objavite promjenu prije nego što zatražite njezin test. Otvara samo vašu aplikaciju i može čitati bazu podataka, ali je ne može mijenjati.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pokrenite, zaustavite i ažurirajte</h3>

<p class="mt-4">Sve je u jednom prozoru, <strong>Publish App</strong>. U Dev Modeu nalazi se u izborniku <strong>Run</strong>; u Design Modeu pod <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App u izborniku Run" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">Pritisnite <strong>Publish</strong>. Adresa je ista, a Supabase je i dalje povezan; ne treba ništa ponovno unositi</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Zaustaviti objavu koja je u tijeku</td>
<td class="py-3 px-4 text-gray-800">Pritisnite <strong>Stop</strong> u prikazu napretka</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Vidjeti je li aplikacija na mreži</td>
<td class="py-3 px-4 text-gray-800">Pogledajte vrh Dev Modea ili pitajte agenta: „je li moja aplikacija na mreži?”</td>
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
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, zatim <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> najprije pita za potvrdu. Adresa prestaje odgovarati u roku od otprilike pola minute. Vaš projekt, vaš kod i vaši podaci u Supabaseu ostaju netaknuti. Da biste aplikaciju ponovno pokrenuli, pritisnite <strong>Publish</strong>; adresa i Supabase projekt su zapamćeni.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Potvrda skidanja s mreže" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Razumite svoju aplikaciju</h3>

<p class="mt-4">Think4Ever može pročitati kod koji ste donijeli i iz njega izgraditi <strong>živi nacrt</strong> (Living Blueprint) aplikacije: njezine zaslone, poslovne tijekove, podatke, uloge i pravila. Otvorite projekt i pritisnite <strong>Analyze my codebase</strong>. Iz nacrta možete dobiti i dizajn svakog zaslona: otvorite <strong>UI Designs</strong> i pritisnite <strong>Build UI screens</strong>. Cjelovit postupak vidi u <a href="/hr/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Kako pretvoriti postojeći kod u živi nacrt</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Savjeti i česta pitanja</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Izvezite odmah.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket je zamolio korisnike da prije 31. prosinca preuzmu svoj kod i podatke. Izvadite svoj kod odmah, čak i ako ga preselite kasnije.</p>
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
<p>Stavite promjenu i zahtjev da se objavi u jednu poruku i agent radi oboje.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Objavite prije testiranja.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Agent za testiranje uvijek radi na aplikaciji koja je na mreži.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Je li Think4Ever povezan s Rocketom?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne. Rocket je najavio da se zatvara 31. prosinca 2026., a mi smo napisali ovaj vodič kako bismo pomogli njegovim graditeljima da presele svoje aplikacije.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Seliju li se moji podaci?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne. Ako vaša aplikacija koristi Supabase, vaša baza podataka, korisnici i datoteke ostaju u vašem vlastitom Supabase projektu. Think4Ever povezuje aplikaciju s njim i ostavlja postojeće tablice i podatke kakvi jesu.</p>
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
<p>Da. Odaberite <strong>Connect a repository</strong> ili učitajte ZIP koji ste preuzeli s Rocketa.</p>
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
<p>Naziv po vašem izboru na thinkapp.ai s HTTPS-om, na primjer <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Možete povezati i vlastitu domenu pod <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Što ako moja Rocket aplikacija nije imala bazu podataka, a želim je dodati kasnije?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Zatražite od agenta za razvoj ono što vam treba, na primjer kontaktni obrazac koji sprema poruke. Ponudit će Supabase, a od tada aplikacija radi kao u Putu 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bio sam na Rocketovu besplatnom planu i ne mogu izvesti kod. Mogu li ipak preseliti?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Da. Slijedite Put 3: opišite što vaša aplikacija radi, a Think4Ever je ponovno dizajnira i gradi na Next.js-u i Supabaseu.</p>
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
<p>Nema naknade za platformu. Think Free košta 0 $ i uključuje 500 kredita, jedan projekt, a vi donosite vlastiti AI ključ. Ako selite više od jedne aplikacije, paketi kredita Think New počinju od 25 $ za 500 kredita, s do 10 projekata, a plaćate samo ono što koristite. Svaki projekt koji zadržite troši 90 kredita mjesečno.</p>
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

<p class="mt-8 text-gray-600"><strong>Spremni preseliti svoju aplikaciju?</strong> Počnite besplatno na <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, odaberite <strong>Analyze existing code</strong> i prenesite svoju Rocket aplikaciju prije 31. prosinca.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Često postavljana pitanja</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kad se Rocket.new zatvara i što još mogu učiniti?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new se zatvara 31. prosinca 2026. Zamolio je korisnike da prije tog datuma preuzmu svoj kod i podatke i više ne prodaje nove planove. Do 31. prosinca još možete izvesti svoj kod, ali ne računajte na to da će vaša aplikacija nakon toga i dalje biti online na Rocketu.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kako izvadim svoj kod iz Rocket.newa?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Preuzmite ZIP iz svojeg Rocket projekta ili koristite GitHub sinkronizaciju i uvezite repozitorij, javni ili privatni. GitHub sinkronizacija je sigurniji izbor jer ZIP iz Rocketa može propustiti dio postavki baze podataka. Na Rocketu su preuzimanje koda i GitHub sinkronizacija značajke plaćenih planova; na besplatnom planu opišite svoju aplikaciju (Put 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Gubim li Supabase podatke kad preselim?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne. Baza podataka, vaši korisnici i vaše datoteke već su u vašem vlastitom Supabase projektu. Aplikacija se na njega ponovno povezuje s Think4Evera, pa se vaši podaci ne sele i aplikacija nastavlja raditi s istim podacima.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Koliko traje preseljenje i gradi li se moja aplikacija iznova?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Obično jednu do dvije minute. Ništa se ne generira ispočetka: donesete kod, pritisnete Publish i vaša aplikacija radi na novoj adresi s HTTPS-om.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Usporedite Think4Ever s drugim AI graditeljima aplikacija</a></p>
</section>
