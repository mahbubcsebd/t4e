---
title: "Stavljanje nacrta u rad"
description: "Kako koristiti artefakte dizajna koje generira Think4Ever, po fazi SDLC-a i ulozi: zahtjevi, tijekovi, pravila, podaci, arhitektura, UI dizajni i izvješća o spremnosti."
seoDescription: 'Kako koristiti artefakte dizajna koje generira Think4Ever, po fazi SDLC-a i ulozi: zahtjevi, tijekovi, pravila, podaci, arhitektura, UI i izvješća o spremnosti.'
category: "Dizajn i izrada"
readTime: "8 min čitanja"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pregled</h2>
<p>Svaki Think4Ever projekt proizvodi živi nacrt: zahtjeve, tijekove, pravila, podatke, arhitekturu i zaslone, sve povezano i sve provjerljivo. <strong>Ovaj vodič govori o tome što radite s tim artefaktima kad ih imate</strong>: koji su važni u kojoj fazi isporuke, tko bi koji trebao otvoriti i koliko to timu štedi.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Put isporuke:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Poslovna namjera</span>
<span class="text-gray-400">ili</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Postojeći kod</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Živi nacrt</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Izgradnja s bilo kojim agentom</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Provjera i jačanje</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Sigurne promjene</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">AI je kod učinio jeftinim. Nacrt ga održava ispravnim.</h2>

<p>Agenti za kodiranje rade s onim što je u njihovoj sesiji. Svaka osoba vidi svoj dio sustava. Think4Everovi artefakti dizajna zajednički su zapis iz kojeg čitaju i jedni i drugi, pa je odluka donesena na pregledu zahtjeva ista ona prema kojoj agent gradi tri tjedna poslije.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Jasnoća</h3>
<p class="text-sm text-gray-600">Svi vide isti sustav, u prikazu koji odgovara njihovoj ulozi: tijek za analitičara, ERD za inženjera, ocjenu spremnosti za rukovoditelja.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Koherentnost</h3>
<p class="text-sm text-gray-600">Svaki agent i svaki programer gradi prema istoj pregledanoj specifikaciji, koja se preko MCP-a povlači u Claude Code, Cursor, Codex ili Think4Everove vlastite agente.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Kontrola</h3>
<p class="text-sm text-gray-600">Promjene se najprije provjeravaju prema odobrenim pravilima i tijekovima, pa se sukob pokaže na pregledu, a ne u produkciji.</p>
</div>
</div>

<p class="mt-4">Isti artefakti nastaju bez obzira na to počinjete li od jedne rečenice poslovne namjere (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) ili od repozitorija (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>). Zato su korisni kroz cijeli životni ciklus: nove izgradnje i naslijeđeni sustavi na kraju su opisani na isti način.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Što je u nacrtu i na koje pitanje svaki odgovara</h2>

<p>Trinaest artefakata u pet obitelji. Svaka kartica navodi pitanje koje rješava, kako je koristiti i kome najviše koristi.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Namjera <span class="text-sm font-normal text-gray-500 ml-2">Što gradimo i za koga?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Zahtjevi</h4>
<span class="text-xs text-gray-500">kartica &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Jesmo li se dogovorili o cilju prije nego što je itko napisao kod?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sadrži</strong> Ciljeve, korisničke uloge, epike, značajke i korisničke priče, koje ThinkBrain generira iz vašeg cilja i odgovora, a vi ih zatim odobravate.</div>
<div><strong class="text-gray-900 block font-semibold">Koristite ga za</strong> Odznačavanje opsega koji ne želite, zaključavanje MVP-a i davanje svakom kasnijem artefaktu jednog izvora iz kojeg je izveden.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Publika:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Poslovni menadžer</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Rukovoditelj</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Karta koncepta</h4>
<span class="text-xs text-gray-500">kartica &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Koji su veliki dijelovi i kako se povezuju?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sadrži</strong> Blokove koncepta za svaki zaslon i gradivni element, grupirane po modulima, svaki s sažetkom na običnom jeziku, poljima, radnjama, vezama i fazom plana.</div>
<div><strong class="text-gray-900 block font-semibold">Koristite ga za</strong> Provjeru je li dizajn funkcionalno potpun, preslikavanje ovisnosti i uvođenje nekoga bez čitanja koda.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Publika:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arhitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Programer</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Poslovni menadžer</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Funkcionalna arhitektura</h4>
<span class="text-xs text-gray-500">kartica &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Što ta aplikacija zapravo radi, od početka do kraja?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sadrži</strong> Sve zaslone i tijekove preslikane od početka do kraja kao jedan koncept aplikacije.</div>
<div><strong class="text-gray-900 block font-semibold">Koristite ga za</strong> Vođenje dionika kroz cijeli proizvod u jednom prikazu ili razumijevanje naslijeđene aplikacije bez otvaranja koda.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Publika:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Poslovni menadžer</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arhitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partner</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Ponašanje <span class="text-sm font-normal text-gray-500 ml-2">Kako bi trebalo raditi i što uvijek mora vrijediti?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Poslovni tijekovi</h4>
<span class="text-xs text-gray-500">kartica &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Što se događa, korak po korak, kad korisnik to učini?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sadrži</strong> Svaki proces od okidača do ishoda: aktere, numerirane korake, odluke, putove uspjeha i neuspjeha te dotaknute podatke.</div>
<div><strong class="text-gray-900 block font-semibold">Koristite ga za</strong> Pronalaženje UX praznina prije izgradnje i izvođenje testnih scenarija izravno iz putova uspjeha i neuspjeha.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Publika:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Poslovni menadžer</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Programer</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Poslovna pravila</h4>
<span class="text-xs text-gray-500">kartica &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Koja logika upravlja poslovanjem, neovisno o kodu?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sadrži</strong> Obični jezik i kratki izraz, vrstu pravila, ozbiljnost, fazu plana, povezane objekte/tijekove i ponašanje pri kršenju.</div>
<div><strong class="text-gray-900 block font-semibold">Koristite ga za</strong> Pregled s vlasnikom poslovanja, hvatanje logike koju nitko nije zapisao i provjeru predloženih promjena prema odobrenoj namjeri.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Publika:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Poslovni menadžer</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sigurnost</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Programer</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Uloge i dozvole</h4>
<span class="text-xs text-gray-500">kartica &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Tko što može vidjeti i raditi?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sadrži</strong> Vrste korisnika i dopuštene radnje, koji čine popis kontrole pristupa za front-end i API-je.</div>
<div><strong class="text-gray-900 block font-semibold">Koristite ga za</strong> Dogovor o pristupu prije nego što kod postoji, a zatim testiranje i reviziju prema njemu.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Publika:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Sigurnost</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arhitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Struktura <span class="text-sm font-normal text-gray-500 ml-2">Od čega se sastoji i kamo idu podaci?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Podatkovni objekti</h4>
<span class="text-xs text-gray-500">kartica &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Koje su imenice ovog sustava?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sadrži</strong> Entitete s poljima, tipovima i ključevima te odnose (npr. ljubimac pripada kategoriji; narudžbe po ljubimcu).</div>
<div><strong class="text-gray-900 block font-semibold">Koristite ga za</strong> Davanje stvarne sheme svakom agentu kako je nijedan ne bi izmislio.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Publika:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Programer</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arhitekt</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Karte integracija i API-ji</h4>
<span class="text-xs text-gray-500">kartica &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;S čime razgovaramo izvan sustava?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sadrži</strong> Vanjske sustave (plaćanja, AI modeli, identitet), točke razmjene podataka, API krajnje točke, događaje životnog ciklusa i konfiguraciju.</div>
<div><strong class="text-gray-900 block font-semibold">Koristite ga za</strong> Rano uočavanje rizika trećih strana i promjena ugovora te planiranje okruženja.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Publika:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arhitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sigurnost</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Programer</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Tehnička arhitektura i dijagrami</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Kako je izgrađeno i kako se podaci kreću?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sadrži</strong> Komponente po slojevima povezane s izvornim datotekama te dijagrame (ERD, DFD, sigurnost, infrastruktura, sekvenca, stog).</div>
<div><strong class="text-gray-900 block font-semibold">Koristite ga za</strong> Pregled projektnih odluka, informiranje revizora i trajno usklađivanje dijagrama s kodom.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Publika:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arhitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sigurnost</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Rukovoditelj</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Iskustvo <span class="text-sm font-normal text-gray-500 ml-2">Što će ljudi vidjeti?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">UI dizajni</h4>
<span class="text-xs text-gray-500">kartica &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Je li ovo proizvod koji smo odobrili, prije nego što platimo izgradnju?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sadrži</strong> Jedan zaslon po bloku koncepta, interaktivni pregled svih zaslona, prikaze za računalo/tablet/mobitel i izmjene upiranjem i pitanjem.</div>
<div><strong class="text-gray-900 block font-semibold">Koristite ga za</strong> Rano dobivanje odobrenja izgleda i tijeka; agenti za kodiranje grade zaslon po zaslon prema planiranom UI-ju.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Publika:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Poslovni menadžer</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Programer</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Rukovoditelj</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Isporuka i osiguranje <span class="text-sm font-normal text-gray-500 ml-2">Što isporučujemo, kojim redoslijedom i je li spremno?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Dokumenti zahtjeva</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Što šaljem dioniku koji se neće prijavljivati?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sadrži</strong> Sažetak koncepta, funkcionalnu specifikaciju, tehničku specifikaciju i dizajn baze podataka, ponovno generirane iz živog nacrta.</div>
<div><strong class="text-gray-900 block font-semibold">Koristite ga za</strong> Predavanje formalnih specifikacija sponzorima, klijentima i revizorima koje odgovaraju onome što je stvarno izgrađeno.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Publika:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Rukovoditelj</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partner</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Poslovni menadžer</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Faze plana i plan izgradnje</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Što gradimo prvo i tko to gradi?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sadrži</strong> Faze izvedene iz dizajna i plan koji se može pregledati, gdje svaki korak imenuje stranice, API-je, agenta i ciljni zaslon.</div>
<div><strong class="text-gray-900 block font-semibold">Koristite ga za</strong> Izdavanje u dijelovima, odobravanje plana prije nego što se išta pokrene i praćenje napretka korak po korak.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Publika:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Poslovni menadžer</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arhitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Rukovoditelj</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Izvješće o spremnosti za produkciju</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Je li ovo sigurno staviti pred prave korisnike?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sadrži</strong> 39 provjera kroz 9 stupova s nalazima, ocjenom spremnosti i razredom A&ndash;E, s predajom Fix findings preko MCP-a.</div>
<div><strong class="text-gray-900 block font-semibold">Koristite ga za</strong> Odobravanje izdanja, određivanje prioriteta ispravaka prema ozbiljnosti i čuvanje dokaza o tome što je revidirano.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Publika:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Sigurnost</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Rukovoditelj</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arhitekt</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Koji artefakt se isplati u kojoj fazi</h2>

<p>Nacrt nije isporuka faze dizajna koja se odlaže u ladicu. Većina artefakata nastavlja raditi kroz izgradnju, testiranje i promjene.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Legenda:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Primarno:</strong> artefakt ovdje pokreće odluke
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Podržavajuće:</strong> konzultira se ili se provjerava prema njemu
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Artefakt</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Otkrivanje i definiranje</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Dizajn</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Izgradnja</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Testiranje i provjera</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Izdanje i jačanje</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Rad i promjene</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Zahtjevi</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Karta koncepta</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Funkcionalna arhitektura</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Poslovni tijekovi</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Poslovna pravila</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Uloge i dozvole</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Podatkovni objekti</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Karte integracija i API-ji</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Tehnička arhitektura i dijagrami</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">UI dizajni</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Dokumenti zahtjeva</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Plan i plan izgradnje</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Izvješće o spremnosti za produkciju</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Podržavajuće"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primarno"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Šest trenutaka u kojima se nacrt isplati</h2>

<p>Za svaku fazu: trenutak u kojem se nalazite, artefakti koje treba otvoriti, što s njima raditi i što tim dobiva zauzvrat. Zasloni su iz stvarnih Think4Ever projekata; kliknite bilo koji da ga povećate.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Faza 1 &middot; Otkrivanje i definiranje</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Pretvorite poslovni cilj u opseg koji svi potpisuju</h3>
<p class="text-sm italic text-gray-600 mb-4">Imate ideju, brief ili Jira backlog i prostoriju ljudi od kojih svaki zamišlja nešto drugo.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Napišite cilj kao ishod.</strong> &bdquo;Kupci mogu zatražiti povrat novca, menadžeri pregledavaju iznimke, svaka odluka ostaje vidljiva kupcu.&rdquo; Priložite specifikacije ili uvezite iz Jire ako ih imate.</li>
<li><strong>Odgovorite na ThinkBrainova pitanja</strong> u Requirements Analysis. Koristite <em>Let AI decide</em> gdje niste sigurni i kasnije pregledajte njegov izbor.</li>
<li><strong>Pregledajte generirane zahtjeve</strong> zajedno: ciljeve, uloge, epike, korisničke priče. Odznačite što je izvan opsega, zatim Approve &amp; Build.</li>
<li><strong>Pročitajte poslovna pravila naglas</strong> s vlasnikom poslovanja. To su odluke koje se najčešće ostave implicitnima.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Što dobivate</span>
Odobrenu definiciju proizvoda na običnom jeziku iz koje su izvedeni svi kasniji artefakti i svaki agent. Neslaganja izlaze na vidjelo na pregledu, a ne na demonstraciji sprinta.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Zaslon za dizajn aplikacije koji pita što aplikacija treba postići, s poljem za poslovni cilj i gotovim dizajnima rješenja" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Počnite od ishoda.</strong> Polje za cilj, plus 299 gotovih dizajna rješenja za početak.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Pregled zahtjeva s popisom generiranih korisničkih priča s potvrdnim okvirima i gumbom Approve and Build" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Odobrite prije nego što se išta izgradi.</strong> Uloge, epici i korisničke priče, svaki se može označiti.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Faza 2 &middot; Dizajn</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Vidite cijeli sustav prije nego što platite izgradnju</h3>
<p class="text-sm italic text-gray-600 mb-4">Zahtjevi su odobreni. Sada je pitanje je li dizajn potpun, dosljedan i izvediv.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Otvorite sažetak Concept Ready.</strong> Broji što je stvoreno: blokove koncepta, podatkovne objekte, tijekove, pravila, integracije i uloge.</li>
<li><strong>Prođite poslovne tijekove</strong> za glavna putovanja. Provjerite ima li svaka odluka i put uspjeha i put neuspjeha te dira li svaki korak prave podatke.</li>
<li><strong>Generirajte UI zaslone</strong>, jedan po bloku koncepta, i kliknite Preview Designs da biste kroz proizvod prošli klikanjem kao kroz maketu.</li>
<li><strong>Pregledajte arhitekturu i podatkovne objekte</strong> s tehničkim voditeljem. Ispravite sve ovdje, razgovorom ili izravnom izmjenom, dok je to još jeftino.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Što dobivate</span>
Pogled od 360 stupnjeva na aplikaciju prije razvoja: poslovna namjera, tehnička specifikacija, izgled i dojam te operativni tijekovi, povezani tako da se promjena u jednom pokaže u ostalima.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Dijalog Concept Ready nad kartom koncepta s brojem blokova koncepta, podatkovnih objekata, tijekova, pravila, integracija i uloga" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> Za primjer planiranja mirovine, 75 stavki nacrta iz jednog odlomka namjere.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Platno poslovnih tijekova s koracima procesa i granama" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Poslovni tijekovi</strong> s odlukama i podacima po koraku.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="Kartica UI Designs s mrežom generiranih zaslona" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>UI dizajni,</strong> jedan zaslon po bloku koncepta.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Faza 3 &middot; Izgradnja</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Dajte svakom agentu za kodiranje istu pregledanu specifikaciju</h3>
<p class="text-sm italic text-gray-600 mb-4">Kod će se pisati, možda od više ljudi i više agenata istodobno.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Odaberite tko gradi.</strong> Think4Ever agenti na platformi ili Claude Code, Cursor, Codex i drugi MCP alati u okviru vaše vlastite pretplate. Nacrt je strojno čitljiva specifikacija u oba slučaja.</li>
<li><strong>Jednom povežite svoj agent</strong> preko MCP &amp; Tools. Zatim čita koncepte, tijekove, pravila, podatkovne objekte i zaslone umjesto da ih pogađa.</li>
<li><strong>Planirajte po fazama plana.</strong> Označite samo faze koje se sada grade, kliknite Draft plan i pregledajte stranice, API-je, podatke, agenta i ciljni zaslon svakog koraka prije Confirm and run.</li>
<li><strong>Gradite zaslon po zaslon</strong> prema planiranom UI-ju. Timovi koji preskoče UI dizajn puštaju alat za kodiranje da izmišlja zaslone, i to se vidi.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Što dobivate</span>
Agenti implementiraju specificiran sustav umjesto da ga generiraju. U jednoj sesiji Claude Codea agent je iz Think4Evera povukao ERD s 23 entiteta i imenovana pravila te kodirao prema njima, bez ponovnog objašnjavanja.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Dijalog Review plan s popisom koraka izgradnje sa stranicama, API-jima i agentima" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Pregledajte plan.</strong> Svaki korak imenuje što gradi i koji agent to radi. Ništa se ne pokreće dok ne potvrdite.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Dijalog How do you want to build it s Claude Codeom, Cursorom, Codexom i Think4Ever agentima" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Vaš agent, naš nacrt.</strong> Vanjski alati ne troše Think4Ever kredite.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Think MCP poslužitelj povezuje se s Claude Codeom, Codexom, Cursorom, VS Codeom, Gemini CLI-jem i Devinom" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> poslužuje nacrt bilo kojem MCP klijentu.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Faza 4 &middot; Testiranje i provjera</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Testirajte prema onome što je odobreno, a ne prema onome što je kodirano</h3>
<p class="text-sm italic text-gray-600 mb-4">Aplikacija radi. Aplikacija koja radi ishod je izgradnje, a ne dokaz da je svaki zahtjev ispunjen.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Pretvorite tijekove u testne scenarije.</strong> Okidač, akteri, koraci i putovi neuspjeha svakog tijeka gotov su testni obris.</li>
<li><strong>Testirajte put kršenja svakog pravila.</strong> Pravila navode točno što se treba dogoditi kad se prekrše (odbijanje s 400, ponovna autentifikacija, preformatiranje), pa je očekivani rezultat već napisan.</li>
<li><strong>Provjerite pristup prema Roles &amp; permissions,</strong> jednu ulogu po jednu.</li>
<li><strong>Usporedite izgrađene zaslone s UI dizajnima</strong> i neusklađenosti prijavite kao zadatke s priloženim kontekstom nacrta.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Što dobivate</span>
Sljediva linija od odobrenog pravila do rezultata testa. Primjer sa same stranice Think4Ever: rok za povrat novca odobren na 24 sata, a implementiran na 48, označen je prije izdanja, a ne nakon prigovora kupca.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Popis poslovnih pravila s vrstom pravila, ozbiljnošću, fazom, izrazom, povezanim objektima i tijekovima te ponašanjem pri kršenju" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Poslovna pravila, Petstore.</strong> &bdquo;Korisničko ime je jedinstveni poslovni ključ&rdquo;: izraz <code>!exists(user, user.username)</code>, povezan s registracijom i profilom, odbija se s 400 pri kršenju.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Panel s detaljima poslovnog tijeka s okidačem, akterima i numeriranim koracima" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Detalji tijeka.</strong> Pet Search &amp; Discovery: validiraj status, upit, vrati popis ili 400. To je testni slučaj.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Faza 5 &middot; Izdanje i jačanje</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Odlučite go ili no-go na temelju dokaza</h3>
<p class="text-sm italic text-gray-600 mb-4">Netko mora odobriti. Danas je to često odluka iz osjećaja o kodu koji nitko nije u potpunosti pregledao.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Pokrenite Production Hardening.</strong> Po jedan agent recenzent za svaki stup čita koncept, stablo datoteka i kod, a zatim ocjenjuje 39 provjera.</li>
<li><strong>Najprije pročitajte sažetak.</strong> Običnim jezikom imenuje najhitniji ispravak, ispred kontrolnog popisa.</li>
<li><strong>Kliknite Fix findings</strong> da biste neuspjele provjere predali Think4Ever agentima ili vlastitom agentu preko MCP-a, a zatim ponovno pokrenite.</li>
<li><strong>Ponovno izgradite dokumente zahtjeva</strong> kako bi specifikacije koje predajete sponzoru, klijentu ili revizoru odgovarale izdanju.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Što dobivate</span>
Ocjena spremnosti, razred i popis nalaza koje možete izvesti i sačuvati, umjesto uvjeravanja na sastanku.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Izvješće o spremnosti za produkciju za Natter s ocjenom 57, razredom D, 2 neuspjele, 15 upozorenja, 5 prošlih i sigurnosnim kontrolnim popisom" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Izvješće o spremnosti za Natter.</strong> 86 pregledanih datoteka za manje od šest minuta: ocjena 57, razred D. Glavni nalaz, SEC-03, jest nedostajuća autorizacija na strani poslužitelja: bilo koji povezani korisnik mogao bi se lažno predstaviti kao bilo tko.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Stranica Requirements Documents s karticama Concept Summary, Functional Specification, Technical Specification i Database Design" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Dokumenti zahtjeva,</strong> svaki s Open i Rebuild, ponovno generirani iz trenutnog nacrta.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Faza 6 &middot; Rad i promjene</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Mijenjajte postojeći sustav bez da ga pokvarite</h3>
<p class="text-sm italic text-gray-600 mb-4">Aplikacija je živa ili naslijeđena, a ljudi koji su je napisali možda više nisu tu. Svaka promjena je rizik.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Preslikajte kod.</strong> Odaberite Analyze existing code, uputite na repozitorij i granu. Izvorni repozitorij se ne mijenja.</li>
<li><strong>Uvedite nove ljude sažecima.</strong> Novi članovi tima najprije čitaju sažetke zaslona i poslovne tijekove, a zatim arhitekturu. To je mnogo brže od čitanja koda.</li>
<li><strong>Planirajte promjenu u nacrtu.</strong> Uredite blok, njegove stavke, veze ili fazu, a zatim provjerite koje tijekove, pravila i objekte dira.</li>
<li><strong>Ponovno skenirajte nakon vanjskih promjena.</strong> Ako se kod promijenio izvan Think4Evera, novo skeniranje vraća nacrt u korak.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Što dobivate</span>
Dokumentacija vraćena za sustave koji je nisu imali, brže uvođenje i promjene provjerene na utjecaj prije nego što stignu.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="Zaslon OpenAPI Petstore i blokovska arhitektura grupirana u module s putovanjem kupca" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore, preslikan iz koda.</strong> Četiri modula i putovanje kupca: autorizacija, pregledavanje, pregled ljubimca, naručivanje i upravljanje narudžbom.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Tehnička arhitektura aplikacije s komponentama grupiranima po slojevima" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Tehnička arhitektura</strong> po slojevima, svaki blok povezan sa svojim datotekama.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Dijalog Edit Block s fazom, stavkama i vezama" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Uredite blok</strong>: fazu, stavke i veze.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Isti nacrt, drukčiji prvi klik</h2>

<p>Persone prate nacrt Value and Differentiation projekta. Svaka ploča kaže što osoba zapravo pita, koje artefakte otvoriti prve, kratku rutinu i što poslije može tvrditi.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Poslovni lider &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Dobivamo li kontrolu i povrat onoga što trošimo na AI razvoj?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Otvorite prvo:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Izvješće o spremnosti za produkciju</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Dokumenti zahtjeva</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Faze plana</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Provjerite ocjenu spremnosti i razred na svakom kandidatu za izdanje.</li>
<li>Pročitajte Concept Summary za programe koje sponzorirate.</li>
<li>Tražite faze plana prije proračuna, a ne poslije.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Ishod:</strong> Jedan upravljani zapis kroz timove, dobavljače i agente; znanje koje ostaje u tvrtki; dokazi spremni kad ih zatraže revizori ili kupci.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Skalirajte AI razvoj bez gubitka kontrole nad onim što se gradi.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Poslovni menadžer &middot; Vlasnik proizvoda, BA, voditelj isporuke</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Hoće li ono što se isporuči odgovarati onome što smo odobrili?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Otvorite prvo:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Zahtjevi</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Poslovni tijekovi</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Poslovna pravila</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI dizajni</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Odobrite zahtjeve i odznačite ono što je izvan opsega.</li>
<li>Prođite glavne tijekove i kliknite kroz UI pregled s dionicima.</li>
<li>Pregledajte ozbiljnost i ponašanje pri kršenju svakog pravila, a zatim odobrite plan izgradnje po fazama.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Ishod:</strong> Ono što se isporuči odgovara onome što je odobreno, s manje kasnih iznenađenja i sljedivom linijom od pravila do koda.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Odobrite namjeru. Znajte da je izgrađena.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Arhitekt &middot; Tehnički voditelj</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Kako zadržati dizajn netaknutim kad kod piše deset agenata?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Otvorite prvo:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Tehnička arhitektura</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Podatkovni objekti</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Karte integracija</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Karta koncepta</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Pregledajte arhitekturu po slojevima i ERD prije početka izgradnje.</li>
<li>Povežite agente tima preko MCP-a da čitaju iste ugovore.</li>
<li>Provjerite utjecaj u nacrtu prije odobravanja promjene; pokrenite jačanje prije svakog izdanja.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Ishod:</strong> Arhitektura koja se provodi, a ne samo dokumentira, te sigurno refaktoriranje i modernizacija naslijeđenih sustava.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Vaša arhitektura, provedena kroz svakog agenta.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Programer</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Zašto svakom agentu iznova objašnjavam ovaj proizvod?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Otvorite prvo:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Karta koncepta i sažeci</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Podatkovni objekti</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Poslovna pravila</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI dizajni</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Jednom povežite Claude Code, Cursor ili Codex s projektom.</li>
<li>Zamolite agenta da povuče koncept, shemu i pravila prije pisanja koda.</li>
<li>Na naslijeđenom repozitoriju najprije pročitajte sažetke blokova i tijekove.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Ishod:</strong> Manje ponovnog zadavanja uputa i prerade, agenti koji prestaju izmišljati sheme i uvođenje u nepoznati kod bez čitanja redak po redak.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Prestanite svakom agentu iznova objašnjavati svoj proizvod.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Sigurnost &middot; Rizici i usklađenost</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Što je ovo trebalo raditi i mogu li dokazati da to radi?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Otvorite prvo:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Poslovni tijekovi</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Poslovna pravila</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Uloge i dozvole</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Izvješće o spremnosti</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Izvedite testne slučajeve iz putova neuspjeha tijekova i kršenja pravila.</li>
<li>Testirajte pristup jednu ulogu po jednu prema matrici dozvola.</li>
<li>Koristite DFD-ove, sigurnosne dijagrame i izvješće o jačanju kao dokaz za pregled.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Ishod:</strong> Dokumentacija, tokovi podataka i povezana pravila za kod koji nisu napisali te nalazi rangirani po ozbiljnosti.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Pregledajte sustav, a ne samo razliku u kodu.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Konzultantski i isporučni partner</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Kako isporučiti upravljan rezultat i čisto ga predati?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Otvorite prvo:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Funkcionalna arhitektura</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Dokumenti zahtjeva</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Plan izgradnje</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Preslikajte klijentov postojeći sustav u prvom tjednu.</li>
<li>Dogovorite opseg i faze na nacrtu, a ne na slajdovima.</li>
<li>Predajte nacrt i ponovno izgrađene specifikacije zajedno s kodom.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Ishod:</strong> Ponovljiva metoda isporuke koju mogu prodavati kao ishod, uz čisto prenesena znanja klijentu.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Razumjeti, kodirati, graditi, upravljati.&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tri projekta, od početka do kraja</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Iz namjere</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">AI planer mirovine</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Jedan odlomak: aplikacija za osobno planiranje mirovine koja savjetuje kao profesionalni investicijski bankar. Nakon potpunog otkrivanja i jednog odobrenja ThinkBrain je izradio nacrt u nastavku.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">blokova</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">podatkovnih objekata</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">tijekova</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">pravila</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">integracija</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">uloga</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 zaslona, od Login do Scenario Modeling i Admin Console kroz tri faze plana. Agenti su izvršili plan od 22 koraka do lansiranja.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">Iz postojećeg koda</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Javni Spring Boot API za ljubimce, narudžbe i korisnike, uvezen s GitHuba (26 datoteka). Nitko nije napisao projektni dokument; Think4Ever ga je vratio.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">zaslona</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">tijekova</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">pravila</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">objekata</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">uloga</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">modula</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Pravila poput &bdquo;Korisničko ime je jedinstveno&rdquo; i &bdquo;Token sesije istječe nakon 1 h&rdquo; vraćena izravno na običan jezik radi potvrde.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Production Hardening</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Aplikacija za poruke Natter</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">React front-end za poruke izrađen u Lovableu. Izgledao je gotovo. Pregled spremnosti rekao je drukčije.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">spremnost</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">razred</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">datoteka</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">neuspjelih</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">upozorenja</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">prošlih</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Identitet je u cijelosti dolazio od klijenta, pa se svatko mogao lažno predstaviti kao bilo tko. Predano izravno agentu preko Fix findings.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Karta strukture projekta koja se popunjava po domenama tijekom analize koda" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Karta strukture</strong> koja se popunjava po domenama dok se Petstore analizira.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Sažetak zaslona na običnom jeziku: gdje se uklapa i tko ga koristi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Sažetak bloka</strong>: što ovdje možete raditi, tko ga koristi, na što paziti.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Podatkovni objekti Pet, User, Order, Category i Tag s odnosima" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Podatkovni objekti</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Galerija Technical Diagrams s karticama dijagrama stoga, sigurnosti, infrastrukture, ERD-a, DFD-a i drugih" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Galerija <strong>tehničkih dijagrama</strong> (Dev mode).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Što se mijenja kad su artefakti dizajna živi</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Trenutak</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Bez živog nacrta</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>S Think4Everovim artefaktima</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Početak projekta</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Zahtjevi u slajdovima i zadacima, koje svaki tim tumači drukčije</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Odobreni ciljevi, uloge, epici i priče iz kojih su izvedeni svi kasniji artefakti</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Pregled dizajna</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Dijagram nacrtan jednom, zastario do sljedećeg sprinta</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Koncept, tijekovi, podaci i zasloni generirani zajedno i održavani povezanima</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Sesija agenta</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Prvi dio svake sesije potrošen na ponovno opisivanje modela podataka i pravila</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Agent preko MCP-a povlači shemu, pravila i zaslone i gradi prema njima</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Testiranje</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Testni slučajevi izvedeni unatrag iz napisanog koda</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Testni slučajevi preuzeti iz odobrenih tijekova i putova kršenja pravila</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Izdanje</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Go/no-go na temelju povjerenja</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Ocjena spremnosti, razred i rangirani nalazi, s ispravcima predanima agentima</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Promjene i uvođenje</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Čitati kod, pitati onoga tko je ostao</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Čitati sažetke i tijekove, provjeriti utjecaj u nacrtu, ponovno skenirati da ostanete u koraku</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Izvori i napomene</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Opisi artefakata:</strong> dokumentacija think4ever.com (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Create a New Project</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Designer introduction</a>), Think4Ever User Manual v1.1 te vodiči <a href="/hr/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Kako izgraditi aplikaciju iz namjere u Think4Everu</a>, <a href="/hr/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Kako pretvoriti postojeći kod u živi nacrt</a> i <a href="/hr/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Kako dizajnirati u Thinku, a kodirati u Claudeu</a>.</li>
<li><strong>Primjeri i brojke:</strong> Preuzeti iz tih vodiča, white papera o Production Hardeningu (Natter) i white papera <em>One Spec, Every Agent</em> (sesija Claude Codea). Primjer povrata novca od 24 naspram 48 sati dolazi sa stranice Kako radi na think4ever.com.</li>
<li><strong>Persone, ishodi i poruke:</strong> Dolaze iz nacrta Value and Differentiation projekta. Rutine persona i karta faza preporuke su napisane za ovaj vodič, a ne automatizirano ponašanje proizvoda.</li>
<li><strong>Snimke zaslona:</strong> Snimke tehničkih dijagrama i dokumenata zahtjeva potječu iz korisničkog priručnika i prikazuju ranije sučelje Dev moda.</li>
</ul>
</section>

</div>
