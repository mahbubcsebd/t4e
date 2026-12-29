---
title: 'Kako preseliti svoju Emergent aplikaciju na Think4Ever i izraditi izvješće Production Hardening'
seoTitle: 'Emergent aplikacija na Think4Ever: Production Hardening'
date: '2026-12-17'
description: "Prenesite aplikaciju izrađenu u Emergentu na Think4Ever. Povežite vlastitu MongoDB bazu podataka, objavite s HTTPS-om, a zatim provedite pregled Production Hardening prije dolaska pravih korisnika."
seoDescription: 'Prenesite Emergent aplikaciju na Think4Ever. Povežite vlastitu MongoDB bazu, objavite s HTTPS-om i provedite pregled Production Hardening prije korisnika.'
author: 'Sunil'
category: 'Migracija'
readTime: '6 min čitanja'
hideThumbnail: true
---

<section>
<p class="mt-4">Izvezite kod jednom, uvezite ga jednom i prepustite ga na provjeru devetorici agenata za pregled. Dobivate ocjenu spremnosti, ishod svake provjere i datoteke iza svakog nalaza.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="Sažetak spremnosti za produkciju iz primjera izvješća: ocjena 33, razred E, uz 14 neuspjelih, 20 upozorenja, 2 uspješne i 3 neprimjenjive provjere" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Prije nego što započnete</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Emergent projekt na plaćenom planu. Na besplatnom planu Emergent prikazuje datoteke, ali ih ne daje.</li>
<li>GitHub račun</li>
<li>Think4Ever račun. <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Registrirajte se na think4ever.com</a>. Besplatni plan, Think Free, nema naknadu za platformu i uključuje 500 kredita i jedan projekt, uz vaš vlastiti AI ključ.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Što se prenosi</h2>

<p class="mt-4">Samo vaš kod: web dio u Reactu i Python poslužitelj. Za izvješće ne morate postavljati MongoDB bazu podataka.</p>
<p class="mt-4">Zapisi, učitane datoteke, AI ključ Emergenta i Emergentova stranica za prijavu ostaju u Emergentu.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 1: Izvadite kod iz Emergenta</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>U Emergentu otvorite svoj projekt.</li>
<li>Pritisnite <strong>+</strong> dolje lijevo u okviru za poruke i odaberite <strong>Save to GitHub</strong>.</li>
<li>Dopustite Emergentu da koristi vaš GitHub račun, odaberite ili izradite repozitorij i pritisnite <strong>Save</strong>. Zapamtite granu (branch) ako se traži.</li>
<li>Otvorite repozitorij na GitHubu. Ako je <strong>public</strong>, kopirajte njegovu adresu. Ako je <strong>private</strong>, odaberite <strong>Code → Download ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Izbornik s plusom u Emergentovu okviru za poruke, s označenim Save to GitHub" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub je u izborniku + okvira za poruke.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 2: Unesite kod u Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>U Think4Everu izradite novi projekt. Na prvom zaslonu pronađite <strong>Production hardening</strong> i odaberite <strong>Harden a project</strong>.</li>
<li>Odaberite odakle dolazi kod:
<ul class="list-disc pl-6 mt-2 space-y-2">
<li><strong>Public GitHub URL</strong> za javni repozitorij. Zalijepite njegovu adresu i odaberite granu u koju ste spremili.</li>
<li><strong>Upload a ZIP</strong> za privatni repozitorij. Odaberite ZIP iz Koraka 1.</li>
</ul>
</li>
<li>Pritisnite <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Prvi zaslon Think4Evera s označenom karticom Production hardening" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Odaberite Production hardening, a ne Analyze existing code.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="Zaslon za unos baze koda za hardening, s označenim Upload a ZIP i Public GitHub URL" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Odaberite ZIP ili javnu GitHub adresu.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="Učitavanje projekta kao ZIP, s odabranom datotekom i označenim gumbom Import" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Sa ZIP-om: odaberite datoteku, zatim Import.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 3: Pustite da pregled traje</h2>

<p class="mt-4">Pregled počinje sam nakon uvoza. Think4Ever prvo mapira vašu aplikaciju: njezinu tehnologiju (React, Python i MongoDB), poslovne tokove, uloge, dozvole i podatkovne objekte.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="Poruka: Building your concept from your codebase, pregled production hardeninga počinje odmah nakon toga" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Zatim devet agenata za pregled prolazi kontrolni popis, po jedan za svako područje: Security, Configuration &amp; Environment, Reliability &amp; Error Handling, Data &amp; Database, Observability, Performance &amp; Scalability, Build, Deploy &amp; Operations, Testing &amp; Quality te Privacy &amp; Compliance.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="Pregled u tijeku na 44 posto, s označenim završenim područjima i rezultatima u kontrolnom popisu" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Provjere se pojavljuju kako svako područje završi. Možete zatvoriti prozor, a pregled se nastavlja.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Vrijednosti iz .env ostaju izvan pregleda.</strong> Agenti vide samo nazive varijabli. Cijeli repozitorij nikad se ne šalje modelu.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 4: Pročitajte svoje izvješće</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Počnite sa sažetkom na vrhu. Prikazuje vašu ocjenu i razred, broj provjera po statusu i najhitnije probleme.</li>
<li>Koristite filtre iznad kontrolnog popisa. Prvo otvorite <strong>Failed</strong>, zatim <strong>Warnings</strong>.</li>
<li>Otvorite provjeru da biste vidjeli nalaz, datoteke i retke iza njega te preporučeni popravak.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="Kontrolni popis izvješća s filtrima za neuspjele, upozorenja, uspješne i neprimjenjive provjere, s prikazom Security provjera" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Kontrolni popis iz primjera izvješća druge aplikacije, s filtrima na vrhu.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Što znači koji status</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Kod pokazuje da je provjera zadovoljena.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Djelomično zadovoljeno, s ozbiljnošću.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Nije zadovoljeno, s ozbiljnošću.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Ne odnosi se na vašu aplikaciju. Izostavlja se iz ocjene.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Što znači koji razred</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">Razred</th><th class="py-3 px-4 font-semibold text-gray-900">Ocjena</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90 i više</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75 do 89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60 do 74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40 do 59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">Ispod 40</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Kako se računa ocjena</h3>

<p class="mt-4">Uspješna provjera vrijedi jedan bod, upozorenje pola, a neuspjela nula. Ocjena je taj zbroj kao postotak svih ocijenjenih provjera.</p>

<p class="mt-4">Primjer izvješća ima 2 uspješne provjere, 20 upozorenja i 14 neuspjelih: (2 + 10) ÷ 36 = <strong>33</strong>. Ozbiljnost ne mijenja ocjenu. Koristite je da odlučite što popraviti prvo.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Na što obratiti pozornost u Emergent aplikaciji</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Pristup bazi podataka:</strong> nalaze o tome kako kod rukuje MongoDB veznim nizom ili lozinkom smatrajte hitnima.</li>
<li><strong>Prijava:</strong> ako vaša aplikacija koristi Emergentovu stranicu za prijavu, planirajte vlastitu. Security nalazi pokazuju jesu li stranice i podaci zaštićeni.</li>
<li><strong>Učitavanja i zakazani poslovi:</strong> Reliability i Data nalazi ovdje obično znače dodavanje pohrane datoteka ili premještanje posla drugamo.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 5: Popravite nalaze</h2>

<p class="mt-4">Popravite jedan nalaz gumbom <strong>Fix this check</strong> unutar otvorene provjere. Ili pritisnite <strong>Fix findings</strong> na dnu izvješća da pošaljete sve neuspjele provjere te upozorenja razine critical i high, do 12 odjednom.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="Otvorena provjera s nalazom, dokazima, preporukom i označenim gumbom Fix this check" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Otvorena provjera: nalaz, dokazi, preporuka i Fix this check.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="Traka na dnu izvješća s brojem nalaza spremnih za popravak i označenim gumbom Fix findings" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings šalje najvažnije zajedno.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Odaberite tko će popraviti</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Think4Ever Agents (DEV način)</th><th class="py-3 px-4 font-semibold text-gray-900">Vaš vlastiti alat za kodiranje preko MCP-a</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Što vi radite</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Pročitajte planirane izmjene, zatim pritisnite <strong>Confirm &amp; Apply</strong> ili <strong>Reject</strong>.</td>
<td class="py-3 px-4 text-gray-800 align-top">Kopirajte zahtjev za popravak u Claude Code, Cursor, Codex ili drugi MCP alat.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Gdje se kod mijenja</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Vaš Think4Ever radni prostor</td>
<td class="py-3 px-4 text-gray-800 align-top">Vaša lokalna kopija</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Trošak</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Think4Ever krediti</td>
<td class="py-3 px-4 text-gray-800 align-top">Vaša vlastita pretplata, bez kredita</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Prije sljedećeg pregleda</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Ne treba ništa učiniti</td>
<td class="py-3 px-4 text-gray-800 align-top">Ponovno uvezite izmijenjeni kod, inače pregled ocjenjuje stari kod.</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="Kako želite popraviti: Claude Code, Cursor, Codex ili Think4Ever Agents u DEV načinu" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Odaberite vlastiti alat ili Think4Ever Agents.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="Planirane izmjene po datotekama, s gumbima Reject i Confirm and Apply" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Plan navodi svaku datoteku. Ništa se ne mijenja dok ne potvrdite.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Popravci se sami ne pojavljuju u Emergentu.</strong> Agenti ne rade commit umjesto vas. Za spremanje popravaka napravite commit i push iz prozora <strong>Version Control</strong>. Ako i dalje gradite u Emergentu, prije ponovne upotrebe Save to GitHub tamo povucite (pull) najnoviju verziju s GitHuba kako se dvije kopije ne bi sukobile.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 6: Pokrenite ponovno i izvezite izvješće</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Pritisnite <strong>Run again</strong>. Novi pregled pokazuje jesu li popravci uspjeli.</li>
<li>Usporedite novu ocjenu s prethodnim pokretanjima u povijesti.</li>
<li>Ponavljajte Korake 5 i 6 dok niste zadovoljni rezultatom.</li>
<li>Pritisnite <strong>PDF</strong> da izvezete izvješće i podijelite ga.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="Vrh izvješća sa strelicom prema Run again i označenim gumbom PDF" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again i PDF nalaze se gore desno u izvješću.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 7: Objavite aplikaciju</h2>

<p class="mt-4">Vaša aplikacija još nije online. Otvorite <strong>Publish App</strong> (u Dev Modeu je u izborniku <strong>Run</strong>; u Design Modeu pod <strong>MCP &amp; Tools</strong>), odaberite adresu i pritisnite <strong>Publish</strong>. Traje jednu do dvije minute, a aplikacija radi s HTTPS-om. Ako aplikacija koristi Supabase, povežite ga u istom prozoru. Svaki projekt koji zadržite troši 90 kredita mjesečno; Think Free uključuje jedan projekt bez naknade.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Dobro je znati</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Pregled čita samo kod.</strong> Ne gradi, ne pokreće i ne testira vašu aplikaciju te ne vidi postavke vaše baze podataka. Datoteke veće od 400 KB ne čitaju se.</li>
<li><strong>Nije SOC 2 certifikacija.</strong> To je dokaz o tome što je provjereno. SEC-03, SEC-09, PRIV-01 i PRIV-02 pokrivaju kontrole koje ispituju SOC 2 i GDPR pregledi.</li>
<li><strong>Ne zamjenjuje sigurnosno skeniranje ni penetracijsko testiranje.</strong> Koristite ih uz izvješće.</li>
<li><strong>Možete ga automatizirati.</strong> Pozovite <code>POST /v1/projects/{id}/hardening/run</code> s tokenom koji ima scope <code>agents:submit</code>. Za čitanje rezultata potreban je <code>projects:read</code>.</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pitanja</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Koliko traje pregled?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ovisi o vašem kodu. Primjer izvješća prikazan ovdje trajao je 3 minute i 45 sekundi za 86 datoteka.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Koliko često ga trebam pokretati?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nakon svakog kruga popravaka i prije svakog izdanja.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mogu li ovo napraviti na Emergentovu besplatnom planu?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne. Save to GitHub zahtijeva plaćeni plan Emergenta.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Prenose li se moji zapisi i učitane datoteke?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne. Uvozi se samo kod.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Je li Think4Ever povezan s Emergentom?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne.</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Nastavite čitati</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Dokumentacija za Production Hardening</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">Kako dodati suradnike u razvoju i kolaboratore u svoj projekt</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Kako izraditi aplikaciju iz namjere u Think4Everu</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Usporedite Think4Ever s drugim AI graditeljima aplikacija</a></li>
</ul>

</section>
