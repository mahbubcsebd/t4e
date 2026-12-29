---
title: "Ինչպես. տեղափոխել Ձեր Anything հավելվածը Think4Ever"
seoTitle: "Anything-ը փակվում է. ինչպես տեղափոխել հավելվածը Think4Ever"
date: '2026-12-10'
description: "Anything-ը (նախկինում Create) փակվում է։ Բերեք Ձեր Anything հավելվածը Think4Ever. արտահանեք, միացրեք Ձեր սեփական Neon Postgres տվյալների բազան, հրապարակեք HTTPS-ով և շարունակեք փոխել ու թեստավորել այստեղ։"
seoDescription: "Anything-ը (նախկինում Create) փակվում է։ Արտահանեք հավելվածը, միացրեք Ձեր Neon Postgres բազան, հրապարակեք HTTPS-ով և շարունակեք Think4Ever-ում։"
author: 'Sunil'
category: "Միգրացիա"
readTime: "10 րոպե ընթերցանություն"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ակնարկ</h2>

<p class="mt-4">Այժմ կարող եք Anything-ով (anything.com) կառուցված հավելվածը տեղափոխել Think4Ever։ Դա վեբ հավելված է՝ էջերով, սեփական ֆունկցիաներով և Postgres տվյալների բազայով։ <strong>Դուք բերում եք հավելվածի արտահանումը, տալիս եք սեփական տվյալների բազայի հասցեն և սեղմում Publish։</strong> Մոտ մեկ րոպե անց հավելվածը առցանց է իր սեփական հասցեով՝ իր էջերով, ֆունկցիաներով և գրառումներով, և դրանից հետո Դուք այն փոխում եք այստեղ։</p>
<p class="mt-4">Այս ուղեցույցը հետևում է մեկ օրինակի՝ համայնքային հիմնադրամի կայքին՝ նախագծերով, նվիրատվություններով և կամավորներով։</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Ինչ Ձեզ պետք է.</strong> Ձեր հավելվածի արտահանումը Anything-ից (մեկ ZIP ֆայլ) և Ձեր սեփական Postgres տվյալների բազան Neon-ում։ Անվճարը բավարար է։ Anything-ը անջատում է իր հոսթինգը 2027 թ. հունվարի 4-ին և հեռացնում է չարտահանվածը 2027 թ. մարտի 4-ին։</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ինչ է Think4Ever-ը անում ինքնուրույն</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ճանաչում է, որ հավելվածը ստեղծվել է Anything-ով, անկախ այն բանից, թե արտահանումը ուր է դրել ֆայլերը։</li>
<li>Կառուցում է հավելվածի էջերն ու ֆունկցիաները և աշխատեցնում դրանք միասին մեկ հասցեով՝ ինչպես որ աշխատում էին Anything-ում։</li>
<li>Ստուգում է Ձեր տվյալների բազայի հասցեն՝ նախքան որևէ բան կառուցելը։</li>
<li>Հավելվածի գրառումները դնում է Ձեր տվյալների բազայի մեջ՝ Anything-ի տվյալների բազայի արտահանումից։</li>
<li>Ստեղծում է մուտքի աղյուսակները, երբ հավելվածն ունի հաշիվներ, և գաղտնիքը, որով ստորագրվում է մուտքը։</li>
<li>Հավելվածին տալիս է HTTPS հասցե և դնում առցանց։</li>
<li>Հարցնում է հրապարակված հավելվածին՝ գործարկվե՞լ է և պատասխանո՞ւմ է արդյոք նրա տվյալների բազան, և տեղեկացնում է Ձեզ։</li>
<li>Գործարկում է տվյալների բազայի փոփոխությունները, որոնք agent-ը գրում է հետագայում՝ յուրաքանչյուր անգամ, երբ թարմացնում եք հավելվածը։</li>
</ul>
<p class="mt-4">Սկսելուց առաջ գրանցվեք Think4Ever-ում <a href="/hy/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>-ում։</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ինչը տեղափոխվում է և ինչը մնում</h2>

<p class="mt-4">Ձեր հավելվածի որոշ մասեր տեղափոխվում են կոդի հետ։ Մյուսները մնում են Anything-ում, և Դուք դրանք փոխարինում եք սեփականով։</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Հավելվածի մասը</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Տեղափոխումից հետո</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Հավելվածի կոդը, էջերն ու ֆունկցիաները</td>
<td class="py-3 px-4 text-gray-800">Ձեր Think4Ever նախագծում։ Այսուհետ Դուք փոխում եք այն այստեղ։</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Տվյալների բազան</td>
<td class="py-3 px-4 text-gray-800">Ձեր սեփական Postgres տվյալների բազա Neon-ում։ Anything-ը օգտագործում էր նույն տեսակը, ուստի հավելվածը աշխատում է դրա հետ այնպես, ինչպես կա։</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Գրառումները</td>
<td class="py-3 px-4 text-gray-800">Դրանք գալիս են հետը՝ արտահանման <code>production.sql</code> ֆայլը դրվում է Ձեր տվյալների բազայի մեջ առաջին հրապարակման ժամանակ։</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ձեր օգտատերերի հաշիվները</td>
<td class="py-3 px-4 text-gray-800">Դրանք նույնպես գրառումներ են և գալիս են հետը։ Մարդիկ մուտք են գործում իրենց ունեցած email-ով և գաղտնաբառով։</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Anything-ի ներկառուցված ծառայությունները (դրա AI-ը և այլ ինտեգրացիաները)</td>
<td class="py-3 px-4 text-gray-800">Դրանց պատասխանում են հենց Anything-ի սերվերները, և դրանք դադարում են, երբ Anything-ն անջատում է դրանք։ Պատուհանը նշում է այն ծառայությունները, որ օգտագործում է Ձեր հավելվածը. այստեղի agent-ը կարող է դրանք փոխարինել Ձեր սեփական ծառայությամբ։</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ձեր օգտատերերի վերբեռնած ֆայլերը</td>
<td class="py-3 px-4 text-gray-800">Նախկինում վերբեռնված ֆայլերը մնում են այնտեղ, ուր մատնանշում են դրանց հղումները։ Նոր վերբեռնումների համար պետք է սեփական պահոց. agent-ը կարող է ավելացնել մեկը։</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Վճարումները</td>
<td class="py-3 px-4 text-gray-800">Կարգավորումներում մուտքագրեք Ձեր սեփական Stripe հաշվի գաղտնի բանալին։ Stripe հաշիվը Anything-ում ազատեք միայն այն բանից հետո, երբ հավելվածն այստեղ գործում է։</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Բջջային հավելվածը</td>
<td class="py-3 px-4 text-gray-800">Publish App-ը վեբ հավելվածը դնում է առցանց։ Բջջային հավելվածը դրանով չի կառուցվում։</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 1. Հանեք Ձեր հավելվածը Anything-ից</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Մուտք գործեք <strong>anything.com/migrate</strong>, ընտրեք <strong>Export</strong> և սեղմեք <strong>Continue to export</strong>։</li>
<li>Ընտրեք Ձեր նախագիծը և սեղմեք <strong>Export selected</strong>։ Anything-ը Ձեզ էլ. փոստով ուղարկում է հղում մեկ ZIP ֆայլի՝ հավելվածի կոդով, տվյալների բազայով, ակտիվներով և գաղտնիքներով։</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Եթե ունեք միայն հավելվածի կոդը</strong> (<strong>Code → Download Project</strong>), գրառումները վերցրեք առանձին՝ բացեք տվյալների բազայի դիտարկիչը Anything-ում և սեղմեք <strong>Export database</strong>։ Ստացած ZIP-ը պարունակում է երկու ֆայլ. <code>production.sql</code>-ը այն է, որ ունի Ձեր կենդանի հավելվածի գրառումները։ Քայլ 4-ը ցույց է տալիս, թե որտեղ ավելացնել այն։</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 2. Ստացեք տվյալների բազա</h2>

<p class="mt-4">Anything-ի ներսում Ձեր հավելվածի տվյալների բազան պահում է Anything-ը։ Այստեղ հավելվածն օգտագործում է Postgres տվյալների բազա, որը Ձերն է։ Եթե արդեն ունեք մեկը Neon-ում, վերցրեք դրա միացման տողը և անցեք քայլ 3-ին։ Եթե ոչ, անվճարը ստեղծվում է երկու րոպեում՝</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a>-ում ստեղծեք հաշիվ և նախագիծ։ Ցանկացած տարածաշրջան կհամապատասխանի. լավագույնը Ձեր օգտատերերին ամենամոտն է։</li>
<li>Նախագծի էջում սեղմեք <strong>Connect</strong>, սեղմեք <strong>Show password</strong> և պատճենեք միացման տողը։ Այն այսպիսին է՝ <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>։</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Օգտագործեք նոր, դատարկ տվյալների բազա։</strong> Արտահանման գրառումները դրվում են այն տվյալների բազայի մեջ, որը դեռ չունի հավելվածի աղյուսակներ։</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 3. Բերեք արտահանումը</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever-ում սեղմեք <strong>Create New Project</strong>։ Առաջին էկրանին ընտրեք <strong>Analyze existing code</strong>։</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Think4Ever-ի մեկնարկային էկրանը Analyze existing code տարբերակով" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Ընտրեք <strong>Upload a ZIP</strong>։ Եթե կոդը պահում եք GitHub repository-ում, փոխարենը ընտրեք <strong>Public GitHub URL</strong> կամ <strong>Connect a repository</strong>։</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Upload a ZIP, Public GitHub URL կամ Connect a repository ընտրությունը" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Ընտրեք արտահանման ZIP-ը և սեղմեք <strong>Import</strong>։</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Նախագծի վերբեռնումը ZIP-ով՝ ընտրված արտահանման ֆայլով" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 4. Հրապարակեք</h2>

<p class="mt-4">Երբ արտահանումը ներմուծված է, <strong>Publish App</strong> պատուհանը բացվում է ինքնուրույն։ Առաջին տողը ասում է, թե ինչ է գտել՝ React հավելված՝ սեփական ֆունկցիաներով, ստեղծված Anything-ով, PostgreSQL տվյալների բազայով։ Դրա տակ պատուհանը ասում է, թե ինչն է գալիս հետը և ինչը՝ ոչ։ Այն խնդրում է մեկ բան։</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="Publish App պատուհանը մինչև միացման տողի մուտքագրումը" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Ընտրեք հասցեն։ Անունն արդեն լրացված է. փոխեք, եթե ուզում եք։ Դաշտի տակի տողը անմիջապես ասում է՝ հասցեն ազատ է, թե ոչ։</li>
<li>Տեղադրեք քայլ 2-ի միացման տողը <strong>Database connection string</strong> դաշտում։ Այն գնում է անմիջապես այն վայրը, որտեղ աշխատում է Ձեր հավելվածը. Think4Ever-ը այն չի պահում։</li>
<li>Սեղմեք <strong>Publish</strong>։</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="Publish App պատուհանը՝ լրացված հասցեով և միացման տողով" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Միացման տողը փորձարկվում է՝ նախքան որևէ բան կառուցելը։ Եթե գաղտնաբառը սխալ է, դրա մեջ դեռ մնացել է տեղապահ կամ տվյալների բազան Neon-ում չէ, պատուհանը անմիջապես ասում է դա, և ոչինչ չի հրապարակվում։</p>
<p class="mt-4">Պատուհանը ցույց է տալիս յուրաքանչյուր քայլ։ Դա տևում է մոտ մեկ րոպե։ Կարող եք փակել պատուհանը. հրապարակումը շարունակվում է։</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="Publish App պատուհանը՝ հրապարակման յուրաքանչյուր քայլով" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Եթե Ձեր ZIP-ը պարունակում է միայն կոդը</h3>

<p class="mt-4">Այդ դեպքում պատուհանը ասում է, որ գրառումները չեն եկել նախագծի հետ։ Սեղմեք <strong>Add the database export (.sql)</strong> և ընտրեք քայլ 1-ի <code>production.sql</code> ֆայլը։ Այն դրվում է Ձեր տվյալների բազայի մեջ, երբ հրապարակում եք։</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="Publish App պատուհանը խնդրում է տվյալների բազայի արտահանումը, երբ ZIP-ում միայն կոդն է" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 5. Ձեր հավելվածը առցանց է</h2>

<p class="mt-4">Պատուհանը ցույց է տալիս հասցեն։ Դրա տակ Think4Ever-ը ասում է, թե ինչ է գտել հրապարակված հավելվածին հարցնելիս՝ հավելվածը պատասխանում է, և նրա տվյալների բազան նույնպես։ Հաջորդ տողը ասում է, թե քանի աղյուսակ և գրառում է բերվել։</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="Հավելվածը առցանց է, և դրա տվյալների բազան պատասխանում է" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Եթե տվյալների բազան չի պատասխանում, նույն վայրը ասում է՝ ինչու և ինչ փոխել։</p>
<p class="mt-4">Հավելվածը իր նոր հասցեով՝ իր գրառումներով՝</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="Հրապարակված համայնքային հիմնադրամի կայքը նոր հասցեում՝ իր գրառումներով" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 6. Փոխեք հավելվածը</h2>

<p class="mt-4">Սեղմեք <strong>Dev Mode</strong> կոճակը։ Հավելվածի ֆայլերը աջ կողմում են, developer agent-ի հետ չատը՝ ձախ կողմում, իսկ էջի վերևը ցույց է տալիս, թե որտեղ է հավելվածը առցանց։</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode՝ developer agent-ի զրույցով և հավելվածի ֆայլերով" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Խնդրեք փոփոխություն Ձեր սեփական բառերով, ինչպես անում էիք Anything-ում։ Ասեք փոփոխությունը և որ ուզում եք այն առցանց՝ մեկ հաղորդագրությամբ՝</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a location to projects: a new text column "location" in the database with the default value "Riverside district". Return it from the functions that read projects, and show it on each project card of the home page, under the title, as "Location: ...". Then update the live app.</p>
</blockquote>

<p class="mt-4">Agent-ը նախ ցույց է տալիս, թե ինչ է անելու։ <strong>Ոչինչ չի փոխվում, մինչև չսեղմեք Confirm &amp; Apply։</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="Պլանավորված փոփոխությունների ցանկը՝ Confirm & Apply կոճակով" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ապա այն փոխում է կոդը և թարմացնում կենդանի հավելվածը։ Այս փոփոխությանը պետք էր նոր սյունակ տվյալների բազայում. agent-ը գրեց այն որպես փոքր SQL ֆայլ նախագծում, և Think4Ever-ը գործարկեց այդ ֆայլը Ձեր տվյալների բազայում՝ նախքան նոր տարբերակի առցանց դառնալը։ Դրա համար ոչինչ չի մուտքագրվում կամ տեղադրվում։ Այս օրինակում դա տևեց երկու րոպեից մի փոքր ավելի։</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="Developer agent-ը հայտնում է, որ փոփոխությունը պատրաստ է և գործում է" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Հավելվածը իր հասցեով՝ փոփոխությամբ՝</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="Աշխատող հավելվածը ցույց է տալիս վայրը նախագծի յուրաքանչյուր քարտում" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Եթե փոփոխություն եք խնդրում՝ առանց խնդրելու այն դնել առցանց, agent-ը փոխում է միայն կոդը։ Դրեք այն առցանց ավելի ուշ <strong>Update the app</strong>-ով։</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 7. Թեստավորեք հավելվածը</h2>

<p class="mt-4">Հարցրեք նույն չատում՝</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: open the home page and check that each of the three project cards shows "Location: Riverside district". Then open the page /admin and check that the dashboard shows the total raised and the recent donations.</p>
</blockquote>

<p class="mt-4">Tester agent-ը բացում է Ձեր հրապարակած հավելվածը իր սեփական զննիչում, սեղմում է դրանում այնպես, ինչպես կանի մարդը, և հաղորդում է, թե ինչ է աշխատում և ինչ՝ ոչ։ Գտած խնդիրը պահվում է որպես issue, որը կարող եք հանձնել developer agent-ին։</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="Tester agent-ը անցնում է աշխատող հավելվածով և հայտնում արդյունքը" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tester-ը աշխատում է առցանց հավելվածի վրա, ուստի փոփոխությունը հրապարակեք՝ նախքան դրա թեստը խնդրելը։</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 8. Սկսեք, կանգնեցրեք և թարմացրեք</h2>

<p class="mt-4">Ամեն ինչ գտնվում է մեկ պատուհանում՝ <strong>Publish App</strong>։ Dev Mode-ում այն <strong>Run</strong> ընտրացանկում է. Design Mode-ում՝ <strong>MCP &amp; Tools</strong>-ի տակ։</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Ուզում եք</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Արեք սա</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Գործարկել հավելվածը (դնել առցանց)</td>
<td class="py-3 px-4 text-gray-800">Սեղմեք <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Կոդի փոփոխությունը դնել առցանց</td>
<td class="py-3 px-4 text-gray-800">Սեղմեք <strong>Update the app</strong> կամ խնդրեք agent-ին՝ "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Կանգնեցնել հավելվածը</td>
<td class="py-3 px-4 text-gray-800">Սեղմեք <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Կանգառից հետո նորից սկսել</td>
<td class="py-3 px-4 text-gray-800">Նորից տեղադրեք միացման տողը և սեղմեք <strong>Publish</strong>։ Հասցեն հիշվում է, և Ձեր գրառումները Ձեր տվյալների բազայում են</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Վերադառնալ ֆայլերի ավելի վաղ վիճակին</td>
<td class="py-3 px-4 text-gray-800">Սեղմեք <strong>Versions</strong> և ընտրեք Ձեզ պետք եղածը</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Տեսնել, թե ինչու թարմացումը չավարտվեց</td>
<td class="py-3 px-4 text-gray-800">Պատուհանը ցույց է տալիս պատճառը։ <strong>Show the build log</strong>-ը բացում է ամբողջ լոգը</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Օգտագործել Ձեր սեփական դոմենը</td>
<td class="py-3 px-4 text-gray-800">Մուտքագրեք այն <strong>Your own domain</strong>-ի տակ և սեղմեք <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Փոխել տվյալների բազան կամ այլ ծառայության բանալին</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, ապա <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong>-ը նախ հարցնում է։ Հասցեն դադարում է պատասխանել մոտ կես րոպեում։ Ձեր նախագիծը, կոդը և Ձեր տվյալների բազայի գրառումները չեն շոշափվում։</p>
<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-15.jpg" alt="Take the app offline երկխոսության պատուհանը" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Հավելվածը նորից սկսելու համար տեղադրեք միացման տողը և սեղմեք <strong>Publish</strong>։ Think4Ever-ը միացման տողը չի պահում, ուստի նորից հարցնում է այն. հասցեն հիշվում է։</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="Publish App պատուհանը Versions կոճակով՝ նորից հրապարակելու պատրաստ" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">Կարդացեք, թե ինչպես է այն աշխատում <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening փաստաթղթերում</a>։</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Հաճախ տրվող հարցեր</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ե՞րբ է անջատվում Anything-ը։</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything-ը (նախկինում Create) անջատում է իր հոսթինգը 2027 թ. հունվարի 4-ին և հեռացնում է չարտահանվածը 2027 թ. մարտի 4-ին։ Արտահանեք Ձեր հավելվածը մինչ այդ։</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ի՞նչ է պետք իմ Anything հավելվածը տեղափոխելու համար։</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ձեր հավելվածի արտահանումը Anything-ից (մեկ ZIP ֆայլ), Ձեր սեփական Postgres տվյալների բազան Neon-ում (անվճարը բավարար է) և Think4Ever հաշիվ։</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Գրառումները գալի՞ս են հավելվածի հետ։</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Այո։ Think4Ever-ը հավելվածի գրառումները դնում է Ձեր սեփական տվյալների բազայի մեջ՝ Anything-ի տվյալների բազայի արտահանումից։ Երբ հավելվածն ունի հաշիվներ, այն նաև ստեղծում է մուտքի աղյուսակները։</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Որքա՞ն է տևում Anything հավելվածի հրապարակումը։</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Մոտ մեկ րոպե՝ Publish սեղմելուց հետո։ Think4Ever-ը նախ ստուգում է Ձեր տվյալների բազայի հասցեն, կառուցում է էջերն ու ֆունկցիաները, հավելվածին տալիս HTTPS հասցե և հարցնում հրապարակված հավելվածին՝ գործարկվե՞լ է և պատասխանո՞ւմ է նրա տվյալների բազան։</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Համեմատեք Think4Ever-ը AI հավելվածների այլ կառուցիչների հետ</a></p>
</section>
