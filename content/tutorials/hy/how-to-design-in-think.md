---
title: "Ինչպես. նախագծել Think-ում, կոդավորել Claude-ում"
date: '2026-10-07'
description: "Իմացեք, թե ինչպես միացնել Claude Code-ը Think4Ever-ին և կառուցել Ձեր նախագիծը։"
author: 'Sunil'
category: "Մշակում"
readTime: "5 րոպե ընթերցանություն"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ակնարկ</h2>
<p>Think4Ever-ը պահում է Ձեր նախագծի դիզայնը՝ concept-ներ, պահանջներ, հոսքեր, UI էկրաններ և առաջադրանքներ։ Claude Code-ը գրում է կոդը։ Think MCP սերվերը կապում է երկուսը, ուստի Claude Code-ը կարդում է Ձեր Think դիզայնը և կառուցում դրա դեմ։</p>

<p class="mt-4">Այս ուղեցույցը ցույց է տալիս, թե ինչպես՝</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Claude Code նախագիծը միացնել Think4Ever-ին մոտ երկու րոպեում</li>
<li>Ընտրել, թե ինչպես և որտեղ է կառուցվում կոդը</li>
<li>Կառուցել, թեստավորել և գործարկել հավելվածը հանրային Think4Ever URL-ով</li>
<li>Think4Ever-ը և Ձեր կոդը պահել համաժամանակ</li>
</ul>

<p class="mt-4">Նույն քայլերը աշխատում են MCP աջակցող ցանկացած կոդավորման agent-ի հետ, ինչպիսիք են Cursor-ը կամ OpenAI Codex-ը։</p>

<p class="mt-4"><strong>Ում համար է։</strong> Եթե աշխատում եք մենակ փոքր նախագծի վրա, միայն Claude Code-ը կարող է բավարար լինել։ Think4Ever-ը Claude Code-ի հետ օգտագործեք, երբ մի քանի ծրագրավորող կիսում են նախագիծը կամ երբ պետք է տեսնել և վերահսկել դրա հետևում գտնվող բիզնես հոսքերը։ Think4Ever-ը պահում է նախագծի ընդհանուր «ուղեղը», ուստի թիմի անդամները կարող են աշխատել զուգահեռ իրենց սեփական Claude Code սեսիաներից։</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Ինչպես են մասերը կապվում" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Ինչպես են մասերը կապվում</figcaption>
</figure>

<p>Claude Code-ը կարդում է դիզայնը Ձեր Think4Ever նախագծից և գրում կոդը Think4Ever աշխատանքային տարածքում, որտեղ հավելվածը գործում է։</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Նախքան սկսելը</h2>
<p>Ձեզ պետք է՝</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Think4Ever հաշիվ և նախագիծ՝ իր concept-ով (պահանջներ, հոսքեր և, ցանկալի է, UI էկրաններ)</li>
<li>Claude Code՝ տեղադրված Windows-ում կամ macOS-ում</li>
<li>Դատարկ թղթապանակ Ձեր համակարգչում այս նախագծի համար</li>
<li>Ըստ ցանկության՝ Git կամ տարբերակների կառավարման այլ համակարգ, եթե ուզում եք կոդը Ձեր սեփական repository-ում</li>
</ul>

<p class="mt-4"><strong>Խորհուրդ.</strong> UI էկրանները նախագծեք Think4Ever-ում՝ նախքան կոդավորելը։ Դեմո հավելվածը բաց թողեց այս քայլը, ուստի Claude Code-ը ինքն է նախագծել էկրանները։ Երբ էկրանները նախ պլանավորվում են Think4Ever-ում, հավելվածը կառուցվում է էկրան առ էկրան դրանց դեմ, և արդյունքը շատ ավելի լավ տեսք ունի։</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Քայլ 1. Միացրեք Claude Code-ը Think4Ever-ին</h2>
<p>Միանում եք մեկ անգամ յուրաքանչյուր նախագծի համար։ Դա տևում է մոտ երկու րոպե։</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Ստեղծեք նախագծի թղթապանակ Ձեր համակարգչում, բացեք տերմինալ, <code>cd</code> արեք դրա մեջ և գործարկեք Claude Code-ը։</li>
<li>Think4Ever-ում բացեք Ձեր նախագիծը և ընտրեք <strong>MCP & Tools → Claude Code</strong>։</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="MCP and Tools ընտրացանկը" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Սեղմեք <strong>Create token</strong> և անմիջապես պատճենեք token-ը։ Այն ցուցադրվում է միայն մեկ անգամ։ Token-ները հետագայում կարող եք կառավարել կամ չեղարկել <strong>API → Access Tokens</strong>-ում։</li>
<li>Նույն էջից պատճենեք <strong>Add the server</strong> հրամանը։ Այն այսպիսին է՝</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="MCP Claude Code էջը" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>Տեղադրեք հրամանը Ձեր տերմինալում կամ Claude Code-ում և թողեք, որ այն գործարկի։ Claude Code-ը հաստատում է, որ Think4Ever MCP սերվերը ավելացվել և միացված է։</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Claude Code-ի կարգավորումը տերմինալում" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Վերագործարկեք Claude Code-ը նույն թղթապանակում։ Նոր MCP սերվերի գործիքները բեռնվում են միայն նոր սեսիայում։ Կարող եք նաև գործարկել <code>/mcp</code>՝ հաստատելու համար, որ դրանք բեռնված են։</li>
<li>Ստուգեք միացումը։ Հարցրեք Claude Code-ին մոտավորապես այսպես՝ <em>"Do you see my Think4Ever project?"</em> Այն պետք է նշի Ձեր նախագիծը։</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Claude Code-ի հետ կապի ստուգումը" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Կարգավորումը թիմի հետ կիսելու համար նույն էջը նաև առաջարկում է <code>--scope user</code> (հասանելի յուրաքանչյուր նախագծում) և <code>.mcp.json</code> ֆայլ, որը կարող եք կոմիտել repo-ում։ Երբեք մի դրեք ձեր թոքենը commit անելու ֆայլում։ Թող ընդհանուր ֆայլը թոքենը կարդա միջավայրի փոփոխականից, և յուրաքանչյուրը ստեղծի իր սեփական թոքենը։</p>

<p class="mt-4">Միացնելուց հետո Claude Code-ը կարող է օգտագործել Think MCP գործիքները՝ Ձեր նախագիծը կարդալու և փոխելու համար՝</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Ոլորտ</th><th class="px-6 py-3 border border-gray-200">Ինչ կարող է անել agent-ը</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Նախագծեր</td><td class="px-6 py-4 border border-gray-200">Թվարկել, ստանալ, ստեղծել և թարմացնել նախագծեր</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Concept</td><td class="px-6 py-4 border border-gray-200">Ստանալ ակտիվ concept-ը, թվարկել տեխնոլոգիական տարբերակները</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Առաջադրանքներ</td><td class="px-6 py-4 border border-gray-200">Թվարկել առաջադրանքները, ստանալ առաջադրանք</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Ֆայլեր</td><td class="px-6 py-4 border border-gray-200">Ստանալ ֆայլերի ծառը, որոնել ֆայլեր, որոնել ֆայլերի ներսում, գտնել և փոխարինել, ջնջել ֆայլեր</td></tr>
</tbody>
</table>
</div>

<p>Յուրաքանչյուր գործիքը տեսնելու համար Ձեր Think4Ever նախագծում բացեք <strong>MCP & Tools → Tools & Test</strong> և սեղմեք <strong>List MCP tools</strong>։</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="MCP գործիքների ցանկը" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Քայլ 2. Ընտրեք՝ ինչպես կառուցել</h2>
<p>Հարցրեք Claude Code-ին, թե ինչպես կարելի է մշակել այս նախագիծը, օրինակ՝ <em>"Which development options do we have?"</em> Պետք չէ ասել՝ տեղական կամ ամպային։ Think MCP սերվերը արդեն տեղեկացնում է Claude Code-ին տարբերակների մասին, և այն դրանք թվարկում է Ձեզ համար։</p>

<p class="mt-4">Յուրաքանչյուր սցենարում Դուք նախագծում եք Think4Ever-ում։ Փոխվում է այն, թե ով է կառուցում կոդը և որտեղ է այն աշխատում։</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Սցենար</th>
<th class="px-6 py-3 border border-gray-200">Ով է կառուցում</th>
<th class="px-6 py-3 border border-gray-200">Where it runs</th>
<th class="px-6 py-3 border border-gray-200">AI-ի օգտագործում</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Նախագծել Think4Ever-ում, կառուցել Think4Ever-ում</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever agent-ները (Developer, Database, Security, Test Cases և այլն) գրում են կոդը Ձեր դիզայնից</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever ամպ</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever AI կրեդիտներ</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Նախագծել Think4Ever-ում, կառուցել տեղայնորեն Claude Code-ով</td>
<td class="px-6 py-4 border border-gray-200">Claude Code-ը կարդում է դիզայնը MCP-ով և կառուցում հավելվածը Ձեր տեղական թղթապանակում</td>
<td class="px-6 py-4 border border-gray-200">Ձեր մեքենան։ Հավելվածի սերվերը, տվյալների բազան և ծառայությունները գործարկում եք տեղայնորեն (օրինակ՝ Node և MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Ձեր Claude Code պլանը</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Նախագծել Think4Ever-ում, կառուցել Think4Ever ամպում Claude Code-ի միջոցով (խորհուրդ է տրվում)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code-ը կարդում է դիզայնը և գրում կոդը ուղղակիորեն Ձեր Think4Ever աշխատանքային տարածքում</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever ամպային գործիքներ՝ հավելվածի սերվեր, տվյալների բազա, ծառայություններ և հանրային URL</td>
<td class="px-6 py-4 border border-gray-200">Ձեր Claude Code պլանը</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code-ը կարող է դրանց համար օգտագործել իր սեփական անունները։ Դեմոյում այն դրանք կոչեց "Develop inside Think4Ever" (սցենար 1), "Develop locally with me" (սցենար 2) և "Hybrid" (սցենար 3)։</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Claude Code-ի մշակման տարբերակները" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Խորհուրդ է տրվում՝ սցենար 3։</strong> Claude Code-ը կոդավորում է Ձեր սեփական պլանով, իսկ Think4Ever-ը դիզայնը, հոսթավորված հավելվածը և դրա տվյալների բազան պահում է մեկ վայրում, որը կիսում է Ձեր թիմը։</p>

<p class="mt-4">Սցենար 3-ի համար Claude Code-ը հետո հարցնում է՝ <strong>ինչպես պետք է կոդը կառուցվի Think4Ever-ի ներսում</strong>։ Ընտրեք <strong>I write it into Think4Ever</strong>։ Այդ դեպքում Claude Code-ը յուրաքանչյուր ֆայլ գրում է ուղղակիորեն Ձեր Think4Ever աշխատանքային տարածքում։ Մյուս ընտրությունները կոդավորումը հանձնում են Think4Ever agent-ներին, ինչը սցենար 1-ն է և օգտագործում է Think4Ever AI կրեդիտներ։</p>

<p class="mt-4">Եթե Claude Code-ը, այնուամենայնիվ, սկսում է ֆայլեր գրել տեղայնորեն, ասեք նրան <em>"not locally"</em>։ Այն հարցնում է՝ ջնջել տեղական կմախքը, թե ոչ, և անցնում է Think4Ever-ում գրելուն։</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Ընտրություն, թե ինչպես է կառուցվում կոդը" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Step 3: Build, test and run the app</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Սկսեք մշակումը։</strong> Ասեք Claude Code-ին սկսել կառուցումը։ Այն ֆայլեր է գրում Ձեր Think4Ever նախագծում, և կարող եք դիտել, թե ինչպես են դրանք հայտնվում նախագծի ֆայլերի explorer-ում՝ գրվելու ընթացքում։</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Think4Ever-ում հայտնվող ֆայլերի դիտումը" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Գործարկեք ծառայությունը։</strong> Ասեք Claude Code-ին գործարկել ծառայությունը։ Think4Ever-ը հոսթ է անում հավելվածը և տալիս հանրային URL, որը ցանկացած մարդ կարող է բացել։ Այդ URL-ը փոխանցեք Claude Code-ին։</li>
<li><strong>Թողեք, որ Claude Code-ը թեստավորի։</strong> Claude Code-ը բացում է հանրային URL-ը զննիչում, ստուգում էջերը և ուղղում գտած սխալները։ Ամբողջ դեբագինգը տեղի է ունենում Claude Code-ում։</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code-ը փորձարկում է հավելվածը" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Ավելացրեք դեմո տվյալներ։</strong> Նոր հավելվածը դատարկ է։ Խնդրեք Claude Code-ին <em>"also add demo data"</em>։ Դեմոյում այն ավելացրեց seed սկրիպտ՝ դեմո արտիստներով և երգերով՝ շապիկի նկարներով։</li>
<li><strong>Թողեք, որ Think4Ever-ը նույնպես ուղղի խնդիրները։</strong> Think4Ever agent-ը կարող է նկատել Claude Code-ի ներկայացրած կոդի խնդիրները։ Ուղարկեք դրանք ուղղման Think4Ever-ից։ Այստեղ երկու agent աշխատում են նույն նախագծի վրա։</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever-ը և Claude Code-ը միասին են աշխատում" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Վերանայեք և կրկնեք։</strong> Բացեք հանրային URL-ը, ստուգեք հավելվածը և խնդրեք Claude Code-ին ցանկացած դիզայնի կամ ֆունկցիայի փոփոխություն։</li>
</ol>

<p class="mt-4"><strong>Կառավարեք, թե որքան է մտածում Claude Code-ը։</strong> Claude Code-ում կարող եք սահմանել effort մակարդակը (օրինակ՝ high, medium կամ max)։ Ավելի բարձր effort նշանակում է ավելի երկար մտածում յուրաքանչյուր քայլում և ավելի շատ token-ի օգտագործում։</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Խորհուրդներ և խնդիրների լուծում</h2>

<p class="mt-4"><strong>Claude Code-ը կառուցում է տեղայնորեն, չնայած ասացի կառուցել Think4Ever-ում։</strong> Claude Code-ը միշտ չէ, որ հետևում է հրահանգներին։ Այն կարող է նախ կառուցել և թեստավորել Ձեր մեքենայում, ապա փոխանցել Think4Ever-ին։ Եթե դա չեք ուզում, հստակ ասեք սկզբում՝ <em>"Do not run anything locally. Build and run only inside Think4Ever."</em> Հիշեցրեք, եթե շեղվում է։</p>

<p class="mt-4"><strong>Երկու agent վերագրում են միմյանց կոդը։</strong> Թույլ մի տվեք, որ Claude Code-ը և Think4Ever agent-ը փոխեն նույն ֆայլերը միաժամանակ։ Սպասեք, մինչև մեկն ավարտի, կամ կանգնեցրեք մեկին՝ նախքան մյուսի սկսելը։</p>

<p class="mt-4"><strong>Think4Ever-ի հավելվածը չի ցույց տալիս իմ վերջին փոփոխությունները։</strong> Claude Code-ը կարող է դեռ տեղակայել, կամ կարող է կառուցել տեղայնորեն և դեռ չփոխանցել։ Սպասեք, մինչև տեղակայումն ավարտվի, ապա նորից գործարկեք հավելվածը Think4Ever-ում։</p>

<p class="mt-4"><strong>Հղումները ցույց են տալիս տեղական տվյալների բազա կոդը տեղափոխելուց հետո։</strong> Կոդը, որ սկզբում գրվել է Ձեր մեքենայի համար (տվյալների բազայի հղումներ, միացման տողեր), պետք է թարմացվի՝ նախքան Think4Ever-ում աշխատելը։ Խնդրեք Claude Code-ին ուղղել դրանք Think4Ever միջավայրի համար։</p>

<p class="mt-4"><strong>Think4Ever-ի concept-ը հնացած է կոդավորումից հետո։</strong> Խնդրեք Think4Ever-ին սկսել կոդի նոր սկանավորում։ Այն թարմացնում է նախագծի կառուցվածքը և concept-ները՝ համապատասխանեցնելով դրանք։</p>

<p class="mt-4"><strong>Տարբերակների կառավարում։</strong> Երկու ընտրություն ունեք՝ կոդը պահել տեղայնորեն և միացնել Git կամ SVN Ձեր մեքենայից, կամ օգտագործել Think4Ever-ի տարբերակների կառավարումը։ Ընտրեք այն, ինչ հարմար է Ձեր թիմին։</p>

<p class="mt-4"><strong>Թիմով աշխատելը։</strong> Թիմակիցներին տվեք հասանելիություն Think4Ever նախագծին։ Յուրաքանչյուրը միացնում է իր Claude Code սեսիան (Քայլ 1) և աշխատում զուգահեռ՝ առանց միմյանց աշխատանքը կոտրելու։</p>

<p class="mt-4"><strong>Այլ կոդավորման agent-ներ։</strong> Cursor-ը, OpenAI Codex-ը և MCP աջակցող այլ agent-ներ միանում են նույն կերպ և ստանում նույն Think MCP գործիքները։</p>
</section>

</div>