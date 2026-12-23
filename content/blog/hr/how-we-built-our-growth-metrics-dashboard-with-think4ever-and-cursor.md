---
title: "Kako smo izgradili nadzornu ploču metrika rasta uz Think4Ever i Cursor"
seoTitle: 'Kako smo uz Think4Ever i Cursor izgradili growth dashboard'
description: "Osmislite sustav u Think4Everu, predajte Cursoru brief za izradu i provjerite rezultat prema dizajnu. Evo kako smo u dva dana izgradili internu nadzornu ploču metrika rasta."
seoDescription: 'Osmislite sustav u Think4Everu, predajte Cursoru brief za izradu i provjerite rezultat prema dizajnu. Tako smo u dva dana izgradili internu ploču metrika rasta.'
date: "17. studenoga 2026."
readTime: "8 min čitanja"
category: "Proizvod"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Svaki interni alat u Think4Everu počinje kao dizajn u Think4Everu, a završava kao kod koji piše AI agent za kodiranje. Sustav osmislimo u Think4Everu, a zatim brief za izradu predamo agentu koji odgovara poslu: Codexu, Claudeu ili, u ovom članku, Cursoru.</p>
<p class="mt-4">Evo jednog stvarnog primjera: nadzorna ploča koju naš menadžment koristi da vidi kako Think4Ever raste. Slijedi isti obrazac kao naš vodič <a href="/hr/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Dizajn u Thinku, kod u Codexu</a>, uz Cursor koji piše kod.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Gotova nadzorna ploča: svi izvori podataka na jednom mjestu." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Gotova nadzorna ploča: svi izvori podataka na jednom mjestu.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Problem: naši su brojevi živjeli na osam mjesta</h2>
<p>Naši podaci o rastu bili su raspršeni po osam alata, od kojih je svaki mjerio drugi dio lijevka, uz brojke koje se preklapaju i bez jednostavnog načina da se uklone duplikati. Menadžment je želio jedan prikaz kako idu akvizicija i konverzija i gdje je najveće trenje, od trenutka kada netko vidi oglas do trenutka kada izradi projekt.</p>
<p class="mt-4">Zato smo odlučili izgraditi jednu nadzornu ploču koja:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Prati nove račune svakog mjeseca i cijeli lijevak, od prikaza oglasa do izrade projekta</li>
<li>Prikazuje potrošnju na oglase po platformi i posjete odredišnim stranicama po kanalu</li>
<li>Povlači podatke iz HubSpota, Google Analyticsa 4, Google Tag Managera, PostHoga, Microsoft Clarityja, Mete, LinkedIna i Google Adsa</li>
<li>Dopušta prijavu samo našem timu, uz tvrtkin single sign-on</li>
</ul>
<p class="mt-4">Unutar nje svaka osoba ima jednu od tri uloge:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Uloga</th><th class="py-3 px-4 font-bold border-b border-gray-200">Tko</th><th class="py-3 px-4 font-bold border-b border-gray-200">Što može</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">Tim koji gradi nadzornu ploču</td><td class="py-3 px-4">Sve: povezivati i sinkronizirati izvore podataka, uređivati podatke i pripremati metrike za menadžment</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">Menadžment i svatko kome trebaju brojevi</td><td class="py-3 px-4">Pregledavati sve metrike</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">Marketinški tim</td><td class="py-3 px-4">Sve što može čitatelj, plus učitavač oglasa: učitajte oglas jednom i objavite ga na Meti, LinkedInu i Google Adsu</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Korak 1: osmislite u Think4Everu</h2>
<p>Nismo krenuli u uređivaču koda. Krenuli smo u Think4Everu, uz Design from intent.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Opišite cilj.</strong> Zapisali smo metrike koje želimo, kako ih podijeliti u odjeljke, tko će koristiti nadzornu ploču i kako izgleda „gotovo”.</li>
<li><strong>Prvo riješite velike odluke.</strong> Think4Ever je unaprijed postavio otvorena pitanja: koliko se često podaci osvježavaju, koju bazu podataka koristiti, kako definirati aktivnog korisnika i kako povezati svaki izvor podataka.</li>
<li><strong>Odgovorite na pitanja o zahtjevima.</strong> Kroz tri kruga utvrdili smo definicije metrika, vremenske raspone i pravila pristupa. AI-ju smo prepustili odluku samo gdje izbor nije bio važan.</li>
<li><strong>Odobrite nacrt.</strong> Pregledali smo ciljeve, uloge, pravila, tijekove rada i tehničke odluke, a zatim kliknuli Approve &amp; Build.</li>
<li><strong>Pregledajte ekrane.</strong> Think4Ever je generirao svih devet ekrana, od prijave do vremenskih bilješki. Provjerili smo ih u Preview Designs i ispravili praznine prije nego što je kod uopće postojao.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Zahtjevi: ciljevi, uloge i značajke, dogovoreni prije ikakvog koda." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Zahtjevi: ciljevi, uloge i značajke, dogovoreni prije ikakvog koda.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Nacrt u Think4Everu: svaki ekran i blok nadzorne ploče." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Nacrt u Think4Everu: svaki ekran i blok nadzorne ploče.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="Devet generiranih ekrana, spremnih za pregled." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Devet generiranih ekrana, spremnih za pregled.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Ekran Data Sources kako je osmišljen u Think4Everu." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Ekran Data Sources kako je osmišljen u Think4Everu.</figcaption>
</figure>
<p class="mt-4">Rezultat je bio jedan izvor istine: svaka metrika definirana i svaki ekran dogovoren. Zbog toga je sljedeći korak bio brz.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Korak 2: predajte dizajn Cursoru</h2>
<p>Kad je dizajn bio odobren, prepustili smo Cursoru pisanje koda. Cursor čita dizajn izravno iz Think4Evera putem MCP-a, pa se ništa ne gubi u specifikaciji kopiranoj i zalijepljenoj. Naša <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP dokumentacija</a> objašnjava kako povezati Claude, Codex i Cursor.</p>
<p class="mt-4"><strong>Povežite Cursor jednom.</strong> U projektu otvorite MCP &amp; Tools i izradite pristupni token. Dodajte Think4Ever poslužitelj u MCP postavke Cursora, ponovno pokrenite Cursor i provjerite učitavaju li se Think4Ever alati. Koraci su isti kao u našem vodiču <a href="/hr/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Dizajn u Thinku, kod u Codexu</a>.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="Think4Ever vam daje isječak za postavljanje Cursora. Vaš token prikazuje se samo jednom." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever vam daje isječak za postavljanje Cursora. Vaš token prikazuje se samo jednom.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="Think4Ever povezan u Cursoru." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever povezan u Cursoru.</figcaption>
</figure>
<p class="mt-4"><strong>Kopirajte brief za izradu.</strong> U UI Designs kliknite Build UI i kopirajte brief. On agentu govori da prije pisanja bilo kakvog koda učita koncept, tehničke zahtjeve i dizajne ekrana.</p>
<p class="mt-4"><strong>Krenite u praznoj mapi.</strong> Otvorili smo novu mapu u Cursoru, zalijepili brief i pustili Cursor da povuče dizajn.</p>
<p class="mt-4">Odatle je Cursor izgradio Node.js i Express aplikaciju s MySQL bazom podataka i frontendom u običnom JavaScriptu. Povezao je izvore podataka i izgradio svaki ekran prema odobrenim dizajnima. Izrada se odvija u Cursoru, pa ne troši Think4Ever kredite.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor gradi nadzornu ploču iz Think4Ever dizajna." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor gradi nadzornu ploču iz Think4Ever dizajna.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Vraćanje koda</h3>
<p>Kako bismo dizajn i kod držali usklađenima, povezali smo projekt s GitHubom putem Think4Ever kontrole verzija. Jedan push iz Cursora i jedan pull u Think4Everu, i Think4Ever je pročitao kod i mapirao što je Cursor izgradio.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Kod nadzorne ploče na GitHubu." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Kod nadzorne ploče na GitHubu.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="Think4Ever čita kod natrag i mapira ga na dizajn." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever čita kod natrag i mapira ga na dizajn.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Kako se dijelovi uklapaju: svaki izvor završava u jednoj bazi podataka prije nego što ga nadzorna ploča pročita." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Kako se dijelovi uklapaju: svaki izvor završava u jednoj bazi podataka prije nego što ga nadzorna ploča pročita.</figcaption>
</figure>
<p class="mt-4">Think4Ever je kod provjerio i prema našim vlastitim pravilima izrade. Označio je da se sve API rute nalaze u jednoj poslužiteljskoj datoteci umjesto u zasebnim mapama. Za internu alatku to je zasad u redu, a naš pregled jačanja sigurnosti za produkciju reći će nam treba li je podijeliti prije nego što naraste.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Korak 3: provjerite prema dizajnu</h2>
<p>Budući da dizajn živi u Think4Everu, „je li gotovo?” ima jasan odgovor. Zatražili smo od Cursora da provjeri svoj rad prema nacrtu:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Svaki ekran u dizajnima ima stranicu</li>
<li>Definicije metrika u kodu odgovaraju onima o kojima smo se dogovorili</li>
<li>Uloge se provode: čitatelji ne mogu uređivati podatke niti sinkronizirati izvore</li>
<li>Svaki grafikon ima stanja prazno, učitavanje i pogreška</li>
<li>Testovi i izrada prolaze iz čistog checkouta</li>
</ul>
<p class="mt-4">Kad je kod odstupio, nismo se prepirali s agentom. Rekli smo mu da ponovno učita relevantne ekrane i pravila iz Think4Evera i popravi prazninu. Kad smo željeli promjenu, napravili smo je prvo u dizajnu, a zatim smo Cursoru dali da ponovno izgradi iz ažuriranog briefa.</p>
<p class="mt-4">Od prvog prompta do nadzorne ploče koju tim koristi svaki dan prošla su dva dana, uključujući promjene koje su članovi tima radili paralelno.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Jedan dizajn, mnogo agenata za kodiranje</h2>
<p>Nadzorna ploča nije jednokratan slučaj. Svaki interni alat koji gradimo slijedi istu petlju: dizajn u Think4Everu, izrada s bilo kojim AI agentom za kodiranje koji odgovara poslu i provjera rezultata prema dizajnu.</p>
<p class="mt-4">To nam omogućuje da agenta biramo po projektu bez promjene načina rada: Cursor kad želimo ostati u uređivaču, Codex za duga autonomna izvršavanja, a Claude za pregled alata i pronalaženje praznina u njegovoj logici. Za Claude Code kao graditelja pogledajte naš vodič <a href="/hr/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Dizajn u Thinku, kod u Claudeu</a>. Dizajn, pravila i kontrolni popis ostaju isti.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Jedan dizajn u Think4Everu hrani svakog agenta za kodiranje." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Jedan dizajn u Think4Everu hrani svakog agenta za kodiranje.</figcaption>
</figure>
<p class="mt-4">Drugi alati koje smo izgradili na ovaj način uključuju alat za naš program ranih graditelja i Research Hub, koji prati što smo napravili, a što još nedostaje.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Što smo naučili</h2>
<p><strong>Definirajte metrike prije koda.</strong> Većina bugova na nadzornim pločama su bugovi definicija. Utvrđivanje što se računa kao aktivan korisnik tijekom zahtjeva uštedjelo nam je preradu.</p>
<p class="mt-4"><strong>Mijenjajte dizajn, a ne prompt.</strong> Kad nešto treba promijeniti, ažurirajte to u Think4Everu i ponovno izgradite. Dizajn ostaje izvor istine.</p>
<p class="mt-4"><strong>Držite brief svježim.</strong> Kopirajte ga ponovno kad god promijenite dizajn ili projekt, inače agent radi iz stare verzije.</p>
<p class="mt-4"><strong>Tokene tretirajte kao lozinke.</strong> Držite ih izvan koda i snimki zaslona i opozovite one koji procure.</p>
<p class="mt-4"><strong>Svaki alat koristite za ono što radi najbolje.</strong> AI agenata ima više nego ikad. Posao je znati koji odgovara kojem zadatku i povezati ih. Think4Ever tu vezu čini jednostavnom i sprječava gubitak konteksta.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Isprobajte sami</h2>
<p>Odaberite jedan interni alat koji već dugo odgađate. Osmislite ga u Think4Everu, povežite svog omiljenog agenta za kodiranje i pustite ga da gradi iz briefa. Možete <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">početi besplatno</a>, s 500 kredita.</p>
<p class="mt-4">Želite postavljanje korak po korak? Pogledajte naš vodič <a href="/hr/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Dizajn u Thinku, kod u Codexu</a>. Isti koraci vrijede i za Cursor.</p>
</section>
</div>
