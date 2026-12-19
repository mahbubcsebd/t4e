---
title: "Blueprint-ը գործի դնելը"
description: "Ինչպես օգտագործել Think4Ever-ի ստեղծած դիզայնի արտեֆակտները ըստ SDLC փուլի և դերի՝ պահանջներ, հոսքեր, կանոններ, տվյալներ, ճարտարապետություն, UI դիզայններ և պատրաստության հաշվետվություններ։"
seoDescription: "Ինչպես օգտագործել Think4Ever-ի դիզայնի արտեֆակտները ըստ փուլի և դերի՝ պահանջներ, հոսքեր, կանոններ, տվյալներ, ճարտարապետություն և UI։"
category: "Դիզայն և կառուցում"
readTime: "8 րոպե ընթերցանություն"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ակնարկ</h2>
<p>Յուրաքանչյուր Think4Ever նախագիծ ստեղծում է Living Blueprint՝ պահանջներ, հոսքեր, կանոններ, տվյալներ, ճարտարապետություն և էկրաններ՝ բոլորը կապակցված և վերանայելի։ <strong>Այս ուղեցույցը այն մասին է, թե ինչ անել այդ արտեֆակտների հետ, երբ դրանք ունեք</strong>՝ որոնք են կարևոր մատակարարման յուրաքանչյուր փուլում, ով պետք է բացի որը և ինչ է խնայում թիմին։</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Մատակարարման ուղի:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Բիզնես մտադրություն</span>
<span class="text-gray-400">կամ</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Առկա կոդ</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Living Blueprint</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Կառուցել ցանկացած agent-ով</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Ստուգել և ամրացնել</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Փոփոխել անվտանգ</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">AI-ն կոդը դարձրեց էժան։ Blueprint-ը այն պահում է ճիշտ։</h2>

<p>Կոդավորման agent-ները աշխատում են ըստ այն ամենի, ինչ կա իրենց սեսիայում։ Մարդիկ յուրաքանչյուրը տեսնում են համակարգի իր հատվածը։ Think4Ever-ի դիզայնի արտեֆակտները ընդհանուր գրառումն են, որից կարդում են երկուսն էլ, ուստի պահանջների վերանայման ժամանակ կայացված որոշումը նույնն է, ինչի դեմ agent-ը կառուցում է երեք շաբաթ անց։</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Հստակություն</h3>
<p class="text-sm text-gray-600">Բոլորը տեսնում են նույն համակարգը իրենց դերին համապատասխան տեսքով՝ հոսք վերլուծաբանի համար, ERD ինժեների համար, պատրաստության գնահատական ղեկավարի համար։</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Համահունչություն</h3>
<p class="text-sm text-gray-600">Յուրաքանչյուր agent և յուրաքանչյուր ծրագրավորող կառուցում է նույն վերանայված սպեցիֆիկացիայից՝ MCP-ով տեղափոխված Claude Code, Cursor, Codex կամ Think4Ever-ի սեփական agent-ներ։</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Վերահսկողություն</h3>
<p class="text-sm text-gray-600">Փոփոխությունները նախ ստուգվում են հաստատված կանոնների և հոսքերի դեմ, ուստի հակասությունը երևում է վերանայման ժամանակ, ոչ թե production-ում։</p>
</div>
</div>

<p class="mt-4">Նույն արտեֆակտները ստացվում են՝ անկախ նրանից, սկսում եք բիզնես մտադրության նախադասությունից (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>), թե repository-ից (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>)։ Դա է դրանք օգտակար դարձնում ամբողջ կյանքի ցիկլում՝ նոր կառուցումները և ժառանգված համակարգերը նկարագրվում են նույն կերպ։</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ինչ կա blueprint-ում և ինչ հարց է լուծում յուրաքանչյուրը</h2>

<p>Տասներեք արտեֆակտ հինգ ընտանիքում։ Յուրաքանչյուր քարտ նշում է հարցը, որ լուծում է, ինչպես օգտագործել այն և ում է առավել օգտակար։</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Մտադրություն <span class="text-sm font-normal text-gray-500 ml-2">Ի՞նչ ենք կառուցում և ո՞ւմ համար։</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Պահանջներ</h4>
<span class="text-xs text-gray-500">ներդիր &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Համաձայնե՞լ ենք նպատակի շուրջ՝ նախքան որևէ մեկի կոդ գրելը։&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Պարունակում է</strong> Նպատակներ, օգտատերերի դերեր, epic-ներ, ֆունկցիաներ և user story-ներ, որոնք ThinkBrain-ը ստեղծում է Ձեր նպատակից և պատասխաններից, ապա հաստատվում են Ձեր կողմից։</div>
<div><strong class="text-gray-900 block font-semibold">Օգտագործեք՝</strong> Հանել շրջանակից դուրս մասերի նշումը, ամրագրել MVP-ն և յուրաքանչյուր հաջորդ արտեֆակտին տալ մեկ աղբյուր, որից այն ածանցվում է։</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Լսարան:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Բիզնես մենեջեր</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ղեկավար</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Concept map</h4>
<span class="text-xs text-gray-500">ներդիր &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Որո՞նք են մեծ մասերը և ինչպե՞ս են դրանք կապվում։&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Պարունակում է</strong> Concept բլոկներ յուրաքանչյուր էկրանի և շինանյութի համար՝ խմբավորված ըստ մոդուլի, յուրաքանչյուրը պարզ լեզվով ամփոփմամբ, դաշտերով, գործողություններով, կապերով և ճանապարհային քարտեզի փուլով։</div>
<div><strong class="text-gray-900 block font-semibold">Օգտագործեք՝</strong> Ստուգել, որ դիզայնը ֆունկցիոնալ առումով ամբողջական է, քարտեզագրել կախվածությունները և ներգրավել նոր մարդու՝ առանց կոդ կարդալու։</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Լսարան:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Ճարտարապետ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ծրագրավորող</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Բիզնես մենեջեր</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Ֆունկցիոնալ ճարտարապետություն</h4>
<span class="text-xs text-gray-500">ներդիր &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ի՞նչ է իրականում անում այս հավելվածը՝ սկզբից մինչև վերջ։&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Պարունակում է</strong> Բոլոր էկրանները և հոսքերը՝ քարտեզագրված սկզբից մինչև վերջ որպես մեկ հավելվածի concept։</div>
<div><strong class="text-gray-900 block font-semibold">Օգտագործեք՝</strong> Շահագրգիռ կողմերին ամբողջ ապրանքը ներկայացնել մեկ տեսքով կամ հասկանալ ժառանգված հավելվածը՝ առանց կոդ բացելու։</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Լսարան:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Բիզնես մենեջեր</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ճարտարապետ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Գործընկեր</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Վարք <span class="text-sm font-normal text-gray-500 ml-2">Ինչպե՞ս պետք է այն աշխատի և ի՞նչը պետք է միշտ ճշմարիտ լինի։</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Բիզնես հոսքեր</h4>
<span class="text-xs text-gray-500">ներդիր &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ի՞նչ է տեղի ունենում քայլ առ քայլ, երբ օգտատերը սա անում է։&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Պարունակում է</strong> Յուրաքանչյուր գործընթաց՝ գործարկիչից մինչև արդյունք. մասնակիցներ, համարակալված քայլեր, որոշումներ, հաջողության և ձախողման ուղիներ և շոշափվող տվյալներ։</div>
<div><strong class="text-gray-900 block font-semibold">Օգտագործեք՝</strong> Գտնել UX բացերը նախքան կառուցելը և թեստային սցենարները ստանալ անմիջապես հաջողության և ձախողման ուղիներից։</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Լսարան:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Բիզնես մենեջեր</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ծրագրավորող</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Բիզնես կանոններ</h4>
<span class="text-xs text-gray-500">ներդիր &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ի՞նչ տրամաբանություն է կառավարում բիզնեսը՝ անկախ կոդից։&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Պարունակում է</strong> Պարզ լեզու և կարճ արտահայտություն, կանոնի տեսակ, լրջություն, ճանապարհային քարտեզի փուլ, կապակցված օբյեկտներ/հոսքեր և վարք խախտման դեպքում։</div>
<div><strong class="text-gray-900 block font-semibold">Օգտագործեք՝</strong> Վերանայել բիզնեսի սեփականատիրոջ հետ, բացահայտել տրամաբանություն, որը ոչ ոք չի գրել, և ստուգել առաջարկվող փոփոխությունները հաստատված մտադրության դեմ։</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Լսարան:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Բիզնես մենեջեր</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Անվտանգություն</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ծրագրավորող</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Դերեր և թույլտվություններ</h4>
<span class="text-xs text-gray-500">ներդիր &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ո՞վ ինչ կարող է տեսնել և անել։&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Պարունակում է</strong> Օգտատերերի տեսակներ և թույլտվություն ունեցող գործողություններ, որոնք կազմում են մուտքի կառավարման ցանկը frontend-ի և API-ների համար։</div>
<div><strong class="text-gray-900 block font-semibold">Օգտագործեք՝</strong> Մուտքը սահմանել նախքան կոդի գոյությունը, ապա թեստավորել և աուդիտ անել դրա դեմ։</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Լսարան:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Անվտանգություն</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ճարտարապետ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Կառուցվածք <span class="text-sm font-normal text-gray-500 ml-2">Ինչից է այն կազմված և ուր են գնում տվյալները։</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Տվյալների օբյեկտներ</h4>
<span class="text-xs text-gray-500">ներդիր &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Որո՞նք են այս համակարգի գոյականները։&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Պարունակում է</strong> Էությունները՝ դաշտերով, տեսակներով և բանալիներով, և կապերը (օրինակ՝ կենդանին պատկանում է կատեգորիայի, պատվերներ ըստ կենդանու)։</div>
<div><strong class="text-gray-900 block font-semibold">Օգտագործեք՝</strong> Յուրաքանչյուր agent-ին տալ իրական սխեման, որպեսզի ոչ մեկը չհորինի այն։</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Լսարան:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Ծրագրավորող</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ճարտարապետ</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Ինտեգրացիաների քարտեզներ և API-ներ</h4>
<span class="text-xs text-gray-500">ներդիր &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ինչի՞ հետ ենք խոսում համակարգից դուրս։&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Պարունակում է</strong> Արտաքին համակարգեր (վճարումներ, AI մոդելներ, ինքնություն), տվյալների փոխանակման կետեր, API endpoint-ներ, կյանքի ցիկլի իրադարձություններ և կոնֆիգուրացիա։</div>
<div><strong class="text-gray-900 block font-semibold">Օգտագործեք՝</strong> Վաղ նկատել երրորդ կողմի ռիսկը և պայմանագրերի փոփոխությունները և պլանավորել միջավայրերը։</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Լսարան:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Ճարտարապետ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Անվտանգություն</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ծրագրավորող</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Տեխնիկական ճարտարապետություն և դիագրամներ</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ինչպե՞ս է այն կառուցված և ինչպե՞ս են տվյալները շարժվում։&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Պարունակում է</strong> Բաղադրիչներ ըստ շերտի՝ կապված սկզբնական ֆայլերի հետ, գումարած դիագրամներ (ERD, DFD, անվտանգություն, infra, sequence, stack)։</div>
<div><strong class="text-gray-900 block font-semibold">Օգտագործեք՝</strong> Վերանայել դիզայնի որոշումները, տեղեկացնել աուդիտորներին և դիագրամները մշտապես համաժամանակ պահել կոդի հետ։</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Լսարան:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Ճարտարապետ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Անվտանգություն</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ղեկավար</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Փորձառություն <span class="text-sm font-normal text-gray-500 ml-2">Ի՞նչ կտեսնեն մարդիկ։</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">UI դիզայններ</h4>
<span class="text-xs text-gray-500">ներդիր &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Սա՞ է ապրանքը, որ հաստատել ենք՝ նախքան դրա կառուցման համար վճարելը։&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Պարունակում է</strong> Մեկ էկրան յուրաքանչյուր concept բլոկի համար, բոլոր էկրանների ինտերակտիվ նախադիտում, desktop/tablet/mobile տեսքեր, ցույց տալով-խնդրելով խմբագրումներ։</div>
<div><strong class="text-gray-900 block font-semibold">Օգտագործեք՝</strong> Վաղ ստանալ համաձայնություն տեսքի և հոսքի վերաբերյալ. կոդավորման agent-ները կառուցում են էկրան առ էկրան՝ պլանավորված UI-ի դեմ։</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Լսարան:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Բիզնես մենեջեր</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ծրագրավորող</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ղեկավար</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Մատակարարում և ապահովություն <span class="text-sm font-normal text-gray-500 ml-2">Ի՞նչ ենք թողարկում, ինչ հերթականությամբ և արդյոք պատրաստ է։</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Պահանջների փաստաթղթեր</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ի՞նչ ուղարկեմ շահագրգիռ կողմին, որը չի մտնելու համակարգ։&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Պարունակում է</strong> Concept Summary, Functional Spec, Technical Spec և Database Design՝ վերագեներացված կենդանի blueprint-ից։</div>
<div><strong class="text-gray-900 block font-semibold">Օգտագործեք՝</strong> Հանձնել պաշտոնական սպեցիֆիկացիաներ հովանավորներին, հաճախորդներին և աուդիտորներին, որոնք համապատասխանում են իրականում կառուցվածին։</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Լսարան:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Ղեկավար</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Գործընկեր</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Բիզնես մենեջեր</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Ճանապարհային քարտեզի փուլեր և կառուցման պլան</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Ի՞նչ ենք կառուցում սկզբում և ո՞վ է կառուցում։&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Պարունակում է</strong> Դիզայնից ածանցված փուլեր և վերանայելի պլան, որտեղ յուրաքանչյուր քայլ նշում է էջերը, API-ները, agent-ը և թիրախ էկրանը։</div>
<div><strong class="text-gray-900 block font-semibold">Օգտագործեք՝</strong> Թողարկել մասերով, հաստատել պլանը նախքան որևէ բան գործարկելը և հետևել առաջընթացին քայլ առ քայլ։</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Լսարան:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Բիզնես մենեջեր</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ճարտարապետ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ղեկավար</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Production-ի պատրաստության հաշվետվություն</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Անվտանգ է արդյոք սա իրական օգտատերերի առաջ դնելը։&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Պարունակում է</strong> 39 ստուգում 9 սյունում՝ գտածոներով, պատրաստության միավորով և A&ndash;E գնահատականով, Fix findings հանձնմամբ MCP-ով։</div>
<div><strong class="text-gray-900 block font-semibold">Օգտագործեք՝</strong> Թողարկումը դարպասել, ուղղումները դասակարգել ըստ լրջության և պահել ապացույց այն մասին, թե ինչ է աուդիտ արվել։</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Լսարան:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Անվտանգություն</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ղեկավար</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ճարտարապետ</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Որ արտեֆակտն է արժեքավոր որ փուլում</h2>

<p>Blueprint-ը դիզայնի փուլի արդյունք չէ, որ դարակ է դրվում։ Արտեֆակտների մեծ մասը շարունակում է աշխատել կառուցման, թեստավորման և փոփոխության ընթացքում։</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Լեգենդ:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Հիմնական:</strong> արտեֆակտը այստեղ որոշումներ է առաջնորդում
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Աջակցող:</strong> խորհրդատվության կամ ստուգման համար
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Արտեֆակտ</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Բացահայտում և սահմանում</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Դիզայն</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Կառուցում</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Թեստավորում և ստուգում</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Թողարկում և ամրացում</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Շահագործում և փոփոխություն</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Պահանջներ</th>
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
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Ֆունկցիոնալ ճարտարապետություն</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Բիզնես հոսքեր</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Բիզնես կանոններ</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Դերեր և թույլտվություններ</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Տվյալների օբյեկտներ</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Ինտեգրացիաների քարտեզներ և API-ներ</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Տեխնիկական ճարտարապետություն և դիագրամներ</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">UI դիզայններ</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Պահանջների փաստաթղթեր</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Ճանապարհային քարտեզ և կառուցման պլան</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Production-ի պատրաստության հաշվետվություն</th>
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
<h2 class="text-2xl font-bold text-gray-900 mb-4">Վեց պահ, երբ blueprint-ը արդարացնում է իրեն</h2>

<p>Յուրաքանչյուր փուլի համար՝ պահը, որում եք, արտեֆակտները, որ պետք է բացեք, ինչ անել դրանցով և ինչ է ստանում թիմը։ Էկրանները իրական Think4Ever նախագծերից են. սեղմեք ցանկացածի վրա՝ խոշորացնելու համար։</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Փուլ 1 &middot; Բացահայտում և սահմանում</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Բիզնես նպատակը դարձրեք շրջանակ, որը բոլորը ստորագրում են</h3>
<p class="text-sm italic text-gray-600 mb-4">Ունեք գաղափար, բրիֆ կամ Jira backlog և սենյակ՝ լի մարդկանցով, որոնցից յուրաքանչյուրը տարբեր բան է պատկերացնում։</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Նպատակը գրեք որպես արդյունք։</strong> &ldquo;Հաճախորդները կարող են հետ վերադարձ պահանջել, մենեջերները վերանայում են բացառությունները, յուրաքանչյուր որոշում մնում է տեսանելի հաճախորդին։&rdquo; Կցեք սպեցիֆիկացիաներ կամ ներմուծեք Jira-ից, եթե ունեք։</li>
<li><strong>Պատասխանեք ThinkBrain-ի հարցերին</strong> Requirements Analysis-ում։ Օգտագործեք <em>Let AI decide</em>, որտեղ վստահ չեք, և վերանայեք նրա ընտրությունը ավելի ուշ։</li>
<li><strong>Միասին վերանայեք ստեղծված Requirements-ը՝</strong> նպատակներ, դերեր, epic-ներ, user story-ներ։ Հանեք շրջանակից դուրս մասերի նշումը, ապա Approve &amp; Build։</li>
<li><strong>Բիզնես կանոնները բարձրաձայն կարդացեք</strong> բիզնեսի սեփականատիրոջ հետ։ Դրանք այն որոշումներն են, որ ամենից հաճախ մնում են անուղղակի։</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ինչ եք ստանում</span>
Ապրանքի հաստատված, պարզ լեզվով սահմանում, որից ածանցվում են յուրաքանչյուր հաջորդ արտեֆակտը և յուրաքանչյուր agent-ը։ Անհամաձայնությունները երևում են վերանայման ժամանակ, ոչ թե սպրինտի ցուցադրությանը։
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Հավելվածի դիզայնի էկրան, որը հարցնում է, թե ինչ պետք է իրագործի հավելվածը՝ բիզնես նպատակի դաշտով և պատրաստի լուծումների դիզայններով" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Սկսեք արդյունքից։</strong> Նպատակի դաշտը՝ գումարած 299 պատրաստի լուծումների դիզայն, որոնցից կարելի է սկսել։</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Պահանջների վերանայում՝ ստեղծված user story-ների ցանկով՝ նշակոճակներով և Approve and Build կոճակով" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Հաստատեք՝ նախքան որևէ բան կառուցելը։</strong> Դերեր, epic-ներ և user story-ներ՝ յուրաքանչյուրը նշվող։</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Փուլ 2 &middot; Դիզայն</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Տեսեք ամբողջ համակարգը՝ նախքան դրա կառուցման համար վճարելը</h3>
<p class="text-sm italic text-gray-600 mb-4">Պահանջները հաստատված են։ Այժմ հարցն այն է՝ դիզայնն ամբողջական է, համահունչ և կառուցելի։</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Բացեք Concept Ready ամփոփումը։</strong> Այն հաշվում է, թե ինչ է ստեղծվել՝ concept բլոկներ, տվյալների օբյեկտներ, հոսքեր, կանոններ, ինտեգրացիաներ և դերեր։</li>
<li><strong>Անցեք բիզնես հոսքերով</strong> հիմնական ճանապարհորդությունների համար։ Ստուգեք, որ յուրաքանչյուր որոշում ունի և՛ հաջողության, և՛ ձախողման ուղի, և որ յուրաքանչյուր քայլ դիպչում է ճիշտ տվյալներին։</li>
<li><strong>Ստեղծեք UI էկրաններ</strong>՝ մեկը յուրաքանչյուր concept բլոկի համար, և սեղմեք Preview Designs՝ ապրանքով անցնելու համար որպես մակետ։</li>
<li><strong>Վերանայեք ճարտարապետությունը և տվյալների օբյեկտները</strong> տեխնիկական ղեկավարի հետ։ Այստեղ ուղղեք ամեն ինչ՝ չատով կամ ուղղակի խմբագրմամբ, քանի դեռ դա էժան է։</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ինչ եք ստանում</span>
Հավելվածի 360 աստիճանի տեսք՝ մինչև մշակումը՝ բիզնես մտադրություն, տեխնիկական սպեցիֆիկացիա, արտաքին տեսք և գործառնական աշխատանքային հոսքեր՝ կապակցված, որպեսզի մեկի փոփոխությունը երևա մյուսներում։
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Concept Ready երկխոսություն concept map-ի վրա՝ concept բլոկների, տվյալների օբյեկտների, հոսքերի, կանոնների, ինտեգրացիաների և դերերի քանակներով" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready։</strong> Թոշակային պլանավորման օրինակի համար՝ 75 blueprint տարր մեկ պարբերություն մտադրությունից։</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Բիզնես հոսքերի կտավ՝ գործընթացի քայլերով և ճյուղերով" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Բիզնես հոսքեր</strong>՝ որոշումներով և տվյալներով յուրաքանչյուր քայլի համար։</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="UI Designs ներդիր՝ ստեղծված էկրանների ցանցով" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>UI դիզայններ,</strong> մեկ էկրան յուրաքանչյուր concept բլոկի համար։</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Փուլ 3 &middot; Կառուցում</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Յուրաքանչյուր կոդավորման agent-ին տվեք նույն վերանայված սպեցիֆիկացիան</h3>
<p class="text-sm italic text-gray-600 mb-4">Կոդը շուտով գրվելու է՝ հնարավոր է մի քանի մարդու և մի քանի agent-ի կողմից միաժամանակ։</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Ընտրեք՝ ով է կառուցում։</strong> Think4Ever agent-ները հարթակում կամ Claude Code, Cursor, Codex և այլ MCP գործիքներ Ձեր սեփական բաժանորդագրությամբ։ Blueprint-ը երկու դեպքում էլ մեքենայաընթեռնելի սպեցիֆիկացիա է։</li>
<li><strong>Agent-ը միացրեք մեկ անգամ</strong> MCP &amp; Tools-ի միջոցով։ Այնուհետև այն կարդում է concept-ները, հոսքերը, կանոնները, տվյալների օբյեկտները և էկրանները՝ դրանք գուշակելու փոխարեն։</li>
<li><strong>Պլանավորեք ըստ ճանապարհային քարտեզի փուլերի։</strong> Նշեք միայն այն փուլերը, որոնք հիմա պետք է կառուցվեն, սեղմեք Draft plan և վերանայեք յուրաքանչյուր քայլի էջերը, API-ները, տվյալները, agent-ը և թիրախ էկրանը՝ նախքան Confirm and run։</li>
<li><strong>Կառուցեք էկրան առ էկրան</strong> պլանավորված UI-ի դեմ։ Թիմերը, որոնք բաց են թողնում UI դիզայնը, թույլ են տալիս կոդավորման գործիքին էկրանները հորինել, և դա երևում է։</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ինչ եք ստանում</span>
Agent-ները իրականացնում են սահմանված համակարգ, այլ ոչ թե գեներացնում այն։ Claude Code-ի մեկ սեսիայում agent-ը Think4Ever-ից վերցրեց 23 էության ERD և անվանված կանոններ և կոդավորեց դրանց դեմ՝ առանց նորից բացատրելու։
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Review plan երկխոսություն՝ կառուցման քայլերի ցանկով՝ էջերով, API-ներով և agent-ներով" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Վերանայեք պլանը։</strong> Յուրաքանչյուր քայլ նշում է, թե ինչ է կառուցում և որ agent-ն է այն անում։ Ոչինչ չի գործարկվում, մինչև չհաստատեք։</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="How do you want to build it երկխոսություն՝ Claude Code, Cursor, Codex և Think4Ever Agents տարբերակներով" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Ձեր agent-ը, մեր blueprint-ը։</strong> Արտաքին գործիքները Think4Ever կրեդիտներ չեն օգտագործում։</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Think MCP Server՝ միացված Claude Code-ին, Codex-ին, Cursor-ին, VS Code-ին, Gemini CLI-ին և Devin-ին" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP-ն</strong> blueprint-ը մատուցում է ցանկացած MCP կլիենտի։</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Փուլ 4 &middot; Թեստավորում և ստուգում</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Թեստավորեք ըստ հաստատվածի, ոչ թե ըստ կոդավորվածի</h3>
<p class="text-sm italic text-gray-600 mb-4">Հավելվածը աշխատում է։ Աշխատող հավելվածը կառուցման արդյունք է, ոչ թե ապացույց, որ յուրաքանչյուր պահանջ կատարված է։</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Հոսքերը դարձրեք թեստային սցենարներ։</strong> Յուրաքանչյուր հոսքի գործարկիչը, մասնակիցները, քայլերը և ձախողման ուղիները պատրաստի թեստային ուրվագիծ են։</li>
<li><strong>Թեստավորեք յուրաքանչյուր կանոնի խախտման ուղին։</strong> Կանոնները ճշգրիտ նշում են, թե ինչ պետք է տեղի ունենա դրանց խախտման դեպքում (մերժել 400-ով, նորից նույնականացնել, վերաձևաչափել), ուստի ակնկալվող արդյունքն արդեն գրված է։</li>
<li><strong>Ստուգեք մուտքը Roles &amp; permissions-ի դեմ՝</strong> մեկ դեր միանգամից։</li>
<li><strong>Համեմատեք կառուցված էկրանները UI դիզայնների հետ</strong> և անհամապատասխանությունները գրանցեք որպես առաջադրանքներ՝ կցված blueprint-ի կոնտեքստով։</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ինչ եք ստանում</span>
Հետագծելի գիծ հաստատված կանոնից մինչև թեստի արդյունք։ Think4Ever կայքի սեփական օրինակը՝ 24 ժամով հաստատված, բայց 48 ժամով իրականացված վերադարձի ժամկետը նշվում է նախքան թողարկումը, ոչ թե հաճախորդի բողոքից հետո։
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Բիզնես կանոնների ցանկ՝ կանոնի տեսակով, լրջությամբ, փուլով, արտահայտությամբ, կապակցված օբյեկտներով և հոսքերով և վարքով խախտման դեպքում" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Բիզնես կանոններ, Petstore։</strong> &ldquo;Username-ը եզակի բիզնես բանալի է&rdquo;՝ արտահայտություն <code>!exists(user, user.username)</code>, կապված գրանցման և պրոֆիլի հետ, խախտման դեպքում մերժվում է 400-ով։</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Բիզնես հոսքի մանրամասների վահանակ՝ գործարկիչով, մասնակիցներով և համարակալված քայլերով" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Հոսքի մանրամասներ։</strong> Pet Search &amp; Discovery՝ ստուգել կարգավիճակը, հարցում, վերադարձնել ցանկը կամ 400։ Դա թեստային դեպք է։</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Փուլ 5 &middot; Թողարկում և ամրացում</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Go կամ no-go որոշեք ապացույցի հիման վրա</h3>
<p class="text-sm italic text-gray-600 mb-4">Ինչ-որ մեկը պետք է հաստատի։ Այսօր դա հաճախ ներքին զգացողության հարց է այն կոդի վերաբերյալ, որը ոչ ոք լիովին չի վերանայել։</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Գործարկեք Production Hardening-ը։</strong> Մեկ վերանայող agent յուրաքանչյուր սյան համար կարդում է concept-ը, ֆայլերի ծառը և կոդը, ապա գնահատում է 39 ստուգում։</li>
<li><strong>Նախ կարդացեք ամփոփումը։</strong> Այն պարզ լեզվով նշում է ամենահրատապ ուղղումը՝ ստուգաթերթից առաջ։</li>
<li><strong>Սեղմեք Fix findings,</strong> որպեսզի ձախողված ստուգումները հանձնեք Think4Ever agent-ներին կամ Ձեր սեփական agent-ին MCP-ով, ապա նորից գործարկեք։</li>
<li><strong>Վերակառուցեք պահանջների փաստաթղթերը,</strong> որպեսզի հովանավորին, հաճախորդին կամ աուդիտորին հանձնվող սպեցիֆիկացիաները համապատասխանեն թողարկմանը։</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ինչ եք ստանում</span>
Պատրաստության միավոր, գնահատական և գտածոների ցանկ, որը կարող եք արտահանել և պահել՝ ժողովում հնչած հավաստիացման փոխարեն։
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Natter-ի production-ի պատրաստության հաշվետվություն՝ միավոր 57, Grade D, 2 ձախողված, 15 նախազգուշացում, 5 անցած և անվտանգության ստուգաթերթ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Natter-ի պատրաստության հաշվետվություն։</strong> 86 ֆայլ վերանայվեց վեց րոպեից պակասում՝ միավոր 57, Grade D։ Գլխավոր գտածոն՝ SEC-03, սերվերային թույլտվության բացակայությունն է. ցանկացած միացած օգտատեր կարող էր ներկայանալ որպես որևէ մեկը։</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Requirements Documents էջ՝ Concept Summary, Functional Specification, Technical Specification և Database Design քարտերով" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Պահանջների փաստաթղթեր,</strong> յուրաքանչյուրը Open և Rebuild-ով, վերագեներացված ընթացիկ blueprint-ից։</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Փուլ 6 &middot; Շահագործում և փոփոխություն</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Փոխեք գոյություն ունեցող համակարգը՝ առանց այն կոտրելու</h3>
<p class="text-sm italic text-gray-600 mb-4">Հավելվածը գործում է կամ ժառանգված է, և այն գրածները գուցե այլևս չկան։ Յուրաքանչյուր փոփոխություն ռիսկ է։</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Քարտեզագրեք կոդը։</strong> Ընտրեք Analyze existing code, նշեք repository-ն և ճյուղը։ Սկզբնական repository-ն չի փոխվում։</li>
<li><strong>Ներգրավեք ամփոփումներով։</strong> Նոր թիմի անդամները նախ կարդում են էկրանների ամփոփումները և բիզնես հոսքերը, ապա ճարտարապետությունը։ Դա շատ ավելի արագ է, քան կոդ կարդալը։</li>
<li><strong>Փոփոխությունը պլանավորեք blueprint-ում։</strong> Խմբագրեք բլոկը, դրա տարրերը, կապերը կամ փուլը, ապա ստուգեք, թե որ հոսքերին, կանոններին և օբյեկտներին է այն դիպչում։</li>
<li><strong>Նորից սկանավորեք արտաքին փոփոխություններից հետո։</strong> Եթե կոդը փոխվել է Think4Ever-ից դուրս, թարմ սկանավորումը blueprint-ը վերադարձնում է համաձայնության։</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Ինչ եք ստանում</span>
Վերականգնված փաստաթղթավորում այն համակարգերի համար, որոնք երբեք չեն ունեցել, ավելի արագ ներգրավում և փոփոխություններ, որոնց ազդեցությունը ստուգվում է նախքան հայտնվելը։
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="OpenAPI Petstore-ի էկրանների և բլոկների ճարտարապետություն՝ խմբավորված մոդուլների մեջ՝ հաճախորդի ճանապարհորդությամբ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore, քարտեզագրված կոդից։</strong> Չորս մոդուլ և հաճախորդի ճանապարհորդությունը՝ թույլտվություն, թերթել, դիտել կենդանուն, պատվիրել և կառավարել պատվերը։</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Հավելվածի տեխնիկական ճարտարապետություն՝ բաղադրիչներ՝ խմբավորված ըստ շերտի" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Տեխնիկական ճարտարապետություն</strong> ըստ շերտի՝ յուրաքանչյուր բլոկ կապված իր ֆայլերի հետ։</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Edit Block երկխոսություն՝ փուլով, տարրերով և կապերով" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Խմբագրեք բլոկ</strong>՝ փուլ, տարրեր և կապեր։</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Նույն blueprint-ը, տարբեր առաջին կտտոց</h2>

<p>Persona-ները հետևում են նախագծի Value and Differentiation սևագրին։ Յուրաքանչյուր վահանակ ասում է, թե ինչ է իրականում հարցնում անձը, որ արտեֆակտները բացել առաջինը, կարճ ռեժիմ և ինչ կարող է նա պնդել հետո։</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Բիզնես ղեկավար &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Ստանո՞ւմ ենք վերահսկողություն և եկամտաբերություն AI մշակման վրա մեր ծախսվածից։&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Բացեք առաջինը՝</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Production-ի պատրաստության հաշվետվություն</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Պահանջների փաստաթղթեր</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ճանապարհային քարտեզի փուլեր</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Ստուգեք պատրաստության միավորը և գնահատականը յուրաքանչյուր թողարկման թեկնածուի վրա։</li>
<li>Կարդացեք Concept Summary-ն Ձեր հովանավորած ծրագրերի համար։</li>
<li>Ճանապարհային քարտեզի փուլերը խնդրեք բյուջեից առաջ, ոչ թե հետո։</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Արդյունք.</strong> Մեկ կառավարվող գրառում թիմերի, մատակարարների և agent-ների միջև. գիտելիք, որը մնում է ընկերությանը. ապացույց՝ պատրաստ, երբ աուդիտորները կամ հաճախորդները հարցնեն։</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Մասշտաբավորեք AI մշակումը՝ առանց կորցնելու վերահսկողությունը այն բանի վրա, ինչ կառուցվում է։&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Բիզնես մենեջեր &middot; Product owner, BA, delivery manager</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Թողարկվածը կհամապատասխանի՞ մեր հաստատածին։&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Բացեք առաջինը՝</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Պահանջներ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Բիզնես հոսքեր</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Բիզնես կանոններ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI դիզայններ</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Հաստատեք պահանջները և հանեք շրջանակից դուրս մասերի նշումը։</li>
<li>Անցեք հիմնական հոսքերով և սեղմեք UI նախադիտումով շահագրգիռ կողմերի հետ։</li>
<li>Վերանայեք յուրաքանչյուր կանոնի լրջությունը և վարքը խախտման դեպքում, ապա հաստատեք կառուցման պլանը ըստ փուլերի։</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Արդյունք.</strong> Թողարկվածը համապատասխանում է հաստատվածին՝ ավելի քիչ ուշ անակնկալներով և հետագծելի գծով կանոնից մինչև կոդ։</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Հաստատեք մտադրությունը։ Իմացեք, որ այն կառուցվել է։&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Ճարտարապետ &middot; Տեխնիկական ղեկավար</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Ինչպե՞ս պահել դիզայնն անփոփոխ, երբ տասը agent կոդ է գրում։&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Բացեք առաջինը՝</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Տեխնիկական ճարտարապետություն</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Տվյալների օբյեկտներ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ինտեգրացիաների քարտեզներ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Concept map</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Վերանայեք ճարտարապետությունը ըստ շերտի և ERD-ը՝ նախքան կառուցումը սկսելը։</li>
<li>Միացրեք թիմի agent-ները MCP-ով, որպեսզի կարդան նույն պայմանագրերը։</li>
<li>Ազդեցությունը ստուգեք blueprint-ում՝ նախքան փոփոխությունը հաստատելը. hardening-ը գործարկեք յուրաքանչյուր թողարկումից առաջ։</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Արդյունք.</strong> Ճարտարապետություն, որը կիրառվում է, ոչ թե պարզապես փաստաթղթավորվում, և ժառանգական համակարգերի անվտանգ ռեֆակտորինգ և արդիականացում։</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Ձեր ճարտարապետությունը՝ կիրառված յուրաքանչյուր agent-ի վրա։&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Developer</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Ինչո՞ւ եմ այս ապրանքը նորից բացատրում յուրաքանչյուր agent-ին։&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Բացեք առաջինը՝</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Concept map և ամփոփումներ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Տվյալների օբյեկտներ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Բիզնես կանոններ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI դիզայններ</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Claude Code-ը, Cursor-ը կամ Codex-ը նախագծին միացրեք մեկ անգամ։</li>
<li>Խնդրեք agent-ին վերցնել concept-ը, սխեման և կանոնները՝ նախքան կոդ գրելը։</li>
<li>Ժառանգած repository-ում նախ կարդացեք բլոկների ամփոփումները և հոսքերը։</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Արդյունք.</strong> Ավելի քիչ կրկնակի prompt-ներ և վերաշխատանք, agent-ներ, որոնք դադարում են սխեմաներ հորինել, և անծանոթ կոդին ծանոթանալ՝ առանց այն տող առ տող կարդալու։</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Դադարեք Ձեր ապրանքը նորից բացատրել յուրաքանչյուր agent-ին։&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Անվտանգություն &middot; Ռիսկ և համապատասխանություն</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Ի՞նչ պետք է անի սա, և կարո՞ղ եմ ապացուցել, որ անում է։&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Բացեք առաջինը՝</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Բիզնես հոսքեր</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Բիզնես կանոններ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Դերեր և թույլտվություններ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Պատրաստության հաշվետվություն</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Թեստային դեպքերը ստացեք հոսքերի ձախողման ուղիներից և կանոնների խախտումներից։</li>
<li>Մուտքը թեստավորեք մեկ դերով միանգամից՝ թույլտվությունների մատրիցի դեմ։</li>
<li>DFD-ները, անվտանգության դիագրամները և hardening հաշվետվությունը օգտագործեք որպես վերանայման ապացույց։</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Արդյունք.</strong> Փաստաթղթավորում, տվյալների հոսքեր և կապակցված կանոններ այն կոդի համար, որը նրանք չեն գրել, և գտածոներ՝ դասակարգված ըստ լրջության։</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Վերանայեք համակարգը, ոչ միայն diff-ը։&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Խորհրդատու և մատակարարման գործընկեր</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Ինչպե՞ս մատուցել կառավարվող արդյունք և մաքուր հանձնել այն։&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Բացեք առաջինը՝</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Ֆունկցիոնալ ճարտարապետություն</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Պահանջների փաստաթղթեր</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Կառուցման պլան</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Առաջին շաբաթում քարտեզագրեք հաճախորդի առկա համակարգը։</li>
<li>Շրջանակը և փուլերը համաձայնեցրեք blueprint-ի վրա, ոչ թե սլայդներում։</li>
<li>Blueprint-ը և վերակառուցված սպեցիֆիկացիաները հանձնեք կոդի հետ միասին։</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Արդյունք.</strong> Կրկնվող մատակարարման մեթոդ, որը նրանք կարող են վաճառել որպես արդյունք՝ գիտելիքի մաքուր փոխանցմամբ հաճախորդին։</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Հասկանալ, կոդավորել, կառուցել, կառավարել։&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Երեք նախագիծ՝ սկզբից մինչև վերջ</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Մտադրությունից</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">AI թոշակային պլանավորող</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Մեկ պարբերություն՝ անձնական թոշակային պլանավորման հավելված, որը խորհուրդ է տալիս որպես պրոֆեսիոնալ ներդրումային բանկիր։ Լրիվ բացահայտումից և մեկ հաստատումից հետո ThinkBrain-ը ստեղծեց ստորև բերված blueprint-ը։</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">բլոկ</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">տվյալների օբյեկտ</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">հոսք</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">կանոն</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ինտեգրացիա</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">դեր</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 էկրան՝ Login-ից մինչև Scenario Modeling և Admin Console՝ երեք ճանապարհային քարտեզի փուլերով։ Agent-ները ավարտեցին 22 քայլանոց պլանը մինչև գործարկումը։</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">Առկա կոդից</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Հանրային Spring Boot API կենդանիների, պատվերների և օգտատերերի համար՝ ներմուծված GitHub-ից (26 ֆայլ)։ Ոչ ոք դիզայնի փաստաթուղթ չի գրել. Think4Ever-ը վերականգնեց մեկը։</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">էկրան</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">հոսք</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">կանոն</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">օբյեկտ</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">դեր</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">մոդուլ</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">&ldquo;Username-ը եզակի է&rdquo; և &ldquo;Session token-ը լրանում է 1 ժամից&rdquo; նման կանոնները վերականգնվեցին ուղղակիորեն պարզ լեզվով՝ հաստատման համար։</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Production hardening</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Natter հաղորդագրությունների հավելված</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Lovable-ով կառուցված React հաղորդագրությունների frontend։ Այն ավարտված էր թվում։ Պատրաստության վերանայումը այլ բան ասաց։</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">պատրաստություն</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">գնահատական</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ֆայլ</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ձախողված</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">նախազգուշացում</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">անցած</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Ինքնությունը ամբողջությամբ տրվում էր կլիենտի կողմից, ուստի ցանկացողը կարող էր ներկայանալ որպես որևէ մեկը։ Անմիջապես հանձնվեց agent-ին Fix findings-ով։</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Project Structure Map, որը լցվում է ըստ տիրույթի կոդի վերլուծության ընթացքում" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Կառուցվածքի քարտեզը</strong> լցվում է ըստ տիրույթի, մինչ Petstore-ը վերլուծվում է։</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Էկրանի պարզ լեզվով ամփոփում՝ որտեղ է տեղավորվում և ով է օգտագործում" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Բլոկի ամփոփում</strong>՝ ինչ կարելի է անել այստեղ, ով է օգտագործում, ինչ պետք է իմանալ։</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Pet, User, Order, Category և Tag տվյալների օբյեկտները՝ կապերով" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Տվյալների օբյեկտներ</strong>՝ Pet, User, Order, Category, Tag։</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Technical Diagrams պատկերասրահ՝ stack, անվտանգության, infrastructure, ERD, DFD և այլ դիագրամների քարտերով" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Տեխնիկական դիագրամների</strong> պատկերասրահ (Dev mode)։</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ինչ է փոխվում, երբ դիզայնի արտեֆակտները կենդանի են</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Պահ</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Առանց կենդանի blueprint-ի</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Think4Ever-ի արտեֆակտներով</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Մեկնարկ</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Պահանջներ սլայդներում և տոմսերում, որոնք յուրաքանչյուր թիմ տարբեր կերպ է մեկնաբանում</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Հաստատված նպատակներ, դերեր, epic-ներ և story-ներ, որոնցից ստացվում է յուրաքանչյուր հետագա արտեֆակտ</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Դիզայնի վերանայում</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Մեկ անգամ գծված դիագրամ, որը հնանում է մինչև հաջորդ սպրինտը</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Concept, հոսքեր, տվյալներ և էկրաններ՝ գեներացված միասին և պահվում են կապակցված</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Գործակալի սեսիա</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Յուրաքանչյուր սեսիայի առաջին մասը ծախսվում է տվյալների մոդելի և կանոնների նորից նկարագրման վրա</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Գործակալը վերցնում է սխեման, կանոնները և էկրանները MCP-ով և կառուցում է դրանց դեմ</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Թեստավորում</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Թեստային դեպքեր, հակադարձ ճարտարագիտությամբ ստացված գրված կոդից</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Թեստային դեպքեր, վերցված հաստատված հոսքերից և կանոնների խախտման ուղիներից</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Թողարկում</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Go/no-go՝ վստահության հիման վրա</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Պատրաստության միավոր, գնահատական և դասակարգված գտածոներ՝ ուղղումները հանձնված գործակալներին</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Փոփոխություն և ներգրավում</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Կարդալ կոդը, հարցնել ում որ մնացել է</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Կարդալ ամփոփումներն ու հոսքերը, ստուգել ազդեցությունը blueprint-ում, կրկին սկանավորել՝ համաժամանակ մնալու համար</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Աղբյուրներ և նշումներ</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Արտեֆակտների նկարագրությունները.</strong> think4ever.com փաստաթղթեր (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Create a New Project</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Designer introduction</a>), Think4Ever User Manual v1.1 և ուղեցույցները՝ <a href="/hy/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Build an Application from Intent</a>, <a href="/hy/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Turn Existing Code into a Living Blueprint</a> և <a href="/hy/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Design in Think, Code in Claude</a>։</li>
<li><strong>Օրինակներ և թվեր.</strong> Վերցված են այդ ուղեցույցներից, Production Hardening white paper-ից (Natter) և <em>One Spec, Every Agent</em> white paper-ից (Claude Code սեսիա)։ 24-ընդդեմ-48 ժամվա վերադարձի օրինակը think4ever.com-ի How it works էջից է։</li>
<li><strong>Persona-ներ, արդյունքներ և հաղորդագրություններ.</strong> Գալիս են նախագծի Value and Differentiation սևագրից։ Persona-ների ռեժիմները և փուլերի քարտեզը այս ուղեցույցի համար գրված առաջարկություններ են, ոչ թե ապրանքի ավտոմատացված վարք։</li>
<li><strong>Սքրինշոթներ.</strong> Տեխնիկական դիագրամի և պահանջների փաստաթղթերի սքրինշոթները վերցված են օգտատիրոջ ձեռնարկից և ցույց են տալիս ավելի վաղ Dev-mode ինտերֆեյսը։</li>
</ul>
</section>

</div>
