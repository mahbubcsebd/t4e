---
title: "Ինչպես. vibe-coded հավելվածները դարձնել production-ի համար պատրաստ"
date: '2026-10-15'
seoTitle: "Vibe-coded հավելվածը պատրաստել production-ի համար"
description: "Աուդիտ արեք AI-ով կառուցված հավելվածը անվտանգության, կոնֆիգուրացիայի, հուսալիության, տվյալների և տեղակայման համար և ուղղեք բացակայողը մինչև գործարկումը։"
category: "Մշակում"
readTime: "6 րոպե ընթերցանություն"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">Արդեն գիտե՞ք ինչու։ Անցեք քայլ առ քայլ հրահանգներին &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">Ինչու vibe-coded հավելվածները պատրաստ չեն ձեռնարկության համար</h2>

<p>AI հավելվածների կառուցիչները, ինչպիսիք են Lovable-ը և Emergent-ը, կարող են գաղափարը վերածել աշխատող հավելվածի մի քանի ժամում։ Այդ արագությունը գալիս է <strong>happy path</strong>-ը կառուցելուց՝ հոսք, որտեղ յուրաքանչյուր օգտատեր իրեն ճիշտ է պահում, յուրաքանչյուր ծառայություն պատասխանում է և տրաֆիկը ցածր է։ Ձեռնարկային հավելվածները պետք է դիմանան չարաշահմանը, ձախողված կախվածություններին և տրաֆիկի թռիչքներին և մնան պահպանելի այն ինժեներների համար, որոնք ժառանգում են դրանք։</p>

<p class="mt-4">Դեմոն արագ աշխատեցնելու համար vibe-coded հավելվածները հաճախ կրճատ ճանապարհներ են ընտրում, որոնք ձեռնարկային համակարգին չեն համապատասխանում՝</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Front end-ը խոսում է ուղղակիորեն տվյալների բազայի հետ։</strong> Զննիչը ուղղակիորեն կարդում և գրում է տվյալներ՝ պաշտպանված միայն տվյալների բազայի տողային մակարդակի կանոններով։ Չկա սերվերային շերտ, որը կիրառի բիզնես տրամաբանություն, ստուգի թույլտվությունները կամ վալիդացնի մուտքը։</li>
<li><strong>Վստահությունը գտնվում է զննիչում։</strong> Ինքնությունը, դերերը կամ գները տրվում են կլիենտի կողմից, ուստի օգտատերը կարող է դրանք փոխել։</li>
<li><strong>Գաղտնիքներն ու կարգավորումները կոշտ կոդավորված են։</strong> API բանալիները գտնվում են կոդում, և կոնֆիգուրացիան չի բաժանված ըստ միջավայրի։</li>
<li><strong>Ձախողումները չեն մշակվում։</strong> Չկան կրկնակի փորձեր, պահուստային տարբերակներ կամ բարեկամական սխալներ, և stack trace-ները հասնում են օգտատերերին։</li>
<li><strong>Ոչ ոք չի տեսնում, թե ինչ է տեղի ունենում։</strong> Չկան կառուցվածքային լոգեր, սխալների հետևում կամ մետրիկաներ։</li>
<li><strong>Այն կառուցված է մեկ օգտատիրոջ համար։</strong> Հիշողության մեջ պահվող վիճակը կոտրվում է, երբ հավելվածը աշխատում է մեկից ավելի սերվերի վրա, և ցանկերը չեն բաժանվում էջերի։</li>
<li><strong>Production-ի ճանապարհ չկա։</strong> Չկան տարբերակավորված տվյալների բազայի միգրացիաներ, CI pipeline, կրկնօրինակներ, թեստեր կամ runbook։</li>
</ul>

<p class="mt-4">Կառուցիչների սեփական նախահրապարակման սկանավորումները օգնում են, բայց ստուգում են միայն մեկ հարթակի անվտանգության կարգավորումները։ Նրանք չեն ընդգրկում ձեռնարկային ավելի լայն պահանջները՝ կոնֆիգուրացիա, հուսալիություն, տվյալներ, դիտարկելիություն, արտադրողականություն, տեղակայում, թեստավորում և գաղտնիություն։</p>

<p class="mt-4"><strong>Think4Ever Production Hardening-ը</strong> փակում է այդ բացը։ Այն աուդիտ է անում ցանկացած կոդային բազա՝ լինի Lovable-ից, Emergent-ից, կոդավորման agent-ից թե ավանդական թիմից, production-ի պատրաստության ստուգաթերթի դեմ։ Ստանում եք միավոր, յուրաքանչյուր գտածոյի համար նշված ապացույց և ուղղումներ, որոնք հաստատում եք՝ նախքան որևէ բան փոխվելը։</p>

<p class="mt-4">Լրացուցիչ ընթերցանություն՝ <a href="/hy/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">From prototype to production</a> և <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">Production Hardening փաստաթղթեր</a>։</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ինչ է ստուգում Production Hardening-ը</h2>

<p>Վերանայումն ընդգրկում է ինը սյուն։ Յուրաքանչյուրն ունի իր վերանայող agent-ը և ստուգումների շարք։</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Սյուն</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Ստուգումներ</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Տիպիկ բացեր vibe-coded հավելվածներում</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Անվտանգություն</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">Թույլատրող տողային մակարդակի անվտանգություն, սերվերային թույլտվության բացակայություն, թույլ սեսիաներ, բացահայտված գաղտնիքներ, rate limiting-ի և անվտանգության header-ների բացակայություն</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Data &amp; Database</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Տարբերակավորված միգրացիաների բացակայություն, անսահմանափակ կապեր, բացակայող սահմանափակումներ և ինդեքսներ, պահուստային պատճենների բացակայություն</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Դիտարկելիություն</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Կառուցվածքային լոգավորման, correlation ID-ների, սխալների հետևման կամ մետրիկաների բացակայություն</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Reliability &amp; Error Handling</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Չմշակված բացառություններ, արտահոսած stack trace-ներ, պահուստային տարբերակի բացակայություն կախվածության ձախողման դեպքում</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Performance &amp; Scalability</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Հիշողության մեջ պահվող վիճակ, որը կոտրվում է instance-ների միջև, էջերի չբաժանված ցանկեր, N+1 հարցումներ, դանդաղ աշխատանք հարցման մեջ</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Build, Deploy &amp; Operations</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Չամրացված runtime-ներ, CI pipeline-ի բացակայություն, root-ով աշխատող container-ներ՝ ներդրված գաղտնիքներով, runbook-ի բացակայություն</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Configuration &amp; Environment</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Կոշտ կոդավորված պարամետրեր, չվավերացված միջավայրի փոփոխականներ, կոնֆիգուրացիայի շեղում</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Testing &amp; Quality</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Ավտոմատ թեստային ծածկույթը քիչ է կամ բացակայում է</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Privacy &amp; Compliance</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">Անձնական տվյալները չեն նվազագույնացված կամ գաղտնագրված, ջնջման ուղու բացակայություն, զգայուն գործողությունների համար աուդիտի հետքի բացակայություն</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Յուրաքանչյուր սյուն ունի իր ստուգաթերթը՝ ID-ով, ստուգման պահանջով և լռելյայն լրջությամբ։ Security սյունը ամենամեծն է՝</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="Անվտանգության հենասյան ստուգաթերթը (SEC-01–SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Բոլոր ինը սյուների ստուգաթերթերը գտնվում են <strong>Full checklist</strong> ներդիրում։</p>

<p class="mt-4">Յուրաքանչյուր ստուգում ստանում է չորս արդյունքներից մեկը՝ իր հիմնավորմամբ և այն ֆայլերով ու տողերի միջակայքերով, որոնց վրա հիմնված է՝</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed՝</strong> ստուգումը բավարարված է։</li>
<li><strong>Warning՝</strong> մասնակի բաց՝ լրջությամբ։</li>
<li><strong>Failed՝</strong> հստակ բաց՝ լրջությամբ։</li>
<li><strong>Not applicable՝</strong> ստուգումը չի վերաբերում Ձեր ստեկին, օրինակ՝ տողային մակարդակի անվտանգությունը, երբ չկա կլիենտին բացահայտված տվյալների բազա։</li>
</ul>

<p class="mt-6"><strong>Production Readiness Score-ը</strong> կիրառելի ստուգումների այն մասնաբաժինն է, որ անցնում են՝ նախազգուշացումները հաշվելով կեսի չափով, գնահատված A-ից E՝</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
score = 100 × (passed + 0.5 × warnings) ÷ (passed + warnings + failed)
</div>

<p class="mt-4">Լրջությունը չի փոխում միավորը։ Այն սահմանում է, թե ինչ հերթականությամբ ուղղել։</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="Production-ի պատրաստության գնահատման սանդղակը (A–E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>Օրինակ բլոգից՝</strong> Lovable-ով կառուցված React հաղորդագրությունների հավելված <strong>Natter</strong>-ը (86 ֆայլ) վերանայվեց վեց րոպեից պակասում և ստացավ <strong>57 միավոր, D գնահատական</strong>։ Ամենահրատապ գտածոն այն էր, որ օգտատիրոջ ինքնությունը ամբողջությամբ տրվում էր զննիչի կողմից, ուստի ցանկացած օգտատեր կարող էր ներկայանալ որպես մեկ այլ օգտատեր։ Քանի որ հավելվածը տվյալների բազա չուներ, տողային մակարդակի անվտանգության վրա կենտրոնացած սկանավորումը ոչինչ չէր գտնի։</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Natter-ի Production Hardening ստուգումը" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">Քայլ առ քայլ</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">Քայլ 1. Սկսեք hardening նախագիծ</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever-ի ներածության էկրանին (<em>"What do you need to understand or change?"</em>) ընտրեք <strong>Production hardening &rarr; Harden a project</strong>։</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="Production hardening-ի ընտրությունը մեկնարկային էկրանին" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>Կոդային բազան բերեք երեք եղանակով՝</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Վերբեռնել ZIP՝</strong> օգտագործեք տեղական նախագիծ՝ առանց սկզբնական կոդի կառավարման հաշիվ միացնելու</li>
<li><strong>Հանրային GitHub URL՝</strong> տեղադրեք հանրային repository-ի հղումը և ընտրեք ճյուղը</li>
<li><strong>Միացնել repository՝</strong> լիազորեք GitHub, GitLab, Bitbucket, Git կամ SVN repository՝ տվյալներով</li>
</ul>
<p class="mt-2">Lovable կամ Emergent հավելվածի համար միացրեք GitHub repository-ն, որի հետ այն համաժամանակեցվում է, կամ արտահանեք կոդը որպես ZIP։</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="Ամրապնդվող կոդի բազայի ներմուծումը" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Քայլ 2. Թողեք, որ Think4Ever-ը քարտեզագրի համակարգը</h3>

<p>Think4Ever-ը հայտնաբերում է տեխնոլոգիական ստեկը և կառուցում նախագծի concept-ը՝ բիզնես հոսքեր (յուրաքանչյուր քայլի դերով, էկրանով և տվյալներով), դերեր և թույլտվություններ և տվյալների օբյեկտներ։ Ստուգումները գնահատվում են այս քարտեզի դեմ, ուստի վերանայումը հասկանում է, թե ինչ պետք է անի հավելվածը, ոչ միայն թե ինչ տեսք ունի կոդը։ Վերանայումը սպասում է, մինչև քարտեզն ավարտվի։</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="Կոնցեպցիայի կառուցումը կոդի բազայից" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Քայլ 3. Գործարկեք վերանայումը</h3>

<p>Մեկ վերանայող agent յուրաքանչյուր սյան համար անցնում է իր ստուգումներով։ Յուրաքանչյուր agent կարդում է concept-ի ամփոփումը, ֆայլերի ծառը և հիմնական ֆայլերը, օրինակ կախվածությունների manifest-ները, Dockerfile-ը, CI կոնֆիգուրացիան, README-ն և մուտքի կետերը, և կարող է խնդրել լրացուցիչ սկզբնական ֆայլեր։ Առաջընթացը թարմացվում է կենդանի, և կարող եք փակել պատուհանը, մինչ այն աշխատում է։</p>

<p class="mt-4">Վերանայումը <strong>սկզբնական կոդի ստատիկ ընթերցում է</strong>։ Այն չի կառուցում, չի գործարկում և չի թեստավորում Ձեր հավելվածը։ <code>.env</code> ֆայլերի արժեքները թաքնված են վերանայողներից, որոնք տեսնում են միայն փոփոխականների անունները։</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="Կոդի բազայի ստուգումը production-ի համար" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Քայլ 4. Կարդացեք հաշվետվությունը</h3>

<p>Հաշվետվության վերնագիրը ցույց է տալիս միավորը և գնահատականը, յուրաքանչյուր կարգավիճակում ստուգումների քանակը, ամենահրատապ խնդիրների պարզ լեզվով ամփոփումը, հայտնաբերված ստեկը, սկանավորված ֆայլերի քանակը և օգտագործված մոդելը։ Օգտագործեք <strong>Report Filters</strong>՝ failed, warning, passed կամ not-applicable ստուգումները ցույց տալու համար։ Յուրաքանչյուր արդյունք նշում է այն ֆայլերն ու տողերը, որոնց վրա հիմնված է։</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="Պատրաստության միավորը և արդյունքների ամփոփումը" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Օգտագործեք <strong>PDF</strong>՝ հաշվետվությունը թիմի կամ աուդիտորների համար արտահանելու համար։ Նախորդ գործարկումները մնում են վերանայման պատմության մեջ։</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="Ստուգման ամբողջական հաշվետվությունը և Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Քայլ 5. Ուղղեք գտածոները</h3>

<p>Սեղմեք <strong>Fix findings</strong>՝ ուղղելու յուրաքանչյուր ձախողված ստուգում, գումարած կրիտիկական և բարձր լրջության նախազգուշացումները՝ միանգամից մինչև 12, կամ <strong>Fix this check</strong>՝ մեկ գտածոյի համար։ Ապա ընտրեք, թե ով է անում աշխատանքը՝</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Սեղմեք Fix findings" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="Արդյունքների ուղղման եղանակի ընտրությունը" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Think4Ever developer agent</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Ձեր սեփական կոդավորման agent-ը</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Ինչպես</td>
<td class="p-3 border border-gray-200">Աշխատում է DEV ռեժիմում Think4Ever-ի ներսում</td>
<td class="p-3 border border-gray-200">Պատճենեք ուղղման հարցումը Claude Code-ի, Cursor-ի կամ Codex-ի մեջ</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Վերահսկողություն</td>
<td class="p-3 border border-gray-200">Ցույց է տալիս պլան, որը թվարկում է յուրաքանչյուր ֆայլ, որ կստեղծի, կփոխի կամ կջնջի, և թե որ ստուգումներն է ուղղում յուրաքանչյուր փոփոխություն։ Ոչինչ չի փոխվում, մինչև չսեղմեք <strong>Confirm &amp; Apply</strong></td>
<td class="p-3 border border-gray-200">Ձեր գործիքը խմբագրում է Ձեր տեղական պատճենը իր սեփական հաստատման կանոններով</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Արժեք</td>
<td class="p-3 border border-gray-200">Օգտագործում է Think4Ever կրեդիտներ</td>
<td class="p-3 border border-gray-200">Օգտագործում է Ձեր սեփական բաժանորդագրությունը, առանց Think4Ever կրեդիտների</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Արդյունքի պահպանում</td>
<td class="p-3 border border-gray-200">Գրում է աշխատանքային տարածքի ֆայլերում։ Կոմիտ և push արեք <strong>Version Control</strong>-ից</td>
<td class="p-3 border border-gray-200">Նորից ներմուծեք ուղղված կոդը Think4Ever-ում՝ նախքան վերանայումը նորից գործարկելը</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="Պլանավորված փոփոխությունների դիտումը և Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Արտաքին գործիքների ուղղման հարցումը ներառում է գտածոները, ապացույցները, առաջարկությունները և Think MCP կանչերը, որոնք բերում են ամբողջական արդյունքները և գնահատման կանոնները։</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Քայլ 6. Նորից գործարկեք յուրաքանչյուր թողարկումից առաջ</h3>

<p>Սեղմեք <strong>Run again</strong> ուղղումների յուրաքանչյուր փուլից հետո և յուրաքանչյուր թողարկումից առաջ։ Նոր գործարկումը ստուգում է Ձեր ուղղումները և բացահայտում հետընթացները, օրինակ՝ վերադարձած գաղտնիք կամ հեռացված թույլտվության ստուգում։ Կարող եք նաև գործարկումներ սկսել REST API-ից (<code>POST /v1/projects/{id}/hardening/run</code>) կամ MCP-ով, օրինակ՝ CI pipeline-ից։</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Խորհուրդ տրվող ուղին դեպի production</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>Գործարկեք Ձեր կառուցիչի սեփական անվտանգության սկանավորումը, օրինակ՝ Lovable-ի նախահրապարակման ստուգումները։</li>
<li>Ամրացրեք հավելվածը Think4Ever-ով բոլոր ինը սյուներով։</li>
<li>Նորից գործարկեք Think4Ever-ի վերանայումը յուրաքանչյուր թողարկումից առաջ։</li>
<li>Խոշոր թողարկումներից առաջ անցկացրեք penetration թեստ։</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Հաճախ տրվող հարցեր</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Սա փոխարինո՞ւմ է իմ կառուցիչի ներկառուցված սկանավորումը։</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ոչ։ Շարունակեք օգտագործել այն։ Production Hardening-ը ընդգրկում է բոլոր ինը սյուները, ոչ միայն անվտանգությունը, և աշխատում է ցանկացած աղբյուրից կոդի վրա։</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Հաշվետվությունը SOC 2 սերտիֆիկացի՞ա է։</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ոչ։ Դա ապացույց է այն մասին, թե ինչ է ստուգվել և գտնվել, ինչը օգնում է SOC 2 և GDPR վերանայումներին, բայց անկախ աուդիտորի վկայություն չէ։</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Փոխարինո՞ւմ է penetration թեստը։</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ոչ։ Այն կարդում է սկզբնական կոդը՝ առանց հավելվածը գործարկելու։ Խոշոր թողարկումներից առաջ անցկացրեք penetration թեստ։</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ի՞նչ է լինում իմ կոդի հետ։</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Վերանայումը կարդում է միայն Ձեր Think4Ever աշխատանքային տարածք ներմուծված պատճենը։ Այն երբեք չի միանում Ձեր համակարգչին կամ Ձեր սկզբնական repository-ին։ Վերանայողները տեսնում են ամփոփում, ֆայլերի ծառը և սահմանափակ ֆայլերի շարք՝ <code>.env</code> արժեքները թաքնված։ 400 KB-ից մեծ ֆայլերը երբեք չեն կարդացվում։</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Պե՞տք է ամեն ինչ ուղղեմ Think4Ever-ի ներսում։</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ոչ։ Կարող եք ուղարկել գտածոները Claude Code-ին, Cursor-ին կամ Codex-ին և ուղղել դրանք Ձեր սեփական միջավայրում՝ առանց Think4Ever կրեդիտներ օգտագործելու։ Գործիքը միացնելու համար տես <a href="/hy/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">How to: Design in Think, Code in Claude</a>։</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Միավորը կբարձրանա՞, երբ ուղղեմ։</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Նորից գործարկեք վերանայումը։ Յուրաքանչյուր գործարկում պահվում է իր միավորով և դատավճիռներով, ուստի կարող եք հետևել առաջընթացին և նկատել հետընթացները։</p>
</div>
</details>
</div>
</section>

</div>
