---
unlisted: true
title: "Paano: Ilipat ang Emergent App Mo sa Think4Ever at bumuo ng Production Hardening report"
seoTitle: "Ilipat ang Emergent App sa Think4Ever: Production Hardening"
date: '2026-12-09'
description: "Dalhin ang app na binuo sa Emergent sa Think4Ever. Ikonekta ang sarili mong MongoDB database, mag-publish na may HTTPS, saka magpatakbo ng Production Hardening review bago dumating ang mga totoong user."
author: 'Sunil'
category: "Migrasyon"
readTime: "11 min na pagbabasa"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pangkalahatang-tanaw</h2>

<p class="mt-4">Maaari mo nang dalhin sa Think4Ever ang app na binuo mo sa Emergent. Isa itong web app na may sariling server at MongoDB database. <strong>Dadalhin mo ang code, ibibigay ang address ng sarili mong database at pipindutin ang Publish.</strong> Pagkalipas ng halos isang minuto, online na ang app sa sarili nitong address, magkasama ang mga page at server nito, at mula noon ay dito mo na ito babaguhin.</p>

<p class="mt-4">Sinusundan ng gabay na ito ang isang halimbawa, isang task board para sa isang team.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Ang kailangan mo:</strong> ang code ng app mo sa isang GitHub repository (doon ito sine-save ng Emergent), at sarili mong MongoDB database. Sapat na ang libre sa MongoDB Atlas.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ang awtomatikong ginagawa ng Think4Ever</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Kinikilala na ang app ay ginawa sa Emergent, kasama ang web part at server part nito.</li>
<li>Hinahanap kung aling mga package ang talagang ginagamit ng server part, at ini-install ang mga iyon.</li>
<li>Pinatatakbo ang server part sa parehong address ng mga page, tulad ng takbo nito sa Emergent.</li>
<li>Pinipili ang pangalan ng database, at ginagawa ang secret na ginagamit ng app sa pagpirma ng sign-in.</li>
<li>Sinusuri ang address ng database mo bago bumuo ng kahit ano.</li>
<li>Binubuo ang app, binibigyan ito ng address na may HTTPS at inilalagay online.</li>
<li>Tinatanong ang nai-publish na app kung nagsimula ang server part nito at kung sumasagot ang database, at sinasabi sa iyo.</li>
</ul>

<p class="mt-4">Mag-sign up sa Think4Ever sa <a href="/fil/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> bago ka magsimula.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ang lumilipat, at ang nananatili</h2>

<p class="mt-4">Ang ilang bahagi ng app mo ay lumilipat kasama ng code. Ang iba ay nananatili sa Emergent, at papalitan mo ng sarili mo.</p>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ang code ng app, web part at server part</td>
<td class="py-3 px-4 text-gray-800">Nasa Think4Ever project mo. Dito mo na ito babaguhin mula ngayon.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ang database</td>
<td class="py-3 px-4 text-gray-800">Sarili mong MongoDB database. Ang app mismo ang nagse-set up ng kailangan nito roon.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mga record at na-upload na file na nasa Emergent</td>
<td class="py-3 px-4 text-gray-800">Nananatili ang mga ito roon: hindi pinapayagan ng Emergent na maabot mula sa labas ang database nito. Walang laman ang bagong database sa simula.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">AI key ng Emergent</td>
<td class="py-3 px-4 text-gray-800">Gumagana lang ito sa loob ng Emergent. Maglalagay ka ng sarili mong key mula sa AI service na ginagamit ng app mo; sinasabi ng window kung alin.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Sign-in sa pamamagitan ng sariling page ng Emergent</td>
<td class="py-3 px-4 text-gray-800">Pag-aari ng Emergent ang page na iyon at hindi ito inililipat. Hilingin sa agent dito na magdagdag ng sarili mong sign-in.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hakbang 1: Kunin ang code mula sa Emergent</h2>

<p class="mt-4">Ibinibigay ng Emergent ang buong proyekto sa pamamagitan ng GitHub. Isang beses mo lang ito gagawin.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Sa Emergent, buksan ang proyekto mo. Pindutin ang button na <strong>+</strong> sa ibabang kaliwa ng message box at piliin ang <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Ang + menu sa Emergent na may Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Payagan ang Emergent na gamitin ang GitHub account mo, pumili o gumawa ng repository, at pindutin ang <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Nasa GitHub account mo na ang repository. Kailangan mo ang address nito sa hakbang 3. Kung mas gusto mo ng file, buksan ang repository sa GitHub at piliin ang <strong>Code</strong>, saka <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p>Bahagi ng mga bayad na plan ng Emergent ang <strong>Save to GitHub</strong>. Sa libreng plan, ipinapakita ng Emergent ang mga file pero hindi ito ibinibigay.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hakbang 2: Kumuha ng database</h2>

<p class="mt-4">Sa loob ng Emergent, ang database ng app mo ay hawak ng Emergent. Dito, gumagamit ang app ng MongoDB database na sa iyo. Kung may database ka na, kunin ang connection string nito at dumiretso sa hakbang 3. Kung wala, ilang minuto lang ang libreng database:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Sa <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a>, gumawa ng account at cluster, at piliin ang <strong>Free</strong>. Gumagawa ang MongoDB Atlas ng database user para sa iyo at isang beses lang ipinapakita ang password nito: itago ito.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Buksan ang <strong>Network Access</strong>, pindutin ang <strong>Add IP Address</strong>, ilagay ang <code>0.0.0.0/0</code> at pindutin ang <strong>Confirm</strong>. Tumatakbo ang app mo sa host na walang nakapirming address, kaya dapat tumanggap ang database ng koneksyon mula sa kahit saan; ang user name at password ang nagpoprotekta rito.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Add IP Access List Entry sa MongoDB Atlas na may 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Buksan ang cluster mo, pindutin ang <strong>Connect</strong>, piliin ang <strong>Drivers</strong> at kopyahin ang connection string. Ilagay ang password ng database user sa halip na <code>&lt;db_password&gt;</code>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Pagkonekta sa cluster gamit ang Drivers connection string" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hakbang 3: Dalhin ang code sa Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Sa Think4Ever, pindutin ang <strong>Create New Project</strong>. Sa unang screen, piliin ang <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Piliin ang Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Piliin kung saan galing ang code: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> para sa pribado, o <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Piliin kung saan galing ang code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>I-paste ang address ng repository, o piliin ang ZIP, at pindutin ang <strong>Import</strong>. Ilang segundo lang ang import.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="I-upload ang proyekto mo bilang ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hakbang 4: I-publish</h2>

<p class="mt-4">Kapag nailagay na ang code, kusang magbubukas ang window na <strong>Publish App</strong>. Sinasabi ng unang linya kung ano ang nakita nito: isang React app na may Python server, ginawa sa Emergent, na may MongoDB. Sa ilalim nito, sinasabi ng window kung ano ang hindi kasama. May isa itong hinihingi.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Ang Publish App window bago ilagay ang connection string" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Piliin ang address. May pangalan nang nakalagay; baguhin ito kung gusto mo. Sinasabi agad ng linya sa ilalim ng field kung malaya ang address.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>I-paste ang connection string mula sa hakbang 2 sa <strong>MongoDB connection string</strong>. Direkta itong napupunta sa lugar kung saan tumatakbo ang app mo; hindi ito itinatago ng Think4Ever.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Pindutin ang <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Ang Publish App window na nailagay na ang connection string" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tinitingnan ang connection string bago bumuo ng kahit ano. Kung nandoon pa ang placeholder ng password, o ito ang address na ginamit ng Emergent sa loob ng sarili nitong makina, sasabihin agad ito ng window at walang mai-publish.</p>

<p class="mt-4">Ipinapakita ng window ang bawat hakbang. Halos isang minuto ito. Maaari mong isara ang window; magpapatuloy ang pag-publish.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Progreso ng pag-publish: paghahanda, pagbasa, pagpapadala, pagbuo, online" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hakbang 5: Online na ang app mo</h2>

<p class="mt-4">Ipinapakita ng window ang address. Sa ilalim nito, sinasabi ng Think4Ever kung ano ang nakita nito nang tanungin ang nai-publish na app: sumasagot ang server part, at ang database nito.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="Online ang app at sumasagot ang server at database nito" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kung hindi sumasagot ang database, sinasabi ng parehong lugar kung bakit at kung ano ang babaguhin, kadalasan ang patakaran ng hakbang 2 sa ilalim ng <strong>Network Access</strong>, o ang password sa connection string.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Ang task board sa bago nitong address" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Ang app sa bago nitong address.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hakbang 6: Baguhin ang app</h2>

<p class="mt-4">Pindutin ang button na <strong>Dev Mode</strong>. Nasa kanan ang mga file ng app mo, nasa kaliwa ang chat sa developer agent, at ipinapakita ng itaas ng pahina kung saan online ang app.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode na may chat ng developer agent at mga file ng app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Humingi ng pagbabago sa sarili mong mga salita, tulad ng ginawa mo sa Emergent. Sabihin ang pagbabago at na gusto mo itong online, sa isang mensahe:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a priority to tasks: Low, Normal or High. Choose it when adding a task (Normal by default), save it with the task and show it next to the owner in the list. Then update the live app.</p>
</blockquote>

<p class="mt-4">Unang ipinapakita ng agent kung ano ang gagawin nito. <strong>Walang magbabago hangga't hindi mo pinipindot ang Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Ang plano ng agent, na may Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pagkatapos, binabago nito ang code at ina-update ang live app. Naapektuhan ng pagbabagong ito ang dalawang bahagi ng app: ngayon ay iniimbak ng server part ang priority sa bawat task, at hinihingi at ipinapakita ito ng web part. Sa halimbawang ito, humigit-kumulang dalawang minuto ang inabot.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="Iniuulat ng agent ang mga pagbabago sa server part at web part" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Ang task board na may bagong field ng priority" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Ang app sa address nito, kasama ang pagbabago.</figcaption>
</figure>

<p class="mt-4">Kung hihiling ka ng pagbabago nang hindi hinihiling na ilagay ito online, code lang ang babaguhin ng agent. Ilagay ito online sa ibang pagkakataon gamit ang <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hakbang 7: Subukan ang app</h2>

<p class="mt-4">Itanong sa parehong chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: add a task with the title "Call the supplier", owner "Anna", any due date and priority High. Check that it appears in the list with its priority, then mark it done and check that it is counted under Done.</p>
</blockquote>

<p class="mt-4">Binubuksan ng tester agent ang nai-publish mong app sa sarili nitong browser, kinaklik-klik ito tulad ng gagawin ng tao at iniuulat kung ano ang gumagana at hindi. Ang problemang matutuklasan nito ay sine-save bilang issue na maaari mong ibigay sa developer agent.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="Kinaklik-klik ng tester agent ang live app at iniuulat ang resulta" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Gumagana ang tester sa app na online, kaya mag-publish ng pagbabago bago humingi ng test nito.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hakbang 8: Simulan, itigil at i-update</h2>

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
<td class="py-3 px-4 text-gray-800">I-paste muli ang connection string at pindutin ang <strong>Publish</strong>. Natatandaan ang address at ang pangalan ng database, kaya nandoon ang mga record mo</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Baguhin ang database o key ng ibang serbisyo</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, saka <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Nagtatanong muna ang <strong>Take offline</strong>. Humihinto ang pagsagot ng address sa loob ng halos kalahating minuto. Hindi ginagalaw ang proyekto mo, ang code mo at ang mga record sa database mo.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Ang kumpirmasyon na Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Para simulang muli ang app, i-paste ang connection string at pindutin ang <strong>Publish</strong>. Hindi itinatago ng Think4Ever ang connection string, kaya hihingin ito nang isa pang beses; natatandaan ang address.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App pagkatapos ma-offline ang app" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hakbang 9: Ano ang iba ang takbo rito</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Gumagana ang server part ng app mo habang sumasagot ito sa isang request. Ang job na pinatakbo nito sa sarili nitong timer, o live na koneksyong pinanatili nitong bukas, ay hindi tumatakbo rito; sinasabi ito ng window bago ka mag-publish kapag may ganoon ang app mo.</li>
<li>Pansamantala lang dito ang mga file na sine-save ng app mo sa disk ng server nito. Ang mga upload na dapat manatili ay nangangailangan ng storage service; maaari itong idagdag ng agent.</li>
<li>Ang key na binabasa ng server part kapag nagsisimula ito ay ipinapakita sa window bilang sariling field. Ilagay ito bago mag-publish: kung wala ito, maaaring hindi magsimula ang server part, at pangangalanan ng window ang key.</li>
</ul>

<p class="mt-4">Ang server part na may napakabibigat na library (machine learning, browser) ay maaaring masyadong malaki para tumakbo rito. Sinasabi ito ng window, kasama ang laki.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hakbang 10: I-harden ang app mo para sa production</h2>

<p class="mt-4">Online ang app mo at nasubukan mo na ito. Bago ibigay ang address sa mga totoong user, suriin kung handa na ang code para sa kanila. Mabilis kang binigyan ng Emergent ng gumaganang app; sasabihin sa iyo ng Production Hardening kung ano ang kailangan para patakbuhin ito nang ligtas at maaasahan.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Ang ginagawa ng Production Hardening</h3>

<p class="mt-4">Nire-review nito ang code mo laban sa production-readiness checklist na sumasaklaw sa siyam na pillar: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; at Privacy &amp; Compliance. Tatlong bagay ang ibabalik sa iyo:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Magsimula ng review</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Sa onboarding screen ng Think4Ever, piliin ang <strong>Production Hardening</strong>.</li>
<li>Ipasok ang parehong code na inilipat mo kanina: i-paste ang pampublikong GitHub URL (maaari kang pumili ng branch) o mag-upload ng ZIP. Kung pribado ang repository na ginawa para sa iyo ng Emergent, i-download ito bilang ZIP mula sa GitHub (<strong>Code → Download ZIP</strong>) at i-upload iyon. Dapat i-import bilang ZIP ang mga pribadong repository.</li>
<li>Dine-detect ng Think4Ever ang tech stack (para sa app na ito, isang React web part na may Python server at MongoDB) at sinusuri ang code para imapa ang mga business flow, role at permission, at mga data object nito. Nagsisimula ang review kapag handa na ang mapang ito.</li>
<li>Isang reviewer agent kada pillar ang dumadaan sa mga check nito, at makikita mo ang progreso pillar por pillar. Maaari mong isara ang window; nagpapatuloy ang review.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ang tinitingnan ng mga reviewer</h3>

<p class="mt-4">Tumatanggap ang bawat reviewer ng concept summary, technology profile, file tree ng workspace, at mga pangunahing file gaya ng dependency manifest, Dockerfile, CI configuration, README at mga entry point. Maaari itong humingi ng karagdagang mga file, hanggang tatlong round ng walong file. Pinapalitan ng mga pangalan lang ng variable ang mga value sa mga <code>.env</code> file, hindi kailanman binabasa ang mga file na lampas 400 KB, at hindi kailanman ipinapadala sa model ang buong repository.</p>

<p class="mt-4">Sa kopya lang ng code sa Think4Ever workspace mo gumagana ang review. Hindi ito kailanman kumokonekta sa computer mo o sa orihinal na repository. Nakaimbak sa proyekto mo ang run summary at bawat verdict, kasama ang ebidensya at rekomendasyon nito.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Nananatiling labas sa review ang mga secret mo.</strong> Hindi kailanman iniimbak ng Think4Ever ang MongoDB connection string mo, at ang anumang key sa mga <code>.env</code> file ay binabawasan sa pangalan lang bago ipadala sa model.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Basahin ang report</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Ayusin ang mga finding</h3>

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

<p class="mt-4">Gumagamit ng mga platform credit ang opsyong ito. Direktang sumusulat ang agent sa mga file sa Think4Ever workspace mo at pinatatakbo ang mga umiiral na test o lint ng proyekto pagkatapos, kung mayroon. Hindi ito nagbubukas ng pull request o nagko-commit para sa iyo; mag-commit at mag-push mula sa window ng Version Control (GitHub, GitLab o Bitbucket). Pagkatapos, pindutin ang <strong>Update the app</strong> sa window na <strong>Publish App</strong> (o hilingin sa agent na ilagay online ang pagbabago) para maabot ng mga fix ang live address mo.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opsyon 2: Sarili mong coding agent (MCP)</h3>

<p class="mt-4">Kopyahin ang fix request sa Claude Code, Cursor o Codex. Laman nito ang mga finding, ebidensya, mga inirerekomendang fix, at ang mga thinkMCP call na magagamit ng tool mo para kunin ang buong resulta at mga patakaran sa grading. Ine-edit ng tool mo ang lokal na kopya ng code sa ilalim ng sarili nitong subscription, kaya walang nagagamit na Think4Ever credit.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Mahalaga:</strong> laging ino-audit ng review ang kopya ng code sa Think4Ever workspace mo. Kung nag-ayos ka nang lokal, i-import muli ang code o isulat ito pabalik sa pamamagitan ng files API bago patakbuhing muli ang review. Kung hindi, ang lumang code ang igigrado ng susunod na run.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 I-verify at panatilihing hardened</h3>

<p class="mt-4">Walang hiwalay na hakbang sa verification: ang susunod na review ang verification. Pindutin ang <strong>Run again</strong> pagkatapos ng bawat round ng mga fix at bago ang bawat release. Nahuhuli nito ang mga regression gaya ng secret na bumalik sa code o authorization check na naalis. Nananatili sa review history ang mga naunang run para maihambing mo ang mga score sa paglipas ng panahon, at ine-export ng <strong>PDF</strong> ang anumang report para ibahagi sa team mo o sa customer.</p>

<p class="mt-4">Binabasa ng Production Hardening ang code pero hindi nito binubuo, pinapatakbo o sinusubukan ang app. Dalawang bagay ang kumukumpleto rito:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ang tester agent (tingnan ang Subukan ang app) ay sumusubok sa live app pagkatapos mai-publish ang mga fix.</li>
<li>Penetration test bago ang malaking release, dahil inaatake ng pen test ang tumatakbong application, na hindi kayang gawin ng static review.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ano ang dapat tingnang mabuti sa Emergent app</h3>

<p class="mt-4">May mga bahagi ng paglipat na ito na nangangailangan ng dagdag na atensyon kapag binabasa ang report:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Ang database.</strong> Bukas sa <code>0.0.0.0/0</code> ang MongoDB network rule mo, kaya ang username at password ng database ang nagpoprotekta rito. Ituring na apurahan ang anumang finding tungkol sa kung paano hinahawakan ang connection string o mga kredensyal.</li>
<li><strong>Sign-in.</strong> Hindi lumipat kasama ng app mo ang sign-in page ng Emergent. Kung hiniling mo sa developer agent na magdagdag ng sarili mo, ipapakita ng mga finding sa Security kung talagang pinoprotektahan nito ang mga route at data.</li>
<li><strong>Mga upload at background work.</strong> Pansamantala ang mga file na sine-save sa disk ng server, at hindi tumatakbo ang mga job na nakabatay sa timer (Hakbang 9). Karaniwang ibig sabihin ng mga finding sa Reliability at Data sa mga lugar na ito ay magdagdag ng storage service o ilipat ang gawain.</li>
</ul>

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
<span>Maaari ko bang ilipat ang Emergent app ko sa libreng plan?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Bahagi ng mga bayad na plan nito ang <strong>Save to GitHub</strong> ng Emergent. Sa libreng plan, ipinapakita ng Emergent ang mga file pero hindi ito ibinibigay, kaya hindi mo makukuha ang code sa pamamagitan ng GitHub.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kasama ba ang mga record at na-upload kong file?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hindi. Hindi pinapayagan ng Emergent na maabot mula sa labas ang database nito, kaya nananatili roon ang mga record at na-upload na file. Walang laman sa simula ang bagong MongoDB database, at ang app mismo ang nagse-set up ng kailangan nito roon.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bakit tumatanggap ng koneksyon mula sa 0.0.0.0/0 ang database?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tumatakbo ang app mo sa host na walang nakapirming address, kaya dapat tumanggap ang database ng koneksyon mula sa kahit saan. Ang user name at password ng database ang nagpoprotekta rito.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Itinatago ba ng Think4Ever ang connection string ko?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hindi. Direkta itong napupunta sa lugar kung saan tumatakbo ang app mo. Kaya hinihingi ito muli ng Think4Ever kapag sinimulan mo ang app pagkatapos ng pagtigil.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Galing sa Emergent ang sign-in ko. Ano na ngayon?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Pag-aari ng Emergent ang sign-in page nito at hindi ito inililipat. Hilingin sa developer agent sa Think4Ever na magdagdag ng sarili mong sign-in.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Handa nang dalhin ang app mo?</strong> Magsimula nang libre sa <a href="/fil/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, piliin ang <strong>Analyze existing code</strong>, at dalhin ang Emergent project mo.</p>
</section>
