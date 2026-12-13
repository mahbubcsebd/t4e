---
title: 'Od prototipa do produkcije'
description: 'Think4Ever Production Hardening: sloj spremnosti za produkciju i upravljanja za aplikacije koje generira AI'
date: '25. rujna 2026.'
readTime: '7 min čitanja'
category: 'Produkcija'
author: 'Sunil Kishen'
image: '/images/blog/from-prototype-to-production-thumbnail.jpg'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Sažetak</h2>
<p>AI graditelji poput Lovablea, Bolta, v0 i Replita te agenti za kodiranje poput Claude Codea, Codexa i Cursora mogu ideju pretvoriti u funkcionalnu aplikaciju u nekoliko sati. Optimiziraju za „sretni put”. Produkcija traži više: aplikacija mora preživjeti zlouporabu, neuspjele ovisnosti i nagle skokove prometa te ostati upravljiva za inženjere koji je naslijede.</p>

<p class="mt-4">Vodeći graditelji sada skeniraju sigurnosne probleme, no ostatak jaza (konfiguracija, pouzdanost, observabilnost, operacije, testiranje i dokazi o usklađenosti) ostaje otvoren i širi se kada aplikacija napusti svoju platformu.</p>

<p class="mt-4">Think4Ever <strong>Production Hardening</strong> zatvara taj jaz za bilo koju bazu koda generiranu AI-jem. Mapira poslovne tijekove, uloge i podatke sustava, a zatim po jedan agent recenzent za svaki stup provjerava sustav prema kontrolnom popisu od 39 provjera u devet stupova, navodeći datoteke i retke iza svakog nalaza. Popravke primjenjuje Think4Ever developer agent tek nakon što korisnik odobri njegov plan ili ih putem MCP-a predaje vlastitom agentu za kodiranje tima. Pregled se u bilo kojem trenutku može ponovno pokrenuti iz aplikacije, REST API-ja ili MCP-a, pa se kasnije promjene ponovno provjeravaju.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Jaz do produkcije širi je od sigurnosti</h2>
<p>Aplikacije generirane AI-jem obično zakazuju u devet područja:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Stup</th><th class="px-6 py-3 border border-gray-200">Tipični propusti</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Sigurnost</td><td class="px-6 py-4 border border-gray-200">Popustljiv RLS, nedostatak autorizacije na strani poslužitelja, slabe sesije, izloženi tajni podaci, bez ograničenja broja zahtjeva i sigurnosnih zaglavlja</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Konfiguracija i okruženje</td><td class="px-6 py-4 border border-gray-200">Tvrdo kodirani parametri, nevalidirane varijable okruženja, odstupanje konfiguracije</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Pouzdanost i obrada pogrešaka</td><td class="px-6 py-4 border border-gray-200">Neobrađene iznimke, procurjeli stack traceovi, bez rezervnog rješenja kada ovisnosti zakažu</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Podaci i baza podataka</td><td class="px-6 py-4 border border-gray-200">Bez verzioniranih migracija, neograničene veze, nedostajuća ograničenja i indeksi, bez sigurnosnih kopija</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Observabilnost</td><td class="px-6 py-4 border border-gray-200">Bez strukturiranog zapisivanja, korelacijskih ID-jeva, praćenja pogrešaka i metrika</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Performanse i skalabilnost</td><td class="px-6 py-4 border border-gray-200">Stanje u memoriji koje puca s više instanci, popisi bez straničenja, N+1 upiti, spor posao unutar ciklusa zahtjeva</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Izgradnja, implementacija i operacije</td><td class="px-6 py-4 border border-gray-200">Nefiksirana izvršna okruženja, bez CI cjevovoda, root kontejneri s ugrađenim tajnama, bez runbooka</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Testiranje i kvaliteta</td><td class="px-6 py-4 border border-gray-200">Mala ili nikakva pokrivenost automatiziranim testovima</td></tr>
<tr class="bg-white hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Privatnost i usklađenost</td><td class="px-6 py-4 border border-gray-200">Neminimizirani, nešifrirani osobni podaci bez puta brisanja; bez revizijskog traga za osjetljive radnje</td></tr>
</tbody>
</table>
</div>

<p class="mt-4">Sigurnost je sve bolje pokrivena. Lovable, primjerice, sada prije objave skenira aplikacije na probleme s RLS-om, bazom podataka i ovisnostima, uz automatski popravak po izboru i penetracijsko testiranje trećih strana. Think4Ever nadopunjuje te skenere: oni pokrivaju stack jedne platforme i njegovu sigurnosnu konfiguraciju, a ne kod pisan univerzalnim agentima, izvezene aplikacije ili ostalih osam stupova.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kako radi</h2>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Uvoz i razumijevanje.</strong> Uvezite iz GitHuba, GitLaba, Bitbucketa, Gita, SVN-a ili Zip datoteke iz bilo kojeg izvora. Think4Ever prepoznaje stack i gradi strukturu koncepta poslovnih tijekova, uloga i podataka sustava, prema kojoj se ocjenjuje svaka provjera.</li>
</ol>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/blog-5-img-1.png" alt="Odabir opcije Production hardening na ekranu za uvođenje" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Slika 1. Odabir opcije Production hardening na ekranu za uvođenje.</figcaption>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Procjena.</strong> Po jedan agent recenzent za svaki stup čita koncept, stablo datoteka i relevantne izvorne datoteke te prolazi provjere tog stupa. Pregled je statičko čitanje koda; ne izgrađuje niti pokreće aplikaciju.</li>
</ol>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/blog-5-img-2.jpg" alt="Pregled u tijeku, sa statusom uživo za svaki stup" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Slika 2. Pregled u tijeku, sa statusom uživo za svaki stup.</figcaption>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Ocjenjivanje.</strong> Svaka provjera je Passed, Warning, Failed ili Not applicable, uz težinu i navedene dokaze. Ocjena spremnosti za produkciju je udio primjenjivih provjera koje prolaze, pri čemu se upozorenje računa kao pola, s razredima od A do E.</li>
<li><strong>Popravak.</strong> Nalazi idu ili Think4Ever developer agentu, koji navodi svaku planiranu promjenu datoteke i ne piše ništa dok korisnik ne potvrdi, ili, kao gotov zahtjev za popravak putem MCP-a, Claude Codeu, Cursoru ili Codexu.</li>
<li><strong>Ponovno pokretanje.</strong> Svako pokretanje pohranjuje se s ocjenom i presudama. Ponovno pokretanje iz aplikacije, REST API-ja ili MCP-a nakon svakog kruga promjena hvata regresije prije izdanja.</li>
</ol>

<p class="mt-6">Budući da recenzenti razumiju koji tijekovi obrađuju koje podatke i koje uloge bi im trebale imati pristup, mogu procijeniti provodi li se autorizacija stvarno ondje gdje je važno, a ne samo postoji li biblioteka za autentifikaciju.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">U praksi</h2>
<p><strong>Natter</strong>, frontend za razmjenu poruka u Reactu izrađen u Lovableu (86 datoteka, pregledan za manje od šest minuta), dobio je 57 bodova (razred D). Njegov najhitniji nalaz: identitet u potpunosti dostavlja klijent, a aplikacija koristi javni message broker bez autorizacije, pa se svaki korisnik može predstaviti kao drugi. Aplikacija nema bazu podataka, pa skeniranje usmjereno na RLS i konfiguraciju baze ne bi imalo što označiti.</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/blog-5-img-5.jpg" alt="Izvješće o spremnosti za Natter" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Slika 3. Izvješće o spremnosti za Natter.</figcaption>
</figure>

<p class="mt-4"><strong>Flask i Astro servis</strong> izgrađen izvan bilo koje vibe coding platforme dobio je 39 bodova (razred E), uz nedostajuća sigurnosna zaglavlja i bez ograničenja broja zahtjeva. Za <strong>Rust servis za upravljanje ključevima</strong> plan developer agenta dodao je autentifikaciju po zakupcu, validaciju ulaza i konfiguraciju vođenu okruženjem te je učinio da servis odbija raditi bez TLS-a ili autentifikacije.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Gdje se uklapa Think4Ever</h2>
<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Pristup</th><th class="px-6 py-3 border border-gray-200">Prednost</th><th class="px-6 py-3 border border-gray-200">Ograničenje</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Skeneri platformi</td><td class="px-6 py-4 border border-gray-200">Automatske sigurnosne provjere pri objavi</td><td class="px-6 py-4 border border-gray-200">Stack jedne platforme; samo sigurnost</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Sigurnosni skeneri</td><td class="px-6 py-4 border border-gray-200">Široko otkrivanje ranjivosti, tajnih podataka i ovisnosti</td><td class="px-6 py-4 border border-gray-200">Temeljeno na obrascima; bez operativnih stupova</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Agenti za kodiranje</td><td class="px-6 py-4 border border-gray-200">Mogu napraviti gotovo svaki popravak</td><td class="px-6 py-4 border border-gray-200">Bez standardnog kontrolnog popisa i traga dokaza</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Ručne revizije</td><td class="px-6 py-4 border border-gray-200">Stručna arhitekturna prosudba</td><td class="px-6 py-4 border border-gray-200">Spore, skupe, trenutne</td></tr>
<tr class="bg-white hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Think4Ever</td><td class="px-6 py-4 border border-gray-200">Pregled u devet stupova svjestan sustava, s navedenim dokazima, odobrenim popravcima, predajom putem MCP-a i ponovnim pokretanjem putem aplikacije, API-ja ili MCP-a</td><td class="px-6 py-4 border border-gray-200">Nadopunjuje penetracijske testove i formalne revizije</td></tr>
</tbody>
</table>
</div>

<p class="mt-4">Praktičan slijed: pokrenite vlastito sigurnosno skeniranje graditelja, ojačajte aplikaciju uz Think4Ever, ponovno pokrenite pregled prije svakog izdanja i potvrdite penetracijskim testom prije većeg izdanja.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Dokazi, a ne certifikacija</h2>
<p>Izvješće dokumentira što je provjereno, što je pronađeno i kada, a nekoliko provjera pokriva kontrole koje ispituju revizije SOC 2 i GDPR-a, poput revizijskih tragova, kontrole pristupa na strani poslužitelja i rukovanja osobnim podacima.</p>

<p class="mt-4">To ga čini korisnim sigurnosnim timovima, revizorima i investitorima. Nije certifikacija: SOC 2 je atestacija neovisnog revizora o organizaciji, a nijedan alat to ne može dodijeliti.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Rukovanje podacima</h2>
<p>Pregled čita samo kopiju koda u radnom prostoru projekta u Think4Everu. Cijeli repozitorij nikada se ne šalje modelu: svaki recenzent vidi sažetak koncepta, stablo datoteka i ograničen skup datoteka, uz redigirane vrijednosti iz .env datoteka. Pristup putem API-ja i MCP-a zahtijeva tokene ograničenog opsega koji se mogu ograničiti na određene projekte.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Zaključak</h2>
<p>AI graditelji ubrzali su prvu verziju aplikacije. Think4Ever <strong>Production Hardening</strong> čini korak do produkcije sigurnim i ponovljivim kroz sve alate koje tim koristi, pa timovi zadržavaju brzinu razvoja uz pomoć AI-ja, a isporučuju softver iza kojeg mogu stajati.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Saznajte više</h2>
<p>Cijeli kontrolni popis, pojedinosti ocjenjivanja, mogućnosti popravka, pristup API-ju i rukovanje podacima opisani su u dokumentaciji <strong>Production Hardening</strong>: <a href="https://think4ever.com/docs/production_hardening/" class="text-[#f56646] hover:underline">https://think4ever.com/docs/production_hardening/</a></p>
</section>
</div>
