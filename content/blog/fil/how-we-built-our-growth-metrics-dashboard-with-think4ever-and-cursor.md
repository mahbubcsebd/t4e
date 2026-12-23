---
title: "Paano Namin Binuo ang Growth Metrics Dashboard Gamit ang Think4Ever at Cursor"
seoTitle: "Ang Growth Dashboard Namin, Gawa sa Think4Ever at Cursor"
description: "I-design ang system sa Think4Ever, ibigay ang build brief sa Cursor at suriin ang resulta laban sa design. Ganito namin binuo ang internal na growth metrics dashboard namin sa loob ng dalawang araw."
seoDescription: "Mag-design sa Think4Ever, ibigay ang build brief sa Cursor at suriin ang resulta. Ganito namin binuo ang growth dashboard namin sa dalawang araw."
date: "Nobyembre 17, 2026"
readTime: "8 min na pagbabasa"
category: "Produkto"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Ang bawat internal na tool sa Think4Ever ay nagsisimula bilang design sa Think4Ever at nagtatapos bilang code na isinulat ng AI coding agent. Dini-design namin ang system sa Think4Ever, saka ibinibigay ang build brief sa agent na bagay sa trabaho: Codex, Claude o, sa post na ito, Cursor.</p>
<p class="mt-4">Narito ang isang totoong halimbawa: ang dashboard na ginagamit ng leadership team namin para makita kung paano lumalago ang Think4Ever. Sinusunod nito ang parehong pattern ng tutorial naming <a href="/fil/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Mag-design sa Think, Mag-code sa Codex</a>, na ang Cursor ang nagsusulat ng code.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Ang natapos na dashboard: lahat ng data source sa iisang lugar." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Ang natapos na dashboard: lahat ng data source sa iisang lugar.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ang problema: nasa walong lugar ang mga numero namin</h2>
<p>Nakakalat sa walong tool ang growth data namin, na bawat isa ay sumusukat sa ibang bahagi ng funnel, na may magkakapatong na bilang at walang madaling paraan para i-deduplicate ang mga ito. Gusto ng leadership ng iisang view kung paano ang acquisition at conversion, at kung saan ang pinakamalaking friction, mula sa sandaling makakita ang isang tao ng ad hanggang sa paggawa niya ng proyekto.</p>
<p class="mt-4">Kaya nagpasya kaming bumuo ng iisang dashboard na:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Sumusubaybay ng mga bagong account kada buwan at ng buong funnel, mula ad impression hanggang paggawa ng proyekto</li>
<li>Nagpapakita ng ad spend ayon sa platform at mga pagbisita sa landing page ayon sa channel</li>
<li>Kumukuha ng data mula sa HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn at Google Ads</li>
<li>Pinapayagan lang ang team namin na mag-sign in, gamit ang company single sign-on</li>
</ul>
<p class="mt-4">Sa loob, may isa sa tatlong role ang bawat tao:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Role</th><th class="py-3 px-4 font-bold border-b border-gray-200">Sino</th><th class="py-3 px-4 font-bold border-b border-gray-200">Ano ang magagawa nila</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">Ang team na bumubuo ng dashboard</td><td class="py-3 px-4">Lahat: magkonekta at mag-sync ng mga data source, mag-edit ng data at maghanda ng mga metric para sa leadership</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">Leadership at sinumang nangangailangan ng mga numero</td><td class="py-3 px-4">Tingnan ang bawat metric</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">Ang marketing team</td><td class="py-3 px-4">Lahat ng magagawa ng reader, dagdag ang ad loader: mag-upload ng ad nang minsan at i-publish ito sa Meta, LinkedIn at Google Ads</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hakbang 1: I-design ito sa Think4Ever</h2>
<p>Hindi kami nagsimula sa code editor. Nagsimula kami sa Think4Ever, gamit ang Design from intent.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Ilarawan ang layunin.</strong> Isinulat namin ang mga metric na gusto namin, kung paano hahatiin ang mga ito sa mga seksyon, sino ang gagamit ng dashboard at ano ang hitsura ng "tapos".</li>
<li><strong>Ayusin muna ang malalaking desisyon.</strong> Inilabas agad ng Think4Ever ang mga bukas na tanong: gaano kadalas mag-refresh ang data, aling database ang gagamitin, paano tutukuyin ang active user at paano ikokonekta ang bawat data source.</li>
<li><strong>Sagutin ang mga tanong sa requirements.</strong> Sa tatlong round, natukoy namin ang mga depinisyon ng metric, saklaw ng petsa at mga patakaran sa access. Pinayagan lang naming magpasya ang AI kung saan walang halaga ang pagpili.</li>
<li><strong>Aprubahan ang blueprint.</strong> Sinuri namin ang mga layunin, role, patakaran, workflow at teknikal na desisyon, saka kami nag-click ng Approve &amp; Build.</li>
<li><strong>Suriin ang mga screen.</strong> Ginawa ng Think4Ever ang lahat ng siyam na screen, mula sign-in hanggang timeline notes. Sinuri namin ang mga ito sa Preview Designs at inayos ang mga agwat bago pa magkaroon ng code.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Mga requirement: mga layunin, role at feature, napagkasunduan bago ang anumang code." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Mga requirement: mga layunin, role at feature, napagkasunduan bago ang anumang code.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Ang blueprint sa Think4Ever: bawat screen at block ng dashboard." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Ang blueprint sa Think4Ever: bawat screen at block ng dashboard.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="Ang siyam na nabuong screen, handa nang suriin." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Ang siyam na nabuong screen, handa nang suriin.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Ang screen ng Data Sources ayon sa design sa think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Ang screen ng Data Sources ayon sa design sa Think4Ever.</figcaption>
</figure>
<p class="mt-4">Ang resulta ay iisang pinagmumulan ng katotohanan: bawat metric ay may depinisyon at bawat screen ay napagkasunduan. Iyon ang nagpabilis sa susunod na hakbang.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hakbang 2: Ibigay ang design sa Cursor</h2>
<p>Kapag aprubado na ang design, hinayaan naming ang Cursor ang magsulat ng code. Binabasa ng Cursor ang design nang diretso mula sa Think4Ever sa pamamagitan ng MCP, kaya walang nawawala sa copy-and-paste na spec. Ipinapaliwanag ng <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP docs</a> namin kung paano ikonekta ang Claude, Codex at Cursor.</p>
<p class="mt-4"><strong>Ikonekta ang Cursor nang minsan.</strong> Sa proyekto, buksan ang MCP &amp; Tools at gumawa ng access token. Idagdag ang Think4Ever server sa mga MCP setting ng Cursor, i-restart ang Cursor at tiyaking nalo-load ang mga tool ng Think4Ever. Pareho ang mga hakbang sa tutorial naming <a href="/fil/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Mag-design sa Think, Mag-code sa Codex</a>.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="Ibinibigay sa iyo ng Think4Ever ang setup snippet para sa Cursor. Minsan lang ipinapakita ang token mo." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Ibinibigay sa iyo ng Think4Ever ang setup snippet para sa Cursor. Minsan lang ipinapakita ang token mo.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="Nakakonekta ang Think4Ever sa Cursor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Nakakonekta ang Think4Ever sa Cursor.</figcaption>
</figure>
<p class="mt-4"><strong>Kopyahin ang build brief.</strong> Sa UI Designs, i-click ang Build UI at kopyahin ang brief. Sinasabi nito sa agent na i-load ang concept, teknikal na requirement at mga screen design bago magsulat ng anumang code.</p>
<p class="mt-4"><strong>Magsimula sa walang lamang folder.</strong> Nagbukas kami ng bagong folder sa Cursor, idinikit ang brief at hinayaan ang Cursor na kunin ang design.</p>
<p class="mt-4">Mula roon, bumuo ang Cursor ng Node.js at Express app na may MySQL database at plain JavaScript na frontend. Ikinonekta nito ang mga data source at binuo ang bawat screen ayon sa mga aprubadong design. Tumatakbo ang build sa Cursor, kaya hindi ito gumagamit ng credit ng Think4Ever.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Binubuo ng Cursor ang dashboard mula sa design ng think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Binubuo ng Cursor ang dashboard mula sa design ng Think4Ever.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Pagbabalik ng code</h3>
<p>Para manatiling magkaayon ang design at code, ikinonekta namin ang proyekto sa GitHub sa pamamagitan ng version control ng Think4Ever. Isang push mula sa Cursor at isang pull sa Think4Ever, at binasa ng Think4Ever ang code at minapa ang binuo ng Cursor.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Ang code ng dashboard sa GitHub." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Ang code ng dashboard sa GitHub.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="Binabasa pabalik ng Think4Ever ang code at minamapa ito sa design." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Binabasa pabalik ng Think4Ever ang code at minamapa ito sa design.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Paano nagtutugma ang mga piraso: bawat source ay napupunta sa iisang database bago basahin ng dashboard." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Paano nagtutugma ang mga piraso: bawat source ay napupunta sa iisang database bago basahin ng dashboard.</figcaption>
</figure>
<p class="mt-4">Sinuri rin ng Think4Ever ang code laban sa sarili naming mga build rule. Na-flag nito na nasa iisang server file ang lahat ng API route sa halip na magkakahiwalay na folder. Ayos lang iyon para sa internal na tool sa ngayon, at sasabihin sa amin ng production hardening review namin kung dapat itong hatiin bago lumaki.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hakbang 3: Suriin ito laban sa design</h2>
<p>Dahil nasa Think4Ever ang design, may malinaw na sagot ang "tapos na ba?". Hiniling namin sa Cursor na suriin ang gawa nito laban sa blueprint:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Bawat screen sa mga design ay may page</li>
<li>Tugma ang mga depinisyon ng metric sa code sa mga napagkasunduan namin</li>
<li>Ipinapatupad ang mga role: hindi makakapag-edit ng data o makakapag-sync ng mga source ang mga reader</li>
<li>Bawat chart ay may empty, loading at error state</li>
<li>Pumapasa ang mga test at ang build mula sa malinis na checkout</li>
</ul>
<p class="mt-4">Kapag lumihis ang code, hindi kami nakipagtalo sa agent. Sinabihan namin itong i-reload ang mga kaugnay na screen at patakaran mula sa Think4Ever at ayusin ang agwat. Kapag gusto naming magbago, ginagawa muna namin sa design, saka pinapa-rebuild sa Cursor mula sa na-update na brief.</p>
<p class="mt-4">Mula sa unang prompt hanggang sa dashboard na ginagamit ng team araw-araw, dalawang araw ang inabot, kasama ang mga pagbabagong sabay na ginawa ng mga miyembro ng team.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Isang design, maraming coding agent</h2>
<p>Hindi minsanang proyekto ang dashboard. Sinusunod ng bawat internal na tool na binubuo namin ang parehong loop: mag-design sa Think4Ever, bumuo gamit ang AI coding agent na bagay sa trabaho, at suriin ang resulta laban sa design.</p>
<p class="mt-4">Nagagawa naming pumili ng agent kada proyekto nang hindi binabago ang paraan ng pagtatrabaho namin: Cursor kapag gusto naming manatili sa editor, Codex para sa mahahabang autonomous na takbo, at Claude para suriin ang tool at humanap ng mga agwat sa lohika nito. Para gamitin ang Claude Code bilang tagabuo, tingnan ang tutorial naming <a href="/fil/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Mag-design sa Think, Mag-code sa Claude</a>. Pareho pa rin ang design, mga patakaran at checklist.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Isang design sa Think4Ever ang nagpapakain sa bawat coding agent." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Isang design sa Think4Ever ang nagpapakain sa bawat coding agent.</figcaption>
</figure>
<p class="mt-4">Kabilang sa iba pang tool na binuo namin sa ganitong paraan ang tool para sa early builders program namin at ang Research Hub, na sumusubaybay sa nagawa na namin at sa kung ano pa ang kulang.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ang natutunan namin</h2>
<p><strong>Tukuyin ang mga metric bago ang code.</strong> Karamihan sa mga bug ng dashboard ay mga bug sa depinisyon. Ang pagsang-ayon kung ano ang bilang na active user habang nasa requirements ay nakatipid sa amin ng rework.</p>
<p class="mt-4"><strong>Baguhin ang design, hindi ang prompt.</strong> Kapag may kailangang baguhin, i-update ito sa Think4Ever at i-rebuild. Ang design ang nananatiling pinagmumulan ng katotohanan.</p>
<p class="mt-4"><strong>Panatilihing bago ang brief.</strong> Kopyahin itong muli tuwing babaguhin ang design o lilipat ng proyekto, kung hindi ay luma ang bersyong pinagtatrabahuhan ng agent.</p>
<p class="mt-4"><strong>Ituring na password ang mga token.</strong> Ilayo ang mga ito sa code at screenshot, at bawiin ang anumang tumagas.</p>
<p class="mt-4"><strong>Gamitin ang bawat tool sa pinakamahusay nitong gawin.</strong> Mas marami nang AI agent kaysa dati. Ang trabaho ay malaman kung alin ang bagay sa bawat gawain at ikonekta ang mga ito. Pinadadali ito ng Think4Ever at pinipigilang mawala ang context.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Subukan mo mismo</h2>
<p>Pumili ng isang internal na tool na matagal mo nang ipinagpapaliban. I-design ito sa Think4Ever, ikonekta ang paborito mong coding agent at hayaang bumuo mula sa brief. Puwede kang <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">magsimula nang libre</a>, na may 500 credit.</p>
<p class="mt-4">Gusto ng hakbang-hakbang na setup? Tingnan ang tutorial namin, <a href="/fil/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Mag-design sa Think, Mag-code sa Codex</a>. Gumagana rin para sa Cursor ang parehong mga hakbang.</p>
</section>
</div>
