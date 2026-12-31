---
title: "Kontekst nije namjera: živi nacrt kao sustav evidencije za softver izgrađen uz AI"
seoTitle: "Kontekst nije namjera: živi nacrt za softver izgrađen uz AI"
description: "Kako živi, odobreni nacrt dopunjuje AI agente za kodiranje i po čemu se razlikuje od pretraživanja koda i automatski generiranih wikija repozitorija: živa dokumentacija."
seoDescription: 'Kako živi, odobreni nacrt dopunjuje AI agente za kodiranje i po čemu se razlikuje od pretraživanja koda i automatskih wikija repozitorija: živa dokumentacija.'
date: "20. listopada 2026."
readTime: "8 min čitanja"
category: "Arhitektura"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kontekst nije namjera: živi nacrt kao sustav evidencije za softver izgrađen uz AI</h2>
<p class="text-lg font-medium text-gray-700 mb-6">Kako živi, odobreni nacrt dopunjuje AI agente za kodiranje i zašto je to druga kategorija od pretraživanja koda i automatski generiranih wikija repozitorija. Zamislite ga kao živu dokumentaciju za softver izgrađen uz AI</p>

<p>AI je kod učinio jeftinim. Nije ga učinio ispravnim.</p>

<p class="mt-4">Programer sada može zatražiti od Claude Codea ili Cursora značajku popusta na zaslonu narudžbe i u jednoj sesiji dobiti radnu krajnju točku, sučelje i testove. Težak dio se premjestio. Pitanje više nije „možemo li ovo napisati?”, nego „je li ovo ono što smo se dogovorili izgraditi, uklapa li se u ostatak sustava i možemo li dokazati da je sigurno za isporuku?” Agenti za kodiranje rade iz onoga što je u njihovoj sesiji. Ljudi vide svaki svoj dio sustava. Nitko nema zajednički, odobreni zapis onoga što sustav treba biti.</p>

<p class="mt-4">Taj zapis Think4Ever naziva <strong>živim nacrtom</strong>. Ovaj post objašnjava što sadrži, što s njim radi svaka uloga u isporučnom timu, kako se uključuje u agente za kodiranje koje timovi već koriste i zašto je to druga kategorija od alata za inteligenciju koda poput Sourcegrapha i DeepWikija, iako sva tri mogu odgovarati na pitanja o bazi koda.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Što je živi nacrt</h2>
<p>Svaki Think4Ever projekt proizvodi isti skup povezanih artefakata koji se mogu pregledati, bez obzira počinje li od rečenice poslovne namjere (<strong>Design from intent</strong>) ili od postojećeg repozitorija (<strong>Analyze existing code</strong>). Postoji trinaest artefakata u pet obitelji:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Obitelj</th>
<th class="px-6 py-3 border border-gray-200">Artefakti</th>
<th class="px-6 py-3 border border-gray-200">Pitanje na koje odgovara</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Namjera</td>
<td class="px-6 py-4 border border-gray-200">Zahtjevi, karta koncepta, funkcionalna arhitektura</td>
<td class="px-6 py-4 border border-gray-200">Što gradimo i za koga?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ponašanje</td>
<td class="px-6 py-4 border border-gray-200">Poslovni tijekovi, poslovna pravila, uloge i dopuštenja</td>
<td class="px-6 py-4 border border-gray-200">Kako treba raditi i što uvijek mora vrijediti?</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Struktura</td>
<td class="px-6 py-4 border border-gray-200">Podatkovni objekti, karte integracija i API-ji, tehnička arhitektura i dijagrami</td>
<td class="px-6 py-4 border border-gray-200">Od čega se sastoji i kamo idu podaci?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Iskustvo</td>
<td class="px-6 py-4 border border-gray-200">UI dizajni</td>
<td class="px-6 py-4 border border-gray-200">Što će ljudi vidjeti?</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Isporuka i osiguranje</td>
<td class="px-6 py-4 border border-gray-200">Dokumenti zahtjeva, plan razvoja i plan izgradnje, izvješće o spremnosti za produkciju</td>
<td class="px-6 py-4 border border-gray-200">Što isporučujemo, kojim redoslijedom i je li spremno?</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Tri svojstva čine ga više od dokumentacije:</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>Odobren je, a ne samo generiran.</strong> Zahtjeve ThinkBrain izrađuje iz vašeg cilja i vaših odgovora, a zatim ih ljudi pregledavaju, skraćuju i odobravaju. Poslovna pravila navedena su jednostavnim jezikom i kao kratak izraz, s tipom, ozbiljnošću i ponašanjem pri kršenju. Pravilo poput „Korisničko ime je jedinstveni poslovni ključ” nosi izraz <code>!exists(user, user.username)</code>, povezano je s tijekovima registracije i profila te određuje odbijanje s kodom 400 kad se prekrši. To je nešto što vlasnik poslovanja može potpisati, a tester izvršiti.</li>
<li><strong>Povezan je.</strong> Blokovi koncepta povezani su sa zaslonima, tijekovima, podatkovnim objektima i pravilima. Promijenite blok i vidite koje tijekove, pravila i objekte dotiče prije nego što se išta kodira.</li>
<li><strong>Živ je u oba smjera.</strong> Polazak od koda vraća nacrt za sustave koji ga nikad nisu imali. Polazak od namjere stvara nacrt prije koda. U oba slučaja ponovno skeniranje nakon vanjskih izmjena koda vraća nacrt u korak, a dokumenti zahtjeva ponovno se generiraju iz trenutačnog stanja jednim klikom na Rebuild.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="Sažetak Concept Ready: jedan odlomak namjere proizveo je 75 stavki nacrta za AI planer mirovine" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Sažetak Concept Ready: jedan odlomak namjere proizveo je 75 stavki nacrta za AI planer mirovine.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Jedan nacrt, šest uloga</h2>
<p>Isti artefakti služe vrlo različitim ljudima. Razlikuje se prvi klik.</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Programeri: „Prestanite svakom agentu iznova objašnjavati svoj proizvod.”</h3>
<p>Bol programera su prvih dvadesetak minuta svake sesije s agentom: ponovno opisivanje podatkovnog modela, pravila i zaslona, a zatim hvatanje agenta kad izmisli shemu ili pokvari pozivatelja. S nacrtom povezanim putem MCP-a agent dohvaća koncept, podatkovne objekte, pravila i planirani UI umjesto da ih pogađa. Na naslijeđenom repozitoriju programer čita sažetke blokova i poslovne tijekove prije čitanja koda.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Prvo otvara:</strong> kartu koncepta i sažetke, podatkovne objekte, poslovna pravila, UI dizajne. <strong>Ishod:</strong> manje ponovnog upisivanja upita i prepravljanja, agenti koji prestaju izmišljati sheme i brže uvođenje, u uredniku koji već koriste.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Arhitekti i tehnički voditelji: „Vaša arhitektura, provedena kroz svakog agenta.”</h3>
<p>Kad deset agenata piše kod paralelno, arhitektura odstupa sesiju po sesiju, a dijagrami nacrtani jednom zastarjeli su do sljedećeg sprinta. Nacrt ERD, API ugovore, kartu integracija i imenovana pravila čini izvorom istine koji čita svaki agent. Utjecaj se provjerava u nacrtu prije odobrenja promjene, a jačanje sigurnosti za produkciju (production hardening) izvodi se prije svakog izdanja.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Prvo otvara:</strong> tehničku arhitekturu, podatkovne objekte, karte integracija, kartu koncepta. <strong>Ishod:</strong> arhitektura koja se provodi, a ne samo dokumentira, te sigurnije refaktoriranje i modernizacija naslijeđenih sustava.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Voditelji proizvoda i poslovanja: „Odobrite namjeru. Znajte da je izgrađena.”</h3>
<p>Zahtjevi odstupaju između slajdova, tiketa i koda, a rijetko postoji način da se provjeri odgovara li isporučeno odobrenom. Voditelji rade jednostavnim jezikom: ciljevi, tijekovi s putanjama uspjeha i neuspjeha, pravila s razinama ozbiljnosti i UI pretpregled po kojem se može klikati. Plan izgradnje odobravaju fazu po fazu, a svako je pravilo povezano s kodom kojim upravlja.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Prvo otvara:</strong> zahtjeve, poslovne tijekove, poslovna pravila, UI dizajne. <strong>Ishod:</strong> isporučeno odgovara odobrenom, uz manje kasnih iznenađenja.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA, sigurnost, rizici i usklađenost: „Pregledajte sustav, a ne samo diff.”</h3>
<p>Od recenzenata se sve češće traži da odobre kod izgrađen uz AI koji nitko nije dokumentirao. Nacrt im daje poslovne tijekove čije su putanje neuspjeha gotovi obrisi testova, pravila čije ponašanje pri kršenju je očekivani rezultat, matricu uloga i dopuštenja za testiranje jedne po jedne uloge, dijagrame toka podataka i sigurnosti te izvješće o spremnosti s nalazima poredanima po ozbiljnosti.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Prvo otvara:</strong> poslovne tijekove, poslovna pravila, uloge i dopuštenja, izvješće o spremnosti. <strong>Ishod:</strong> dokazi za pregled i reviziju te uvid u kod koji nisu napisali.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Poslovni čelnici: „Skalirajte AI razvoj bez gubitka kontrole.”</h3>
<p>CIO-i, CTO-i i CFO-i financiraju AI alate i outsourcanu isporuku bez jasnog uvida je li rezultat koherentan ili siguran, a znanje o sustavu zaključano je u ljudima, kod dobavljača i u povijesti razgovora. Nacrt je jedan upravljani zapis kroz timove, dobavljače i agente. Čelnici provjeravaju ocjenu i razred spremnosti na svakom kandidatu za izdanje, čitaju Concept Summary i traže faze plana razvoja prije proračuna, a ne nakon njega.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Prvo otvara:</strong> izvješće o spremnosti za produkciju, dokumente zahtjeva, faze plana razvoja. <strong>Ishod:</strong> povrat ulaganja u AI uz kontrolu i znanje koje ostaje u tvrtki.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Konzultantski i isporučni partneri: „Razumjeti, kodirati, graditi, upravljati.”</h3>
<p>Partneri na svakom angažmanu ponavljaju otkrivanje i gube kontekst između savjetodavnih i isporučnih timova. S nacrtom u prvom tjednu mapiraju klijentov postojeći sustav, dogovaraju opseg na nacrtu umjesto na slajdovima te uz kod predaju nacrt i ponovno izgrađene specifikacije.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Prvo otvara:</strong> funkcionalnu arhitekturu, dokumente zahtjeva, plan izgradnje. <strong>Ishod:</strong> ponovljiva metoda koja se prodaje kao ishod, uz prijenos znanja klijentu.</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">Jedna promjena, sve uloge u krugu</h3>
<p class="text-sm leading-relaxed text-gray-700">Uloge se susreću na jednoj promjeni. Voditelj prodajnih operacija odobrava pravilo: svaka narudžba s popustom većim od 15% treba odobrenje voditelja prodaje, a odobrenje se bilježi uz narudžbu. Tjednima kasnije programer traži od Claude Codea da doda količinske popuste za partnerske narudžbe zadane putem API-ja; agent čita pravilo putem Think MCP-a. Njegov prijedlog automatski primjenjuje popuste do 25% na putanji API-ja, pa Think4Ever označava sukob i prikazuje njegov utjecaj na API za cijene, zaslon narudžbe, obavijesti o odobrenju i testove. Arhitekt pregledava utjecaj, ispravlja ga i odobrava. Čelnici i sigurnost vide odluku u evidenciji, a hardening se ponovno izvodi prije izdanja. Ništa se ne objašnjava iznova i ništa se ne isporučuje neodobreno.</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kako nacrt dopunjuje Claude Code i Cursor</h2>
<p>Think4Ever ne pokušava zamijeniti agenta za kodiranje. Claude Code odgovara na pitanje „kako napisati ovaj kod?”, a Think4Ever na pitanje „što bi ovaj sustav trebao biti?” Njih dvoje povezuju se putem Model Context Protocola, otvorenog standarda koji i <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a> and <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> koriste za povezivanje s vanjskim alatima i izvorima podataka [<a href="#source-1" aria-label="1 – Anthropic, „Connect Claude Code to tools via MCP”" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor), „Model Context Protocol (MCP)”" class="text-blue-600 hover:underline">2</a>].</p>

<p class="mt-4"><strong>Mehanika.</strong> Agenta s projektom povezujete jednom putem <em>MCP &amp; Tools</em>. Think MCP zatim poslužuje nacrt svakom MCP klijentu: Claude Codeu, Cursoru, Codexu, Windsurfu i drugima. Agent čita koncepte, tijekove, pravila, podatkovne objekte i zaslone kao strukturirane podatke. Vanjski agenti rade na vašoj pretplati i ne troše Think4Ever kredite.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCP poslužuje nacrt svakom MCP klijentu" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCP poslužuje nacrt svakom MCP klijentu.</figcaption>
</figure>

<p><strong>Što se mijenja u praksi.</strong> U jednoj dokumentiranoj sesiji Claude Codea programer je zatražio od agenta da lokalno izgradi UI. Agent nije ništa dizajnirao: dohvatio je 21 gotov zaslon kao strukturirane podatke, s oznakama stranica, globalnim stilskim predloškom i pisanim dizajnerskim ugovorom, i dobio aplikaciju kojom se može kretati na localhostu. Kad je zatim zatražio metode poslužitelja, dohvatio je ERD s 23 entiteta i imenovana poslovna pravila te kodirao prema njima, bez ponovnog objašnjavanja. Skraćena, simulirana verzija ove sesije nalazi se u članku <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">Jedna specifikacija, svaki agent: ujedinjavanje agentnog razvojnog ekosustava uz Think4Ever i MCP</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">Gdje je koji alat najjači</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Područje</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever živi nacrt</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Pisanje, refaktoriranje i testiranje koda</td>
<td class="px-6 py-4 border border-gray-200">Primarno</td>
<td class="px-6 py-4 border border-gray-200">Isporučuje specifikaciju prema kojoj se gradi</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Pamćenje proizvoda</td>
<td class="px-6 py-4 border border-gray-200">Svježi kontekst u svakoj sesiji, plus datoteke s uputama koje piše programer: <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a> za Claude Code, <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> za Cursor [<a href="#source-3" aria-label="3 – Anthropic, „How Claude remembers your project (CLAUDE.md and auto memory)”" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor), „Rules”" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">Trajan, pregledan model koji dijele svi agenti i svi ljudi</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Tko ga može čitati i mijenjati</td>
<td class="px-6 py-4 border border-gray-200">Programeri</td>
<td class="px-6 py-4 border border-gray-200">Programeri, arhitekti, voditelji, QA, sigurnost, čelnici, partneri</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Poslovna pravila i kriteriji prihvaćanja</td>
<td class="px-6 py-4 border border-gray-200">Što god je u upitu ili kodu</td>
<td class="px-6 py-4 border border-gray-200">Imenovana, odobrena pravila s ozbiljnošću i ponašanjem pri kršenju</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Planiranje rada</td>
<td class="px-6 py-4 border border-gray-200">Agent planira po zadatku</td>
<td class="px-6 py-4 border border-gray-200">Plan izgradnje po fazi plana razvoja, a svaki korak navodi stranice, API-je, podatke, agenta i ciljni zaslon; ništa se ne izvodi dok se ne potvrdi</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Spremnost za izdanje</td>
<td class="px-6 py-4 border border-gray-200">Testovi koje agent napiše</td>
<td class="px-6 py-4 border border-gray-200">39 provjera kroz 9 stupova, ocijenjeno od A do E, a Fix findings vraća se vašem agentu putem MCP-a</td>
</tr>
</tbody>
</table>
</div>

<p>Krug radi u oba smjera. Nalazi hardeninga idu u Claude Code ili Cursor putem <em>Fix findings</em>. Kod promijenjen izvan Think4Evera ponovno se skenira kako bi nacrt ostao aktualan. Timovi zadržavaju urednik, agenta i model koje preferiraju; nacrt je ono što ostaje stalno kad se oni promijene.</p>

<p class="mt-4"><strong>Praktičan savjet iz vodiča:</strong> gradite zaslon po zaslon prema planiranom UI-ju. Timovi koji preskoče UI dizajn prepuštaju alatu za kodiranje da izmisli zaslone, a to se vidi.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Po čemu se razlikuje od pretraživanja koda i wikija repozitorija</h2>
<p>Sourcegraph i DeepWiki dobri su proizvodi i odgovaraju na stvarna pitanja. Vrijedi biti precizan oko toga na koja.</p>

<p class="mt-4"><strong>Sourcegraph</strong> je poslovna platforma za pretraživanje koda i inteligenciju koda. Njezin <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Enterprise plan</a> obuhvaća „pretraživanje i navigaciju kroz cijelu bazu koda”, <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a> („agentni alat za pretraživanje koda koji razumije pitanja o vašoj bazi koda postavljena prirodnim jezikom”), <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a> za „velike promjene koda kroz mnogo repozitorija i hostova koda” te <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP poslužitelj</a> koji agente poput <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>, Codexa i <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> povezuje s pretraživanjem koda instance, uz single-tenant cloud ili samostalno hostanu implementaciju, od 16.000 USD godišnje [<a href="#source-5" aria-label="5 – Sourcegraph, „Pricing (Enterprise plan)”" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph, „Sourcegraph MCP Server”" class="text-blue-600 hover:underline">8</a>]. Ako je pitanje „gdje se ova funkcija poziva kroz 4.000 repozitorija?” ili „promijeni ovaj API poziv svugdje”, Sourcegraph je izgrađen za to.</p>

<p class="mt-4"><strong>DeepWiki</strong>, tvrtke Cognition (tima iza Devina), <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">lansiran je u svibnju 2025.</a> kako bi „svaki javni GitHub repozitorij pretvorio u ažurnu dokumentaciju s kojom možete razgovarati, besplatno” [<a href="#source-9" aria-label="9 – Cognition, „DeepWiki (announcement, May 2025)”" class="text-blue-600 hover:underline">9</a>]. Prema <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Devinovoj dokumentaciji</a>, on „automatski generira dijagrame arhitekture, dokumentaciju i poveznice na izvorni kod” [<a href="#source-10" aria-label="10 – Devin Docs, „DeepWiki”" class="text-blue-600 hover:underline">10</a>]. Njegov <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP poslužitelj</a> daje agentima tri alata (<code>read_wiki_structure</code>, <code>read_wiki_contents</code>i <code>ask_question</code>) i besplatan je za javne repozitorije; privatni repozitoriji idu preko Devin računa [<a href="#source-11" aria-label="11 – Devin Docs, „DeepWiki MCP”" class="text-blue-600 hover:underline">11</a>]. Ako je pitanje „pomozi mi brzo razumjeti ovaj repozitorij”, DeepWikija je teško nadmašiti.</p>

<p class="mt-6">Oba su <strong>mehanizmi konteksta</strong>. Čitaju kod koji postoji te ga dohvaćaju ili sažimaju. Živi nacrt je <strong>sustav evidencije namjere</strong>. Razlika se pokazuje na pet mjesta.</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>Opisno nasuprot normativnom.</strong> Mehanizam konteksta kaže vam što kod radi. Nacrt kaže i što sustav treba raditi, kako su odobrili ljudi koji za to odgovaraju. Kad kod automatski odobrava partnerske popuste do 25%, a odobreno pravilo ograničava ih na 15% bez odobrenja voditelja, mehanizam konteksta vjerno javlja 25%. Nacrt označava sukob.</li>
<li><strong>Izvedeno nasuprot posjedovanom.</strong> Wiki generiran iz koda ponovno se generira iz koda; ne može sadržavati odluku koju kod još ne odražava. Artefakte nacrta pregledavaju, uređuju i odobravaju vlasnici poslovanja, arhitekti i sigurnost, a oni ostaju kad se kod promijeni.</li>
<li><strong>Samo postojeći sustavi nasuprot oba smjera.</strong> Inteligencija koda treba kod. Nacrt može početi od odlomka namjere, prije nego što postoji ijedan redak (u primjeru planera mirovine: 23 bloka koncepta, 20 podatkovnih objekata, 11 poslovnih tijekova, 9 poslovnih pravila, 8 integracija i 4 uloge), ili od postojećeg repozitorija. Oboje završava u istom modelu.</li>
<li><strong>Publika programera nasuprot svim ulogama.</strong> Rezultati pretraživanja i wikiji povezani s kodom pišu se za inženjere. Nacrt isti sustav predstavlja kao tijek za analitičara, pravila za vlasnika poslovanja, matricu dopuštenja za sigurnost, ERD za inženjera i ocjenu spremnosti za čelnika.</li>
<li><strong>Odgovori nasuprot upravljanju.</strong> Mehanizmi konteksta pomažu vam odgovoriti na pitanje ili provesti promjenu. Nacrt dodaje korake oko promjene: utjecaj prikazan prije izvršenja, plan izgradnje odobren prije pokretanja agenata i prag spremnosti za produkciju s dokazima koji se mogu izvesti prije izdanja.</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">Stupci Sourcegraph i DeepWiki sažimaju gore navedene stranice dobavljača [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>], provjerene 19. listopada 2026. „Ne” znači da te stranice ne opisuju takvu mogućnost.</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Dimenzija</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever živi nacrt</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Polazište</td>
<td class="px-6 py-4 border border-gray-200">Postojeći kod, u razmjerima poduzeća</td>
<td class="px-6 py-4 border border-gray-200">Postojeći repozitorij</td>
<td class="px-6 py-4 border border-gray-200">Poslovna namjera ili postojeći kod</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Glavni izlaz</td>
<td class="px-6 py-4 border border-gray-200">Rezultati pretraživanja, graf koda, izmjene velikih razmjera</td>
<td class="px-6 py-4 border border-gray-200">Generirani wiki, dijagrami, pitanja i odgovori povezani s izvorom</td>
<td class="px-6 py-4 border border-gray-200">13 povezanih artefakata: zahtjevi, tijekovi, pravila, uloge, podaci, arhitektura, UI, planovi, spremnost</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Izvor istine</td>
<td class="px-6 py-4 border border-gray-200">Kod</td>
<td class="px-6 py-4 border border-gray-200">Kod</td>
<td class="px-6 py-4 border border-gray-200">Odobrena namjera, usklađena s kodom</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Poslovna pravila</td>
<td class="px-6 py-4 border border-gray-200">Pronalaze se u kodu ako ih tražite</td>
<td class="px-6 py-4 border border-gray-200">Objašnjena ako su prisutna u kodu</td>
<td class="px-6 py-4 border border-gray-200">Prvorazredna, odobrena, s ozbiljnošću i ponašanjem pri kršenju</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Glavni korisnici</td>
<td class="px-6 py-4 border border-gray-200">Programeri, platformski timovi</td>
<td class="px-6 py-4 border border-gray-200">Programeri</td>
<td class="px-6 py-4 border border-gray-200">Svaka isporučna uloga</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Poslužuje agente putem MCP-a</td>
<td class="px-6 py-4 border border-gray-200">Da</td>
<td class="px-6 py-4 border border-gray-200">Da</td>
<td class="px-6 py-4 border border-gray-200">Da</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Odobrenje i utjecaj prije promjene</td>
<td class="px-6 py-4 border border-gray-200">Ne</td>
<td class="px-6 py-4 border border-gray-200">Ne</td>
<td class="px-6 py-4 border border-gray-200">Da</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Prag spremnosti za izdanje</td>
<td class="px-6 py-4 border border-gray-200">Ne</td>
<td class="px-6 py-4 border border-gray-200">Ne</td>
<td class="px-6 py-4 border border-gray-200">39 provjera, 9 stupova, ocjena od A do E</td>
</tr>
</tbody>
</table>
</div>

<p>Poslužiti kontekst agentima putem MCP-a danas je uobičajeno i nacrt to ne prikazuje kao jedinstveno. Ono što dodaje jest da je kontekst koji agent prima onaj koji je poslovanje odobrilo.</p>

<p class="mt-4">Ti se alati i međusobno nadopunjuju. Poduzeće može koristiti Sourcegraph za pretraživanje velike baze koda, DeepWiki za snalaženje u open-source ovisnosti, a živi nacrt kao upravljanu specifikaciju za proizvode koje gradi i mijenja. Pretraživanje kaže što je tamo. Nacrt kaže što bi trebalo biti tamo i provjerava razliku prije isporuke.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kako izgleda kroz cijeli životni ciklus</h2>
<p>Nacrt nije isporuka faze dizajna koja završi u ladici. Većina artefakata nastavlja raditi kroz izgradnju, testiranje i promjene.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Trenutak</th>
<th class="px-6 py-3 border border-gray-200">Bez živog nacrta</th>
<th class="px-6 py-3 border border-gray-200">S Think4Everovim artefaktima</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Pokretanje</td>
<td class="px-6 py-4 border border-gray-200">Zahtjevi u slajdovima i tiketima, koje svaki tim tumači drukčije</td>
<td class="px-6 py-4 border border-gray-200">Odobreni ciljevi, uloge, epici i priče iz kojih se izvodi svaki kasniji artefakt</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Pregled dizajna</td>
<td class="px-6 py-4 border border-gray-200">Dijagram nacrtan jednom, zastario do sljedećeg sprinta</td>
<td class="px-6 py-4 border border-gray-200">Koncept, tijekovi, podaci i zasloni generirani zajedno i održavani povezanima</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Sesija s agentom</td>
<td class="px-6 py-4 border border-gray-200">Prvi dio svake sesije potroši se na ponovno opisivanje podatkovnog modela i pravila</td>
<td class="px-6 py-4 border border-gray-200">Agent putem MCP-a dohvaća shemu, pravila i zaslone i gradi prema njima</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Testiranje</td>
<td class="px-6 py-4 border border-gray-200">Testni slučajevi rekonstruirani iz napisanog koda</td>
<td class="px-6 py-4 border border-gray-200">Testni slučajevi preuzeti iz odobrenih tijekova i putanja kršenja pravila</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Izdanje</td>
<td class="px-6 py-4 border border-gray-200">Odluka go/no-go na temelju dojma</td>
<td class="px-6 py-4 border border-gray-200">Ocjena spremnosti, razred i rangirani nalazi, a ispravke preuzimaju agenti</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Promjene i uvođenje</td>
<td class="px-6 py-4 border border-gray-200">Čitaj kod, pitaj tko je ostao</td>
<td class="px-6 py-4 border border-gray-200">Čitaj sažetke i tijekove, provjeri utjecaj u nacrtu, ponovno skeniraj da ostanete u koraku</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Dva primjera iz vodiča za dizajnerske artefakte to čine konkretnim:</p>

<div class="space-y-4">
<p><strong>Vraćanje nacrta iz koda.</strong> Javni OpenAPI Petstore, Spring Boot API bez dizajnerskog dokumenta, uvezen je s GitHuba (26 datoteka). Think4Ever je vratio 10 zaslona, 10 poslovnih tijekova, 11 poslovnih pravila, 6 podatkovnih objekata, 4 uloge i 4 modula. Pravila poput „Token sesije istječe sat vremena nakon izdavanja” izašla su jednostavnim jezikom, spremna da ih vlasnik poslovanja potvrdi ili ispravi. Izvorni repozitorij nije mijenjan.</p>

<p><strong>Prag izdanja temeljen na dokazima.</strong> Natter, React aplikacija za razmjenu poruka izgrađena u Lovableu, izgledala je gotovo. Pregled spremnosti pročitao je 86 datoteka za manje od šest minuta i ocijenio je s 57, razred D. Glavni nalaz bio je nedostatak autorizacije na poslužitelju: identitet je dolazio od klijenta, pa je svaki korisnik mogao glumiti bilo koga. Nalaz je otišao agentu putem Fix findings, a ne u produkciju.</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Izvješće o spremnosti za produkciju za Natter: 86 datoteka, ocjena 57, razred D" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Izvješće o spremnosti za produkciju za Natter: 86 datoteka, ocjena 57, razred D.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Početak rada</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>Odaberite ulaznu točku.</strong> Za novi proizvod krenite od namjere, a za postojeći usmjerite <em>Analyze existing code</em> na repozitorij i granu.</li>
<li><strong>Pregledajte i odobrite.</strong> Prođite zahtjeve, tijekove i pravila s ljudima koji za njih odgovaraju. Pročitajte pravila naglas s vlasnikom poslovanja; to su odluke koje se najčešće ostavljaju implicitnima.</li>
<li><strong>Povežite svog agenta.</strong> Jednom dodajte Think MCP u Claude Code, Cursor ili Codex i zatražite od agenta da dohvati koncept, shemu i pravila prije pisanja koda.</li>
<li><strong>Zaštitite izdanje pragom.</strong> Pokrenite Production Hardening, vratite neuspjele provjere svom agentu i ponovno izgradite dokumente zahtjeva kako bi specifikacije odgovarale onome što se isporučuje.</li>
</ol>

<p class="mt-6">Cjeloviti vodič sa snimkama zaslona za svaku fazu i ulogu nalazi se u <a href="/hr/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">vodiču za dizajnerske artefakte</a>.</p>

<p class="mt-4 font-semibold text-gray-800">AI agenti pišu kod. Živi nacrt održava ga koherentnim i upravljanim.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Izvori</h2>
<p class="text-xs text-gray-400 mb-4">Stranice dobavljača provjerene su 19. listopada 2026.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic, „<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Connect Claude Code to tools via MCP</a>” &mdash; <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor), „<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>” &mdash; <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic, „<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How Claude remembers your project (CLAUDE.md and auto memory)</a>” &mdash; <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor), „<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rules</a>” &mdash; <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph, „<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pricing (Enterprise plan)</a>” &mdash; <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph, „<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>” &mdash; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph, „<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>” &mdash; <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph, „<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>” &mdash; <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition, „<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (announcement, May 2025)</a>” &mdash; <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Devin Docs, „<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>” &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Devin Docs, „<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>” &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever, „<a href="/hr/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">Putting the blueprint to work (design artifacts guide)</a>” &mdash; <a href="/hr/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>
