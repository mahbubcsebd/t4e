---
title: "Կոնտեքստը մտադրություն չէ. Living Blueprint-ը որպես AI-ով կառուցված ծրագրակազմի գրառումների համակարգ"
seoTitle: "Կոնտեքստը մտադրություն չէ. Living Blueprint AI կոդի համար"
description: "Ինչպես է կենդանի, հաստատված blueprint-ը լրացնում AI կոդավորման գործակալներին և ինչու է այն տարբերվում կոդի որոնումից և ավտոմատ գեներացված repo վիքիներից. կենդանի փաստաթղթեր AI-ով կառուցված ծրագրակազմի համար։"
seoDescription: "Ինչպես է կենդանի, հաստատված blueprint-ը լրացնում AI գործակալներին և ինչով է տարբերվում կոդի որոնումից և ավտոմատ ստեղծված վիքիներից։"
date: "20 հոկտեմբերի, 2026 թ."
readTime: "8 րոպե ընթերցանություն"
category: "Ճարտարապետություն"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Կոնտեքստը մտադրություն չէ. Living Blueprint-ը որպես AI-ով կառուցված ծրագրակազմի գրառումների համակարգ</h2>
<p class="text-lg font-medium text-gray-700 mb-6">Ինչպես է կենդանի, հաստատված blueprint-ը լրացնում AI կոդավորման գործակալներին և ինչու է այն տարբեր կատեգորիա՝ կոդի որոնումից և ավտոմատ գեներացված repository վիքիներից։ Մտածեք դրա մասին որպես AI-ով կառուցված ծրագրակազմի կենդանի փաստաթղթավորում</p>

<p>AI-ն կոդը դարձրեց էժան։ Այն չդարձրեց կոդը ճիշտ։</p>

<p class="mt-4">Ծրագրավորողն այժմ կարող է Claude Code-ից կամ Cursor-ից խնդրել զեղչի հնարավորություն պատվերի էկրանին և մեկ սեսիայում ստանալ աշխատող endpoint, UI և թեստեր։ Դժվար մասը տեղափոխվել է։ Հարցն այլևս «կարո՞ղ ենք սա գրել» չէ, այլ «սա՞ է այն, ինչ համաձայնել էինք կառուցել, տեղավորվո՞ւմ է համակարգի մնացած մասի մեջ, և կարո՞ղ ենք ապացուցել, որ անվտանգ է թողարկելու համար»։ Կոդավորման գործակալները աշխատում են ինչ-որ բանից, որ կա իրենց սեսիայում։ Մարդիկ յուրաքանչյուրը տեսնում են համակարգի իր կտորը։ Ոչ մեկն էլ չունի ընդհանուր, հաստատված գրառում այն մասին, թե ինչ պետք է լինի համակարգը։</p>

<p class="mt-4">Այդ գրառումը Think4Ever-ը անվանում է <strong>Living Blueprint</strong>։ Այս գրառումը բացատրում է, թե ինչ կա դրա մեջ, ինչ է անում յուրաքանչյուր persona մատակարարման թիմում դրա հետ, ինչպես է այն միանում թիմերի արդեն օգտագործած կոդավորման գործակալներին և ինչու է այն տարբեր կատեգորիա՝ կոդի ինտելեկտի գործիքներից, ինչպիսիք են Sourcegraph-ը և DeepWiki-ն, թեև երեքն էլ կարող են պատասխանել կոդային բազայի մասին հարցերին։</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ինչ է Living Blueprint-ը</h2>
<p>Յուրաքանչյուր Think4Ever նախագիծ ստեղծում է կապակցված, վերանայելի արտեֆակտների նույն հավաքածուն՝ անկախ նրանից, սկսվում է բիզնես մտադրության նախադասությունից (<strong>Design from intent</strong>), թե առկա repository-ից (<strong>Analyze existing code</strong>)։ Կան տասներեք արտեֆակտ՝ հինգ ընտանիքում՝</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Ընտանիք</th>
<th class="px-6 py-3 border border-gray-200">Արտեֆակտներ</th>
<th class="px-6 py-3 border border-gray-200">Հարցը, որը նա լուծում է</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Մտադրություն</td>
<td class="px-6 py-4 border border-gray-200">Պահանջներ, Concept map, Ֆունկցիոնալ ճարտարապետություն</td>
<td class="px-6 py-4 border border-gray-200">Ի՞նչ ենք կառուցում և ո՞ւմ համար։</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Վարք</td>
<td class="px-6 py-4 border border-gray-200">Բիզնես հոսքեր, Բիզնես կանոններ, Դերեր և թույլտվություններ</td>
<td class="px-6 py-4 border border-gray-200">Ինչպե՞ս պետք է այն աշխատի և ի՞նչը պետք է միշտ ճշմարիտ լինի։</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Կառուցվածք</td>
<td class="px-6 py-4 border border-gray-200">Տվյալների օբյեկտներ, Ինտեգրացիաների քարտեզներ և API-ներ, Տեխնիկական ճարտարապետություն և դիագրամներ</td>
<td class="px-6 py-4 border border-gray-200">Ինչից է այն կազմված և ուր են գնում տվյալները։</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Փորձառություն</td>
<td class="px-6 py-4 border border-gray-200">UI դիզայններ</td>
<td class="px-6 py-4 border border-gray-200">Ի՞նչ կտեսնեն մարդիկ։</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Մատակարարում և ապահովություն</td>
<td class="px-6 py-4 border border-gray-200">Պահանջների փաստաթղթեր, Ճանապարհային քարտեզ և կառուցման պլան, Production-ի պատրաստության հաշվետվություն</td>
<td class="px-6 py-4 border border-gray-200">Ի՞նչ ենք թողարկում, ինչ հերթականությամբ և արդյոք պատրաստ է։</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Երեք հատկություն այն դարձնում են ավելին, քան փաստաթղթավորումը՝</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>Այն հաստատված է, ոչ թե պարզապես գեներացված.</strong> Պահանջները ստեղծվում են ThinkBrain-ի կողմից Ձեր նպատակից և պատասխաններից, ապա վերանայվում, կտրվում և հաստատվում են մարդկանց կողմից։ Բիզնես կանոնները նշվում են պարզ լեզվով և կարճ արտահայտությամբ՝ տեսակով, լրջությամբ և խախտման դեպքում վարքով։ «Username-ը եզակի բիզնես բանալի է» նման կանոնը կրում է <code>!exists(user, user.username)</code> արտահայտությունը, կապվում է գրանցման և պրոֆիլի հոսքերին և սահմանում է 400 մերժում, երբ այն խախտվում է։ Դա մի բան է, որը բիզնեսի սեփականատերը կարող է ստորագրել, իսկ թեստավորողը՝ կատարել։</li>
<li><strong>Այն կապակցված է.</strong> Concept բլոկները կապվում են էկրաններին, հոսքերին, տվյալների օբյեկտներին և կանոններին։ Փոխեք բլոկը, և կտեսնեք, թե որ հոսքերին, կանոններին և օբյեկտներին է այն դիպչում՝ նախքան որևէ բան կոդավորելը։</li>
<li><strong>Այն կենդանի է երկու ուղղությամբ.</strong> Կոդից սկսելը վերականգնում է blueprint-ը այն համակարգերի համար, որոնք երբեք չեն ունեցել այն։ Մտադրությունից սկսելը ստեղծում է blueprint-ը նախքան կոդը։ Ինչ էլ լինի, արտաքին կոդի փոփոխություններից հետո կրկնակի սկանավորումը blueprint-ը վերադարձնում է համաձայնության, իսկ պահանջների փաստաթղթերը վերագեներացվում են ընթացիկ վիճակից մեկ Rebuild-ով։</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="Concept Ready ամփոփում. մեկ պարբերություն մտադրությունից ստեղծել է 75 blueprint տարր AI թոշակային պլանավորողի համար" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Concept Ready ամփոփում. մեկ պարբերություն մտադրությունից ստեղծել է 75 blueprint տարր AI թոշակային պլանավորողի համար։</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Մեկ blueprint, վեց persona</h2>
<p>Նույն արտեֆակտները ծառայում են շատ տարբեր մարդկանց։ Տարբերվում է առաջին կտտոցը։</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Ծրագրավորողներ. &ldquo;Դադարեք Ձեր ապրանքը նորից բացատրել յուրաքանչյուր գործակալին։&rdquo;</h3>
<p>Ծրագրավորողի ցավը յուրաքանչյուր գործակալի սեսիայի առաջին քսան րոպեն է. տվյալների մոդելի, կանոնների և էկրանների նորից նկարագրումը, ապա գործակալին բռնելը, երբ այն հորինում է սխեմա կամ կոտրում է կանչողին։ MCP-ով միացված blueprint-ով գործակալը concept-ը, տվյալների օբյեկտները, կանոնները և նախատեսված UI-ը վերցնում է՝ դրանք գուշակելու փոխարեն։ Ժառանգած repository-ում ծրագրավորողը կարդում է բլոկների ամփոփումները և բիզնես հոսքերը՝ նախքան կոդ կարդալը։</p>
<p class="mt-2 text-sm text-gray-500"><strong>Առաջինը բացում է.</strong> Concept map և ամփոփումներ, Տվյալների օբյեկտներ, Բիզնես կանոններ, UI դիզայններ։ <strong>Արդյունք.</strong> ավելի քիչ կրկնակի prompt-ներ և վերաշխատանք, գործակալներ, որոնք դադարում են սխեմաներ հորինել, և ավելի արագ ինտեգրում՝ արդեն օգտագործվող խմբագրիչում։</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Ճարտարապետներ և տեխնիկական ղեկավարներ. &ldquo;Ձեր ճարտարապետությունը՝ կիրառված յուրաքանչյուր գործակալի վրա։&rdquo;</h3>
<p>Երբ տասը գործակալ կոդ է գրում զուգահեռ, ճարտարապետությունը շեղվում է սեսիա առ սեսիա, իսկ մեկ անգամ գծված դիագրամները հնանում են մինչև հաջորդ սպրինտը։ Blueprint-ը ERD-ն, API պայմանագրերը, ինտեգրացիաների քարտեզը և անվանված կանոնները դարձնում է ճշմարտության աղբյուր, որը կարդում է յուրաքանչյուր գործակալ։ Ազդեցությունը ստուգվում է blueprint-ում՝ նախքան փոփոխությունը հաստատելը, և production hardening-ը գործարկվում է յուրաքանչյուր թողարկումից առաջ։</p>
<p class="mt-2 text-sm text-gray-500"><strong>Առաջինը բացում է.</strong> Տեխնիկական ճարտարապետություն, Տվյալների օբյեկտներ, Ինտեգրացիաների քարտեզներ, Concept map։ <strong>Արդյունք.</strong> ճարտարապետություն, որը կիրառվում է, ոչ թե պարզապես փաստաթղթավորվում, և ժառանգական համակարգերի ավելի անվտանգ ռեֆակտորինգ և արդիականացում։</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Ապրանքի և բիզնես մենեջերներ. &ldquo;Հաստատեք մտադրությունը։ Իմացեք, որ այն կառուցվել է։&rdquo;</h3>
<p>Պահանջները շեղվում են սլայդների, տոմսերի և կոդի միջև, և հազվադեպ է ճանապարհ լինում ստուգելու, որ թողարկվածը համապատասխանում է հաստատվածին։ Մենեջերները աշխատում են պարզ լեզվով. նպատակներ, հոսքեր՝ հաջողության և ձախողման ուղիներով, կանոններ՝ լրջություններով, և սեղմելի UI նախադիտում։ Նրանք հաստատում են կառուցման պլանը փուլ առ փուլ, և յուրաքանչյուր կանոն հետագծվում է մինչև այն կոդը, որը կառավարում է։</p>
<p class="mt-2 text-sm text-gray-500"><strong>Առաջինը բացում է.</strong> Պահանջներ, Բիզնես հոսքեր, Բիզնես կանոններ, UI դիզայններ։ <strong>Արդյունք.</strong> թողարկվածը համապատասխանում է հաստատվածին՝ ավելի քիչ ուշ անակնկալներով։</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA, անվտանգություն, ռիսկ և համապատասխանություն. &ldquo;Վերանայեք համակարգը, ոչ միայն diff-ը։&rdquo;</h3>
<p>Վերանայողներից գնալով ավելի հաճախ պահանջվում է հաստատել AI-ով կառուցված կոդ, որը ոչ ոք չի փաստաթղթավորել։ Blueprint-ը նրանց տալիս է բիզնես հոսքեր, որոնց ձախողման ուղիները պատրաստի թեստային ուրվագծեր են, կանոններ, որոնց խախտման վարքը ակնկալվող արդյունքն է, դերերի և թույլտվությունների մատրից՝ մեկ դերով թեստավորելու համար, տվյալների հոսքի և անվտանգության դիագրամներ և պատրաստության հաշվետվություն՝ գտածոներով՝ դասակարգված ըստ լրջության։</p>
<p class="mt-2 text-sm text-gray-500"><strong>Առաջինը բացում է.</strong> Բիզնես հոսքեր, Բիզնես կանոններ, Դերեր և թույլտվություններ, Պատրաստության հաշվետվություն։ <strong>Արդյունք.</strong> ապացույց վերանայման և աուդիտի համար և տեսանելիություն այն կոդի մեջ, որը նրանք չեն գրել։</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Բիզնես ղեկավարներ. &ldquo;Մասշտաբավորեք AI մշակումը՝ առանց վերահսկողությունը կորցնելու։&rdquo;</h3>
<p>CIO-ները, CTO-ները և CFO-ները ֆինանսավորում են AI գործիքներ և աութսորսված մատակարարում՝ առանց հստակ պատկերի, թե արդյոք արդյունքը համահունչ է կամ անվտանգ, և համակարգի գիտելիքը փակված է մարդկանց, մատակարարների և չատի պատմությունների մեջ։ Blueprint-ը մեկ կառավարվող գրառում է թիմերի, մատակարարների և գործակալների միջև։ Ղեկավարները ստուգում են պատրաստության միավորը և գնահատականը յուրաքանչյուր թողարկման թեկնածուի վրա, կարդում են Concept Summary-ն և ճանապարհային քարտեզի փուլերը խնդրում են բյուջեից առաջ, ոչ թե հետո։</p>
<p class="mt-2 text-sm text-gray-500"><strong>Առաջինը բացում է.</strong> Production-ի պատրաստության հաշվետվություն, Պահանջների փաստաթղթեր, Ճանապարհային քարտեզի փուլեր։ <strong>Արդյունք.</strong> AI ներդրման եկամտաբերություն՝ վերահսկողությամբ, և գիտելիք, որը մնում է ընկերությանը։</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Խորհրդատու և մատակարարման գործընկերներ. &ldquo;Հասկանալ, կոդավորել, կառուցել, կառավարել։&rdquo;</h3>
<p>Գործընկերները կրկնում են բացահայտումը յուրաքանչյուր նախագծում և կորցնում են կոնտեքստը խորհրդատվական և մատակարարման թիմերի միջև։ Blueprint-ով նրանք առաջին շաբաթում քարտեզագրում են հաճախորդի առկա համակարգը, շրջանակը համաձայնեցնում են blueprint-ի վրա՝ սլայդների փոխարեն, և հանձնում են blueprint-ը և վերակառուցված սպեցիֆիկացիաները կոդի հետ միասին։</p>
<p class="mt-2 text-sm text-gray-500"><strong>Առաջինը բացում է.</strong> Ֆունկցիոնալ ճարտարապետություն, Պահանջների փաստաթղթեր, Կառուցման պլան։ <strong>Արդյունք.</strong> կրկնվող մեթոդ, որը վաճառվում է որպես արդյունք՝ գիտելիքի փոխանցմամբ հաճախորդին։</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">Մեկ փոփոխություն, յուրաքանչյուր persona օղակում</h3>
<p class="text-sm leading-relaxed text-gray-700">Persona-ները հանդիպում են մեկ փոփոխության շուրջ։ Վաճառքի գործառնությունների մենեջերը հաստատում է կանոն. ցանկացած պատվեր, որը զեղչվել է ավելի քան 15%-ով, պահանջում է վաճառքի մենեջերի հաստատում, և հաստատումը գրանցվում է պատվերի դեմ։ Շաբաթներ անց ծրագրավորողը խնդրում է Claude Code-ին ավելացնել մեծածախ զեղչեր գործընկերների պատվերների համար, որոնք տեղադրվում են API-ով. գործակալը կարդում է կանոնը Think MCP-ով։ Նրա առաջարկը API ուղու վրա ավտոմատ կիրառում է մինչև 25% զեղչեր, ուստի Think4Ever-ը նշում է հակասությունը և ցույց է տալիս դրա ազդեցությունը գնագոյացման API-ի, պատվերի էկրանի, հաստատման ծանուցումների և թեստերի վրա։ Ճարտարապետը վերանայում է ազդեցությունը, ուղղում է այն և հաստատում։ Ղեկավարները և անվտանգությունը տեսնում են որոշումը գրառված, և hardening-ը նորից գործարկվում է թողարկումից առաջ։ Ոչինչ նորից չի բացատրվում, և ոչինչ չի թողարկվում առանց հաստատման։</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ինչպես է blueprint-ը լրացնում Claude Code-ին և Cursor-ին</h2>
<p>Think4Ever-ը չի փորձում փոխարինել կոդավորման գործակալին։ Claude Code-ը պատասխանում է «ինչպե՞ս գրել այս կոդը» հարցին։ Think4Ever-ը պատասխանում է «ի՞նչ պետք է լինի այս համակարգը» հարցին։ Երկուսը միանում են Model Context Protocol-ով՝ բաց ստանդարտով, որը և՛ <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code-ը</a>, և՛ <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)-ը</a> օգտագործում են արտաքին գործիքների և տվյալների աղբյուրների հետ միանալու համար [<a href="#source-1" aria-label="1 – Anthropic: Connect Claude Code to tools via MCP" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor): Model Context Protocol (MCP)" class="text-blue-600 hover:underline">2</a>]։</p>

<p class="mt-4"><strong>Մեխանիզմը.</strong> Դուք գործակալին նախագծին միացնում եք մեկ անգամ <em>MCP &amp; Tools</em>-ի միջոցով։ Think MCP-ն ապա մատուցում է blueprint-ը ցանկացած MCP կլիենտի՝ Claude Code, Cursor, Codex, Windsurf և այլն։ Գործակալը կարդում է concept-ները, հոսքերը, կանոնները, տվյալների օբյեկտները և էկրանները որպես կառուցվածքային տվյալներ։ Արտաքին գործակալները աշխատում են Ձեր սեփական բաժանորդագրությամբ և Think4Ever կրեդիտներ չեն օգտագործում։</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCP-ն blueprint-ը մատուցում է ցանկացած MCP կլիենտի" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCP-ն blueprint-ը մատուցում է ցանկացած MCP կլիենտի։</figcaption>
</figure>

<p><strong>Ինչ է փոխվում գործնականում.</strong> Claude Code-ի մեկ փաստաթղթավորված սեսիայում ծրագրավորողը խնդրեց գործակալին տեղայնորեն կառուցել UI-ը։ Գործակալը ոչինչ չնախագծեց. այն կառուցվածքային տվյալներով վերցրեց 21 պատրաստի էկրան՝ էջի մարկափով, գլոբալ ոճաթերթով և գրավոր դիզայնի պայմանագրով, և ստացավ նավարկելի հավելված localhost-ում։ Հաջորդիվ սերվերային մեթոդներ խնդրելով՝ այն վերցրեց 23 էության ERD և անվանված բիզնես կանոնները և կոդավորեց դրանց դեմ՝ առանց նորից բացատրելու։ Այս սեսիայի կրճատ, սիմուլյացված տարբերակը կարող եք տեսնել այստեղ՝ <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">Մեկ սպեցիֆիկացիա, յուրաքանչյուր գործակալ. գործակալային ծրագրավորողների էկոհամակարգի միավորում Think4Ever-ի և MCP-ի միջոցով</a>։</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">Որտեղ է յուրաքանչյուր գործիքն ամենաուժեղը</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Հարց</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Living Blueprint</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Կոդի գրում, ռեֆակտորինգ և թեստավորում</td>
<td class="px-6 py-4 border border-gray-200">Հիմնական</td>
<td class="px-6 py-4 border border-gray-200">Տալիս է սպեցիֆիկացիա՝ ըստ որի կառուցել</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ապրանքի հիշողություն</td>
<td class="px-6 py-4 border border-gray-200">Յուրաքանչյուր սեսիայում թարմ կոնտեքստ, գումարած ծրագրավորողի գրած հրահանգների ֆայլեր. <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a> Claude Code-ի համար, <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> Cursor-ի համար [<a href="#source-3" aria-label="3 – Anthropic: How Claude remembers your project (CLAUDE.md and auto memory)" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor): Rules" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">Մշտական, վերանայված մոդել, որը կիսում են յուրաքանչյուր գործակալ և մարդ</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ով կարող է կարդալ և փոխել այն</td>
<td class="px-6 py-4 border border-gray-200">Ծրագրավորողներ</td>
<td class="px-6 py-4 border border-gray-200">Ծրագրավորողներ, ճարտարապետներ, մենեջերներ, QA, անվտանգություն, ղեկավարներ, գործընկերներ</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Բիզնես կանոններ և ընդունման չափանիշներ</td>
<td class="px-6 py-4 border border-gray-200">Ինչ կա prompt-ում կամ կոդում</td>
<td class="px-6 py-4 border border-gray-200">Անվանված, հաստատված կանոններ՝ լրջությամբ և խախտման դեպքում վարքով</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Աշխատանքի պլանավորում</td>
<td class="px-6 py-4 border border-gray-200">Գործակալի պլաններ ըստ առաջադրանքի</td>
<td class="px-6 py-4 border border-gray-200">Կառուցման պլան ըստ ճանապարհային քարտեզի փուլերի, յուրաքանչյուր քայլը նշում է էջերը, API-ները, տվյալները, գործակալը և թիրախ էկրանը. ոչինչ չի գործարկվում, մինչև հաստատվի</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Թողարկման պատրաստություն</td>
<td class="px-6 py-4 border border-gray-200">Թեստեր, որ գրում է գործակալը</td>
<td class="px-6 py-4 border border-gray-200">39 ստուգում 9 սյունում, գնահատված A-ից E, Fix findings-ով, որոնք MCP-ով հետ են հանձնվում Ձեր գործակալին</td>
</tr>
</tbody>
</table>
</div>

<p>Օղակը աշխատում է երկու ուղղությամբ։ Hardening-ի գտածոները գնում են Claude Code-ին կամ Cursor-ին <em>Fix findings</em>-ի միջոցով։ Think4Ever-ից դուրս փոխված կոդը կրկին սկանավորվում է, որպեսզի blueprint-ը մնա արդի։ Թիմերը պահում են իրենց նախընտրած խմբագրիչը, գործակալը և մոդելը. blueprint-ը այն է, ինչ մնում է հաստատուն, երբ դրանք փոխվում են։</p>

<p class="mt-4"><strong>Գործնական խորհուրդ ուղեցույցից.</strong> կառուցեք էկրան առ էկրան՝ նախատեսված UI-ի դեմ։ Թիմերը, որոնք բաց են թողնում UI դիզայնը, թույլ են տալիս կոդավորման գործիքին էկրանները հորինել, և դա երևում է։</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ինչպես է այն տարբերվում կոդի որոնումից և repository վիքիներից</h2>
<p>Sourcegraph-ը և DeepWiki-ն լավ ապրանքներ են, և նրանք պատասխանում են իրական հարցերին։ Արժե ճշգրիտ լինել, թե որ հարցերին։</p>

<p class="mt-4"><strong>Sourcegraph-ը</strong> ձեռնարկային կոդի որոնման և կոդի ինտելեկտի հարթակ է։ Նրա <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Enterprise պլանը</a> ընդգրկում է &ldquo;search and navigation across your entire codebase,&rdquo; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a> (&ldquo;an agentic code search tool that understands natural language questions about your codebase&rdquo;), <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a> &ldquo;large-scale code changes across many repositories and code hosts&rdquo; համար, և <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP սերվեր</a>, որը այնպիսի գործակալներ, ինչպիսիք են <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code-ը</a>, Codex-ը և <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)-ը</a>, միացնում է instance-ի կոդի որոնմանը՝ single-tenant ամպային կամ self-hosted տեղակայմամբ, տարեկան $16K-ից [<a href="#source-5" aria-label="5 – Sourcegraph: Pricing (Enterprise plan)" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph: Sourcegraph MCP Server" class="text-blue-600 hover:underline">8</a>]։ Եթե հարցը «որտե՞ղ է այս ֆունկցիան կանչվում 4000 repository-ներում» է կամ «փոխեք այս API կանչը ամենուր», Sourcegraph-ը կառուցված է դրա համար։</p>

<p class="mt-4"><strong>DeepWiki-ն</strong>՝ Cognition-ից (Devin-ի թիմը), <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">գործարկվեց 2025 թ. մայիսին</a>՝ &ldquo;turn any public GitHub repo into up-to-date documentation you can talk to, for free&rdquo; [<a href="#source-9" aria-label="9 – Cognition: DeepWiki (announcement, May 2025)" class="text-blue-600 hover:underline">9</a>]։ <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Devin-ի փաստաթղթերի</a> համաձայն՝ այն &ldquo;automatically generates architecture diagrams, documentation, and links to source code&rdquo; [<a href="#source-10" aria-label="10 – Devin Docs: DeepWiki" class="text-blue-600 hover:underline">10</a>]։ Նրա <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP սերվերը</a> գործակալներին տալիս է երեք գործիք (<code>read_wiki_structure</code>, <code>read_wiki_contents</code> և <code>ask_question</code>) և անվճար է հանրային repository-ների համար. մասնավորները անցնում են Devin հաշվի միջոցով [<a href="#source-11" aria-label="11 – Devin Docs: DeepWiki MCP" class="text-blue-600 hover:underline">11</a>]։ Եթե հարցը «օգնեք ինձ արագ հասկանալ այս repository-ն» է, DeepWiki-ին դժվար է հաղթել։</p>

<p class="mt-6">Երկուսն էլ <strong>կոնտեքստի շարժիչներ</strong> են։ Նրանք կարդում են գոյություն ունեցող կոդը և վերցնում կամ ամփոփում են այն։ Living Blueprint-ը <strong>մտադրության գրառումների համակարգ</strong> է։ Տարբերությունը երևում է հինգ տեղում։</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>Նկարագրական ընդդեմ նորմատիվի.</strong> Կոնտեքստի շարժիչը ասում է, թե ինչ է անում կոդը։ Blueprint-ը նաև ասում է, թե ինչ պետք է անի համակարգը՝ հաստատված դրա համար պատասխանատու մարդկանց կողմից։ Երբ կոդը ավտոմատ հաստատում է գործընկերների զեղչերը մինչև 25%, իսկ հաստատված կանոնը սահմանափակում է դրանք 15%-ով՝ առանց մենեջերի ստորագրության, կոնտեքստի շարժիչը հավատարմորեն հաղորդում է 25%։ Blueprint-ը նշում է հակասությունը։</li>
<li><strong>Ածանցյալ ընդդեմ սեփականի.</strong> Կոդից գեներացված վիքին վերագեներացվում է կոդից. այն չի կարող պահել որոշում, որը կոդը դեռ չի արտացոլում։ Blueprint-ի արտեֆակտները վերանայվում, խմբագրվում և հաստատվում են բիզնեսի սեփականատերերի, ճարտարապետների և անվտանգության կողմից, և դրանք պահպանվում են, երբ կոդը փոխվում է։</li>
<li><strong>Միայն brownfield ընդդեմ երկու ուղղության.</strong> Կոդի ինտելեկտը կոդ է պահանջում։ Blueprint-ը կարող է սկսվել մտադրության պարբերությունից՝ նախքան որևէ տողի գոյությունը (թոշակային պլանավորողի օրինակում՝ 23 concept բլոկ, 20 տվյալների օբյեկտ, 11 բիզնես հոսք, 9 բիզնես կանոն, 8 ինտեգրացիա և 4 դեր), կամ առկա repository-ից։ Երկուսն էլ հայտնվում են նույն մոդելում։</li>
<li><strong>Ծրագրավորողի լսարան ընդդեմ յուրաքանչյուր դերի.</strong> Որոնման արդյունքները և կոդին կապված վիքիները գրված են ինժեներների համար։ Blueprint-ը նույն համակարգը ներկայացնում է որպես հոսք վերլուծաբանի համար, կանոններ բիզնեսի սեփականատիրոջ համար, թույլտվությունների մատրից անվտանգության համար, ERD ինժեների համար և պատրաստության գնահատական ղեկավարի համար։</li>
<li><strong>Պատասխաններ ընդդեմ կառավարման.</strong> Կոնտեքստի շարժիչները օգնում են պատասխանել հարցի կամ փոփոխություն անել։ Blueprint-ը ավելացնում է փոփոխության շուրջ քայլերը. ազդեցությունը ցուցադրվում է նախքան կատարումը, կառուցման պլանը հաստատվում է նախքան գործակալների գործարկումը, և production-ի պատրաստության դարպաս՝ արտահանվող ապացույցով՝ նախքան թողարկումը։</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">Sourcegraph-ի և DeepWiki-ի սյուները ամփոփում են վերը նշված մատակարարների էջերը [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>], ստուգված 2026 թ. հոկտեմբերի 19-ին։ «No»-ն նշանակում է, որ այդ էջերը նման հնարավորություն չեն նկարագրում։</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Չափում</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Living Blueprint</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Մեկնարկային կետ</td>
<td class="px-6 py-4 border border-gray-200">Առկա կոդ՝ ձեռնարկային մասշտաբով</td>
<td class="px-6 py-4 border border-gray-200">Առկա repository</td>
<td class="px-6 py-4 border border-gray-200">Բիզնես մտադրություն կամ առկա կոդ</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Հիմնական արդյունք</td>
<td class="px-6 py-4 border border-gray-200">Որոնման արդյունքներ, կոդի գրաֆ, լայնածավալ խմբագրումներ</td>
<td class="px-6 py-4 border border-gray-200">Գեներացված վիքի, դիագրամներ, սկզբնական կոդին կապված հարց ու պատասխան</td>
<td class="px-6 py-4 border border-gray-200">13 կապակցված արտեֆակտ. պահանջներ, հոսքեր, կանոններ, դերեր, տվյալներ, ճարտարապետություն, UI, պլաններ, պատրաստություն</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ճշմարտության աղբյուր</td>
<td class="px-6 py-4 border border-gray-200">Կոդը</td>
<td class="px-6 py-4 border border-gray-200">Կոդը</td>
<td class="px-6 py-4 border border-gray-200">Հաստատված մտադրություն՝ համաժամանակ կոդի հետ</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Բիզնես կանոններ</td>
<td class="px-6 py-4 border border-gray-200">Գտնվում են կոդում, եթե փնտրեք դրանք</td>
<td class="px-6 py-4 border border-gray-200">Բացատրվում են, եթե առկա են կոդում</td>
<td class="px-6 py-4 border border-gray-200">Առաջին կարգի, հաստատված՝ լրջությամբ և խախտման վարքով</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Հիմնական օգտատերեր</td>
<td class="px-6 py-4 border border-gray-200">Ծրագրավորողներ, հարթակի թիմեր</td>
<td class="px-6 py-4 border border-gray-200">Ծրագրավորողներ</td>
<td class="px-6 py-4 border border-gray-200">Մատակարարման յուրաքանչյուր դեր</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Գործակալներին սպասարկում է MCP-ով</td>
<td class="px-6 py-4 border border-gray-200">Այո</td>
<td class="px-6 py-4 border border-gray-200">Այո</td>
<td class="px-6 py-4 border border-gray-200">Այո</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Հաստատում և ազդեցություն՝ նախքան փոփոխությունը</td>
<td class="px-6 py-4 border border-gray-200">Ոչ</td>
<td class="px-6 py-4 border border-gray-200">Ոչ</td>
<td class="px-6 py-4 border border-gray-200">Այո</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Թողարկման պատրաստության դարպաս</td>
<td class="px-6 py-4 border border-gray-200">Ոչ</td>
<td class="px-6 py-4 border border-gray-200">Ոչ</td>
<td class="px-6 py-4 border border-gray-200">39 ստուգում, 9 սյուն, A-ից E գնահատական</td>
</tr>
</tbody>
</table>
</div>

<p>Գործակալներին MCP-ով կոնտեքստ մատուցելը այժմ տարածված է, և blueprint-ը չի պնդում, որ դա եզակի է։ Այն, ինչ ավելացնում է, այն է, որ գործակալի ստացած կոնտեքստը այն կոնտեքստն է, որ հաստատել է բիզնեսը։</p>

<p class="mt-4">Այս գործիքները նաև համընկնում են։ Ձեռնարկությունը կարող է Sourcegraph-ով որոնել մեծ կոդային ունեցվածքը, DeepWiki-ով կողմնորոշվել բաց կոդով կախվածության մեջ և Living Blueprint-ը օգտագործել որպես կառավարվող սպեցիֆիկացիա այն ապրանքների համար, որ կառուցում և փոխում է։ Որոնումը ասում է, թե ինչ կա այնտեղ։ Blueprint-ը ասում է, թե ինչ պետք է լինի այնտեղ, և ստուգում է տարբերությունը նախքան թողարկումը։</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ինչ տեսք ունի այն ողջ կյանքի ցիկլում</h2>
<p>Blueprint-ը դիզայնի փուլի արդյունք չէ, որ դարակ է դրվում։ Արտեֆակտների մեծ մասը շարունակում է աշխատել կառուցման, թեստավորման և փոփոխության ընթացքում։</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Պահ</th>
<th class="px-6 py-3 border border-gray-200">Առանց կենդանի blueprint-ի</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever-ի արտեֆակտներով</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Մեկնարկ</td>
<td class="px-6 py-4 border border-gray-200">Պահանջներ սլայդներում և տոմսերում, որոնք յուրաքանչյուր թիմ տարբեր կերպ է մեկնաբանում</td>
<td class="px-6 py-4 border border-gray-200">Հաստատված նպատակներ, դերեր, epic-ներ և story-ներ, որոնցից ստացվում է յուրաքանչյուր հետագա արտեֆակտ</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Դիզայնի վերանայում</td>
<td class="px-6 py-4 border border-gray-200">Մեկ անգամ գծված դիագրամ, որը հնանում է մինչև հաջորդ սպրինտը</td>
<td class="px-6 py-4 border border-gray-200">Concept, հոսքեր, տվյալներ և էկրաններ՝ գեներացված միասին և պահվում են կապակցված</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Գործակալի սեսիա</td>
<td class="px-6 py-4 border border-gray-200">Յուրաքանչյուր սեսիայի առաջին մասը ծախսվում է տվյալների մոդելի և կանոնների նորից նկարագրման վրա</td>
<td class="px-6 py-4 border border-gray-200">Գործակալը վերցնում է սխեման, կանոնները և էկրանները MCP-ով և կառուցում է դրանց դեմ</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Թեստավորում</td>
<td class="px-6 py-4 border border-gray-200">Թեստային դեպքեր, հակադարձ ճարտարագիտությամբ ստացված գրված կոդից</td>
<td class="px-6 py-4 border border-gray-200">Թեստային դեպքեր, վերցված հաստատված հոսքերից և կանոնների խախտման ուղիներից</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Թողարկում</td>
<td class="px-6 py-4 border border-gray-200">Go/no-go՝ վստահության հիման վրա</td>
<td class="px-6 py-4 border border-gray-200">Պատրաստության միավոր, գնահատական և դասակարգված գտածոներ՝ ուղղումները հանձնված գործակալներին</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Փոփոխություն և ինտեգրում</td>
<td class="px-6 py-4 border border-gray-200">Կարդալ կոդը, հարցնել ում որ մնացել է</td>
<td class="px-6 py-4 border border-gray-200">Կարդալ ամփոփումներն ու հոսքերը, ստուգել ազդեցությունը blueprint-ում, կրկին սկանավորել՝ համաժամանակ մնալու համար</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Երկու օրինակ դիզայնի արտեֆակտների ուղեցույցից դա դարձնում են շոշափելի՝</p>

<div class="space-y-4">
<p><strong>Blueprint-ի վերականգնում կոդից.</strong> Հանրային OpenAPI Petstore-ը՝ Spring Boot API՝ առանց դիզայնի փաստաթղթի, ներմուծվեց GitHub-ից (26 ֆայլ)։ Think4Ever-ը վերականգնեց 10 էկրան, 10 բիզնես հոսք, 11 բիզնես կանոն, 6 տվյալների օբյեկտ, 4 դեր և 4 մոդուլ։ «Session token expires one hour after issue» նման կանոնները դուրս եկան պարզ լեզվով՝ պատրաստ բիզնեսի սեփականատիրոջ կողմից հաստատվելու կամ ուղղվելու համար։ Սկզբնական repository-ն չփոխվեց։</p>

<p><strong>Թողարկման դարպաս՝ ապացույցի հիման վրա.</strong> Natter-ը՝ Lovable-ով կառուցված React հաղորդագրությունների հավելված, թվում էր ավարտված։ Պատրաստության վերանայումը կարդաց 86 ֆայլ վեց րոպեից պակասում և գնահատեց 57, D գնահատական։ Հիմնական գտածոն սերվերային թույլտվության բացակայությունն էր. ինքնությունը տրվում էր կլիենտի կողմից, ուստի ցանկացած օգտատեր կարող էր ներկայանալ որպես որևէ մեկը։ Գտածոն գնաց գործակալին Fix findings-ով, ոչ թե production։</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Natter-ի production-ի պատրաստության հաշվետվություն. 86 ֆայլ, միավոր 57, D գնահատական" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Natter-ի production-ի պատրաստության հաշվետվություն. 86 ֆայլ, միավոր 57, D գնահատական։</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Սկսելը</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>Ընտրեք Ձեր մուտքի կետը.</strong> Նոր ապրանքի համար սկսեք մտադրությունից, կամ առկա ապրանքի համար <em>Analyze existing code</em>-ը ուղղեք repository-ի և ճյուղի վրա։</li>
<li><strong>Վերանայեք և հաստատեք.</strong> Անցեք պահանջներով, հոսքերով և կանոններով դրանց համար պատասխանատու մարդկանց հետ։ Կարդացեք կանոնները բարձրաձայն բիզնեսի սեփականատիրոջ հետ. դրանք այն որոշումներն են, որ ամենից հաճախ մնում են անուղղակի։</li>
<li><strong>Միացրեք Ձեր գործակալին.</strong> Ավելացրեք Think MCP-ն Claude Code-ին, Cursor-ին կամ Codex-ին մեկ անգամ և խնդրեք գործակալին վերցնել concept-ը, սխեման և կանոնները՝ նախքան կոդ գրելը։</li>
<li><strong>Դարպասեք թողարկումը.</strong> Գործարկեք Production Hardening-ը, ձախողված ստուգումները ուղարկեք Ձեր գործակալին և վերակառուցեք պահանջների փաստաթղթերը, որպեսզի սպեցիֆիկացիաները համապատասխանեն թողարկվածին։</li>
</ol>

<p class="mt-6">Ամբողջական ուղեցույցը՝ սքրինշոթներով յուրաքանչյուր փուլի և persona-ի համար, գտնվում է <a href="/hy/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">դիզայնի արտեֆակտների ուղեցույցում</a>։</p>

<p class="mt-4 font-semibold text-gray-800">AI գործակալները կոդ են գրում։ Living Blueprint-ը այն պահում է համահունչ և կառավարվող։</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Աղբյուրներ</h2>
<p class="text-xs text-gray-400 mb-4">Մատակարարների էջերը ստուգվել են 2026 թ. հոկտեմբերի 19-ին։</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Connect Claude Code to tools via MCP</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How Claude remembers your project (CLAUDE.md and auto memory)</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rules</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pricing (Enterprise plan)</a>&rdquo; &mdash; <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition, &ldquo;<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (announcement, May 2025)</a>&rdquo; &mdash; <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever, &ldquo;<a href="/hy/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">Putting the blueprint to work (design artifacts guide)</a>&rdquo; &mdash; <a href="/hy/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>
