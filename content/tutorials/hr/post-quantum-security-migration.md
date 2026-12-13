---
title: 'NSA savjetuje hitan prelazak na postkvantnu kriptografiju radi zaštite sustava nacionalne sigurnosti'
seoTitle: 'Postkvantna sigurnosna migracija: odgovor na NSA savjet'
date: '2026-12-07'
description: 'Pronađite kriptografiju u svom kodu koju kvantno računalo razbija, vidite što se mora promijeniti i do kada te dobijte promijenjeni kod uz izvornik.'
author: 'Sunil'
category: 'Sigurnost'
readTime: '8 min čitanja'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Izvor: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Priopćenje za medije NSA-e: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — NSA savjetuje vlasnicima, operaterima i dobavljačima sustava nacionalne sigurnosti (NSS) da odmah ubrzaju prijelaz na postkvantnu kriptografiju (PQC). Odgađanje modernizacije izlaže osjetljive informacije, povećava troškove i ometa ključne misijske sustave.</p>
<p class="mt-4">Tvrtke iz sektora Frontier SI surađivale su s vladom SAD-a kako bi odgovorno otkrile nedavna otkrića koja utječu na sigurnost nekih kriptografskih sustava koji su trenutačno u uporabi. Ta prijetnja, uz postojeće zabrinutosti oko kvantnog računalstva, predstavlja ozbiljnu prijetnju kriptografskim sustavima koji štite osjetljive informacije. NSS, kritična infrastruktura i gotovo svaki drugi vid moderne tehnologije ovise o kriptografiji za sigurnu komunikaciju i pouzdane sustave. Protivnici već prikupljaju šifrirane informacije kako bi ih dešifrirali čim mogućnosti postanu dostupne.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">Gornji tekst preuzet je iz priopćenja za medije NSA-e, u prijevodu. Think4Ever nije povezan s NSA-om niti ga ona podupire.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Postkvantna sigurnosna migracija u Think4Everu</h2>

<p class="mt-4">Pronađite kriptografiju u svom kodu koju kvantno računalo razbija, vidite što se mora promijeniti i do kada te dobijte promijenjeni kod uz izvornik, s razlogom za svaku promjenu.</p>

<p class="mt-4">RSA, Diffie-Hellman i svaki algoritam na eliptičnim krivuljama može razbiti veliko kvantno računalo, bez obzira na veličinu ključa. Promet i datoteke snimljeni danas mogu se dešifrirati kasnije, a potpisi se mogu kasnije krivotvoriti. Standardi koji ih zamjenjuju objavljeni su (ML-KEM za razmjenu ključeva, ML-DSA i SLH-DSA za potpise), a NIST je odredio rokove: klasični algoritmi zastarjeli su nakon 2030., a nakon 2035. nisu dopušteni.</p>

<p class="mt-4">Migracija čita bazu koda i njezine postavke te odgovara na četiri pitanja:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Gdje se koristi kriptografija, s datotekom i retkom?</li>
<li>Koju od nje kvantno računalo razbija, a koja je slaba već danas?</li>
<li>Što zamjenjuje svaku uporabu u jeziku i biblioteci koje imate?</li>
<li>Kako kod izgleda nakon promjene?</li>
</ul>

<p class="mt-4">Radi u tri koraka. Skeniranje navodi svaku referencu; isti kod uvijek daje isti popis. Agenti recenzenti zatim čitaju kod oko nalaza i zapisuju ono što popis ne može pokazati: što svaki ključ štiti, tko je s druge strane, što više neće stati. Naposljetku, na vaš zahtjev, agenti za pretvorbu mijenjaju kod. <strong>Vaš radni prostor se ne dira dok vi to ne kažete.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 1: Uključite je</h2>

<p class="mt-4">Migracija je neobavezna mogućnost i isključena je dok je ne uključite. Otvorite popis projekata, idite na <strong>API Keys &amp; Usage</strong> i pronađite karticu <strong>Additional capabilities</strong>. Uključite <strong>Post-Quantum Security Migration</strong>. Postavka se sprema odmah i pripada vašem računu.</p>

<p class="mt-4">Od tog trenutka migracija se pojavljuje na dva mjesta: kao put pri izradi projekta i unutar svakog projekta pod <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Kartica Additional capabilities s uključenom Post-Quantum Security Migration" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 2: Krenite s novim projektom</h2>

<p class="mt-4">Izradite projekt. Početni zaslon pita što želite napraviti; odaberite <strong>Migration assessment</strong>. Kartica navodi migracije koje ste uključili.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Početni zaslon novog projekta s putem Migration assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Zatim recite odakle kod dolazi: iz GitHub repozitorija, ZIP datoteke ili vlastite kontrole verzija. Za GitHub zalijepite adresu i granu te pritisnite gumb.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Korak izvora koda s GitHub adresom i granom" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Više ništa nije potrebno od vas. Kod se uvozi, projekt ga čita i gradi svoj nacrt, a zatim procjena migracije sama započinje sa zadanim izborima. Prozor se otvara kad je skeniranje gotovo i popunjava se dok recenzenti rade.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Procjena migracije koja je sama započela nakon uvoza" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 3: Ili krenite u projektu koji već imate</h2>

<p class="mt-4">U projektu koji već ima kod otvorite <strong>MCP &amp; Tools</strong> i odaberite <strong>Migration Assessment</strong> u grupi <strong>Quality</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment u grupi Quality u MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Prije prvog pokretanja prozor postavlja dva pitanja. <strong>Policy</strong> je skup pravila prema kojem se kod provjerava. Tijela nadležna za standarde nisu međusobno usklađena, pa birate jedno:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (zadano): ML-KEM-768 i ML-DSA-65, hibridna razmjena ključeva, AES-128 i SHA-256 ostaju prihvatljivi.</li>
<li><strong>CNSA 2.0</strong>, za sustave nacionalne sigurnosti Sjedinjenih Država: samo ML-KEM-1024 i ML-DSA-87, AES-256, SHA-384.</li>
<li><strong>Europski profil</strong>: postkvantni algoritam uvijek se koristi zajedno s klasičnim.</li>
</ul>

<p class="mt-4">Drugo je <strong>koliko dugo podaci moraju ostati tajni</strong>, što se ne može iščitati iz koda. Ako su podaci osjetljivi i za deset godina, promet snimljen danas je glavni rizik i razmjena ključeva ide prva. Ako ne znate, ostavite zadano.</p>

<p class="mt-4">Pritisnite <strong>Start the assessment</strong>. Traje nekoliko minuta i ništa ne mijenja u vašem kodu.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Prozor prije prvog pokretanja s dva izbora i gumbom za početak" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 4: Pročitajte rezultat</h2>

<p class="mt-4">Lijeva strana je presuda. Broj je spremnost od 0 do 100, a slovo je razred; pokraj njih su procijenjeni napor i izbori s kojima je pokretanje provedeno. Obojane pločice razvrstavaju sve pronađeno prema tome koliko je zahtjevno, od lakog do teškog:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> standardni postkvantni ili hibridni algoritmi te okruženja izvođenja koja ih već imaju.</li>
<li><strong>Not affected:</strong> simetrični šifrarnici i hashevi. Navedeni su kako bi inventar bio potpun i ne ulaze u spremnost.</li>
<li><strong>Tests &amp; docs:</strong> testovi, primjeri i dokumentacija. Odvojeni od koda proizvoda.</li>
<li><strong>Waits:</strong> javni web certifikati, protokoli bez gotovog standarda, hardver, kod trećih strana. Pronađeni i navedeni, ali ne mijenjaju se.</li>
<li><strong>Settings:</strong> fiksni popis krivulja, ograničenje verzije TLS-a. Jedan redak se mijenja ili nestaje.</li>
<li><strong>Upgrade:</strong> novije izdanje okruženja izvođenja ili biblioteke već ima postkvantnu podršku.</li>
<li><strong>Replace:</strong> potpisi i dogovor o ključu sa standardnim parnjakom.</li>
<li><strong>Weak today:</strong> stare verzije protokola, razbijeni hashevi, kratki ključevi, ključevi pohranjeni uz kod. Ovi idu prvi, što god se dogodilo s kvantnim računalima.</li>
<li><strong>Redesign:</strong> šifriranje javnim ključem i omatanje ključeva. Nema zamjene koja se jednostavno ubaci; dizajn se mijenja.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Gotova procjena s presudom lijevo i modulima desno" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 5: Tri prikaza istih nalaza</h2>

<p class="mt-4"><strong>Quantum status</strong> pokazuje koliko od pronađenog kvantno računalo razbija, koliko je slabo već danas i koliko je već sigurno.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Kartica Quantum status" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> razvrstava iste nalaze prema namjeni: veze, pohranjeni podaci, potpisi, tokeni, ključevi i certifikati, biblioteke.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="Kartica What it protects" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> smješta ih u kalendar odabrane politike. Razmjena ključeva i šifriranje idu prvi, jer se ono što je danas snimljeno može dešifrirati kasnije; potpisi slijede; ono za što još nema standarda je na kraju. Kliknite bilo koji redak na tim karticama i popis desno prikazuje samo odgovarajuće nalaze.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: nalazi prema rokovima odabrane politike" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 6: Biblioteke, plan i veličine</h2>

<p class="mt-4"><strong>Libraries and tools</strong> navodi svaku kripto biblioteku, okruženje izvođenja i poslužitelj koji su pronađeni i kaže što im daje postkvantnu podršku: često je to broj verzije.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Biblioteke i alati, svaki s onim što postaje" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> slaže posao redom: uklonite ono što je slabo danas, nadogradite i oslobodite postavke, zamijenite razmjenu ključeva i potpise, redizajnirajte šifriranje javnim ključem, dovedite testove i dokumentaciju. Posljednji korak, certifikati, hardver i dobavljači, odlučuje se izvan koda.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="Kartice What it protects i What comes when" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Postkvantni ključevi i potpisi znatno su veći od onih koje zamjenjuju. Tablica <strong>How much larger keys and signatures become</strong> daje brojke, pa se stupci baze podataka, tokeni i međuspremnici mogu provjeriti prema njima.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="Kartica What comes when s rokovima politike" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 7: Moduli i nalazi</h2>

<p class="mt-4">Desna strana navodi module baze koda, najteže prvo. Otvorite jedan da pročitate bilješke recenzenata: što modul radi s kriptografijom, rizike pronađene u kodu s datotekom i retkom te redoslijed rada.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="Otvoreni modul: rizici s datotekom i retkom te što učiniti" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kartica <strong>What was found</strong> je cjelovit inventar. Svaki unos prikazuje što je, što postaje, koliko se često pojavljuje i gdje. Pretražujte po nazivu, filtrirajte po grupi ili modulu ili dođite ovamo iz jednog od tri prikaza.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, filtrirano na jedan redak kalendara" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 8: Promijenite kod</h2>

<p class="mt-4">Ispod presude nalazi se gumb <strong>Convert the code</strong>. Pretvorba prvo rješava ono o čemu ovisi više od jedne datoteke, na primjer novi format ključa i koja ga datoteka definira. Zatim po jedan agent za svaku datoteku radi promjene, a završni prolaz provjerava slažu li se promijenjene datoteke i dalje.</p>

<p class="mt-4">Kartica <strong>Converted code</strong> prikazuje rezultat. Na vrhu su odluke donesene za cijeli projekt. Lijevo su datoteke; desno izvornik i promijenjena verzija jedna uz drugu.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: odluke za cijeli projekt, datoteke i usporedba" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Izvorni i pretvoreni kod jedan uz drugi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Iznad usporedbe svaka je promjena navedena s razlogom, a bilješke pregleda kažu što je ostavljeno čovjeku i zašto.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Svaka promjena s razlogom i bilješke pregleda" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vaš se radni prostor do sada nije promijenio. Preuzmite bilo koju verziju kao ZIP ili pritisnite <strong>Use the converted code</strong> da promijenjene datoteke stavite u radni prostor. <strong>Put the original back</strong> to poništava.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 9: Ponesite rezultat sa sobom</h2>

<p class="mt-4">Gumb <strong>PDF</strong> u zaglavlju daje cijelu procjenu kao izvješće. Ispod plana, <strong>Take the inventory with you</strong> nudi dvije datoteke: kriptografski popis sastavnica u formatu CycloneDX, s datotekom i retkom za svaki unos, i isti inventar kao proračunsku tablicu.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Tablica Libraries and tools, retci za token i okruženje izvođenja" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Da biste kod provjerili prema drugoj politici, odaberite je pod <strong>Assess again with other choices</strong> i pritisnite <strong>Run again</strong>. Ranije procjene ostaju na popisu pri dnu.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Tablica Libraries and tools, prvi retci" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Što pokriva, a što prepušta vama</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Čita izvorni kod i postavke u projektu. Ne vidi unutar zatvorenih proizvoda trećih strana, hardverskih modula ni stvarnog mrežnog prometa.</li>
<li>Javni web certifikati za sada ostaju klasični: nijedno javno certifikacijsko tijelo ne izdaje postkvantne certifikate za web poslužitelje. Certifikati vašeg vlastitog tijela mogu se prebaciti.</li>
<li>SAML, WebAuthn, DNSSEC i Kerberos nemaju gotov postkvantni standard. Pronađeni su i navedeni, ali ne mijenjaju se.</li>
<li>Gdje jezik ili biblioteka nema objavljenu postkvantnu podršku, rezultat je bilješka, a ne promjena.</li>
<li>Kad druga strana razmjene nije u projektu (partner, drugi tim, uređaj), kod ostaje, a bilješka kaže tko se mora prvi pomaknuti.</li>
<li>Pregledajte promijenjeni kod kao što biste pregledali svaku promjenu prije puštanja u rad, počevši od bilješki pregleda.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Što se provjerava</h2>

<p class="mt-4">Šezdeset i četiri provjere u deset grupa:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Algoritmi s javnim ključem u kodu:</strong> RSA, Diffie-Hellman, eliptične krivulje; krivulja i veličina ključa; čemu služi svaka uporaba.</li>
<li><strong>Simetrični šifrarnici, hashevi, slučajnost:</strong> slabi šifrarnici i hashevi, načini rada, izvor slučajnosti za ključeve.</li>
<li><strong>Postkvantni kod koji već postoji:</strong> Kyber i Dilithium prije standarda, skupovi parametara, kako su izgrađeni hibridi.</li>
<li><strong>Protokoli i tokeni:</strong> verzije i grupe TLS-a, SSH, VPN, JWT, SAML, šifriranje e-pošte i datoteka.</li>
<li><strong>Postavke, infrastruktura, ovisnosti:</strong> web poslužitelji, baze podataka, poštanski poslužitelji, ključevi u oblaku, kontejneri, verzije biblioteka.</li>
<li><strong>Ključevi i certifikati u repozitoriju:</strong> datoteke ključeva, naredbe za ključeve, ključevi upisani u kod, omatanje ključeva.</li>
<li><strong>Izloženost i prioritet:</strong> snimi-sada-dešifriraj-kasnije, krivotvori-kasnije, rokovi odabrane politike.</li>
<li><strong>Što će promjena pokvariti:</strong> veličine polja i međuspremnika, tokeni u kolačićima, pohranjeni podaci, druge strane, hardver.</li>
<li><strong>Sposobnost ponovne promjene:</strong> nazivi algoritama na jednom mjestu, oznaka algoritma pohranjena uz podatke.</li>
<li><strong>Stare slabosti na koje se usput nailazi:</strong> kratki ključevi, stari TLS, SHA-1, tokeni bez potpisa.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Spremni provjeriti svoj kod?</strong> Počnite besplatno na <a href="/hr/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, uključite <strong>Post-Quantum Security Migration</strong> i pokrenite svoju prvu procjenu.</p>
</section>
