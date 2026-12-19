---
title: 'Kako dizajnirati u Thinku, a kodirati u Codexu'
date: '2026-10-15'
description: 'Saznajte kako povezati OpenAI Codex s Think4Everom putem MCP-a i izgraditi svoj projekt.'
category: 'Razvoj'
readTime: '5 min čitanja'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pregled</h2>
<p>Aplikaciju dizajnirate u Think4Everu, od poslovne namjere do odobrenog nacrta i UI zaslona. Zatim je OpenAI Codex gradi na vašem računalu, čitajući dizajn iz Think4Evera putem MCP-a. Think4Ever ostaje izvor istine za dizajn, dok Codex piše i testira kod, na vašoj vlastitoj OpenAI pretplati.</p>

<p class="mt-4">Ovaj vodič prati stvaran primjer, <strong>AppointFlow</strong>: sustav za rezervaciju termina koji povezuje kupce s pružateljima usluga, s odvojenim nadzornim pločama za kupce, pružatelje i administratore. Obuhvaća:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Dizajniranje aplikacije iz namjere i odobravanje nacrta</li>
<li>Odabir teme i generiranje UI zaslona</li>
<li>Povezivanje Codexa s Think4Everom</li>
<li>Predaju Codexu opisa izgradnje (build brief) i provjeru onoga što izgradi</li>
</ul>

<p class="mt-4">Isti pristup radi i s Claude Codeom. Pogledajte <a href="/hr/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Kako dizajnirati u Thinku, a kodirati u Claudeu</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Prije nego što počnete</h2>
<p>Trebate:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Think4Ever račun</li>
<li>Instaliran Codex prijavljen svojim OpenAI računom</li>
<li>Node.js, kako bi Codex mogao pokrenuti npx most koji ga povezuje s Think4Everom</li>
<li>Praznu mapu na računalu za aplikaciju</li>
</ul>

<p class="mt-4">Pristupne tokene držite podalje od snimaka zaslona i kontrole izvornog koda.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Korak 1: Dizajnirajte aplikaciju u Think4Everu</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Odaberite Design from intent.</strong> Izradite projekt i odaberite <strong>Design from intent &rarr; Design a system</strong>. Ovaj put pretvara poslovni ishod u dizajn sustava koji se može pregledati, prije nego što se napiše ijedan redak koda.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="Odaberite Design from intent u Think4Everu" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Opišite poslovni cilj.</strong> Recite što aplikacija treba postići: korisnike, glavne tijekove rada, poslovna ograničenja, željeni tehnološki stack, integracije i kako izgleda uspjeh. Priložite specifikacije ili mockupe ako su bitni. Zatim kliknite <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="Opišite poslovni cilj" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Razriješite prve odluke.</strong> Think4Ever označava sukobe i otvorene izbore u vašem opisu, poput nepodudaranja stacka, ORM-a, modela plaćanja i kanala obavijesti. Za svaki odaberite željenu opciju kako dizajn ne bi počivao na skrivenim pretpostavkama, a zatim kliknite <strong>Submit</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="Razriješite prve odluke" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Prođite runde analize zahtjeva (Requirements Analysis).</strong> Svaka runda postavlja konkretnija pitanja, primjerice kako se generiraju termini za rezervaciju, kako funkcioniraju kapare ili mogu li kupci rezervirati kao gosti. Odaberite odgovarajuću opciju, dodajte vlastiti odgovor putem <strong>Add new item</strong> ili označite <strong>Let AI decide</strong> samo kad izbor doista nije važan. Nakon svake runde kliknite <strong>Submit Answers</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="Requirements Analysis, runda 1" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="Requirements Analysis, runda 2" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>Odobrite nacrt.</strong> Pregledajte sastavljene ciljeve, uloge, pravila, tijekove rada i tehničke odluke. Ispravite sve što je nepotpuno ili proturječno, a zatim kliknite <strong>Approve &amp; Build</strong>. To je primopredaja s definicije proizvoda na generirani dizajn.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="Odobrite nacrt" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Odaberite temu.</strong> Odaberite vizualnu temu koja odgovara proizvodu. Kliknite <strong>Full Demo</strong> za razgledavanje teme, a zatim <strong>Select Theme</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="Odaberite temu" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>Generirajte UI.</strong> Pokrenite izgradnju UI-ja i pričekajte da završi. Zasloni se pojavljuju kako se dovršavaju. AppointFlow je dobio 21 zaslon koji pokrivaju tijekove kupaca, pružatelja i administratora.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="Generirajte UI zaslone" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>Pregledajte zaslone.</strong> Otvorite <strong>UI Designs</strong> i provjerite galeriju i interaktivni mockup <strong>Preview Designs</strong> kroz sve glavne tijekove. Ispravite zaslone koji nedostaju ili odluke o proizvodu u Think4Everu prije nego što počnete kodirati.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="Pregledajte UI zaslone" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Korak 2: Povežite Codex s Think4Everom</h2>

<p>Povezujete se samo jednom. Nakon toga svaka Codex sesija na vašem računalu može čitati vaše Think4Ever dizajne.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>U svom Think4Ever projektu otvorite <strong>MCP &amp; Tools &rarr; Codex</strong>.</li>
<li>Kliknite <strong>Create token</strong> i odmah ga kopirajte. Prikazuje se samo jednom. Tokenima kasnije upravljajte ili ih opozovite pod <strong>API &rarr; Access Tokens</strong>.</li>
<li>Kopirajte generirani konfiguracijski blok u svoju Codex konfiguracijsku datoteku, <code>~/.codex/config.toml</code>. Codex dolazi do Think4Everova HTTP poslužitelja preko mosta mcp-remote. Blok izgleda ovako, s vašom adresom poslužitelja i tokenom:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>[mcp_servers.think4ever]
command = "npx"
args = [
  "-y", "mcp-remote",
  "https://YOUR_THINK_CELL/mcp",
  "--header", "Authorization: Bearer tf_YOUR_TOKEN"
]</code></pre>
</div>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li>Spremite datoteku i ponovno pokrenite Codex. Alati Think4Ever učitavaju se u novoj sesiji.</li>
<li>Provjerite vezu: zatražite od Codexa da izlista svoje alate Think4Ever ili da imenuje vaš aktivni projekt.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="Ploča MCP and Tools — Codex u Think4Everu" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Token nikada ne spremajte (commit) u svoj repozitorij.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Korak 3: Dajte Codexu opis izgradnje</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Odaberite Build with Codex.</strong> U UI Designs kliknite <strong>Build UI</strong>. Pod <strong>How do you want to build it?</strong> odaberite <strong>Codex</strong>. Codex gradi na vašem računalu uz vašu OpenAI pretplatu, pa se ne troše Think4Ever krediti.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="Odaberite Build with Codex u UI Designs" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Kopirajte opis.</strong> Ploča Codex sažima jednokratno povezivanje (s poveznicom <strong>Open the connection guide</strong>) i prikazuje opis izgradnje specifičan za projekt. Kliknite <strong>Copy the brief</strong>. Opis navodi vaš projekt i koncept te nalaže Codexu da prije pisanja koda učita aktivni koncept, tehničke zahtjeve, svaki blok koncepta i svaki UI dizajn. Kopirajte ga ponovno kad god promijenite projekt ili ponovno izgradite koncept.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Kopirajte opis izgradnje s ploče Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Otvorite praznu mapu projekta.</strong> U Codexu izradite ili odaberite praznu mapu i otvorite je kao korijen projekta. Codex tamo piše aplikaciju i upute za projekt.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Otvorite praznu mapu projekta u Codexu" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Zalijepite opis i pošaljite ga.</strong> Započnite novi zadatak, zalijepite cijeli opis i pošaljite ga. Pustite Codex da učita dizajn iz Think4Evera prije nego što stvori ijednu datoteku. Opis također nalaže Codexu da pita umjesto da pogađa kad je specifikacija nejasna te da provjeri svoj kod prema Think4Everovoj kontrolnoj listi za hardening prije nego što izgradnju proglasi gotovom.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="Zalijepite opis i pošaljite ga Codexu" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Korak 4: Izgradite i provjerite aplikaciju</h2>

<p>Codex postavlja kostur aplikacije, instalira ovisnosti, pokreće svoje provjere i uspoređuje rezultat s Think4Ever dizajnom. Svaku naredbu odobrite samo ako odgovara vašem projektu i okruženju.</p>

<p class="mt-4">Kad završi, provjerite da:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Tehnološki stack odgovara Think4Ever tehničkim zahtjevima</li>
<li>Svaki važan zaslon u Think4Everu ima rutu ili stanje aplikacije</li>
<li>Uloge, dopuštenja, validacija, stanja pogreške i poslovna pravila provode se u kodu</li>
<li>Raspored, obrasci, navigacija i responzivno ponašanje odgovaraju UI dizajnima</li>
<li>Testovi i produkcijska izgradnja prolaze, a aplikacija se pokreće iz čistog checkouta</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">Korisni upiti za nastavak</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>„Usporedi trenutačnu aplikaciju sa svakim Think UI dizajnom i navedi preostale razlike prije izmjene koda.”</em></li>
<li><em>„Pokreni testove i produkcijsku izgradnju, ispravi pogreške, a zatim sažmi naredbe i rezultate.”</em></li>
<li><em>„Ponovno učitaj definicije uloga iz Thinka i provjeri svaku rutu na nedostatak provedbe dopuštenja.”</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Rješavanje problema</h2>

<p class="mt-4"><strong>Codex ne vidi alate Think4Ever.</strong> Ponovno pokrenite Codex nakon izmjene datoteke <code>config.toml</code>. Ako se most ne pokreće, provjerite jesu li instalirani Node.js i npx.</p>

<p class="mt-4"><strong>Pogreške autentifikacije.</strong> Izradite novi token u Think4Everu, zamijenite stari u datoteci <code>config.toml</code> i ponovno pokrenite Codex. Opozovite svaki token koji je bio izložen.</p>

<p class="mt-4"><strong>Codex otvara pogrešan dizajn.</strong> Kopirajte svježi opis izgradnje i provjerite njegove ID-ove projekta i koncepta.</p>

<p class="mt-4"><strong>Aplikacija odstupa od dizajna.</strong> Zatražite od Codexa da ponovno učita relevantne Think4Ever zaslone i poslovna pravila prije daljnjeg uređivanja koda.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Literatura</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/hr/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Kako dizajnirati u Thinku, a kodirati u Claudeu</a>, isti tijek rada s Claude Codeom</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Dokumentacija OpenAI Codexa o MCP-u</a></li>
</ul>
</section>

</div>
