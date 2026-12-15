---
unlisted: true
title: "Paano: Ilipat ang Lovable App Mo sa Think4Ever at bumuo ng Production Hardening report"
seoTitle: "Ilipat ang Lovable App sa Think4Ever: Production Hardening"
date: '2026-12-04'
description: "Dalhin ang Lovable app mo sa Think4Ever. I-publish ito na may HTTPS, may database man o wala, mga server function at AI, saka ituloy ang pagbabago rito."
author: 'Sunil'
category: "Migrasyon"
readTime: "13 min na pagbabasa"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pangkalahatang-tanaw</h2>

<p class="mt-4">Maaari mo nang dalhin sa Think4Ever ang proyektong binuo mo sa Lovable, at ang Think4Ever na ang magho-host nito. <strong>Dadalhin mo ang code at pipindutin ang Publish. Ang Think4Ever ang magse-set up ng lahat at magpapatakbo ng app mo sa panig namin</strong>, sa sarili nitong address na may HTTPS. Mula noon, itutuloy mo na itong gawin sa loob ng Think4Ever: humingi ng mga pagbabago sa sarili mong mga salita, tulad ng ginawa mo sa Lovable, at babaguhin ng mga agent ang code at ia-update ang live app.</p>

<p class="mt-4">May dalawang paraan para ilipat ang Lovable app. Kung alin ang sa iyo ay nakadepende sa ginagawa ng app:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Path A</span>
<p class="mt-3 text-lg font-bold text-gray-900">App na walang database</p>
<p class="mt-2 text-sm text-gray-600">Hindi ito nag-iimbak ng data sa server: calculator, tool, site, landing page.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Kailangan mo:</strong> code lang. Walang account na ikokonekta at walang ilalagay.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online sa loob ng:</strong> halos isang minuto.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Path B</span>
<p class="mt-3 text-lg font-bold text-gray-900">App na may database, server function o AI</p>
<p class="mt-2 text-sm text-gray-600">Nag-iimbak ito ng data, nagsa-sign in ng mga tao, nagpapatakbo ng mga server function o gumagamit ng AI ng Lovable.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Kailangan mo:</strong> ang code at sarili mong Supabase project, na ikinokonekta sa isang click.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online sa loob ng:</strong> halos isang minuto. Sine-set up para sa iyo ang mga table at function.</p>
</div>
</div>

<p class="mt-6">Pareho ang simula ng dalawang paraan: kukunin mo ang code sa Lovable at dadalhin ito sa Think4Ever. Isang beses lang ito inilalarawan. Pagkatapos, sundan ang paraang akma sa app mo. Sa iisang lugar nagtatapos ang dalawa: app na online at maaari mong baguhin, subukan, itigil at simulan mula sa iisang window.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ang awtomatikong ginagawa ng Think4Ever</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Kinikilala na ang app ay ginawa sa Lovable, anong uri ng Lovable project ito, at ano ang kailangan nito.</li>
<li>Ini-install at binubuo ito tulad ng ginawa ng Lovable.</li>
<li>Nagmumungkahi ng address at tinitiyak na malaya ito.</li>
<li><strong>Path B lang:</strong> pinupunan ang address at key ng Supabase project mo, ginagawa roon ang mga table ng app at inilalagay ang mga server function nito. Hinahanap nito kung aling mga key ang binabasa ng mga function at ang mga iyon lang ang hihingin sa iyo.</li>
<li><strong>Path B lang:</strong> ginagawang sagutin ng Claude ang mga request na ipinapadala ng mga function mo sa AI ng Lovable.</li>
<li>Binubuo ang app, binibigyan ito ng address na may HTTPS at inilalagay online.</li>
</ul>

<p class="mt-4">Mag-sign up sa Think4Ever sa <a href="/fil/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> bago ka magsimula. Walang platform fee ang libreng plan, ang Think Free, at may kasamang 500 credit.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hakbang 1: Kunin ang code mula sa Lovable</h2>

<p class="mt-4">Ibinibigay ng Lovable ang buong proyekto sa pamamagitan ng Git. Isang beses mo itong gagawin, para sa dalawang path.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Sa Lovable, buksan ang proyekto mo. Buksan ang menu na may pangalan ng proyekto at piliin ang <strong>Settings</strong>.</li>
<li>Buksan ang <strong>Developer</strong>, saka <strong>Git</strong>, at piliin ang <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Mga setting ng Lovable: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Pindutin ang <strong>Add connection</strong> at payagan ang Lovable na gamitin ang GitHub account mo. Gagawa ang Lovable ng repository na may code ng proyekto mo.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Add connection sa GitHub sa Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Nasa GitHub account mo na ang repository. Kailangan mo ang address nito sa susunod na hakbang. Kung mas gusto mo ng file, buksan ang repository sa GitHub at piliin ang <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hakbang 2: Dalhin ang code sa Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Sa Think4Ever, pindutin ang <strong>Create New Project</strong>. Sa unang screen, piliin ang <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Piliin ang Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Piliin kung saan galing ang code: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> para sa pribado, o <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Piliin kung saan galing ang code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>I-paste ang address ng repository, o piliin ang ZIP, at pindutin ang <strong>Import</strong>. Ilang segundo lang ang import.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="I-upload ang proyekto bilang ZIP at i-import" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kapag nailagay na ang code, kusang magbubukas ang window na <strong>Publish App</strong>. Ang hihingin nito susunod ay nakadepende sa app mo: ituloy ang <strong>Path A</strong> kung walang iniimbak na data ang app mo, o ang <strong>Path B</strong> kung may database, server function o AI ito.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Path A: Lovable app na walang database</h2>

<p class="mt-4">Inililipat ng halimbawang ito ang isang nutrition calculator.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">I-publish</h3>

<p class="mt-4">Sinasabi ng unang linya ng window na <strong>Publish App</strong> kung ano ang nakita nito: isang React app, ginawa sa Lovable. May pangalan nang nakalagay para sa address; baguhin ito kung gusto mo. Sinasabi agad ng linya sa ilalim ng field kung malaya ang address. Pindutin ang <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Publish App window na may pangalan para sa address" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ipinapakita ng window ang bawat hakbang. Halos isang minuto ito. Maaari mong isara ang window; magpapatuloy ang pag-publish.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Progreso ng pag-publish, hakbang-hakbang" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Online na ang app mo</h3>

<p class="mt-4">Ipinapakita ng window ang address. Binubuksan ng <strong>Open</strong> ang app, kinokopya ng <strong>Copy</strong> ang address.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="Online na ang app" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="Ang nutrition calculator sa bago nitong address" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Ang nutrition calculator, inilipat mula sa Lovable, sa bago nitong address.</figcaption>
</figure>

<p class="mt-4">Nailipat na ang app mo. Para baguhin, subukan, itigil o simulan ito, pumunta sa <strong>Pagkatapos ng paglipat</strong> sa ibaba.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Path B: Lovable app na may database, server function at AI</h2>

<p class="mt-4">Inililipat ng halimbawang ito ang site na naglilista ng mga event para sa mga developer. May apat itong table, apat na server function, sign-in, at tatlo sa mga function nito ay gumagamit ng AI ng Lovable.</p>

<p class="mt-4"><strong>Ang kailangan mo:</strong> Supabase account na may bago at walang laman na proyekto. Sapat na ang libre. Isang beses ka lang magsa-sign in dito. Walang kokopyahin mula rito at walang SQL na patatakbuhin.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ang lumilipat, at ang nananatili</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Bahagi ng app mo</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Pagkatapos ng paglipat</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ang code ng app</td>
<td class="py-3 px-4 text-gray-800">Nasa Think4Ever project mo. Dito mo na ito babaguhin mula ngayon.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mga table, rule at sign-in</td>
<td class="py-3 px-4 text-gray-800">Ginagawa sa sarili mong Supabase project, katulad ng dati.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mga server function</td>
<td class="py-3 px-4 text-gray-800">Tumatakbo sa sarili mong Supabase project.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">AI ng Lovable</td>
<td class="py-3 px-4 text-gray-800">Sumasagot lang ito sa loob ng Lovable. Ang parehong mga request ay sinasagot ng Claude, gamit ang sarili mong Anthropic key.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mga row at user account sa database ng Lovable</td>
<td class="py-3 px-4 text-gray-800">Nananatili ang mga ito roon; walang laman ang bagong database sa simula. Magsa-sign up muli ang mga tao sa nailipat na app.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ikonekta ang Supabase project mo</h3>

<p class="mt-4">Sinasabi ng unang linya ng window na <strong>Publish App</strong> kung ano ang nakita nito: isang React app, ginawa sa Lovable, na may Supabase. Inililista rin ng window ang mga server function ng app at ang mga key na binabasa ng mga ito.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Piliin ang address.</strong> May pangalan nang nakalagay; baguhin ito kung gusto mo. Sinasabi agad ng linya sa ilalim ng field kung malaya ang address.</li>
<li><strong>Pindutin ang Connect Supabase.</strong> Magbubukas ang isang window ng Supabase. Mag-sign in kung hihingin, piliin ang organization mo at pindutin ang <strong>Authorize</strong>. Kusang magsasara ang window.</li>
<li><strong>Piliin ang Supabase project para sa app na ito:</strong> ang bago at walang laman. Inililista ng window ang mga proyekto ng organization na iyon.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Piliin ang Supabase project ng app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Piliin ang organization na may proyekto mo. Nagbibigay ang Supabase ng access para sa isang organization bawat beses. Kung ibang organization ang napili mo, pindutin ang <strong>Connect again</strong> at piliin doon ang organization na iyon. Isang beses mo lang ikokonekta ang Supabase: ang susunod mong app ay itatanong lang kung aling Supabase project ang gagamitin nito.</p>

<p class="mt-4">Ipinapakita na ngayon ng window ang Supabase project mo. Nakalagay na para sa iyo ang address at key nito. Sine-set up ang mga table at server function kapag nag-publish ka.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Nakakonekta ang Supabase project, nakalista ang mga server function" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ilagay ang mga key ng mga function mo</h3>

<p class="mt-4">Madalas na bumabasa ng mga key ng ibang serbisyo ang mga server function. Hinahanap ng Think4Ever ang mga pangalan ng key na binabasa ng mga function mo, kaya ang mga iyon lang ang hihingin sa iyo. Pindutin ang <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Mga key ng mga function mo" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Ang key na inilagay mo ay direktang napupunta sa Supabase project mo.</strong> Hindi ito itinatago ng Think4Ever.</li>
<li><strong>Hinihingi ang Anthropic key mo</strong> kapag gumagamit ng AI ng Lovable ang isang function. Sumasagot lang ang AI ng Lovable sa loob ng Lovable; gamit ang key mo, sinasagot ng Claude ang parehong mga request. Hindi isinusulat muli ang mga function mo.</li>
<li><strong>Ang iba pang key</strong> ay ang mga mayroon na ang app mo sa Lovable. Sa halimbawang ito, ito ang key ng serbisyong nagbabasa ng mga web page. Ilagay ang mga ginagamit ng app mo; hindi gagana ang function na kulang ang key hangga't hindi mo ito inilalagay.</li>
</ul>

<p class="mt-4">Maaari kang mag-publish muna at ilagay ang mga key sa ibang pagkakataon: itinatago ng window ang listahan at sinasabi kung aling mga key ang hindi pa nailalagay.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">I-publish</h3>

<p class="mt-4">Pindutin ang <strong>Publish</strong>. Ginagawa ng Think4Ever ang mga table sa Supabase project mo, inilalagay ang mga function, binubuo ang app at inilalagay ito online. Sa halimbawang ito, wala pang isang minuto. Maaari mong isara ang window; magpapatuloy ang pag-publish.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Pag-publish: mga table at function sa Supabase project mo" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Online na ang app mo</h3>

<p class="mt-4">Ipinapakita ng window ang address, ang Supabase project, at na nailagay na ang lahat ng function.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="Online ang app kasama ang Supabase project at mga function nito" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Nagsa-sign in ba ang mga tao sa app mo? Sabihin sa Supabase ang bagong address.</strong> Ipinapakita ng window kung ano ang ilalagay sa ilalim ng <strong>Left for you to do</strong>: sa Supabase, buksan ang <strong>Authentication → URL Configuration</strong> at itakda roon ang dalawang address. Kung wala ito, ipapadala ng sign-in ang mga tao sa lumang address.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Ang site ng mga event sa bago nitong address" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Ang site ng mga event, inilipat mula sa Lovable, sa bago nitong address.</figcaption>
</figure>

<p class="mt-4">Sa Supabase project mo, makikita mo kung ano ang na-set up. Ang mga table ng app:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Ang mga table ng app sa Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">At ang mga server function nito:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Ang mga server function ng app sa Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pagkatapos ng paglipat: baguhin, subukan at patakbuhin ang app mo</h2>

<p class="mt-4">Mula rito, pareho na ang takbo ng bawat app, anuman ang path na nagdala rito.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Baguhin ang app</h3>

<p class="mt-4">Pindutin ang button na <strong>Dev Mode</strong>. Nasa kanan ang mga file ng app mo, nasa kaliwa ang chat sa developer agent, at ipinapakita ng itaas ng pahina kung saan online ang app.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode na may chat ng developer agent" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Humingi ng pagbabago sa sarili mong mga salita, tulad ng ginawa mo sa Lovable. Sabihin ang pagbabago at na gusto mo itong online, sa isang mensahe. Para sa nutrition calculator mula sa Path A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a short line under the title in the header: "Free for everyone. No sign-up needed." Then update the live app.</p>
</blockquote>

<p class="mt-4">Unang ipinapakita ng agent kung ano ang gagawin nito. <strong>Walang magbabago hangga't hindi mo pinipindot ang Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="Ipinapakita ng developer agent ang pagbabago bago ito ilapat" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pagkatapos, binabago nito ang code at ina-update ang live app. Sa halimbawang ito, humigit-kumulang dalawang minuto ang inabot.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="Iniuulat ng agent na online na ang pagbabago" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="Ang calculator na may bagong linya sa ilalim ng title" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Ang app sa address nito, kasama ang pagbabago.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Kapag kailangan ng pagbabago ang database</h3>

<p class="mt-4">Ganoon din ang takbo para sa app mula sa Path B. Para sa site ng mga event:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add an optional "Organizer" text to events: save it with the event and show it on the event card when it is set. Then update the live app.</p>
</blockquote>

<p class="mt-4">Nangangailangan ng bagong column sa database ang pagbabagong ito, kaya may file para rito ang plan. Walang magbabago hangga't hindi mo pinipindot ang <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="May kasamang pagbabago sa database ang plan" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pagkatapos, binabago nito ang code at ina-update ang live app. Sa halimbawang ito, mahigit isang minuto lang ang inabot.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="Kumpleto at nai-publish na ang pagbabago" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Idinagdag ng Think4Ever ang column sa Supabase project mo sa panahon ng update: may isa nang column pa ang table ng mga event. <strong>Wala kang pinatatakbo nang mano-mano.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="May isa nang column pa ang table ng mga event" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kapag humahawak ng server function ang isang pagbabago, inilalagay muli ang function na iyon sa panahon ng update. Hindi ginagalaw ang iba. Ang pagbabagong mag-aalis ng data ay ipinapakita muna sa iyo at tumatakbo lang pagkatapos mong sabihing oo.</p>

<p class="mt-4">Kung hihiling ka ng pagbabago nang hindi hinihiling na ilagay ito online, code lang ang babaguhin ng agent. Ilagay ito online sa ibang pagkakataon gamit ang <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Subukan ang app</h3>

<p class="mt-4">Magtanong sa parehong chat, at sabihin kung ano ang susuriin:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: check that the line "Free for everyone. No sign-up needed." is shown under the title, then enter age 35, height 70 and weight 180 and check that the results are calculated.</p>
</blockquote>

<p class="mt-4">Binubuksan ng tester agent ang nai-publish mong app sa sarili nitong browser, kinaklik-klik ito tulad ng gagawin ng tao at iniuulat kung ano ang gumagana at hindi. Ang problemang matutuklasan nito ay sine-save bilang issue na maaari mong ibigay sa developer agent.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Report mula sa tester agent" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Gumagana ang tester sa app na online, kaya mag-publish ng pagbabago bago humingi ng test nito. Para sa app na may database, mababasa nito ang database mo pero hindi mababago.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Simulan, itigil at i-update</h3>

<p class="mt-4">Nasa iisang window ang lahat, ang <strong>Publish App</strong>. Sa Dev Mode, nasa menu na <strong>Run</strong> ito; sa Design Mode, nasa ilalim ng <strong>MCP &amp; Tools</strong>.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Gusto mong</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Gawin ito</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Simulan ang app (ilagay online)</td>
<td class="py-3 px-4 text-gray-800">Pindutin ang <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ilagay online ang pagbabago ng code</td>
<td class="py-3 px-4 text-gray-800">Pindutin ang <strong>Update the app</strong>, o sabihin sa agent: "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Itigil ang app</td>
<td class="py-3 px-4 text-gray-800">Pindutin ang <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Simulan itong muli pagkatapos itigil</td>
<td class="py-3 px-4 text-gray-800">Pindutin ang <strong>Publish</strong>. Pareho ang address, at para sa Path B, nakakonekta pa rin ang Supabase; walang ilalagay na muli</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Bumalik sa naunang estado ng mga file</td>
<td class="py-3 px-4 text-gray-800">Pindutin ang <strong>Versions</strong> at piliin ang gusto mo</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Alamin kung bakit hindi natapos ang update</td>
<td class="py-3 px-4 text-gray-800">Ipinapakita ng window ang dahilan. Binubuksan ng <strong>Show the build log</strong> ang buong log</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Gamitin ang sarili mong domain</td>
<td class="py-3 px-4 text-gray-800">I-type ito sa ilalim ng <strong>Your own domain</strong> at pindutin ang <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Baguhin ang key ng ibang serbisyo</td>
<td class="py-3 px-4 text-gray-800">Mga key ng mga server function mo: <strong>Enter the keys</strong>. Ibang mga key: <strong>Settings</strong>, saka <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Nagtatanong muna ang <strong>Take offline</strong>. Humihinto ang pagsagot ng address sa loob ng halos kalahating minuto. Hindi ginagalaw ang proyekto at code mo, at para sa Path B, ganoon din ang mga table, function at data sa Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Kumpirmasyon ng Take offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Para simulang muli ang app, pindutin ang <strong>Publish</strong>. Natatandaan ang address, at gayundin ang Supabase project.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Mag-publish muli sa parehong address" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Unawain ang app mo</h3>

<p class="mt-4">Mababasa ng Think4Ever ang code na dinala mo at mabubuo mula rito ang <strong>Living Blueprint</strong> ng app: ang mga screen, business flow, data, role at rule nito. Buksan ang proyekto at pindutin ang <strong>Analyze my codebase</strong>. Tingnan ang <a href="/fil/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How to: Turn Existing Code into a Living Blueprint</a> para sa buong walkthrough.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bumuo ng Production Hardening report</h2>

<p class="mt-4">Live na sa Think4Ever ang Lovable app mo, at maaari mo itong baguhin at subukan mula sa iisang window. Ang huling hakbang bago mag-imbita ng mga totoong user ay alamin kung production-ready ang code. Para diyan ang Production Hardening report.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ang ginagawa ng Production Hardening</h3>

<p class="mt-4">Nire-review nito ang code mo laban sa production-readiness checklist na sumasaklaw sa siyam na pillar: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; at Privacy &amp; Compliance. Gumagana ito sa code mula sa anumang pinagmulan: mga vibe-coding platform gaya ng Lovable, mga coding agent, o karaniwang team. Tatlong bagay ang ibabalik sa iyo:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Production Readiness Score at grade,</li>
<li>verdict para sa bawat check, kasama ang ebidensyang nakita nito sa code mo,</li>
<li>mga fix request na maaari mong ibigay sa developer agent ng Think4Ever o sa sarili mong coding agent.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Ang report ng Production Hardening: readiness score, na-detect na teknolohiya at ang mga unang check ng Security pillar" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Magbasa pa tungkol sa report, mga pillar at mga check nito sa <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">dokumentasyon ng Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Magsimula ng review</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Sa onboarding screen ng Think4Ever, piliin ang <strong>Production Hardening</strong>.</li>
<li>Ipasok ang parehong code na inilipat mo kanina: i-paste ang pampublikong GitHub URL (maaari kang pumili ng branch) o mag-upload ng ZIP. Gamitin ang repository na ginawa ng Lovable sa Hakbang 1. Kung pribado ito, i-download ito mula sa GitHub bilang ZIP (<strong>Code → Download ZIP</strong>) at i-upload iyon. Dapat i-import bilang ZIP ang mga pribadong repository.</li>
<li>Dine-detect ng Think4Ever ang tech stack (halimbawa React app, kasama ang Supabase para sa Path B na app) at sinusuri ang code para imapa ang mga business flow, role at permission, at mga data object nito. Nagsisimula ang review kapag handa na ang mapang ito.</li>
<li>Isang reviewer agent kada pillar ang dumadaan sa mga check nito, at makikita mo ang progreso pillar por pillar. Maaari mong isara ang window; nagpapatuloy ang review.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ang tinitingnan ng mga reviewer</h3>

<p class="mt-4">Tumatanggap ang bawat reviewer ng concept summary, technology profile, file tree ng workspace, at mga pangunahing file gaya ng dependency manifest, Dockerfile, CI configuration, README at mga entry point. Maaari itong humingi ng karagdagang mga file, hanggang tatlong round ng walong file. Pinapalitan ng mga pangalan lang ng variable ang mga value sa mga <code>.env</code> file, hindi kailanman binabasa ang mga file na lampas 400 KB, at hindi kailanman ipinapadala sa model ang buong repository.</p>

<p class="mt-4">Sa kopya lang ng code sa Think4Ever workspace mo gumagana ang review. Hindi ito kailanman kumokonekta sa computer mo o sa orihinal na repository. Nakaimbak sa proyekto mo ang run summary at bawat verdict, kasama ang ebidensya at rekomendasyon nito.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Nananatiling labas sa review ang mga key mo.</strong> Ang mga key na inilagay mo para sa mga server function mo ay direktang napunta sa Supabase project mo at hindi iniimbak ng Think4Ever, at ang anumang value sa mga <code>.env</code> file ay binabawasan sa pangalan lang bago ipadala sa model.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Basahin ang report</h3>

<p class="mt-4">Sa isa sa apat na status nagtatapos ang bawat check:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Status</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Ibig sabihin</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Nakakita ang reviewer ng ebidensyang natutugunan ang check.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Bahagyang natutugunan. May severity na nagsasabi kung gaano kabilis ito dapat asikasuhin.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Hindi natutugunan. May severity (default para sa check, na maaaring ayusin ng reviewer para sa partikular na finding).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Hindi maaaring umangkop ang check sa na-detect na stack, kaya nilalaktawan ito bago tumakbo ang anumang reviewer. Ang check na natapos nang walang verdict ay itinatala bilang error at nakalista rin dito.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Ipinapaliwanag ng bawat resulta ang katwiran nito at binabanggit ang eksaktong mga file at line range na pinagbabatayan, kaya mabubuksan mo ang code at makikita mismo ang problema. Gamitin ang mga filter sa itaas ng checklist para ipakita lang ang mga failed, warning, passed o not-applicable na check. Magsimula sa <strong>Failed</strong>.</p>

<p class="mt-4">Binubuod ng header ng report ang run: score at grade, bilang bawat status, payak na buod ng mga pinakaapurang isyu, kailan nagsimula ang run at gaano katagal, ang na-detect na stack, ang bilang ng mga na-scan na file, at ang ginamit na model at bilang ng mga model call.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Paano kinakalkula ang score</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Score = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Ni-round ang resulta sa buong numero. Hindi isinasama ang mga not-applicable na check at mga check na walang verdict, kaya hindi pinaparusahan ang maliit na app sa mga feature na wala nito. Hindi binabago ng severity ang score; nagpapasya lang ito ng pagkakasunod-sunod ng pag-aayos. Halimbawa, ang 25 passed, 6 warning at 4 failed ay nagbibigay ng 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ayusin ang mga finding</h3>

<p class="mt-4">Maaari mong ayusin ang lahat nang sabay o isa-isang finding:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ibinibigay ng <strong>Fix findings</strong> ang lahat ng failed na check kasama ang mga warning na critical at high ang severity, hanggang 12 kada beses.</li>
<li>Ibinibigay ng <strong>Fix this check</strong>, sa tabi ng anumang resulta, ang isang finding lang na iyon.</li>
</ul>

<p class="mt-4">Alinman, pipiliin mo pagkatapos kung sino ang gagawa ng fix.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opsyon 1: Developer agent ng Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Binabasa ng agent ang mga file na binanggit bilang ebidensya.</li>
<li>Bago magbago ng kahit ano, nagpapakita ito ng plan: bawat file na gagawin, ia-update o buburahin nito, ang ginagawa ng bawat pagbabago, at kung aling mga check ang tinutugunan ng pagbabago.</li>
<li>Pindutin ang <strong>Confirm &amp; Apply</strong> para ituloy, o <strong>Reject</strong> para itapon ang plan. Walang magbabago hangga't hindi mo kinukumpirma.</li>
</ol>

<p class="mt-4">Gumagamit ng mga platform credit ang opsyong ito. Direktang sumusulat ang agent sa mga file sa Think4Ever workspace mo at pinatatakbo ang mga umiiral na test o lint ng proyekto pagkatapos, kung mayroon. Hindi ito nagbubukas ng pull request o nagko-commit para sa iyo; mag-commit at mag-push mula sa window ng Version Control (GitHub, GitLab o Bitbucket). Pagkatapos, pindutin ang <strong>Update the app</strong> (o hilingin sa agent na ilagay online ang pagbabago) para maabot ng mga fix ang live address mo. Para sa Path B na app, ang anumang pagbabago sa database sa plan ay inilalapat sa panahon ng update, at ang anumang magbubura ng data ay ipinapakita muna sa iyo.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opsyon 2: Sarili mong coding agent (MCP)</h3>

<p class="mt-4">Kopyahin ang fix request sa Claude Code, Cursor o Codex. Laman nito ang mga finding, ebidensya, mga inirerekomendang fix, at ang mga thinkMCP call na magagamit ng tool mo para kunin ang buong resulta at mga patakaran sa grading. Ine-edit ng tool mo ang lokal na kopya ng code sa ilalim ng sarili nitong subscription, kaya walang nagagamit na Think4Ever credit.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Mahalaga:</strong> laging ino-audit ng review ang kopya ng code sa Think4Ever workspace mo. Kung nag-ayos ka nang lokal, i-import muli ang code o isulat ito pabalik sa pamamagitan ng files API bago patakbuhing muli ang review. Kung hindi, ang lumang code ang igigrado ng susunod na run.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">I-verify at panatilihing hardened</h3>

<p class="mt-4">Walang hiwalay na hakbang sa verification: ang susunod na review ang verification. Pindutin ang <strong>Run again</strong> pagkatapos ng bawat round ng mga fix at bago ang bawat release. Nahuhuli nito ang mga regression gaya ng secret na bumalik sa code o authorization check na naalis. Nananatili sa review history ang mga naunang run para maihambing mo ang mga score sa paglipas ng panahon, at ine-export ng <strong>PDF</strong> ang anumang report para ibahagi sa team mo o sa customer.</p>

<p class="mt-4">Binabasa ng Production Hardening ang code pero hindi nito binubuo, pinapatakbo o sinusubukan ang app. Dalawang bagay ang kumukumpleto rito:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ang tester agent (tingnan ang Subukan ang app) ay sumusubok sa live app pagkatapos mai-publish ang mga fix.</li>
<li>Penetration test bago ang malaking release, dahil inaatake ng pen test ang tumatakbong application, na hindi kayang gawin ng static review.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ano ang aasahan sa bawat path</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Path</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Ang karaniwang pinagtutuunan ng report</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Path A</strong>: walang database</td>
<td class="py-3 px-4 text-gray-800">Ang mga check na nangangailangan ng database o server, gaya ng Row Level Security, ay minamarkahang Not applicable at hindi isinasama sa score. Asahang ang pokus ay nasa configuration, build at deploy, performance at front-end security.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Path B</strong>: Supabase, mga function, AI</td>
<td class="py-3 px-4 text-gray-800">Gumagana ang buong checklist. Kumakausap sa Supabase mula sa browser ang app mo, kaya naaangkop ang mga check tungkol sa database na nakalantad sa client, gaya ng Row Level Security. Basahin muna ang mga finding sa Security at Data &amp; Database, at tingnang mabuti kung paano pinoprotektahan ng sign-in ang bawat table at server function.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Tip:</strong> pagkatapos ayusin ang mga finding na may kaugnayan sa sign-in, tiyaking nagawa mo rin ang manu-manong hakbang sa ilalim ng <strong>Left for you to do</strong>: pagtatakda ng dalawang address sa Supabase <strong>Authentication → URL Configuration</strong>. Binabasa ng review ang code mo, hindi ang mga setting mo sa Supabase.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mabuting malaman</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Hindi nito pinapalitan ang sariling security scan ng platform mo. Ipagpatuloy itong gamitin; idinaragdag ng Production Hardening ang ibang walong pillar at gumagana ito sa code mula sa anumang pinagmulan.</li>
<li>Hindi SOC 2 certification ang report. Ebidensya ito ng kung ano ang sinuri at natuklasan. Ang SOC 2 ay attestation mula sa independiyenteng auditor. Saklaw ng mga check na SEC-03, SEC-09, PRIV-01 at PRIV-02 ang mga kontrol na sinusuri ng mga SOC 2 at GDPR review.</li>
<li>I-automate ito. Magsimula ng run gamit ang <code>POST /v1/projects/{id}/hardening/run</code> na may access token na may <code>agents:submit</code> scope (kailangan ng <code>projects:read</code> para magbasa ng review). Maaaring limitahan ang mga token sa mga partikular na proyekto. Ibinabalik ng <code>get_hardening_checklist</code> na may <code>include_instructions</code> ang checklist at mga patakaran sa grading sa pamamagitan ng API o MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mga tip at FAQ</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Alin ang path ko?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hindi mo kailangang magpasya agad. Pagkatapos ng import, sinasabi ng Publish App window kung ano ang nakita nito. Kung binabanggit nito ang Supabase o naglilista ng mga server function, sundan ang Path B; kung hindi, Path A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kasama bang lilipat ang data sa Lovable app ko?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hindi. Ginagawa muli ang mga table, rule at sign-in sa sarili mong Supabase project, pero nananatili sa Lovable ang mga row at user account sa database nito. Walang laman sa simula ang bagong database, at magsa-sign up muli ang mga tao sa nailipat na app.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bakit kailangan ko ng Anthropic key?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Kung gumagamit lang ng AI ng Lovable ang mga function ng app mo. Sumasagot lang ang AI na iyon sa loob ng Lovable. Gamit ang sarili mong Anthropic key, sinasagot ng Claude ang parehong mga request, at hindi isinusulat muli ang mga function mo.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Itinatago ba ng Think4Ever ang mga key ko?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hindi. Ang key na inilagay mo para sa mga function mo ay direktang napupunta sa Supabase project mo. Hindi ito itinatago ng Think4Ever.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Sabihing "update the live app".</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ilagay ang pagbabago at ang kahilingang i-publish ito sa isang mensahe, at gagawin ng agent ang dalawa. Mag-publish bago humingi ng test: palaging gumagana ang tester agent sa app na online.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Maaari ba akong mag-import ng pribadong repository?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Oo. Piliin ang <strong>Connect a repository</strong>, o i-download ang repository bilang ZIP at piliin ang <strong>Upload a ZIP</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Anong address ang makukuha ng app ko?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Pangalang pinili mo sa thinkapp.ai na may HTTPS, halimbawa <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Maaari mo ring ikonekta ang sarili mong domain sa ilalim ng <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kaugnay ba ng Lovable ang Think4Ever?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hindi. Isinulat namin ang gabay na ito para tulungan ang mga Lovable builder na dalhin ang mga app nila sa Think4Ever at ituloy ang paggawa rito.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Magkano ito?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Walang platform fee. Ang Think Free ay $0 at may kasamang 500 credit, isang proyekto, at dadalhin mo ang sarili mong AI key. Kung higit sa isang app ang ililipat mo, nagsisimula sa $25 para sa 500 credit ang mga Think New credit pack, na may walang limitasyong proyekto, at babayaran mo lang ang nagamit mo.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Maaari ko bang ipagpatuloy ang pagbuo gamit ang Claude Code o Cursor?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Oo. Ikonekta ang mga ito sa proyekto mo sa pamamagitan ng Think MCP Server. Tumatakbo ang mga panlabas na tool sa sarili mong subscription at hindi gumagamit ng credit ng Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Handa nang ilipat ang app mo?</strong> Magsimula nang libre sa <a href="/fil/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, piliin ang <strong>Analyze existing code</strong>, at dalhin ang Lovable project mo.</p>
</section>
