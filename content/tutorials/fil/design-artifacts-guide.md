---
title: "Paggamit sa Blueprint"
description: "Paano gamitin ang mga design artifact na binubuo ng Think4Ever, ayon sa SDLC phase at role: mga requirement, flow, rule, data, architecture, UI design at readiness report."
seoDescription: "Paano gamitin ang mga design artifact ng Think4Ever ayon sa phase at role: requirement, flow, rule, data, architecture, UI at readiness report."
category: "Design at Build"
readTime: "8 min na pagbabasa"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pangkalahatang-tanaw</h2>
<p>Bawat proyekto ng Think4Ever ay gumagawa ng Living Blueprint: mga requirement, flow, rule, data, architecture at screen, lahat ay magkakaugnay at nare-review. <strong>Tungkol ang gabay na ito sa gagawin mo sa mga artifact na iyon kapag mayroon ka na nito</strong>: alin ang mahalaga sa bawat yugto ng delivery, sino ang dapat magbukas ng alin, at ano ang natitipid ng team.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Daan ng delivery:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Business intent</span>
<span class="text-gray-400">o</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Umiiral na code</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Living Blueprint</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Bumuo gamit ang anumang agent</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">I-verify at i-harden</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Magbago nang ligtas</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ginawang mura ng AI ang code. Pinananatili ng blueprint na tama ito.</h2>

<p>Gumagana ang mga coding agent batay sa anumang nasa session nila. Bawat tao ay nakakakita ng sarili nilang hiwa ng system. Ang mga design artifact ng Think4Ever ang nakabahaging talaan na binabasa ng dalawa, kaya ang desisyong ginawa sa requirements review ay ang parehong desisyong binubuo ng agent pagkalipas ng tatlong linggo.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Linaw</h3>
<p class="text-sm text-gray-600">Iisang system ang nakikita ng lahat, sa tanaw na akma sa role nila: flow para sa analyst, ERD para sa engineer, readiness score para sa leader.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Pagkakaugnay</h3>
<p class="text-sm text-gray-600">Bawat agent at bawat developer ay bumubuo mula sa parehong nare-review na spec, na kinukuha sa MCP papunta sa Claude Code, Cursor, Codex o sa sariling mga agent ng Think4Ever.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Kontrol</h3>
<p class="text-sm text-gray-600">Sinusuri muna ang mga pagbabago laban sa mga aprubadong rule at flow, kaya lumilitaw ang salungatan sa review sa halip na sa production.</p>
</div>
</div>

<p class="mt-4">Parehong mga artifact ang lumalabas kahit magsimula ka sa isang pangungusap ng business intent (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) o sa isang repository (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>). Iyon ang nagpapagamit sa mga ito sa buong lifecycle: ang mga bagong build at minanang system ay naiilarawan sa parehong paraan.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ang laman ng blueprint, at ang tanong na sinasagot ng bawat isa</h2>

<p>Labintatlong artifact sa limang pamilya. Pinangangalanan ng bawat card ang tanong na nilulutas nito, kung paano ito gamitin, at sino ang pinakamakikinabang.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Intent <span class="text-sm font-normal text-gray-500 ml-2">Ano ang binubuo natin, at para kanino?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Requirements</h4>
<span class="text-xs text-gray-500">tab &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Nagkasundo ba tayo sa layunin bago may sumulat ng code?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Laman</strong> Mga layunin, user role, epic, feature at user story, binuo ng ThinkBrain mula sa objective at mga sagot mo, saka inaprubahan mo.</div>
<div><strong class="text-gray-900 block font-semibold">Gamitin ito para</strong> Alisin ang tsek sa scope na ayaw mo, i-lock ang MVP, at bigyan ang bawat sumunod na artifact ng iisang pagmumulan.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Para sa:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Business manager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Leader</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Concept map</h4>
<span class="text-xs text-gray-500">tab &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ano ang mga pangunahing bahagi, at paano sila nagkakaugnay?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Laman</strong> Mga concept block para sa bawat screen at building block, naka-grupo ayon sa module, bawat isa ay may buod sa payak na wika, mga field, aksyon, koneksyon at roadmap phase.</div>
<div><strong class="text-gray-900 block font-semibold">Gamitin ito para</strong> Suriing kumpleto ang design sa gamit, imapa ang mga dependency, at i-onboard ang isang tao nang hindi binabasa ang code.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Para sa:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Architect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Developer</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Business manager</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Functional architecture</h4>
<span class="text-xs text-gray-500">tab &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ano ba talaga ang ginagawa ng application na ito, mula simula hanggang dulo?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Laman</strong> Lahat ng screen at flow na namapa mula simula hanggang dulo bilang iisang application concept.</div>
<div><strong class="text-gray-900 block font-semibold">Gamitin ito para</strong> Gabayan ang mga stakeholder sa buong product sa iisang tanaw, o unawain ang minanang app nang hindi binubuksan ang code.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Para sa:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Business manager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partner</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Behavior <span class="text-sm font-normal text-gray-500 ml-2">Paano ito dapat gumana, at ano ang dapat laging totoo?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Mga business flow</h4>
<span class="text-xs text-gray-500">tab &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ano ang nangyayari, hakbang-hakbang, kapag ginawa ito ng user?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Laman</strong> Bawat proseso mula trigger hanggang resulta: mga actor, may-numerong hakbang, desisyon, success at failure path, at data na hinahawakan.</div>
<div><strong class="text-gray-900 block font-semibold">Gamitin ito para</strong> Hanapin ang mga UX gap bago ang build, at hanguin ang mga test scenario diretso mula sa success at failure path.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Para sa:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Business manager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Developer</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Mga business rule</h4>
<span class="text-xs text-gray-500">tab &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Anong logic ang namamahala sa negosyo, hiwalay sa code?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Laman</strong> Payak na wika at maikling expression, uri ng rule, severity, roadmap phase, mga naka-link na object/flow, at gawi kapag nilabag.</div>
<div><strong class="text-gray-900 block font-semibold">Gamitin ito para</strong> I-review kasama ang business owner, mahuli ang logic na walang sumulat, at suriin ang mga iminumungkahing pagbabago laban sa aprubadong intent.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Para sa:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Business manager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Security</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Developer</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Mga role at permission</h4>
<span class="text-xs text-gray-500">tab &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Sino ang makakakita at makakagawa ng ano?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Laman</strong> Mga uri ng user at pinapayagang aksyon, na bumubuo ng access control list para sa frontend at mga API.</div>
<div><strong class="text-gray-900 block font-semibold">Gamitin ito para</strong> Ayusin ang access bago pa may code, saka subukan at i-audit laban dito.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Para sa:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Security</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Structure <span class="text-sm font-normal text-gray-500 ml-2">Anong mga bahagi ito, at saan pupunta ang data?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Mga data object</h4>
<span class="text-xs text-gray-500">tab &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ano ang mga pangngalan ng system na ito?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Laman</strong> Mga entity na may field, uri at key, at mga ugnayan (hal. ang pet ay kabilang sa category; mga order kada pet).</div>
<div><strong class="text-gray-900 block font-semibold">Gamitin ito para</strong> Ibigay sa bawat agent ang totoong schema para walang mag-imbento nito.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Para sa:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Developer</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architect</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Integration maps &amp; APIs</h4>
<span class="text-xs text-gray-500">tab &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ano ang kinakausap natin sa labas ng system?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Laman</strong> Mga panlabas na system (payment, AI model, identity), mga punto ng palitan ng data, API endpoint, lifecycle event at config.</div>
<div><strong class="text-gray-900 block font-semibold">Gamitin ito para</strong> Maagang mapansin ang panganib ng third party at mga pagbabago sa contract, at planuhin ang mga environment.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Para sa:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Architect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Security</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Developer</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Technical architecture &amp; diagrams</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Paano ito binuo, at paano gumagalaw ang data?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Laman</strong> Mga component ayon sa layer na naka-link sa mga source file, kasama ang mga diagram (ERD, DFD, security, infra, sequence, stack).</div>
<div><strong class="text-gray-900 block font-semibold">Gamitin ito para</strong> I-review ang mga desisyon sa design, ipaliwanag sa mga auditor, at panatilihing laging kasabay ng code ang mga diagram.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Para sa:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Architect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Security</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Leader</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Experience <span class="text-sm font-normal text-gray-500 ml-2">Ano ang makikita ng mga tao?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Mga UI design</h4>
<span class="text-xs text-gray-500">tab &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ito ba ang product na inaprubahan natin, bago tayo magbayad para buuin ito?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Laman</strong> Isang screen kada concept block, interactive na preview ng lahat ng screen, mga tanaw sa desktop/tablet/mobile, point-and-ask na mga edit.</div>
<div><strong class="text-gray-900 block font-semibold">Gamitin ito para</strong> Makakuha ng sign-off nang maaga sa itsura at flow; bumubuo ang mga coding agent screen por screen laban sa planadong UI.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Para sa:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Business manager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Developer</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Leader</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Delivery &amp; assurance <span class="text-sm font-normal text-gray-500 ml-2">Ano ang ise-ship natin, sa anong pagkakasunod, at handa na ba ito?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Requirements docs</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ano ang ipapadala ko sa stakeholder na hindi magla-log in?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Laman</strong> Concept Summary, Functional Spec, Technical Spec at Database Design, na nire-regenerate mula sa live na blueprint.</div>
<div><strong class="text-gray-900 block font-semibold">Gamitin ito para</strong> Magbigay ng pormal na spec sa mga sponsor, kliyente at auditor na tumutugma sa talagang nabuo.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Para sa:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Leader</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partner</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Business manager</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Roadmap phases &amp; build plan</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ano ang unang bubuuin natin, at sino ang bubuo nito?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Laman</strong> Mga phase na hinango sa design, at nare-review na plan kung saan bawat hakbang ay pinangangalanan ang mga page, API, agent at target na screen.</div>
<div><strong class="text-gray-900 block font-semibold">Gamitin ito para</strong> Mag-release nang paunti-unti, aprubahan ang plan bago tumakbo ang kahit ano, at subaybayan ang progreso hakbang-hakbang.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Para sa:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Business manager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architect</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Leader</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Production readiness report</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ligtas ba itong ilagay sa harap ng mga totoong user?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Laman</strong> 39 na check sa 9 na pillar na may mga finding, readiness score at grade na A&ndash;E, na may Fix findings hand-off sa MCP.</div>
<div><strong class="text-gray-900 block font-semibold">Gamitin ito para</strong> I-gate ang release, unahin ang mga fix ayon sa severity, at panatilihin ang ebidensya ng na-audit.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Para sa:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Security</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Leader</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architect</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Aling artifact ang may halaga sa aling yugto</h2>

<p>Hindi ang blueprint isang design-phase na deliverable na itatabi na lang. Karamihan sa mga artifact ay patuloy na gumagana sa build, test at pagbabago.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Legend:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Primary:</strong> ang artifact ang nagtutulak ng mga desisyon dito
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Suporta:</strong> sinasangguni o pinagtatapatan
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Artifact</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Discover &amp; define</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Design</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Build</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Test &amp; verify</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Release &amp; harden</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Operate &amp; change</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Requirements</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Concept map</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Functional architecture</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Mga business flow</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Mga business rule</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Mga role at permission</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Mga data object</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Integration maps &amp; APIs</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Technical architecture &amp; diagrams</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Mga UI design</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Requirements docs</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Roadmap &amp; build plan</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Production readiness report</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Anim na sandaling may pakinabang ang blueprint</h2>

<p>Sa bawat yugto: ang sandaling kinaroroonan mo, ang mga artifact na bubuksan, ang gagawin mo sa mga ito, at ang babalik sa team. Ang mga screen ay mula sa totoong Think4Ever project; i-click ang alinman para palakihin.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Phase 1 &middot; Discover &amp; Define</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Gawing scope na pinipirmahan ng lahat ang business objective</h3>
<p class="text-sm italic text-gray-600 mb-4">May ideya, brief o Jira backlog ka, at isang silid ng mga taong magkakaiba ang larawan sa isip.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Isulat ang objective bilang outcome.</strong> &ldquo;Customers can request refunds, managers review exceptions, every decision stays visible to the customer.&rdquo; Mag-attach ng mga spec o mag-import mula sa Jira kung mayroon ka.</li>
<li><strong>Sagutin ang mga tanong ng ThinkBrain</strong> sa Requirements Analysis. Gamitin ang <em>Let AI decide</em> kung hindi ka sigurado at i-review ang pinili nito sa ibang pagkakataon.</li>
<li><strong>I-review nang magkakasama ang nabuong Requirements</strong>: mga layunin, role, epic, user story. Alisin ang tsek sa labas ng scope, saka Approve &amp; Build.</li>
<li><strong>Basahin nang malakas ang mga business rule</strong> kasama ang business owner. Ang mga ito ang mga desisyong madalas na naiiwang implicit.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ang makukuha mo</span>
Aprubado at payak na kahulugan ng product na pinagmumulan ng bawat sumunod na artifact at bawat agent. Lumilitaw ang mga hindi pagkakasundo sa isang review, hindi sa sprint demo.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Screen ng Design an application na nagtatanong kung ano ang dapat maisakatuparan ng application, may business objective box at mga handang solution design" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Magsimula sa outcome.</strong> Ang objective box, kasama ang 299 na handang solution design na mapagsisimulan.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Requirements review na naglilista ng nabuong user story na may mga checkbox at button na Approve and Build" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Mag-apruba bago bumuo ng kahit ano.</strong> Mga role, epic at user story, bawat isa ay natsetsekan.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Phase 2 &middot; Design</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Tingnan ang buong system bago magbayad para buuin ito</h3>
<p class="text-sm italic text-gray-600 mb-4">Aprubado na ang mga requirement. Ang tanong ngayon ay kung kumpleto, pare-pareho at mabubuo ang design.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Buksan ang Concept Ready summary.</strong> Binibilang nito ang nabuo: concept block, data object, flow, rule, integration at role.</li>
<li><strong>Daanan ang mga business flow</strong> ng mga pangunahing journey. Tiyaking may success at failure path ang bawat desisyon, at hinahawakan ng bawat hakbang ang tamang data.</li>
<li><strong>Bumuo ng mga UI screen</strong>, isa kada concept block, at i-click ang Preview Designs para i-click-click ang product bilang mockup.</li>
<li><strong>I-review ang architecture at mga data object</strong> kasama ang tech lead. Ayusin dito ang anumang kailangan, sa chat o direktang pag-edit, habang mura pa.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ang makukuha mo</span>
360-degree na tanaw sa application bago ang development: business intent, technical spec, look and feel at operational workflow, magkakaugnay para ang pagbabago sa isa ay lumilitaw sa iba.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Dialog ng Concept Ready sa ibabaw ng concept map na naglilista ng bilang ng concept block, data object, flow, rule, integration at role" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> Para sa halimbawa ng retirement planning, 75 blueprint item mula sa isang talata ng intent.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Canvas ng business flow na nagpapakita ng mga hakbang ng proseso at mga sangay" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Mga business flow</strong> na may mga desisyon at data kada hakbang.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="Tab na UI Designs na may grid ng mga nabuong screen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Mga UI design,</strong> isang screen kada concept block.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Phase 3 &middot; Build</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Ibigay sa bawat coding agent ang parehong nare-review na spec</h3>
<p class="text-sm italic text-gray-600 mb-4">Malapit nang isulat ang code, posibleng ng ilang tao at ilang agent nang sabay.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Piliin kung sino ang bubuo.</strong> Mga Think4Ever agent sa platform, o Claude Code, Cursor, Codex at iba pang MCP tool sa sarili mong subscription. Machine-readable na spec ang blueprint sa alinman.</li>
<li><strong>Ikonekta nang minsan ang agent mo</strong> sa pamamagitan ng MCP &amp; Tools. Binabasa na nito ang mga concept, flow, rule, data object at screen sa halip na manghula.</li>
<li><strong>Magplano ayon sa roadmap phase.</strong> Lagyan lang ng tsek ang mga phase na bubuuin ngayon, i-click ang Draft plan, at i-review ang mga page, API, data, agent at target na screen ng bawat hakbang bago ang Confirm and run.</li>
<li><strong>Bumuo screen por screen</strong> laban sa planadong UI. Ang mga team na lumalaktaw sa UI design ay hinahayaan ang coding tool na mag-imbento ng mga screen, at halata ito.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ang makukuha mo</span>
Nagpapatupad ang mga agent ng tinukoy na system sa halip na bumuo ng bago. Sa isang session ng Claude Code, kumuha ang agent ng 23-entity na ERD at mga pinangalanang rule mula sa Think4Ever at nag-code laban sa mga ito, nang walang muling pagpapaliwanag.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Dialog ng Review plan na naglilista ng mga hakbang ng build na may mga page, API at agent" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>I-review ang plan.</strong> Pinangangalanan ng bawat hakbang kung ano ang binubuo nito at aling agent ang gumagawa. Walang tatakbo hangga't hindi mo kinukumpirma.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Dialog na How do you want to build it na may Claude Code, Cursor, Codex at Think4Ever Agents" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Ang agent mo, ang blueprint namin.</strong> Hindi gumagamit ng credit ng Think4Ever ang mga panlabas na tool.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Think MCP Server na kumokonekta sa Claude Code, Codex, Cursor, VS Code, Gemini CLI at Devin" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Inihahatid ng Think MCP</strong> ang blueprint sa anumang MCP client.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Phase 4 &middot; Test &amp; Verify</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Subukan laban sa inaprubahan, hindi sa naisulat na code</h3>
<p class="text-sm italic text-gray-600 mb-4">Tumatakbo ang app. Ang tumatakbong app ay resulta ng build, hindi patunay na natugunan ang bawat requirement.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Gawing mga test scenario ang mga flow.</strong> Ang trigger, mga actor, hakbang at failure path ng bawat flow ay handa nang test outline.</li>
<li><strong>Subukan ang violation path ng bawat rule.</strong> Tinutukoy ng mga rule nang eksakto kung ano ang dapat mangyari kapag nilabag ang mga ito (tanggihan ng 400, mag-authenticate muli, i-reformat), kaya nakasulat na ang inaasahang resulta.</li>
<li><strong>Suriin ang access laban sa Roles &amp; permissions,</strong> isang role bawat beses.</li>
<li><strong>Ihambing ang mga nabuong screen sa mga UI design,</strong> at ihain ang mga hindi tugma bilang mga task na may kalakip na blueprint context.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ang makukuha mo</span>
May masusubaybayang linya mula sa aprubadong rule hanggang sa resulta ng test. Ang halimbawa ng mismong site ng Think4Ever: ang refund window na inaprubahan sa 24 oras pero ipinatupad sa 48 ay ibinabandila bago ang release, hindi pagkatapos ng reklamo ng customer.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Listahan ng mga business rule na nagpapakita ng uri ng rule, severity, phase, expression, mga naka-link na object at flow, at gawi on-violation" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Mga business rule, Petstore.</strong> &ldquo;Ang Username ang natatanging business key&rdquo;: expression <code>!exists(user, user.username)</code>, naka-link sa registration at profile, tinatanggihan ng 400 kapag nilabag.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Panel ng detalye ng business flow na may trigger, mga actor at may-numerong hakbang" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Detalye ng flow.</strong> Pet Search &amp; Discovery: i-validate ang status, mag-query, ibalik ang listahan o 400. Isa iyang test case.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Phase 5 &middot; Release &amp; Harden</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Magpasya ng go o no-go batay sa ebidensya</h3>
<p class="text-sm italic text-gray-600 mb-4">May dapat pumirma. Ngayon, madalas ay hula lang ito sa code na walang lubos na nag-review.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Patakbuhin ang Production Hardening.</strong> Isang reviewer agent kada pillar ang bumabasa ng concept, file tree at code, saka nag-iiskor ng 39 na check.</li>
<li><strong>Basahin muna ang summary.</strong> Pinangangalanan nito ang pinakaapurang fix sa payak na wika, bago ang checklist.</li>
<li><strong>I-click ang Fix findings</strong> para ibigay ang mga bumagsak na check sa mga Think4Ever agent o sa sarili mong agent sa MCP, saka patakbuhin muli.</li>
<li><strong>I-rebuild ang requirements docs</strong> para tumugma sa release ang mga spec na ibibigay mo sa sponsor, kliyente o auditor.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ang makukuha mo</span>
Readiness score, grade at listahan ng mga finding na maaari mong i-export at itago, sa halip na katiyakang sinabi lang sa meeting.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Production readiness report para sa Natter na may score 57, Grade D, 2 failed, 15 warning, 5 passed at security checklist" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Natter readiness report.</strong> 86 na file ang na-review sa loob ng wala pang anim na minuto: score 57, Grade D. Ang pangunahing finding, SEC-03, ay kawalan ng server-side authorization: maaaring magpanggap ang sinumang nakakonektang user bilang sinuman.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Pahina ng Requirements Documents na may mga card ng Concept Summary, Functional Specification, Technical Specification at Database Design" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Requirements docs</strong>, bawat isa ay may Open at Rebuild, na nire-regenerate mula sa kasalukuyang blueprint.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Phase 6 &middot; Operate &amp; Change</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Baguhin ang umiiral na system nang hindi ito sinisira</h3>
<p class="text-sm italic text-gray-600 mb-4">Live na ang app, o minana, at maaaring wala na ang mga sumulat nito. Bawat pagbabago ay panganib.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Imapa ang code.</strong> Piliin ang Analyze existing code, ituro ang repository at branch. Hindi binabago ang source repository.</li>
<li><strong>Mag-onboard gamit ang mga buod.</strong> Binabasa ng mga bagong miyembro ng team ang mga buod ng screen at business flow muna, saka ang architecture. Mas mabilis ito kaysa sa pagbabasa ng code.</li>
<li><strong>Planuhin ang pagbabago sa blueprint.</strong> I-edit ang block, mga item, koneksyon o phase nito, saka tingnan kung aling mga flow, rule at object ang hinahawakan nito.</li>
<li><strong>Mag-rescan pagkatapos ng mga pagbabago mula sa labas.</strong> Kung nagbago ang code sa labas ng Think4Ever, ibinabalik ng bagong scan ang blueprint sa tamang takbo.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ang makukuha mo</span>
Nababawing dokumentasyon para sa mga system na walang nito, mas mabilis na onboarding, at mga pagbabagong sinusuri ang epekto bago lumapag.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="Screen at block architecture ng OpenAPI Petstore na naka-grupo sa mga module kasama ang customer journey" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore, namapa mula sa code.</strong> Apat na module at ang customer journey: mag-authorize, mag-browse, tumingin ng pet, maglagay at mamahala ng order.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Application technical architecture na may mga component na naka-grupo ayon sa layer" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Technical architecture</strong> ayon sa layer, bawat block ay naka-link sa mga file nito.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Dialog ng Edit Block na may phase, mga item at koneksyon" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>I-edit ang block</strong>: phase, mga item at koneksyon.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Parehong blueprint, magkaibang unang click</h2>

<p>Sinusunod ng mga persona ang draft ng Value and Differentiation ng proyekto. Sinasabi ng bawat panel kung ano talaga ang tinatanong ng tao, aling mga artifact ang bubuksan muna, maikling routine, at ano ang maaari nilang igiit pagkatapos.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Business leader &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Nakakakuha ba tayo ng kontrol at kita mula sa ginagastos natin sa AI development?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Unang buksan:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Production readiness report</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Requirements docs</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Roadmap phases</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Suriin ang readiness score at grade sa bawat release candidate.</li>
<li>Basahin ang Concept Summary para sa mga programang pinopondohan mo.</li>
<li>Humingi ng mga roadmap phase bago ang budget, hindi pagkatapos.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resulta:</strong> Iisang pinamamahalaang talaan sa mga team, vendor at agent; kaalamang nananatili sa kumpanya; ebidensyang handa kapag nagtanong ang mga auditor o customer.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;I-scale ang AI development nang hindi nawawalan ng kontrol sa binubuo.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Business manager &middot; Product owner, BA, delivery manager</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Tutugma ba ang na-ship sa inaprubahan natin?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Unang buksan:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Requirements</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Business flows</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Business rules</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI designs</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Aprubahan ang mga requirement at alisin ang tsek sa labas ng scope.</li>
<li>Daanan ang mga pangunahing flow at i-click-click ang UI preview kasama ang mga stakeholder.</li>
<li>I-review ang severity at on-violation na gawi ng bawat rule, saka aprubahan ang build plan ayon sa phase.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resulta:</strong> Tugma ang na-ship sa inaprubahan, na may mas kaunting sorpresa sa huli at masusubaybayang linya mula rule hanggang code.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Aprubahan ang intent. Alamin na nabuo ito.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Architect &middot; Tech lead</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Paano ko mapapanatiling buo ang design kapag sampung agent ang sumusulat ng code?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Unang buksan:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Technical architecture</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Data objects</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Integration maps</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Concept map</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>I-review ang architecture ayon sa layer at ang ERD bago magsimula ang build.</li>
<li>Ikonekta ang mga agent ng team sa MCP para mabasa nila ang parehong mga contract.</li>
<li>Suriin ang epekto sa blueprint bago aprubahan ang pagbabago; patakbuhin ang hardening bago ang bawat release.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resulta:</strong> Arkitekturang ipinapatupad, hindi lang idinodokumento, at ligtas na refactoring at modernization ng mga legacy system.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Ang arkitektura mo, ipinapatupad sa bawat agent.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Developer</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Bakit ko pa ipinapaliwanag ang product na ito sa bawat agent?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Unang buksan:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Concept map &amp; summaries</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Data objects</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Business rules</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI designs</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Ikonekta nang minsan ang Claude Code, Cursor o Codex sa proyekto.</li>
<li>Hilingin sa agent na kunin ang concept, schema at mga rule bago magsulat ng code.</li>
<li>Sa minanang repo, basahin muna ang mga block summary at flow.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resulta:</strong> Mas kaunting re-prompting at rework, mga agent na hindi na nag-iimbento ng schema, at pag-onboard sa hindi pamilyar na code nang hindi binabasa linya por linya.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Itigil na ang muling pagpapaliwanag ng product mo sa bawat agent.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Security &middot; Risk &amp; Compliance</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Ano ang dapat gawin nito, at mapapatunayan ko bang ginagawa nito?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Unang buksan:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Business flows</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Business rules</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Roles &amp; permissions</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Readiness report</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Hanguin ang mga test case mula sa mga failure path ng flow at mga paglabag sa rule.</li>
<li>Subukan ang access isang role bawat beses laban sa permissions matrix.</li>
<li>Gamitin ang mga DFD, security diagram at hardening report bilang ebidensya sa review.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resulta:</strong> Dokumentasyon, data flow at mga naka-link na rule para sa code na hindi nila isinulat, at mga finding na nakaranggo ayon sa severity.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;I-review ang system, hindi lang ang diff.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Consulting &amp; Delivery Partner</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Paano ako magde-deliver ng pinamamahalaang resulta at maibibigay ito nang malinis?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Unang buksan:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Functional architecture</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Requirements docs</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Build plan</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Imapa ang umiiral na system ng kliyente sa unang linggo.</li>
<li>Magkasundo sa scope at mga phase sa blueprint, hindi sa mga slide.</li>
<li>Ibigay ang blueprint at ang muling binuong specs kasama ng code.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Resulta:</strong> Paulit-ulit na pamamaraan ng delivery na maibebenta nila bilang resulta, na may kaalamang malinis na naililipat sa kliyente.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Unawain, i-encode, buuin, pamahalaan.&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tatlong proyekto, mula simula hanggang katapusan</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Mula sa intent</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">AI retirement planner</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Isang talata: personal na retirement-planning app na nagpapayo tulad ng propesyonal na investment banker. Pagkatapos ng buong discovery at isang pag-apruba, ginawa ng ThinkBrain ang blueprint sa ibaba.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mga block</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mga data object</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mga flow</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mga rule</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mga integration</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mga role</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 screen, mula Login hanggang Scenario Modeling at Admin Console sa tatlong roadmap phase. Natapos ng mga agent ang 22-hakbang na plan hanggang sa launch.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">Mula sa umiiral na code</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Isang pampublikong Spring Boot API para sa mga pet, order at user, na-import mula sa GitHub (26 na file). Walang sumulat ng design document; nabawi ito ng Think4Ever.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mga screen</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mga flow</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mga rule</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mga object</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mga role</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mga module</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Ang mga rule gaya ng &ldquo;Natatangi ang Username&rdquo; at &ldquo;Nag-e-expire ang session token pagkalipas ng 1h&rdquo; ay direktang nabawi sa payak na wika para kumpirmahin.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Production hardening</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Natter messaging app</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Isang React messaging frontend na binuo gamit ang Lovable. Mukha itong tapos na. Iba ang sinabi ng readiness review.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">readiness</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">grade</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mga file</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">failed</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">mga warning</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">passed</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Ganap na galing sa kliyente ang identity, kaya maaaring magpanggap ang sinuman bilang sinuman. Ibinigay agad sa agent sa pamamagitan ng Fix findings.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Napupunan ng Project Structure Map ayon sa domain habang sinusuri ang code" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Structure map</strong> na napupunan ayon sa domain habang sinusuri ang Petstore.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Payak na buod ng screen: kung saan ito akma at sino ang gumagamit" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Block summary</strong>: ang magagawa mo rito, sino ang gumagamit, mga dapat malaman.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Mga data object na Pet, User, Order, Category at Tag na may mga ugnayan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Mga data object</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Gallery ng Technical Diagrams na may mga card ng stack, security, infrastructure, ERD, DFD at iba pang diagram" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Gallery ng <strong>Technical diagrams</strong> (Dev mode).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ano ang nagbabago kapag buhay ang mga design artifact</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Sandali</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Kung walang living blueprint</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Sa mga artifact ng Think4Ever</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Kick-off</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Mga requirement sa mga slide at ticket, na iba-iba ang interpretasyon ng bawat team</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Mga aprubadong layunin, role, epic at story na pinagmumulan ng bawat sumunod na artifact</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Design review</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Diagram na isang beses iginuhit, luma na sa susunod na sprint</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Magkakasamang nabubuo at magkakaugnay na concept, flow, data at screen</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Agent session</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Ang unang bahagi ng bawat session ay ginugugol sa muling pagpapaliwanag ng data model at mga rule</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Kinukuha ng agent ang schema, rule at screen sa MCP at bumubuo laban sa mga ito</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Testing</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Mga test case na ni-reverse-engineer mula sa code na naisulat na</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Mga test case na hinango sa mga aprubadong flow at violation path ng rule</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Release</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Go/no-go batay sa pakiramdam ng kumpiyansa</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Readiness score, grade at mga nakaranggong finding, na may mga fix na ibinibigay sa mga agent</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Pagbabago &amp; onboarding</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Basahin ang code, magtanong sa sinumang natira</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Basahin ang mga summary at flow, suriin ang epekto sa blueprint, mag-rescan para manatiling kasabay</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Mga source at tala</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Mga paglalarawan ng artifact:</strong> mga doc ng think4ever.com (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Create a New Project</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Designer introduction</a>), ang Think4Ever User Manual v1.1, at ang mga how-to guide na <a href="/fil/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Build an Application from Intent</a>, <a href="/fil/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Turn Existing Code into a Living Blueprint</a> at <a href="/fil/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Design in Think, Code in Claude</a>.</li>
<li><strong>Mga halimbawa at bilang:</strong> Kinuha mula sa mga gabay na iyon, sa Production Hardening white paper (Natter) at sa white paper na <em>One Spec, Every Agent</em> (session ng Claude Code). Ang halimbawa ng refund na 24 laban sa 48 oras ay mula sa pahinang How it works ng think4ever.com.</li>
<li><strong>Mga persona, resulta at mensahe:</strong> Galing sa draft ng Value and Differentiation ng proyekto. Ang mga routine ng persona at ang phase map ay mga rekomendasyong isinulat para sa gabay na ito, hindi awtomatikong gawi ng product.</li>
<li><strong>Mga screenshot:</strong> Ang mga screenshot ng technical diagram at requirements-docs ay galing sa user manual at nagpapakita ng mas naunang Dev-mode na interface.</li>
</ul>
</section>

</div>
