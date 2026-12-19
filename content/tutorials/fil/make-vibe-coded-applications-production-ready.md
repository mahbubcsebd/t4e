---
title: "Paano: Gawing Production Ready ang mga Vibe-Coded na Application"
date: '2026-10-15'
seoTitle: "Paano Gawing Production-Ready ang Vibe-Coded App (Checklist)"
description: "I-audit ang AI-built na app para sa security, configuration, reliability, data at deployment, at ayusin ang kulang bago ang launch."
category: "Development"
readTime: "6 min na pagbabasa"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">Alam mo na ba kung bakit? Lumaktaw sa mga hakbang &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">Bakit hindi pa handa para sa enterprise ang mga vibe-coded na app</h2>

<p>Kayang gawing gumaganang app sa loob ng ilang oras ang isang ideya ng mga AI app builder gaya ng Lovable at Emergent. Galing ang bilis na iyon sa pagbuo ng <strong>happy path</strong>: ang flow kung saan nagpapakabait ang bawat user, sumasagot ang bawat serbisyo at mababa ang traffic. Kailangang mabuhay ng mga enterprise application sa maling paggamit, pumalyang dependency at biglaang pagdami ng traffic, at manatiling mapapanatili ng mga engineer na magmamana nito.</p>

<p class="mt-4">Para mabilis na gumana ang demo, madalas na gumagawa ng mga shortcut ang mga vibe-coded na app na hindi dapat nasa isang enterprise system:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Direktang kumakausap sa database ang front end.</strong> Binabasa at sinusulatan ng browser ang data nang direkta, na pinoprotektahan lang ng mga row-level rule ng database. Walang server layer na magpapatupad ng business logic, magsusuri ng permission o magva-validate ng input.</li>
<li><strong>Nasa browser ang tiwala.</strong> Ang identity, mga role o presyo ay ibinibigay ng client, kaya mababago ito ng user.</li>
<li><strong>Naka-hardcode ang mga secret at setting.</strong> Nasa code ang mga API key, at hindi pinaghihiwalay ang configuration ayon sa environment.</li>
<li><strong>Walang hawak sa mga pagkabigo.</strong> Walang retry, fallback o magiliw na error, at tumatagas sa mga user ang mga stack trace.</li>
<li><strong>Walang nakakakita sa nangyayari.</strong> Walang structured log, error tracking o metrics.</li>
<li><strong>Binuo ito para sa isang user.</strong> Bumabagsak ang in-memory state kapag tumatakbo ang app sa higit sa isang server, at hindi naka-paginate ang mga listahan.</li>
<li><strong>Walang daan patungong production.</strong> Walang versioned na database migration, CI pipeline, backup, test o runbook.</li>
</ul>

<p class="mt-4">Nakakatulong ang sariling pre-publish scan ng mga builder, pero sinusuri lang nila ang mga security setting ng isang platform. Hindi nila saklaw ang mas malawak na enterprise requirement: configuration, reliability, data, observability, performance, deployment, testing at privacy.</p>

<p class="mt-4">Isinasara ng <strong>Think4Ever Production Hardening</strong> ang puwang na iyon. Ino-audit nito ang anumang codebase, galing man sa Lovable, Emergent, coding agent o tradisyonal na team, laban sa production-readiness checklist. Makakakuha ka ng score, binanggit na ebidensya para sa bawat finding, at mga fix na ikaw ang aaprub bago magbago ang kahit ano.</p>

<p class="mt-4">Karagdagang babasahin: <a href="/fil/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">From prototype to production</a> at ang <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">dokumentasyon ng Production Hardening</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ano ang sinusuri ng Production Hardening</h2>

<p>Siyam na pillar ang saklaw ng review. May sarili itong reviewer agent at hanay ng mga check ang bawat isa.</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Pillar</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Mga Check</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Karaniwang puwang sa mga vibe-coded na app</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Seguridad</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">Maluwag na row-level security, walang server-side authorization, mahihinang session, nakalantad na secret, walang rate limiting o security header</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Data &amp; Database</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Walang versioned na migration, walang hangganang koneksyon, kulang na constraint at index, walang backup</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Observability</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Walang structured logging, correlation ID, error tracking o metrics</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Reliability &amp; Error Handling</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Mga unhandled exception, tumatagas na stack trace, walang fallback kapag pumalya ang dependency</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Performance &amp; Scalability</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">In-memory state na bumabagsak sa maraming instance, mga listahang hindi naka-paginate, N+1 query, mabagal na gawain sa loob ng request</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Build, Deploy &amp; Operations</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Mga runtime na hindi naka-pin, walang CI pipeline, mga container na tumatakbo bilang root na may nakabaong secret, walang runbook</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Configuration &amp; Environment</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Hardcoded na parameter, hindi na-validate na environment variable, configuration drift</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Testing &amp; Quality</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Kaunti o walang automated test coverage</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Privacy &amp; Compliance</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">Personal na data na hindi minimal o naka-encrypt, walang paraan ng pagbura, walang audit trail para sa mga sensitibong aksyon</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">May sariling checklist ang bawat pillar na may ID, kung ano ang hinihingi ng check at default na severity. Ang Security pillar ang pinakamalaki:</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="Security pillar checklist (SEC-01 hanggang SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ang mga checklist ng lahat ng siyam na pillar ay nasa tab na <strong>Full checklist</strong>.</p>

<p class="mt-4">Isa sa apat na resulta ang nakukuha ng bawat check, kasama ang katwiran nito at ang mga file at line range na pinagbabatayan:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed:</strong> natutugunan ang check.</li>
<li><strong>Warning:</strong> bahagyang puwang, may severity.</li>
<li><strong>Failed:</strong> malinaw na puwang, may severity.</li>
<li><strong>Not applicable:</strong> hindi naaangkop ang check sa stack mo, halimbawa row-level security kapag walang database na nakalantad sa client.</li>
</ul>

<p class="mt-6">Ang <strong>Production Readiness Score</strong> ay ang bahagdan ng mga naaangkop na check na pumasa, kung saan kalahati ang bilang ng mga warning, na may grade na A hanggang E:</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">Hindi binabago ng severity ang score. Itinatakda nito ang pagkakasunod-sunod ng pag-aayos.</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="Grading scale ng production readiness (A hanggang E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>Halimbawa mula sa blog:</strong> ang <strong>Natter</strong> (86 na file), isang React messaging app na binuo ng Lovable, ay na-review sa wala pang anim na minuto at nag-score ng <strong>57, grade D</strong>. Ang pinakaapurang finding ay na ganap na ibinibigay ng browser ang identity ng user, kaya maaaring magpanggap ang kahit sinong user bilang iba. Dahil walang database ang app, wala sanang makikita ang scan na nakatuon sa row-level security.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Production Hardening review ng Natter" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">Hakbang-hakbang</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">Hakbang 1: Magsimula ng hardening project</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Sa onboarding screen ng Think4Ever (<em>"What do you need to understand or change?"</em>), piliin ang <strong>Production hardening &rarr; Harden a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="Piliin ang Production hardening sa onboarding screen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>Ipasok ang codebase sa isa sa tatlong paraan:</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Mag-upload ng ZIP:</strong> gamitin ang lokal na proyekto nang hindi nagkokonekta ng source-control account</li>
<li><strong>Pampublikong GitHub URL:</strong> i-paste ang link ng pampublikong repository at piliin ang branch</li>
<li><strong>Ikonekta ang repository:</strong> pahintulutan ang GitHub, GitLab, Bitbucket, Git o SVN repository gamit ang mga kredensyal</li>
</ul>
<p class="mt-2">Para sa Lovable o Emergent na app, ikonekta ang GitHub repository na sini-sync nito, o i-export ang code bilang ZIP.</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="Ipasok ang codebase na iha-harden" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Hakbang 2: Hayaang mapa ng Think4Ever ang system</h3>

<p>Dine-detect ng Think4Ever ang tech stack at binubuo ang concept ng proyekto: mga business flow (na may role, screen at data sa bawat hakbang), mga role at permission, at mga data object. Ang mga check ay ginagrado laban sa mapang ito, kaya nauunawaan ng review kung ano ang dapat gawin ng app, hindi lang kung ano ang hitsura ng code. Naghihintay ang review hanggang matapos ang mapa.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="Binubuo ang concept mo mula sa codebase mo" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Hakbang 3: Patakbuhin ang review</h3>

<p>Isang reviewer agent kada pillar ang dumadaan sa mga check nito. Binabasa ng bawat agent ang concept summary, ang file tree at mga pangunahing file gaya ng dependency manifest, Dockerfile, CI configuration, README at mga entry point, at maaaring humingi ng iba pang source file. Live na nag-a-update ang progreso, at maaari mong isara ang window habang tumatakbo ito.</p>

<p class="mt-4">Ang review ay <strong>static na pagbasa ng source code</strong>. Hindi nito binubuo, pinapatakbo o sinusubukan ang app mo. Nakatago sa mga reviewer ang mga value sa mga <code>.env</code> file, na mga pangalan lang ng variable ang nakikita.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="Nire-review ang codebase mo para sa production" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Hakbang 4: Basahin ang report</h3>

<p>Ipinapakita ng header ng report ang score at grade, ang bilang ng mga check sa bawat status, payak na buod ng mga pinakaapurang isyu, ang na-detect na stack, ang bilang ng mga na-scan na file at ang ginamit na model. Gamitin ang <strong>Report Filters</strong> para ipakita ang mga failed, warning, passed o not-applicable na check. Binabanggit ng bawat resulta ang mga file at linyang pinagbabatayan nito.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="Production readiness score at buod ng mga finding" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Gamitin ang <strong>PDF</strong> para i-export ang report para sa team o mga auditor mo. Nananatili sa review history ang mga nakaraang run.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="Buong review report at Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Hakbang 5: Ayusin ang mga finding</h3>

<p>I-click ang <strong>Fix findings</strong> para ayusin ang bawat failed na check at ang mga critical at high-severity na warning, hanggang 12 kada beses, o <strong>Fix this check</strong> para sa isang finding. Pagkatapos, piliin kung sino ang gagawa:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="I-click ang Fix findings" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="Piliin kung paano mo aayusin ang mga finding" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Think4Ever developer agent</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Sarili mong coding agent</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Paano</td>
<td class="p-3 border border-gray-200">Tumatakbo sa DEV mode sa loob ng Think4Ever</td>
<td class="p-3 border border-gray-200">Kopyahin ang fix request sa Claude Code, Cursor o Codex</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Kontrol</td>
<td class="p-3 border border-gray-200">Nagpapakita ng plan na naglilista ng bawat file na gagawin, babaguhin o buburahin nito at kung aling mga check ang inaayos ng bawat pagbabago. Walang magbabago hangga't hindi mo kini-click ang <strong>Confirm &amp; Apply</strong></td>
<td class="p-3 border border-gray-200">Ine-edit ng tool mo ang lokal na kopya mo sa ilalim ng sarili nitong mga tuntunin sa pag-apruba</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Gastos</td>
<td class="p-3 border border-gray-200">Gumagamit ng mga credit ng Think4Ever</td>
<td class="p-3 border border-gray-200">Gumagamit ng sarili mong subscription, walang credit ng Think4Ever</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Pag-save ng resulta</td>
<td class="p-3 border border-gray-200">Sumusulat sa mga file ng workspace. I-commit at i-push mula sa <strong>Version Control</strong></td>
<td class="p-3 border border-gray-200">I-import muli ang naayos na code sa Think4Ever bago patakbuhing muli ang review</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="I-review ang mga planadong pagbabago at Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kasama sa fix request para sa mga panlabas na tool ang mga finding, ebidensya, rekomendasyon at ang mga Think MCP call na kumukuha ng buong resulta at mga patakaran sa grading.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Hakbang 6: Patakbuhing muli bago ang bawat release</h3>

<p>I-click ang <strong>Run again</strong> pagkatapos ng bawat round ng mga fix at bago ang bawat release. Sinusuri ng bagong run ang mga fix mo at nahuhuli ang mga regression, gaya ng secret na bumalik o authorization check na naalis. Maaari ka ring magsimula ng mga run mula sa REST API (<code>POST /v1/projects/{id}/hardening/run</code>) o sa MCP, halimbawa mula sa CI pipeline.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Inirerekomendang daan patungong production</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>Patakbuhin ang sariling security scan ng builder mo, halimbawa ang pre-publish check ng Lovable.</li>
<li>I-harden ang app gamit ang Think4Ever sa lahat ng siyam na pillar.</li>
<li>Patakbuhing muli ang Think4Ever review bago ang bawat release.</li>
<li>Magsagawa ng penetration test bago ang malalaking release.</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">FAQ</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Pinapalitan ba nito ang built-in na scan ng builder ko?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hindi. Ipagpatuloy itong gamitin. Saklaw ng Production Hardening ang lahat ng siyam na pillar, hindi lang security, at gumagana ito sa code mula sa anumang pinagmulan.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>SOC 2 certification ba ang report?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hindi. Ebidensya ito ng kung ano ang sinuri at natuklasan, na nakakatulong sa mga SOC 2 at GDPR review, pero hindi ito attestation ng independiyenteng auditor.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Pinapalitan ba nito ang penetration test?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hindi. Binabasa nito ang source code nang hindi pinapatakbo ang app. Magsagawa ng penetration test bago ang malalaking release.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ano ang mangyayari sa code ko?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ang kopyang na-import lang sa Think4Ever workspace mo ang binabasa ng review. Hindi ito kailanman kumokonekta sa computer mo o sa orihinal mong repository. Nakikita ng mga reviewer ang summary, ang file tree at limitadong hanay ng mga file, na nakatago ang mga value ng <code>.env</code>. Hindi kailanman binabasa ang mga file na lampas 400 KB.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kailangan ko bang ayusin ang lahat sa loob ng Think4Ever?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hindi. Maaari mong ipadala ang mga finding sa Claude Code, Cursor o Codex at ayusin ang mga ito sa sarili mong environment nang hindi gumagamit ng credit ng Think4Ever. Tingnan ang <a href="/fil/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">How to: Design in Think, Code in Claude</a> para ikonekta ang tool mo.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Tataas ba ang score pagkatapos kong mag-ayos?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Patakbuhing muli ang review. Naka-store ang bawat run na may sariling score at verdict, kaya masusubaybayan mo ang progreso at makikita ang mga regression.</p>
</div>
</details>
</div>
</section>

</div>
