---
title: "Spec Drift: Ang Tahimik na Pagkabigo ng Agentic Coding"
description: "Hindi pagsunod ang context: bakit kailangan ng mga coding agent ng design bilang harness, at kung paano ibinabalik ng Gap Analysis ang code sa nilayon mo."
date: "Nobyembre 23, 2026"
readTime: "6 min na pagbabasa"
category: "Produkto"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Ang pagbibigay sa coding agent ng detalyadong context, kahit kumpletong design, ay hindi nangangahulugang bubuuin nito ang application na nasa isip mo. May bubuuin itong tumatakbo, habang tahimik na lumilihis sa specification. Tinatawag namin itong spec drift, at hindi ang agent ang magsasabi sa iyo tungkol dito.</p>
<p class="mt-4">Binuo namin ang Gap Analysis ng think4ever, ang pinakabago naming feature, para mahuli ito. Narito ang nakita nito sa isang totoong proyekto.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ang nakita namin</h2>
<p>Ikinonekta namin ang totoong proyekto ng isang customer sa Claude Code sa pamamagitan ng Think MCP server. Nandoon ang buong design para mabasa ng agent: mahigit 100 screen, 34 business flow, 92 business rule, 26 role at 126 data object. Binasa ito ng Claude Code at binuo ang app, phase por phase.</p>
<p class="mt-4">Pagkatapos ay sinukat namin ang code laban sa design. Nakita ng unang analysis ng isang phase na 72% ng design ang nasa code. Nakita ng unang analysis ng sumunod na phase na 8%.</p>
<p class="mt-4">Hindi ito mahinang prompt o kulang na spec. Nasa agent ang lahat. Ang mga agwat ay iyong mukhang tapos pero hindi pala:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Mga screen at field na kulang, habang gumagana ang mga pangunahing screen.</li>
<li>Mga flow na huminto sa happy path, na hindi kailanman nabuo ang mga exception, approval at mga susunod na hakbang.</li>
<li>Mga business rule na hindi ipinapatupad, kahit nasa design na binasa ng agent.</li>
<li>Mga function na tama ang pangalan pero walang laman ang katawan, na mukhang tapos sa isang buod.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bakit ito nangyayari</h2>
<p>Hindi ito kapintasan ng isang tool. Ganito gumagana ang mga coding agent ngayon:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Ino-optimize nila ang "tumatakbo".</strong> Sinasabi ng mga compiler, test at browser sa agent na gumagana ang code. Walang nagsasabi rito na kumpleto ang code.</li>
<li><strong>Lumilihis ang context, kaya lumilihis ang code sa spec.</strong> Malaki ang totoong design. Sa mahabang session, nawawala ang mga bahagi nito sa working memory ng agent, at pinupunan ng mga makatwirang palagay ang mga agwat. Ang context drift ang sanhi; ang spec drift ang resulta.</li>
<li><strong>Ang "tapos" ay sariling ulat.</strong> Ang agent ang nagpapasya kung kailan hihinto, at siya ang nagbibigay ng grado sa sarili niyang trabaho.</li>
</ul>
<p class="mt-4">Hindi pagsunod ang bilis at context. Tahimik ang spec drift: kung walang independiyenteng pagsusuri laban sa design, nananatiling hindi nakikita ang agwat sa pagitan ng "tumatakbo" at "ito ang intensyon namin" hanggang matuklasan ito ng mga user.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ang design ang harness</h2>
<p>Ito ang pinakamatibay na argumento para mag-design muna. Kung walang design, ad hoc ang agentic coding: iniimbento ng agent ang mga screen, data at flow habang tumatakbo, at walang makapagsasabi kung ano ang kulang, dahil walang tumutukoy kung ano ang dapat naroon.</p>
<p class="mt-4">Sa design sa think4ever, may depinisyon ang "tapos". Pero ang pag-abot ng design sa agent ay nagbibigay lang ng context. Kailangan din ng harness ng feedback loop na sumusukat sa code laban sa design at nagbabalik ng mga agwat. Iyon ang idinaragdag ng Gap Analysis.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ipinakikilala ang Gap Analysis ng think4ever</h2>
<p>Ang Gap Analysis ang pinakabagong feature ng think4ever. Ipinapakita nito kung ano ang nabuo at ano ang kulang pa: inihahambing nito ang think4ever design mo sa code sa proyekto mo at naglalagay ng porsyento sa bawat bahagi nito.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Binibigyan ng score ang bawat bahagi ng design:</strong> mga screen hanggang sa bawat field at button, mga business flow hakbang por hakbang, mga data object, business rule, API endpoint, role, at iba pa. Pula kung halos kulang, orange kung bahagyang nabuo, berde kung nabuo.</li>
<li><strong>May dahilan ang bawat score:</strong> kung ano ang nakita, ano ang kulang, at ang mismong code, na may marka sa agwat.</li>
<li><strong>Nagiging mga task ang mga finding:</strong> inilalagay ng "Create tasks from the findings" ang bawat agwat sa task board, na may sub-task para sa bawat kulang na punto.</li>
<li><strong>Gumagana mula sa coding agent mo:</strong> Makakapagsimula ng analysis ang Claude Code, Cursor o Codex, mababasa ang mga agwat at maaayos ang mga ito sa pamamagitan ng MCP, halimbawa "Isara ang mga agwat ng task na ito at suriin muli."</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ang saradong loop</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">Design &rarr; Build &rarr; Ibalik ang code &rarr; Gap Analysis &rarr; Mga Task &rarr; Ayusin &rarr; Suriin muli</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>Mag-design sa think4ever:</strong> concept, flow, data, patakaran at mga UI screen.</li>
<li><strong>Bumuo</strong> gamit ang Claude Code sa pamamagitan ng MCP, o Cursor, Codex o ang mga agent ng think4ever.</li>
<li><strong>Ibalik ang code</strong> sa think4ever at patakbuhin ang Gap Analysis laban sa design.</li>
<li><strong>Gawin ang listahan ng task</strong> mula sa mga finding.</li>
<li><strong>Ibigay ang mga task sa Claude Code</strong> para ayusin, saka ibalik ang naayos na code.</li>
<li><strong>Suriin muli</strong> at ulitin hanggang maging berde ang mahahalagang bahagi.</li>
</ol>
<p class="mt-4">Ang coding agent ang gumagawa ng trabaho. Ang design ang nagpapasya kung kailan ito tapos.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Sa praktika: isang totoong proyekto sa siklo</h2>
<p>Ang mga screen sa ibaba ay mula sa totoong proyekto ng isang customer, isang manufacturing ERP na dinisenyo sa think4ever at na-code ng Claude Code sa pamamagitan ng MCP, na dumadaan sa siklong ito. Naka-blur ang mga nakakakilalang detalye.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Phase</th><th class="py-3 px-4 font-bold border-b border-gray-200">Unang analysis</th><th class="py-3 px-4 font-bold border-b border-gray-200">Pagkatapos isara ang mga agwat</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Phase 2</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">94% pagkalipas ng isang araw</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Phase 3</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%, saka 95% pagkalipas ng dalawang araw</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Gap Analysis sa think4ever: bawat analysis ay itinatabi ayon sa petsa at phase, kasama ang score ng bawat bahagi ng design." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Bawat analysis ay itinatabi ayon sa petsa at phase: ang Phase 3 ay mula 8% hanggang 87% hanggang 95%, at ang Phase 2 mula 72% hanggang 94%.</figcaption>
</figure>
<p class="mt-4">Sa 95%, nabuo ang bawat isa sa 90 item sa phase. Pero natuklasan pa rin ng analysis ang pinakamahalaga: ang mga business rule. Hindi ni-lock ng pagkumpirma sa cut plan ito ayon sa design, at walang landas ng pagtanggi sa code ang patakarang "walang paghahalo ng kulay sa isang lay". Ito ang mga agwat na nakakapasa sa demo pero bumabagsak sa production, at hindi ito na-flag ng sariling pakiramdam ng agent na "tapos na".</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="Ang resulta ng 95% na Gap Analysis: 90 item ang nasuri, na may mga natitirang agwat sa patakaran na nakasaad sa buod." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Ang 95% na analysis: 90 item ang sinuri laban sa mahigit 1,100 file, na may mga natitirang agwat sa patakaran na nakasaad sa buod.</figcaption>
</figure>
<p class="mt-4">Ang natitirang 65 bukas na punto ay naging 65 task na may 53 sub-task, nang hindi nagpapatakbo ng agent o gumagamit ng credit. Ibinibigay ang mga task sa Claude Code para ayusin, bumabalik ang code, at sinusuri ulit ito ng Gap Analysis.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="Ang dialog na Create tasks from the findings, na ginagawang 65 task na may 53 sub-task ang 65 bukas na punto." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Create tasks from the findings: ang bawat agwat ay nagiging task para sa team o sa coding agent.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ang aral</h2>
<p>Huwag hilingin sa coding agent na husgahan kung binuo nito ang intensyon mo. Bigyan ito ng design, saka sukatin ang code laban sa design na iyon, sa bawat pagkakataon.</p>
<p class="mt-4">Mabilis at may kakayahan ang mga coding agent, at mas pinahuhusay sila ng design sa pamamagitan ng MCP. Pero kahit may buong context, hindi nila maaasahang mabubuo ang nilalayong application. Tinutukoy ng design kung ano ang ibig sabihin ng "tapos". Sinusukat ito ng Gap Analysis, ginagawang mga task ang mga agwat, at isinasara ang loop hanggang tumugma ang code sa design.</p>
<p class="mt-4">Subukan ang Gap Analysis ng think4ever sa sarili mong proyekto: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Alamin pa</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Dokumentasyon ng Gap Analysis</a>: paano magpatakbo ng analysis, basahin ang mga resulta at isara ang mga agwat</li>
<li><a href="/fil/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Tutorial: Mag-design sa Think, Mag-code sa Claude</a>: ikonekta ang Claude Code sa think4ever design mo sa pamamagitan ng MCP</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP kasama ang Claude Code</a>: setup at mga tool</li>
<li><a href="/fil/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">White paper: Think Design, Muling Pagtukoy sa AI Coding Harness</a>: bakit ang design ang harness</li>
<li><a href="/fil/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Architecture-first na agentic development gamit ang think4ever</a></li>
<li><a href="/fil/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">Gamitin ang Blueprint</a>: paggamit ng mga design artifact ng think4ever sa buong SDLC</li>
</ul>
</section>
</div>
