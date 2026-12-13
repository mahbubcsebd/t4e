---
title: "Spec Drift: tihi neuspjeh agentnog kodiranja"
description: "Kontekst nije usklađenost: zašto agentima za kodiranje treba dizajn kao harness i kako Gap Analysis vraća kod onome što ste namjeravali."
date: "23. studenoga 2026."
readTime: "6 min čitanja"
category: "Proizvod"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>To što agentu za kodiranje date detaljan kontekst, čak i cjelovit dizajn, ne znači da će izgraditi aplikaciju koju ste namjeravali. Izgradit će nešto što radi, dok se tiho udaljava od specifikacije. To zovemo spec drift, a agent neće biti taj koji će vam to reći.</p>
<p class="mt-4">Izgradili smo think4ever Gap Analysis, našu najnoviju značajku, da ga uhvatimo. Evo što je pronašla na stvarnom projektu.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Što smo pronašli</h2>
<p>Povezali smo stvarni korisnički projekt s Claude Codeom putem Think MCP poslužitelja. Cijeli dizajn bio je tu da ga agent pročita: više od 100 ekrana, 34 poslovna tijeka, 92 poslovna pravila, 26 uloga i 126 podatkovnih objekata. Claude Code ga je pročitao i izgradio aplikaciju, fazu po fazu.</p>
<p class="mt-4">Zatim smo kod izmjerili prema dizajnu. Prva analiza jedne faze pronašla je 72 % dizajna u kodu. Prva analiza sljedeće faze pronašla je 8 %.</p>
<p class="mt-4">To nije bio slab prompt ni nedostajuća specifikacija. Agent je imao sve. Propusti su one vrste koji izgledaju gotovo, a nisu:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Nedostajući ekrani i polja, dok su glavni ekrani radili.</li>
<li>Tijekovi koji su stali na sretnom putu, a iznimke, odobrenja i kasniji koraci nikad nisu izgrađeni.</li>
<li>Neprovedena poslovna pravila, iako su bila u dizajnu koji je agent pročitao.</li>
<li>Funkcije s ispravnim imenima i praznim tijelima, koje u sažetku izgledaju dovršeno.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Zašto se to događa</h2>
<p>To nije mana jednog alata. Tako rade današnji agenti za kodiranje:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Optimiziraju za „radi”.</strong> Kompajleri, testovi i preglednik govore agentu da kod radi. Ništa mu ne govori da je kod potpun.</li>
<li><strong>Kontekst odlazi, pa kod odstupa od specifikacije.</strong> Pravi dizajn je velik. Tijekom duge sesije dijelovi ispadaju iz agentove radne memorije, a vjerojatne pretpostavke popunjavaju praznine. Odstupanje konteksta je uzrok; spec drift je posljedica.</li>
<li><strong>„Gotovo” je samoprijavljeno.</strong> Agent odlučuje kada stati i sam ocjenjuje svoj rad.</li>
</ul>
<p class="mt-4">Brzina i kontekst nisu sukladnost. Spec drift je nečujan: bez neovisne provjere prema dizajnu jaz između „radi” i „to je ono što smo namjeravali” ostaje nevidljiv dok ga ne pronađu korisnici.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Dizajn je harness</h2>
<p>To je najjači argument za prvo dizajniranje. Bez dizajna agentno kodiranje je ad hoc: agent izmišlja ekrane, podatke i tijekove usput i nitko ne može reći što nedostaje, jer ništa ne definira što bi trebalo biti tu.</p>
<p class="mt-4">S dizajnom u think4everu „gotovo” ima definiciju. No predaja dizajna agentu daje mu samo kontekst. Harnessu treba i povratna petlja koja mjeri kod prema dizajnu i vraća praznine natrag. To dodaje Gap Analysis.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Predstavljamo think4ever Gap Analysis</h2>
<p>Gap Analysis je naša najnovija think4ever značajka. Pokazuje što je izgrađeno, a što još nedostaje: uspoređuje vaš think4ever dizajn s kodom u vašem projektu i stavlja postotak na svaki njegov dio.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Svaki dio dizajna je ocijenjen:</strong> ekrani sve do svakog polja i gumba, poslovni tijekovi korak po korak, podatkovni objekti, poslovna pravila, API endpointi, uloge i više. Crveno znači uglavnom nedostaje, narančasto djelomično izgrađeno, zeleno izgrađeno.</li>
<li><strong>Svaka ocjena ima razlog:</strong> što je pronađeno, što nedostaje i sam kod, s označenom prazninom.</li>
<li><strong>Nalazi postaju zadaci:</strong> „Create tasks from the findings” stavlja svaku prazninu na ploču zadataka, s podzadatkom za svaku točku koja nedostaje.</li>
<li><strong>Radi iz vašeg agenta za kodiranje:</strong> Claude Code, Cursor ili Codex mogu pokrenuti analizu, pročitati praznine i popraviti ih putem MCP-a, na primjer „Zatvori praznine ovog zadatka i ponovno provjeri.”</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Zatvorena petlja</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">Dizajn &rarr; Izrada &rarr; Povratak koda &rarr; Gap Analysis &rarr; Zadaci &rarr; Popravak &rarr; Ponovna provjera</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>Dizajn u think4everu:</strong> koncept, tijekovi, podaci, pravila i UI ekrani.</li>
<li><strong>Izrada</strong> uz Claude Code putem MCP-a ili uz Cursor, Codex ili think4ever agente.</li>
<li><strong>Vratite kod</strong> u think4ever i pokrenite Gap Analysis prema dizajnu.</li>
<li><strong>Izradite popis zadataka</strong> iz nalaza.</li>
<li><strong>Predajte zadatke Claude Codeu</strong> na popravak, a zatim vratite popravljeni kod.</li>
<li><strong>Ponovno provjerite</strong> i ponavljajte dok dijelovi koji su važni ne postanu zeleni.</li>
</ol>
<p class="mt-4">Agent za kodiranje radi posao. Dizajn odlučuje kada je gotov.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">U praksi: stvaran projekt kroz ciklus</h2>
<p>Ekrani u nastavku potječu iz stvarnog korisničkog projekta, ERP-a za proizvodnju osmišljenog u think4everu i kodiranog Claude Codeom putem MCP-a, koji prolazi kroz ovaj ciklus. Podaci po kojima se može prepoznati su zamućeni.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Faza</th><th class="py-3 px-4 font-bold border-b border-gray-200">Prva analiza</th><th class="py-3 px-4 font-bold border-b border-gray-200">Nakon zatvaranja praznina</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Faza 2</td><td class="py-3 px-4">72 %</td><td class="py-3 px-4">94 % dan poslije</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Faza 3</td><td class="py-3 px-4">8 %</td><td class="py-3 px-4">87 %, zatim 95 % dva dana poslije</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Gap Analysis u think4everu: svaka analiza čuva se po datumu i fazi, s ocjenom za svaki dio dizajna." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Svaka analiza čuva se po datumu i fazi: Faza 3 prešla je s 8 % na 87 % pa na 95 %, a Faza 2 sa 72 % na 94 %.</figcaption>
</figure>
<p class="mt-4">Na 95 % svaka od 90 stavki u fazi bila je izgrađena. Ipak je analiza i dalje pronašla ono što je najvažnije: poslovna pravila. Potvrda plana rezanja nije ga zaključala kako je dizajnirano, a pravilo „bez miješanja boja u jednom sloju” nije imalo put odbijanja u kodu. To su praznine koje prolaze demo, a padaju u produkciji, a agentov vlastiti osjećaj „gotovo” nije ih označio.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="Rezultat Gap Analysisa od 95 %: provjereno 90 stavki, s preostalim prazninama u pravilima istaknutim u sažetku." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Analiza od 95 %: provjereno 90 stavki prema više od 1.100 datoteka, s preostalim prazninama u pravilima istaknutim u sažetku.</figcaption>
</figure>
<p class="mt-4">Preostalih 65 otvorenih točaka postalo je 65 zadataka s 53 podzadatka, bez pokretanja agenta i bez trošenja kredita. Zadaci se predaju Claude Codeu na popravak, kod se vraća, a Gap Analysis ga ponovno provjerava.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="Dijalog Create tasks from the findings koji 65 otvorenih točaka pretvara u 65 zadataka s 53 podzadatka." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Create tasks from the findings: svaka praznina postaje zadatak za tim ili agenta za kodiranje.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Zaključak</h2>
<p>Ne tražite od agenta za kodiranje da prosudi je li izgradio ono što ste namjeravali. Dajte mu dizajn, a zatim svaki put izmjerite kod prema tom dizajnu.</p>
<p class="mt-4">Agenti za kodiranje su brzi i sposobni, a dizajn putem MCP-a čini ih znatno boljima. No čak i uz puni kontekst ne proizvode pouzdano namjeravanu aplikaciju. Dizajn definira što znači „gotovo”. Gap Analysis to mjeri, pretvara praznine u zadatke i zatvara petlju dok kod ne postane sukladan dizajnu.</p>
<p class="mt-4">Isprobajte think4ever Gap Analysis na vlastitom projektu: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Saznajte više</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Dokumentacija za Gap Analysis</a>: kako pokrenuti analizu, pročitati rezultate i zatvoriti praznine</li>
<li><a href="/hr/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Vodič: dizajn u Thinku, kod u Claudeu</a>: povežite Claude Code sa svojim think4ever dizajnom putem MCP-a</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP s Claude Codeom</a>: postavljanje i alati</li>
<li><a href="/hr/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">White paper: Think Design, redefiniranje AI harnessa za kodiranje</a>: zašto je dizajn harness</li>
<li><a href="/hr/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Agentni razvoj s arhitekturom na prvom mjestu uz think4ever</a></li>
<li><a href="/hr/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">Stavite nacrt u pogon</a>: korištenje think4ever dizajnerskih artefakata kroz cijeli SDLC</li>
</ul>
</section>
</div>
