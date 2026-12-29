---
title: "Paano: Mag-design sa Think, Mag-code sa Claude"
date: '2026-10-07'
description: "Alamin kung paano ikonekta ang Claude Code sa Think4Ever at buuin ang proyekto mo."
author: 'Sunil'
category: "Development"
readTime: "5 min na pagbabasa"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pangkalahatang-tanaw</h2>
<p>Hawak ng Think4Ever ang design ng proyekto mo: mga concept, requirement, flow, UI screen at task. Ang Claude Code ang nagsusulat ng code. Pinag-uugnay ng Think MCP server ang dalawa, kaya binabasa ng Claude Code ang Think design mo at bumubuo laban dito.</p>

<p class="mt-4">Ipinapakita ng gabay na ito kung paano:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Ikonekta ang Claude Code project sa Think4Ever sa loob ng humigit-kumulang dalawang minuto</li>
<li>Piliin kung paano at saan bubuuin ang code</li>
<li>Buuin, subukan at patakbuhin ang app sa pampublikong Think4Ever URL</li>
<li>Panatilihing magkasabay ang Think4Ever at ang code mo</li>
</ul>

<p class="mt-4">Gumagana ang parehong hakbang sa anumang coding agent na sumusuporta sa MCP, gaya ng Cursor o OpenAI Codex.</p>

<p class="mt-4"><strong>Para kanino ito.</strong> Kung mag-isa kang nagtatrabaho sa maliit na proyekto, maaaring sapat na ang Claude Code lang. Gamitin ang Think4Ever kasama ng Claude Code kapag maraming developer ang may iisang proyekto, o kapag kailangan mong makita at makontrol ang mga business flow sa likod nito. Hawak ng Think4Ever ang nakabahaging "utak" ng proyekto, kaya makakapagtrabaho nang sabay ang mga miyembro ng team mula sa sarili nilang Claude Code session.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Paano nagkakaugnay ang mga bahagi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Paano nagkakaugnay ang mga bahagi</figcaption>
</figure>

<p>Binabasa ng Claude Code ang design mula sa Think4Ever project mo at nagsusulat ng code sa Think4Ever workspace, kung saan tumatakbo ang app.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bago ka magsimula</h2>
<p>Kailangan mo ng:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Think4Ever account at proyektong may concept na (mga requirement, flow at, mainam, mga UI screen)</li>
<li>Claude Code na naka-install sa Windows o macOS</li>
<li>Isang walang laman na folder sa computer mo para sa proyektong ito</li>
<li>Opsyonal: Git o iba pang version control system, kung gusto mong nasa sarili mong repository ang code</li>
</ul>

<p class="mt-4"><strong>Tip:</strong> i-design ang mga UI screen sa Think4Ever bago ka magsimulang mag-code. Nilaktawan ng demo app ang hakbang na ito, kaya ang Claude Code mismo ang nag-design ng mga screen. Kapag planado muna ang mga screen sa Think4Ever, binubuo ang app screen por screen laban sa mga ito at mas maganda ang resulta.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hakbang 1: Ikonekta ang Claude Code sa Think4Ever</h2>
<p>Isang beses kada proyekto ang pagkonekta. Humigit-kumulang dalawang minuto lang ito.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Gumawa ng folder para sa proyekto sa computer mo, magbukas ng terminal, <code>cd</code> dito at simulan ang Claude Code.</li>
<li>Sa Think4Ever, buksan ang proyekto mo at piliin ang <strong>MCP & Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="Menu ng MCP at Tools" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>I-click ang <strong>Create token</strong> at kopyahin agad ang token. Isang beses lang itong ipinapakita. Maaari mong pamahalaan o bawiin ang mga token sa ibang pagkakataon sa <strong>API → Access Tokens</strong>.</li>
<li>Kopyahin ang command na <strong>Add the server</strong> mula sa parehong pahina. Ganito ang hitsura nito:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="Pahina ng MCP Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>I-paste ang command sa terminal mo, o sa Claude Code at hayaan itong patakbuhin. Kinukumpirma ng Claude Code na naidagdag at nakakonekta na ang Think4Ever MCP server.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Setup ng Claude Code sa terminal" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>I-restart ang Claude Code sa parehong folder. Nalo-load lang ang mga tool mula sa bagong MCP server sa bagong session. Maaari mo ring patakbuhin ang <code>/mcp</code> para tiyaking na-load ang mga ito.</li>
<li>Suriin ang koneksyon. Itanong sa Claude Code ang tulad ng <em>"Do you see my Think4Ever project?"</em> Dapat nitong pangalanan ang proyekto mo.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Sinusuri ang koneksyon sa Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Para ibahagi ang setup sa team mo, nag-aalok din ang parehong pahina ng <code>--scope user</code> (available sa bawat proyekto) at ng <code>.mcp.json</code> file na maaari mong i-commit sa repo. Huwag kailanman ilagay ang token mo sa file na kinocommit mo. Ipabasa sa shared na file ang token mula sa environment variable, at hayaang gumawa ang bawat tao ng sarili nilang token.</p>

<p class="mt-4">Kapag nakakonekta na, magagamit ng Claude Code ang mga Think MCP tool para basahin at baguhin ang proyekto mo:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Bahagi</th><th class="px-6 py-3 border border-gray-200">Ang magagawa ng agent</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Mga Proyekto</td><td class="px-6 py-4 border border-gray-200">Maglista, kumuha, gumawa at mag-update ng mga proyekto</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Concept</td><td class="px-6 py-4 border border-gray-200">Kunin ang aktibong concept, ilista ang mga opsyon sa teknolohiya</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Mga Task</td><td class="px-6 py-4 border border-gray-200">Maglista ng mga task, kumuha ng task</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Mga File</td><td class="px-6 py-4 border border-gray-200">Kunin ang file tree, maghanap ng mga file, maghanap sa loob ng mga file, hanapin at palitan, magtanggal ng mga file</td></tr>
</tbody>
</table>
</div>

<p>Para makita ang bawat tool, buksan ang <strong>MCP & Tools → Tools & Test</strong> sa Think4Ever project mo at i-click ang <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="Listahan ng MCP Tools" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hakbang 2: Piliin kung paano bubuo</h2>
<p>Itanong sa Claude Code kung paano mo mabubuo ang proyektong ito, halimbawa: <em>"Which development options do we have?"</em> Hindi mo kailangang sabihin kung local o cloud. Alam na ng Think MCP server ang mga opsyon at ibinibigay na ito ng Claude Code sa iyo.</p>

<p class="mt-4">Sa bawat senaryo, nagdi-design ka sa Think4Ever. Ang nagbabago ay kung sino ang bumubuo ng code at kung saan ito tumatakbo.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Senaryo</th>
<th class="px-6 py-3 border border-gray-200">Sino ang bumubuo</th>
<th class="px-6 py-3 border border-gray-200">Saan ito tumatakbo</th>
<th class="px-6 py-3 border border-gray-200">Paggamit ng AI</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Mag-design sa Think4Ever, bumuo sa Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Isinusulat ng mga Think4Ever agent (Developer, Database, Security, Test Cases at iba pa) ang code mula sa design mo</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever cloud</td>
<td class="px-6 py-4 border border-gray-200">Mga AI credit ng Think4Ever</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Mag-design sa Think4Ever, bumuo nang lokal gamit ang Claude Code</td>
<td class="px-6 py-4 border border-gray-200">Binabasa ng Claude Code ang design sa pamamagitan ng MCP at binubuo ang app sa lokal mong folder</td>
<td class="px-6 py-4 border border-gray-200">Ang makina mo. Ikaw ang nagpapatakbo ng app server, database at mga serbisyo nang lokal (halimbawa Node at MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code plan mo</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Mag-design sa Think4Ever, bumuo sa Think4Ever cloud sa pamamagitan ng Claude Code (inirerekomenda)</td>
<td class="px-6 py-4 border border-gray-200">Binabasa ng Claude Code ang design at isinusulat ang code nang direkta sa Think4Ever workspace mo</td>
<td class="px-6 py-4 border border-gray-200">Mga tool ng Think4Ever cloud: app server, database, mga serbisyo at pampublikong URL</td>
<td class="px-6 py-4 border border-gray-200">Claude Code plan mo</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Maaaring gumamit ang Claude Code ng sarili nitong mga pangalan para sa mga ito. Sa demo, tinawag nitong "Develop inside Think4Ever" (senaryo 1), "Develop locally with me" (senaryo 2) at "Hybrid" (senaryo 3).</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Mga opsyon sa development ng Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Inirerekomenda: senaryo 3.</strong> Ang Claude Code ang nagko-code sa sarili mong plan, at pinananatili ng Think4Ever ang design, ang naka-host na app at ang database nito sa iisang lugar na pinagsasaluhan ng team mo.</p>

<p class="mt-4">Para sa senaryo 3, itatanong ng Claude Code kung <strong>paano bubuuin ang code sa loob ng Think4Ever</strong>. Piliin ang <strong>I write it into Think4Ever</strong>. Isusulat na ng Claude Code ang bawat file nang direkta sa Think4Ever workspace mo. Ibinibigay naman ng ibang pagpipilian ang pagko-code sa mga Think4Ever agent, na senaryo 1 at gumagamit ng mga AI credit ng Think4Ever.</p>

<p class="mt-4">Kung nagsimulang magsulat ng mga file nang lokal ang Claude Code, sabihin ditong <em>"not locally"</em>. Itatanong nito kung buburahin ang lokal na scaffold at lilipat sa pagsusulat sa Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Pagpili kung paano bubuuin ang code" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hakbang 3: Buuin, subukan at patakbuhin ang app</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Simulan ang development.</strong> Sabihin sa Claude Code na magsimulang bumuo. Nagsusulat ito ng mga file sa Think4Ever project mo, at makikita mong lumilitaw ang mga ito sa file explorer ng proyekto habang isinusulat.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Pinapanood ang paglitaw ng mga file sa Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Simulan ang service.</strong> Sabihin sa Claude Code na simulan ang service. Iniho-host ng Think4Ever ang app at binibigyan ka ng pampublikong URL na mabubuksan ng sinuman. Ibahagi ang URL na iyon sa Claude Code.</li>
<li><strong>Hayaang subukan ito ng Claude Code.</strong> Binubuksan ng Claude Code ang pampublikong URL sa browser, sinusuri ang mga pahina at inaayos ang mga bug na natutuklasan nito. Sa Claude Code nangyayari ang lahat ng debugging.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Sinusubukan ng Claude Code ang app" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Magdagdag ng demo data.</strong> Walang laman ang bagong app. Hilingin sa Claude Code na <em>"also add demo data"</em>. Sa demo, nagdagdag ito ng seed script na may mga demo artist at track na may cover art.</li>
<li><strong>Hayaang mag-ayos din ng mga isyu ang Think4Ever.</strong> Matutukoy ng Think4Ever agent ang mga isyu sa code na isinumite ng Claude Code. Isumite ang mga ito para ayusin mula sa Think4Ever. Dito, dalawang agent ang gumagawa sa iisang proyekto.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Magkasamang gumagana ang Think4Ever at Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Mag-review at umulit.</strong> Buksan ang pampublikong URL, suriin ang app, at humingi sa Claude Code ng anumang pagbabago sa design o feature.</li>
</ol>

<p class="mt-4"><strong>Kontrolin kung gaano kalalim mag-isip ang Claude Code.</strong> Sa Claude Code, maaari mong itakda ang effort level (halimbawa high, medium o max). Ang mas mataas na effort ay nangangahulugan ng mas mahabang pangangatwiran sa bawat hakbang at mas maraming token na nagagamit.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Mga tip at pag-troubleshoot</h2>

<p class="mt-4"><strong>Lokal na bumubuo ang Claude Code kahit sinabi kong sa Think4Ever.</strong> Hindi laging sinusunod ng Claude Code ang mga instruksyon. Maaari muna itong bumuo at sumubok sa makina mo, saka mag-push sa Think4Ever. Kung ayaw mo niyon, sabihin nang malinaw sa simula: <em>"Do not run anything locally. Build and run only inside Think4Ever."</em> Ipaalala ito kapag lumilihis.</p>

<p class="mt-4"><strong>Nagpapatungan ang code ng dalawang agent.</strong> Huwag hayaang sabay na baguhin ng Claude Code at ng Think4Ever agent ang parehong mga file. Hintaying matapos ang isa, o itigil ang isa, bago magsimula ang isa pa.</p>

<p class="mt-4"><strong>Hindi ipinapakita ng app sa Think4Ever ang pinakabago kong mga pagbabago.</strong> Maaaring nagde-deploy pa ang Claude Code, o maaaring lokal itong bumuo at hindi pa nakakapag-push. Hintaying matapos ang deploy, saka patakbuhin muli ang app sa Think4Ever.</p>

<p class="mt-4"><strong>Tumuturo sa lokal na database ang mga link pagkatapos ilipat ang code.</strong> Ang code na unang isinulat para sa makina mo (mga link ng database, connection string) ay kailangang i-update bago tumakbo sa Think4Ever. Hilingin sa Claude Code na ayusin ang mga ito para sa Think4Ever environment.</p>

<p class="mt-4"><strong>Luma na ang concept ng Think4Ever pagkatapos mag-code.</strong> Hilingin sa Think4Ever na magsimula ng bagong scan ng code. Ina-update nito ang istruktura ng proyekto at mga concept para tumugma.</p>

<p class="mt-4"><strong>Version control.</strong> May dalawa kang pagpipilian: itago ang code nang lokal at ikonekta ang Git o SVN mula sa makina mo, o gamitin ang version control ng Think4Ever. Piliin ang bagay sa team mo.</p>

<p class="mt-4"><strong>Pagtatrabaho bilang team.</strong> Bigyan ng access sa Think4Ever project ang mga kasamahan. Ikinokonekta ng bawat isa ang sarili nilang Claude Code session (Hakbang 1) at nagtatrabaho nang sabay nang hindi sinisira ang gawa ng isa't isa.</p>

<p class="mt-4"><strong>Iba pang coding agent.</strong> Ang Cursor, OpenAI Codex at iba pang agent na sumusuporta sa MCP ay kumokonekta sa parehong paraan at nakukuha ang parehong Think MCP tool.</p>
</section>

</div>