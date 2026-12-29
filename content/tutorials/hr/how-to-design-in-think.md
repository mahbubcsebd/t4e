---
title: 'Kako dizajnirati u Thinku, a kodirati u Claudeu'
date: '2026-10-07'
description: 'Saznajte kako povezati Claude Code s Think4Everom i izgraditi svoj projekt.'
author: 'Sunil'
category: 'Razvoj'
readTime: '5 min čitanja'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pregled</h2>
<p>Think4Ever čuva dizajn vašeg projekta: koncepte, zahtjeve, tijekove, UI zaslone i zadatke. Claude Code piše kod. Think MCP poslužitelj povezuje to dvoje, pa Claude Code čita vaš Think dizajn i gradi prema njemu.</p>

<p class="mt-4">Ovaj vodič pokazuje kako:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Povezati Claude Code projekt s Think4Everom za otprilike dvije minute</li>
<li>Odabrati kako i gdje se kod gradi</li>
<li>Izgraditi, testirati i pokrenuti aplikaciju na javnom Think4Ever URL-u</li>
<li>Održavati Think4Ever i svoj kod usklađenima</li>
</ul>

<p class="mt-4">Isti koraci vrijede za svakog agenta za kodiranje koji podržava MCP, poput Cursora ili OpenAI Codexa.</p>

<p class="mt-4"><strong>Za koga je.</strong> Ako sami radite na malom projektu, Claude Code sam možda je dovoljan. Think4Ever s Claude Codeom koristite kad nekoliko programera dijeli projekt ili kad trebate vidjeti i kontrolirati poslovne tijekove iza njega. Think4Ever čuva zajednički „mozak” projekta, pa članovi tima mogu raditi paralelno iz svojih Claude Code sesija.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Kako se dijelovi povezuju" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Kako se dijelovi povezuju</figcaption>
</figure>

<p>Claude Code čita dizajn iz vašeg Think4Ever projekta i piše kod u Think4Ever radni prostor, gdje aplikacija radi.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Prije nego što počnete</h2>
<p>Trebate:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Think4Ever račun i projekt s postojećim konceptom (zahtjevi, tijekovi i, idealno, UI zasloni)</li>
<li>Claude Code instaliran na Windowsu ili macOS-u</li>
<li>Praznu mapu na računalu za ovaj projekt</li>
<li>Neobavezno: Git ili drugi sustav kontrole verzija, ako želite kod u vlastitom repozitoriju</li>
</ul>

<p class="mt-4"><strong>Savjet:</strong> dizajnirajte UI zaslone u Think4Everu prije nego što počnete kodirati. Demo aplikacija preskočila je taj korak, pa je Claude Code sam dizajnirao zaslone. Kad se zasloni prvo isplaniraju u Think4Everu, aplikacija se gradi zaslon po zaslon prema njima i rezultat izgleda mnogo bolje.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Korak 1: Povežite Claude Code s Think4Everom</h2>
<p>Povezujete se jednom po projektu. Traje otprilike dvije minute.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Izradite mapu za projekt na računalu, otvorite terminal, uđite u nju naredbom <code>cd</code> i pokrenite Claude Code.</li>
<li>U Think4Everu otvorite svoj projekt i odaberite <strong>MCP & Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="Izbornik MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Kliknite <strong>Create token</strong> i odmah kopirajte token. Prikazuje se samo jednom. Tokenima možete kasnije upravljati ili ih opozvati pod <strong>API → Access Tokens</strong>.</li>
<li>Kopirajte naredbu <strong>Add the server</strong> s iste stranice. Izgleda ovako:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="Stranica MCP Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>Zalijepite naredbu u terminal ili u Claude Code i pustite ga da je izvrši. Claude Code potvrđuje da je Think4Ever MCP poslužitelj dodan i povezan.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Postavljanje Claude Codea u terminalu" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Ponovno pokrenite Claude Code u istoj mapi. Alati novog MCP poslužitelja učitavaju se samo u novoj sesiji. Možete pokrenuti i <code>/mcp</code> kako biste potvrdili da su učitani.</li>
<li>Provjerite vezu. Pitajte Claude Code nešto poput <em>„Vidiš li moj Think4Ever projekt?”</em> Trebao bi imenovati vaš projekt.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Provjera veze s Claude Codeom" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Za dijeljenje postavki s timom ista stranica nudi i <code>--scope user</code> (dostupno u svakom projektu) te datoteku <code>.mcp.json</code> koju možete spremiti u repozitorij. Nikada ne stavljajte svoj token u datoteku koju commitate. Neka zajednička datoteka čita token iz varijable okruženja, a svaka osoba neka stvori vlastiti token.</p>

<p class="mt-4">Nakon povezivanja Claude Code može koristiti Think MCP alate za čitanje i izmjenu vašeg projekta:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Područje</th><th class="px-6 py-3 border border-gray-200">Što agent može</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Projekti</td><td class="px-6 py-4 border border-gray-200">Izlistati, dohvatiti, izraditi i ažurirati projekte</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Koncept</td><td class="px-6 py-4 border border-gray-200">Dohvatiti aktivni koncept, izlistati tehnološke opcije</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Zadaci</td><td class="px-6 py-4 border border-gray-200">Izlistati zadatke, dohvatiti zadatak</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Datoteke</td><td class="px-6 py-4 border border-gray-200">Dohvatiti stablo datoteka, pretraživati datoteke, pretraživati unutar datoteka, pronaći i zamijeniti, brisati datoteke</td></tr>
</tbody>
</table>
</div>

<p>Da biste vidjeli svaki alat, otvorite <strong>MCP & Tools → Tools & Test</strong> u svom Think4Ever projektu i kliknite <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="Popis MCP alata" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Korak 2: Odaberite kako graditi</h2>
<p>Pitajte Claude Code kako možete razvijati ovaj projekt, na primjer: <em>„Koje razvojne opcije imamo?”</em> Ne morate reći lokalno ili u oblaku. Think MCP poslužitelj već obavještava Claude Code o opcijama i on ih izlistava za vas.</p>

<p class="mt-4">U svakom scenariju dizajnirate u Think4Everu. Mijenja se tko gradi kod i gdje se izvodi.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Scenarij</th>
<th class="px-6 py-3 border border-gray-200">Tko gradi</th>
<th class="px-6 py-3 border border-gray-200">Gdje radi</th>
<th class="px-6 py-3 border border-gray-200">Korištenje AI-ja</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Dizajn u Think4Everu, izgradnja u Think4Everu</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever agenti (Developer, Database, Security, Test Cases i drugi) pišu kod prema vašem dizajnu</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever oblak</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever AI krediti</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Dizajn u Think4Everu, lokalna izgradnja s Claude Codeom</td>
<td class="px-6 py-4 border border-gray-200">Claude Code čita dizajn putem MCP-a i gradi aplikaciju u vašoj lokalnoj mapi</td>
<td class="px-6 py-4 border border-gray-200">Vaše računalo. Poslužitelj aplikacije, bazu podataka i servise pokrećete lokalno (na primjer Node i MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Vaš Claude Code plan</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Dizajn u Think4Everu, izgradnja u Think4Ever oblaku putem Claude Codea (preporučeno)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code čita dizajn i piše kod izravno u vaš Think4Ever radni prostor</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever alati u oblaku: poslužitelj aplikacije, baza podataka, servisi i javni URL</td>
<td class="px-6 py-4 border border-gray-200">Vaš Claude Code plan</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code može koristiti vlastite nazive za ovo. U demu ih je nazvao „Develop inside Think4Ever” (scenarij 1), „Develop locally with me” (scenarij 2) i „Hybrid” (scenarij 3).</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Razvojne opcije u Claude Codeu" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preporučeno: scenarij 3.</strong> Claude Code obavlja kodiranje na vašem planu, a Think4Ever čuva dizajn, hostanu aplikaciju i njezinu bazu podataka na jednom mjestu koje dijeli vaš tim.</p>

<p class="mt-4">Za scenarij 3 Claude Code zatim pita <strong>kako se kod treba izgraditi unutar Think4Evera</strong>. Odaberite <strong>I write it into Think4Ever</strong>. Claude Code tada piše svaku datoteku izravno u vaš Think4Ever radni prostor. Ostali izbori prepuštaju kodiranje Think4Ever agentima, što je scenarij 1 i troši Think4Ever AI kredite.</p>

<p class="mt-4">Ako Claude Code ipak počne pisati datoteke lokalno, recite mu <em>„ne lokalno”</em>. Pita želite li obrisati lokalni kostur i prelazi na pisanje u Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Odabir načina izgradnje koda" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Korak 3: Izgradite, testirajte i pokrenite aplikaciju</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Pokrenite razvoj.</strong> Recite Claude Codeu da počne graditi. Piše datoteke u vaš Think4Ever projekt, a možete ih gledati kako se pojavljuju u istraživaču datoteka projekta dok se pišu.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Praćenje datoteka koje se pojavljuju u Think4Everu" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Pokrenite servis.</strong> Recite Claude Codeu da pokrene servis. Think4Ever hosta aplikaciju i daje vam javni URL koji svatko može otvoriti. Podijelite taj URL s Claude Codeom.</li>
<li><strong>Pustite Claude Code da ga testira.</strong> Claude Code otvara javni URL u pregledniku, provjerava stranice i ispravlja pronađene greške. Sve otklanjanje pogrešaka odvija se u Claude Codeu.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code testira aplikaciju" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Dodajte demo podatke.</strong> Nova aplikacija je prazna. Zatražite od Claude Codea da <em>„doda i demo podatke”</em>. U demu je dodao seed skriptu s demo izvođačima i pjesmama s naslovnicama.</li>
<li><strong>Pustite da i Think4Ever ispravlja probleme.</strong> Think4Ever agent može uočiti probleme u kodu koji je predao Claude Code. Predajte ih na ispravak iz Think4Evera. Ovdje dva agenta rade na istom projektu.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever i Claude Code rade zajedno" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Pregledajte i ponavljajte.</strong> Otvorite javni URL, provjerite aplikaciju i zatražite od Claude Codea sve promjene dizajna ili značajki.</li>
</ol>

<p class="mt-4"><strong>Kontrolirajte koliko Claude Code razmišlja.</strong> U Claude Codeu možete postaviti razinu napora (na primjer high, medium ili max). Veći napor znači duže razmišljanje na svakom koraku i veću potrošnju tokena.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Savjeti i rješavanje problema</h2>

<p class="mt-4"><strong>Claude Code gradi lokalno iako sam rekao da gradi u Think4Everu.</strong> Claude Code ne slijedi uvijek upute. Može prvo izgraditi i testirati na vašem računalu, a zatim poslati u Think4Ever. Ako to ne želite, jasno recite na početku: <em>„Ništa ne pokreći lokalno. Gradi i pokreći samo unutar Think4Evera.”</em> Podsjetite ga ako odluta.</p>

<p class="mt-4"><strong>Dva agenta prepisuju kod jedan drugome.</strong> Ne dopustite da Claude Code i Think4Ever agent istodobno mijenjaju iste datoteke. Pričekajte da jedan završi ili zaustavite jednog prije nego što drugi počne.</p>

<p class="mt-4"><strong>Aplikacija u Think4Everu ne prikazuje moje najnovije promjene.</strong> Claude Code možda još implementira ili je gradio lokalno i još nije poslao. Pričekajte da implementacija završi, a zatim ponovno pokrenite aplikaciju u Think4Everu.</p>

<p class="mt-4"><strong>Poveznice upućuju na lokalnu bazu podataka nakon prebacivanja koda.</strong> Kod prvotno napisan za vaše računalo (poveznice na bazu, connection stringovi) treba ažurirati prije nego što se pokrene u Think4Everu. Zatražite od Claude Codea da ih ispravi za Think4Ever okruženje.</p>

<p class="mt-4"><strong>Think4Everov koncept je zastario nakon kodiranja.</strong> Zatražite od Think4Evera da pokrene novo skeniranje koda. Ažurira strukturu projekta i koncepte kako bi odgovarali.</p>

<p class="mt-4"><strong>Kontrola verzija.</strong> Imate dva izbora: zadržati kod lokalno i povezati Git ili SVN s računala ili koristiti Think4Everovu kontrolu verzija. Odaberite onu koja odgovara vašem timu.</p>

<p class="mt-4"><strong>Rad u timu.</strong> Dajte kolegama pristup Think4Ever projektu. Svatko povezuje svoju Claude Code sesiju (korak 1) i radi paralelno bez kvarenja tuđeg rada.</p>

<p class="mt-4"><strong>Ostali agenti za kodiranje.</strong> Cursor, OpenAI Codex i drugi agenti koji podržavaju MCP povezuju se na isti način i dobivaju iste Think MCP alate.</p>
</section>

</div>
