---
title: "Kako izgraditi aplikaciju iz namjere u Think4Everu"
date: '2026-10-10'
description: "Saznajte kako krenuti od poslovnog ishoda i pustiti Think4Ever da ga pretvori u živi nacrt za dizajn zaslona, planiranje izgradnje i pokretanje aplikacije."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pregled</h2>
<p>Radna aplikacija i dalje može promašiti poslovnu potrebu. Zato se isplati dogovoriti korisnike, poslovna pravila i opseg izdanja prije gradnje. U Think4Everu krećete od poslovnog ishoda, a ne od praznog upita za kodiranje. Opišete ga jednostavnim jezikom, a Think4Ever ga pretvara u <strong>živi nacrt</strong>: jedan povezan dizajn vaše aplikacije koji koristi za dizajn zaslona, planiranje izgradnje i pokretanje aplikacije.</p>

<p class="mt-4">Postoje dvije polazne točke: poslovna namjera ili postojeći kod. Obje vode do istog živog nacrta. Ovaj vodič kreće od namjere.</p>

<p class="mt-4">Nacrt sadrži sve oko čega se tim treba dogovoriti prije kodiranja:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Specifikacije zahtjeva, korisničke uloge, epike i korisničke priče</li>
<li>Poslovne tijekove i poslovna pravila</li>
<li>Kartu koncepta i podatkovne objekte</li>
<li>Funkcionalnu arhitekturu, API krajnje točke i karte integracija</li>
<li>Dizajn korisničkog sučelja</li>
</ul>

<p class="mt-4">Budući da se kod gradi iz nacrta, dizajn ostaje jedini izvor istine kako aplikacija raste.</p>

<p class="mt-4">Ovaj vodič prati stvaran primjer od početka do kraja: AI aplikaciju za planiranje mirovine koja radi kao profesionalni investicijski bankar.</p>

<p class="mt-4"><strong>Prvo pogledajte:</strong> cijeli tijek vidite u dvominutnom <a href="https://www.youtube.com/watch?v=Lq-vza9_CzI" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">videu Design &rarr; Code</a>, koji se nalazi i na početnoj stranici <a href="/hr/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Put ukratko</h2>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-1.jpg" alt="Put ukratko" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Od namjere do aplikacije koja radi &middot; 6 faza</p>

<p class="mt-4">Pojašnjavate namjeru dok ne postane živi nacrt. Zasloni, plan izgradnje i aplikacija koja radi dolaze iz tog nacrta.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 1: Opišite svoju namjeru</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Odaberite Design from intent.</strong> Kad počnete, Think4Ever pita <em>„Što trebate razumjeti ili promijeniti?”</em> Odaberite <strong>Design from intent &rarr; Design a system</strong>. Ako već imate bazu koda, umjesto toga odaberite <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-2.jpg" alt="Što trebate razumjeti ili promijeniti?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>Navedite poslovni cilj.</strong> Opišite što aplikacija treba postići, poslovnim jezikom. Na primjer: <em>„Kupci mogu zatražiti povrat novca, voditelji mogu pregledavati iznimke, a svaka odluka ostaje vidljiva kupcu.”</em> Možete i:
<ul class="list-disc pl-6 mt-2 space-y-1">
<li><strong>Attach files</strong>, poput specifikacija ili mockupa</li>
<li><strong>Import from Jira &amp; other tools</strong></li>
<li>krenuti od jednog od 299 gotovih dizajna rješenja, poput Teletherapy Session Hub ili Class Scheduling System</li>
</ul>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-3.jpg" alt="Što bi ova aplikacija trebala postići?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="3">
<li><strong>Kliknite Continue.</strong> Vaša namjera ide ThinkBrainu, Think4Everovu AI asistentu. U primjeru: <em>„Ovaj projekt je osobna aplikacija za planiranje mirovine koja oponaša savjete profesionalnog investicijskog bankara, pokretana umjetnom inteligencijom.”</em></li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-4.jpg" alt="Razgovor s ThinkBrainom" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>Odgovorite na ThinkBrainova pitanja.</strong> ThinkBrain u chatu postavlja nekoliko pitanja, poput toga je li ovo osobni alat ili svaki korisnik dobiva vlastiti račun, imate li postojeći kod ili specifikacije i koliko duboko ići prije kodiranja. Za važan projekt odaberite potpuno detaljno otkrivanje.</li>
<li><strong>Dovršite analizu zahtjeva (Requirements Analysis).</strong> ThinkBrain zatim postavlja ciljana pitanja o vašoj aplikaciji. Označite opcije koje vrijede, dodajte vlastitu putem <strong>Add new item</strong> ili označite <strong>Let AI decide</strong>. Zatim kliknite <strong>Submit Answers</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-5.jpg" alt="Pitanja analize zahtjeva" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="6">
<li><strong>Pregledajte i odobrite zahtjeve.</strong> ThinkBrain izrađuje ciljeve, korisničke uloge, epike, značajke i korisničke priče. Pregledajte sažetak, poništite oznake svega što ne želite i potvrdite smjer klikom na <strong>Approve &amp; Build</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-6.jpg" alt="Sažetak analize zahtjeva" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 2: Pregledajte nacrt aplikacije</h2>
<p>ThinkBrain gradi koncept iz vaših odobrenih zahtjeva. Kad završi, sažetak <strong>Concept Ready</strong> prikazuje što je izrađeno. Za aplikaciju za mirovinu to je bilo 75 stavki:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/2">Dio nacrta</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/2">Stavke</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Blokovi koncepta</td>
<td class="py-3 px-4 text-gray-800">23</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Podatkovni objekti</td>
<td class="py-3 px-4 text-gray-800">20</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Poslovni tijekovi</td>
<td class="py-3 px-4 text-gray-800">11</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Poslovna pravila</td>
<td class="py-3 px-4 text-gray-800">9</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mapiranje integracija</td>
<td class="py-3 px-4 text-gray-800">8</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Uloge i dopuštenja</td>
<td class="py-3 px-4 text-gray-800">4</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-7.jpg" alt="Concept Ready" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pregledajte svaki dio na karticama na vrhu projekta: <strong>Requirements</strong>, <strong>Functional Architecture</strong>, <strong>Concept</strong>, <strong>Business Flows</strong>, <strong>Roles &amp; Permissions</strong>, <strong>Business Rules</strong> i <strong>UI Designs</strong>. Poslovni tijekovi, primjerice, prikazuju svaki proces korak po korak, uključujući odluke, putanje uspjeha i neuspjeha te podatke koje svaki korak dotiče.</p>
</section>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-8.jpg" alt="Karta poslovnih tijekova" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Zajedno, ti artefakti daju vašem timu pogled od 360 stupnjeva na aplikaciju prije razvoja: poslovnu namjeru, tehničke specifikacije, izgled i dojam te operativne tijekove rada. Promijenite sve što nije u redu prije nego što krenete dalje, tako da zamolite ThinkBrain u chatu ili uređivanjem izravno. Ispravljanje dizajna sada štedi prepravljanje kasnije.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 3: Dizajnirajte UI zaslone</h2>
<ol class="list-decimal pl-6 space-y-4">
<li>U sažetku <strong>Concept Ready</strong> kliknite <strong>Start UI screens creation</strong>. Možete slijediti i kontrolnu listu <strong>What's next?</strong>, koja prati vaš napredak: Create the concept &rarr; Create the UI screens &rarr; Develop the app &rarr; Run the app &rarr; Improve &amp; maintain.</li>
<li>ThinkBrain dizajnira po jedan zaslon za svaki blok koncepta i u chatu izvještava o svakom zaslonu kako se izrađuje. Aplikacija za mirovinu dobila je 23 zaslona, od Login i Onboarding Wizard do Portfolio Allocation, Scenario Modeling i Admin Console.</li>
<li>Otvorite karticu <strong>UI Designs</strong> da vidite svaki zaslon. Kliknite <strong>Preview Designs</strong> za interaktivni mockup svih zaslona ili <strong>Open</strong> na bilo kojem zaslonu da ga pogledate podrobno.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-9.jpg" alt="Kartica UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Zatražite od ThinkBraina sve promjene dizajna. Kad ste spremni, odaberite <strong>Develop the app</strong> u <strong>What's next?</strong>. Živi nacrt nosi dizajn sustava i ponašanje iza svakog zaslona u razvoj.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Korak 4: Izgradite i pokrenite aplikaciju</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Odaberite kako graditi</h3>
<p>Vaš dizajn je cjelovita, strojno čitljiva specifikacija, pa ga možete izgraditi u Think4Everu ili predati alatu za kodiranje koji već koristite:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">Opcija</th>
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">Kako radi</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/3">Troši</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Think4Ever Agents</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Think4Ever agenti grade cijelu aplikaciju na platformi (baza podataka, servisi i UI), a zatim je pokreću i testiraju umjesto vas</td>
<td class="py-3 px-4 text-gray-800">Think4Ever kredite</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Claude Code</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Čita dizajn putem MCP-a i gradi ga na vašem računalu</td>
<td class="py-3 px-4 text-gray-800">Vaš Claude plan</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cursor</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Povežete jednom putem MCP-a, a Cursor gradi iz dizajna unutar vašeg IDE-a</td>
<td class="py-3 px-4 text-gray-800">Vaša Cursor pretplata</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Codex</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Dohvaća dizajn putem MCP-a i gradi ga lokalno</td>
<td class="py-3 px-4 text-gray-800">Vaša OpenAI pretplata</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Rade i druge MCP platforme, uključujući Claude Desktop, VS Code, Windsurf, Gemini CLI, Amazon Q i Kiro. Vanjski alati ne troše Think4Ever kredite.</p>

<p class="mt-4"><strong>Gradite s Claude Codeom ili drugim MCP alatom?</strong> Dizajn ostaje u Think4Everu. Alat povezujete jednom po projektu: otvorite <strong>MCP &amp; Tools &rarr; Claude Code</strong>, kliknite <strong>Create token</strong>, pokrenite naredbu <strong>Add the server</strong> i ponovno pokrenite Claude Code. Claude Code zatim može izgraditi aplikaciju na vašem računalu ili pisati kod izravno u vaš Think4Ever radni prostor, gdje radi na Think4Everovu poslužitelju aplikacije i bazi podataka s javnim URL-om. Cjelovit vodič pogledajte u <a href="/hr/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Kako dizajnirati u Thinku, a kodirati u Claudeu</a>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-10.jpg" alt="Kako želite graditi?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ostatak ovog koraka koristi <strong>Think4Ever Agents</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Planirajte izgradnju</h3>
<ol class="list-decimal pl-6 space-y-4">
<li>U <strong>From Design &mdash; audit and plan</strong> označite faze koje se trebaju izgraditi sada. Faze plana razvoja dolaze iz vašeg dizajna. Aplikacija za mirovinu imala je tri: MVP; AI Advice, Advisor Portal &amp; Monitoring; i Monetization, Documents &amp; Compliance Depth.</li>
<li>Neobavezno recite Think4Everu na što se usredotočiti, na primjer izbor tehnološkog stacka, obavezne značajke ili što preskočiti.</li>
<li>Kliknite <strong>Draft plan</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-11.jpg" alt="From Design audit and plan" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>Pregledajte plan.</strong> Svaki korak navodi stranice, API-je i podatke koje će izgraditi, koji agent to radi (na primjer Developer ili Database) i UI zaslon koji implementira. Poništite oznaku svakog koraka koji ne želite, a zatim kliknite <strong>Confirm and run</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-12.jpg" alt="Pregled plana" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Gledajte kako se gradi</h3>
<p>Agenti prolaze kroz plan korak po korak. Napredak se prikazuje u chatu, s brojačem poput <strong>22/22</strong>, a datoteke se pojavljuju u <strong>Exploreru</strong> kako se pišu. Kontrolna lista <strong>What's next?</strong> označava <strong>Develop the app</strong> i <strong>Run the app</strong> kao gotove kad izgradnja završi i aplikacija radi.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-13.jpg" alt="IDE za generiranje koda" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pokrenite i poboljšajte</h3>
<p>Kliknite <strong>Open App</strong> da biste koristili aplikaciju koja radi. Aplikacija za mirovinu otvorila se s vođenim četverokoračnim uvođenjem: About You, Assets &amp; Debts, Import &amp; Link i Your Goals.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-14.jpg" alt="Aplikacija koja radi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Aplikacija koja radi je ishod izgradnje, a ne dokaz da je svaki zahtjev ispunjen. Pregledajte generirane datoteke, isprobajte glavne tijekove i provedite funkcionalno testiranje i testiranje kvalitete prije implementacije u produkciju.</p>

<p class="mt-4">Odavde koristite <strong>Improve &amp; maintain</strong> za prijavu problema i dodavanje značajki. Prvo promijenite dizajn, a Think4Ever održava kod usklađenim s njim.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Savjeti i česta pitanja</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Napišite cilj kao ishod.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Recite što korisnici trebaju moći raditi i što mora ostati istina, a ne koji framework koristiti. ThinkBrain pretvara ishode u uloge, tijekove rada, pravila i kriterije prihvaćanja.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Koristite Let AI decide kad niste sigurni.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>U analizi zahtjeva možete prepustiti ThinkBrainu da odabere za bilo koje pitanje i naknadno pregledati njegov izbor.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Pregledajte prije gradnje.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Svaka faza čeka vas: odobravate zahtjeve, pregledavate koncept, provjeravate zaslone i potvrđujete plan izgradnje. Ništa se ne izvodi dok vi to ne kažete.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Dizajnirajte zaslone prije kodiranja.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Gradnja zaslon po zaslon prema planiranom UI-ju daje bolje rezultate nego prepuštanje alatu za kodiranje da izmisli zaslone. To vrijedi bez obzira pišu li kod Think4Ever agenti ili vanjski alat.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Trebam li postojeći kod ili specifikacije?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ne. Možete krenuti od jedne rečenice. Priložite specifikacije, mockupe ili Jira stavke ako ih imate, a ThinkBrain ih koristi kako bi dizajn utemeljio na njima.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mogu li prvo izgraditi samo dio aplikacije?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Da. Pri planiranju izgradnje označite samo faze plana razvoja koje želite sada, a ostale dodajte kasnije.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mogu li koristiti vlastiti alat za kodiranje?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Da. Claude Code, Cursor, Codex i drugi MCP alati grade iz istog nacrta na vašoj vlastitoj pretplati, bez trošenja Think4Ever kredita. Pogledajte <a href="/hr/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Kako dizajnirati u Thinku, a kodirati u Claudeu</a>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kod je promijenjen izvan Think4Evera?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Zatražite od Think4Evera novo skeniranje koda. Ažurira strukturu projekta i koncepte kako bi se nacrt ponovno poklapao s kodom.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Već imate bazu koda?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Na početku odaberite <strong>Analyze existing code</strong>. Think4Ever pretvara vaš projekt u vizualnu kartu sustava koja se može pregledati.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">Spremni isprobati? Počnite besplatno na <a href="/hr/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> i odaberite <strong>Design from intent</strong>.</p>
</section>
