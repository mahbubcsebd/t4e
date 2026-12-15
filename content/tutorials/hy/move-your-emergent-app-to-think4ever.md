---
unlisted: true
title: "Ինչպես. տեղափոխել Ձեր Emergent հավելվածը Think4Ever և ստեղծել Production Hardening հաշվետվություն"
seoTitle: "Emergent հավելվածի տեղափոխում Think4Ever. Production Hardening"
date: '2026-12-09'
description: "Բերեք Emergent-ով կառուցված հավելվածը Think4Ever։ Միացրեք Ձեր սեփական MongoDB տվյալների բազան, հրապարակեք HTTPS-ով, ապա գործարկեք Production Hardening վերանայում՝ նախքան իրական օգտատերերի գալը։"
author: 'Sunil'
category: "Միգրացիա"
readTime: "11 րոպե ընթերցանություն"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ակնարկ</h2>

<p class="mt-4">Այժմ կարող եք Emergent-ով կառուցված հավելվածը տեղափոխել Think4Ever։ Դա վեբ հավելված է՝ սեփական սերվերով և MongoDB տվյալների բազայով։ <strong>Դուք բերում եք կոդը, տալիս եք սեփական տվյալների բազայի հասցեն և սեղմում Publish։</strong> Մոտ մեկ րոպե անց հավելվածը առցանց է իր սեփական հասցեով՝ էջերը և սերվերը միասին, և դրանից հետո Դուք այն փոխում եք այստեղ։</p>

<p class="mt-4">Այս ուղեցույցը հետևում է մեկ օրինակի՝ թիմի առաջադրանքների տախտակին։</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Ինչ Ձեզ պետք է.</strong> Ձեր հավելվածի կոդը GitHub repository-ում (Emergent-ը այն պահում է այնտեղ) և Ձեր սեփական MongoDB տվյալների բազան։ MongoDB Atlas-ի անվճարը բավարար է։</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ինչ է Think4Ever-ը անում ինքնուրույն</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ճանաչում է, որ հավելվածը ստեղծվել է Emergent-ով՝ իր վեբ մասով և սերվերային մասով։</li>
<li>Գտնում է, թե որ փաթեթներն է իրականում օգտագործում սերվերային մասը, և տեղադրում դրանք։</li>
<li>Աշխատեցնում է սերվերային մասը նույն հասցեով, ինչ էջերը՝ ինչպես որ աշխատում էր Emergent-ում։</li>
<li>Ընտրում է տվյալների բազայի անունը և ստեղծում գաղտնիքը, որով հավելվածը ստորագրում է իր մուտքը։</li>
<li>Ստուգում է Ձեր տվյալների բազայի հասցեն՝ նախքան որևէ բան կառուցելը։</li>
<li>Կառուցում է հավելվածը, տալիս HTTPS հասցե և դնում առցանց։</li>
<li>Հարցնում է հրապարակված հավելվածին՝ գործարկվե՞լ է նրա սերվերային մասը և պատասխանո՞ւմ է տվյալների բազան, և տեղեկացնում է Ձեզ։</li>
</ul>

<p class="mt-4">Սկսելուց առաջ գրանցվեք Think4Ever-ում <a href="/hy/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>-ում։</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ինչը տեղափոխվում է և ինչը մնում</h2>

<p class="mt-4">Ձեր հավելվածի որոշ մասեր տեղափոխվում են կոդի հետ։ Մյուսները մնում են Emergent-ում, և Դուք դրանք փոխարինում եք սեփականով։</p>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Հավելվածի կոդը՝ վեբ մասը և սերվերային մասը</td>
<td class="py-3 px-4 text-gray-800">Ձեր Think4Ever նախագծում։ Այսուհետ Դուք փոխում եք այն այստեղ։</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Տվյալների բազան</td>
<td class="py-3 px-4 text-gray-800">Ձեր սեփական MongoDB տվյալների բազա։ Հավելվածն այնտեղ ինքնուրույն կարգավորում է այն, ինչ պետք է։</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent-ում գտնվող գրառումները և վերբեռնված ֆայլերը</td>
<td class="py-3 px-4 text-gray-800">Դրանք մնում են այնտեղ՝ Emergent-ը թույլ չի տալիս իր տվյալների բազային հասնել դրսից։ Նոր տվյալների բազան սկսվում է դատարկ։</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent-ի AI բանալին</td>
<td class="py-3 px-4 text-gray-800">Այն աշխատում է միայն Emergent-ի ներսում։ Դուք մուտքագրում եք Ձեր հավելվածի օգտագործած AI ծառայության սեփական բանալին. պատուհանը ասում է, թե որը։</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Մուտք Emergent-ի սեփական էջով</td>
<td class="py-3 px-4 text-gray-800">Այդ էջը պատկանում է Emergent-ին և չի տեղափոխվում։ Խնդրեք այստեղի agent-ին ավելացնել Ձեր սեփական մուտքը։</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 1. Հանեք կոդը Emergent-ից</h2>

<p class="mt-4">Emergent-ը հանձնում է ամբողջ նախագիծը GitHub-ի միջոցով։ Դա անում եք մեկ անգամ։</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Emergent-ում բացեք Ձեր նախագիծը։ Սեղմեք հաղորդագրության դաշտի ներքևի ձախ մասում գտնվող <strong>+</strong> կոճակը և ընտրեք <strong>Save to GitHub</strong>։</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="The + menu in Emergent with Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Թույլատրեք Emergent-ին օգտագործել Ձեր GitHub հաշիվը, ընտրեք կամ ստեղծեք repository և սեղմեք <strong>Save</strong>։</li>
</ol>

<p class="mt-4">Repository-ն այժմ Ձեր GitHub հաշվում է։ Դրա հասցեն Ձեզ պետք է քայլ 3-ում։ Եթե նախընտրում եք ֆայլ, բացեք repository-ն GitHub-ում և ընտրեք <strong>Code</strong>, ապա <strong>Download ZIP</strong>։</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong>-ը Emergent-ի վճարովի պլանների մաս է։ Անվճար պլանում Emergent-ը ցույց է տալիս ֆայլերը, բայց չի հանձնում դրանք։</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 2. Ստացեք տվյալների բազա</h2>

<p class="mt-4">Emergent-ի ներսում Ձեր հավելվածի տվյալների բազան պահում է Emergent-ը։ Այստեղ հավելվածն օգտագործում է MongoDB տվյալների բազա, որը Ձերն է։ Եթե արդեն ունեք մեկը, վերցրեք դրա միացման տողը և անցեք քայլ 3-ին։ Եթե ոչ, անվճարը ստեղծվում է մի քանի րոպեում՝</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a>-ում ստեղծեք հաշիվ և կլաստեր և ընտրեք <strong>Free</strong>։ MongoDB Atlas-ը Ձեզ համար ստեղծում է տվյալների բազայի օգտատեր և ցույց է տալիս նրա գաղտնաբառը մեկ անգամ. պահեք այն։</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Բացեք <strong>Network Access</strong>, սեղմեք <strong>Add IP Address</strong>, մուտքագրեք <code>0.0.0.0/0</code> և սեղմեք <strong>Confirm</strong>։ Ձեր հավելվածը աշխատում է հոսթի վրա, որը ֆիքսված հասցեներ չունի, ուստի տվյալների բազան պետք է ընդունի միացումներ ամենուրեք. այն պաշտպանում են օգտանունը և գաղտնաբառը։</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Add IP Access List Entry in MongoDB Atlas with 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Բացեք Ձեր կլաստերը, սեղմեք <strong>Connect</strong>, ընտրեք <strong>Drivers</strong> և պատճենեք միացման տողը։ Տվյալների բազայի օգտատիրոջ գաղտնաբառը դրեք <code>&lt;db_password&gt;</code>-ի տեղում։</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Connecting to the cluster with the Drivers connection string" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 3. Բերեք կոդը Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever-ում սեղմեք <strong>Create New Project</strong>։ Առաջին էկրանին ընտրեք <strong>Analyze existing code</strong>։</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Choose Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Ընտրեք՝ որտեղից է կոդը՝ <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> մասնավորի համար, կամ <strong>Upload a ZIP</strong>։</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Choose where the code comes from" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Տեղադրեք repository-ի հասցեն կամ ընտրեք ZIP-ը և սեղմեք <strong>Import</strong>։ Ներմուծումը տևում է մի քանի վայրկյան։</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Upload your project as a ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 4. Հրապարակեք</h2>

<p class="mt-4">Երբ կոդը ներմուծված է, <strong>Publish App</strong> պատուհանը բացվում է ինքնուրույն։ Առաջին տողը ասում է, թե ինչ է գտել՝ React հավելված՝ Python սերվերով, ստեղծված Emergent-ով, MongoDB-ով։ Դրա տակ պատուհանը ասում է, թե ինչը չի գալիս հետը։ Այն խնդրում է մեկ բան։</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="The Publish App window before the connection string is entered" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Ընտրեք հասցեն։ Անունն արդեն լրացված է. փոխեք, եթե ուզում եք։ Դաշտի տակի տողը անմիջապես ասում է՝ հասցեն ազատ է, թե ոչ։</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Տեղադրեք քայլ 2-ի միացման տողը <strong>MongoDB connection string</strong> դաշտում։ Այն գնում է անմիջապես այն վայրը, որտեղ աշխատում է Ձեր հավելվածը. Think4Ever-ը այն չի պահում։</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Սեղմեք <strong>Publish</strong>։</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="The Publish App window with the connection string entered" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Միացման տողը ստուգվում է՝ նախքան որևէ բան կառուցելը։ Եթե գաղտնաբառի տեղապահը դեռ դրա մեջ է կամ դա այն հասցեն է, որ Emergent-ը օգտագործում էր իր սեփական մեքենայի ներսում, պատուհանը անմիջապես ասում է դա, և ոչինչ չի հրապարակվում։</p>

<p class="mt-4">Պատուհանը ցույց է տալիս յուրաքանչյուր քայլ։ Դա տևում է մոտ մեկ րոպե։ Կարող եք փակել պատուհանը. հրապարակումը շարունակվում է։</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Publishing progress: preparing, reading, sending, building, online" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 5. Ձեր հավելվածը առցանց է</h2>

<p class="mt-4">Պատուհանը ցույց է տալիս հասցեն։ Դրա տակ Think4Ever-ը ասում է, թե ինչ է գտել հրապարակված հավելվածին հարցնելիս՝ սերվերային մասը պատասխանում է, և նրա տվյալների բազան նույնպես։</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="The app is online and its server and database answer" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Եթե տվյալների բազան չի պատասխանում, նույն վայրը ասում է՝ ինչու և ինչ փոխել՝ ամենից հաճախ քայլ 2-ի կանոնը <strong>Network Access</strong>-ի տակ կամ գաղտնաբառը միացման տողում։</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="The task board at its new address" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Հավելվածը իր նոր հասցեով։</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 6. Փոխեք հավելվածը</h2>

<p class="mt-4">Սեղմեք <strong>Dev Mode</strong> կոճակը։ Հավելվածի ֆայլերը աջ կողմում են, developer agent-ի հետ չատը՝ ձախ կողմում, իսկ էջի վերևը ցույց է տալիս, թե որտեղ է հավելվածը առցանց։</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode with the chat of the developer agent and the files of the app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Խնդրեք փոփոխություն Ձեր սեփական բառերով, ինչպես անում էիք Emergent-ում։ Ասեք փոփոխությունը և որ ուզում եք այն առցանց՝ մեկ հաղորդագրությամբ՝</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a priority to tasks: Low, Normal or High. Choose it when adding a task (Normal by default), save it with the task and show it next to the owner in the list. Then update the live app.</p>
</blockquote>

<p class="mt-4">Agent-ը նախ ցույց է տալիս, թե ինչ է անելու։ <strong>Ոչինչ չի փոխվում, մինչև չսեղմեք Confirm &amp; Apply։</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="The plan of the agent, with Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ապա այն փոխում է կոդը և թարմացնում կենդանի հավելվածը։ Այս փոփոխությունը շոշափեց հավելվածի երկու մասերը՝ սերվերային մասն այժմ պահում է առաջնահերթությունը յուրաքանչյուր առաջադրանքի հետ, իսկ վեբ մասը խնդրում և ցույց է տալիս այն։ Այս օրինակում դա տևեց մոտ երկու րոպե։</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="The agent reports the changes to the server part and the web part" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="The task board with the new priority field" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Հավելվածը իր հասցեով՝ փոփոխությամբ։</figcaption>
</figure>

<p class="mt-4">Եթե փոփոխություն եք խնդրում՝ առանց խնդրելու այն դնել առցանց, agent-ը փոխում է միայն կոդը։ Դրեք այն առցանց ավելի ուշ <strong>Update the app</strong>-ով։</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 7. Թեստավորեք հավելվածը</h2>

<p class="mt-4">Հարցրեք նույն չատում՝</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: add a task with the title "Call the supplier", owner "Anna", any due date and priority High. Check that it appears in the list with its priority, then mark it done and check that it is counted under Done.</p>
</blockquote>

<p class="mt-4">Tester agent-ը բացում է Ձեր հրապարակած հավելվածը իր սեփական զննիչում, սեղմում է դրանում այնպես, ինչպես կանի մարդը, և հաղորդում է, թե ինչ է աշխատում և ինչ՝ ոչ։ Գտած խնդիրը պահվում է որպես issue, որը կարող եք հանձնել developer agent-ին։</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="The tester agent clicks through the live app and reports the result" class="w-full h-auto" />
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
<td class="py-3 px-4 text-gray-800">Նորից տեղադրեք միացման տողը և սեղմեք <strong>Publish</strong>։ Հասցեն և տվյալների բազայի անունը հիշվում են, ուստի Ձեր գրառումները այնտեղ են</td>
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
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="The Take the app offline? confirmation" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Հավելվածը նորից սկսելու համար տեղադրեք միացման տողը և սեղմեք <strong>Publish</strong>։ Think4Ever-ը միացման տողը չի պահում, ուստի նորից հարցնում է այն. հասցեն հիշվում է։</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App after the app was taken offline" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 9. Ինչը այստեղ այլ կերպ է աշխատում</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ձեր հավելվածի սերվերային մասը աշխատում է, մինչ պատասխանում է հարցման։ Աշխատանքը, որ այն կատարում էր իր սեփական ժամաչափով, կամ կենդանի միացումը, որ պահում էր բաց, այստեղ չի աշխատում. պատուհանը դա ասում է՝ նախքան հրապարակելը, երբ Ձեր հավելվածն ունի այդպիսին։</li>
<li>Ֆայլերը, որ Ձեր հավելվածը պահում է իր սերվերի սկավառակի վրա, այստեղ ժամանակավոր են։ Վերբեռնումները, որոնք պետք է մնան, պահանջում են պահոցի ծառայություն. agent-ը կարող է ավելացնել մեկը։</li>
<li>Բանալին, որ սերվերային մասը կարդում է գործարկվելիս, պատուհանում ցուցադրվում է որպես առանձին դաշտ։ Մուտքագրեք այն՝ նախքան հրապարակելը. առանց դրա սերվերային մասը կարող է չգործարկվել, և այդ դեպքում պատուհանը անվանում է բանալին։</li>
</ul>

<p class="mt-4">Սերվերային մասը, որ կրում է շատ ծանր գրադարաններ (մեքենայական ուսուցում, զննիչ), կարող է չափազանց մեծ լինել այստեղ աշխատելու համար։ Պատուհանը ասում է դա՝ չափի հետ միասին։</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Քայլ 10. Ամրացրեք Ձեր հավելվածը production-ի համար</h2>

<p class="mt-4">Ձեր հավելվածը առցանց է, և Դուք այն թեստավորել եք։ Նախքան հասցեն իրական օգտատերերին տալը, ստուգեք՝ կոդը պատրա՞ստ է նրանց համար։ Emergent-ը Ձեզ արագ տվեց աշխատող հավելված. Production Hardening-ը ասում է, թե ինչ կպահանջվի այն անվտանգ և հուսալի աշխատեցնելու համար։</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Ինչ է անում Production Hardening-ը</h3>

<p class="mt-4">Այն վերանայում է Ձեր կոդը production-ի պատրաստության ստուգաթերթի դեմ, որն ընդգրկում է ինը սյուն՝ Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; և Privacy &amp; Compliance։ Ստանում եք երեք բան՝</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Production Readiness Score և գնահատական,</li>
<li>դատավճիռ յուրաքանչյուր ստուգման համար՝ այն ապացույցով, որ գտել է Ձեր կոդում,</li>
<li>ուղղման հարցումներ, որոնք կարող եք հանձնել Think4Ever-ի developer agent-ին կամ Ձեր սեփական կոդավորման agent-ին։</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="The Production Hardening report: readiness score, detected technology and the first checks of the Security pillar" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Կարդացեք ավելին հաշվետվության, դրա սյուների և ստուգումների մասին <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening փաստաթղթերում</a>։</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Սկսեք վերանայում</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever-ի ներածության էկրանին ընտրեք <strong>Production Hardening</strong>։</li>
<li>Ներմուծեք նույն կոդը, որ տեղափոխել էիք ավելի վաղ՝ տեղադրեք հանրային GitHub URL-ը (կարող եք ընտրել ճյուղ) կամ վերբեռնեք ZIP։ Եթե Emergent-ի Ձեզ համար ստեղծած repository-ն մասնավոր է, ներբեռնեք այն որպես ZIP GitHub-ից (<strong>Code → Download ZIP</strong>) և վերբեռնեք այն։ Մասնավոր repository-ները պետք է ներմուծվեն որպես ZIP։</li>
<li>Think4Ever-ը հայտնաբերում է տեխնոլոգիական ստեկը (այս հավելվածի համար՝ React վեբ մաս՝ Python սերվերով և MongoDB-ով) և վերլուծում է կոդը՝ քարտեզագրելու դրա բիզնես հոսքերը, դերերն ու թույլտվությունները և տվյալների օբյեկտները։ Վերանայումը սկսվում է, երբ այս քարտեզը պատրաստ է։</li>
<li>Մեկ վերանայող agent յուրաքանչյուր սյան համար անցնում է իր ստուգումներով, և կարող եք դիտել առաջընթացը սյուն առ սյուն։ Կարող եք փակել պատուհանը. վերանայումը շարունակվում է։</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ինչ են դիտում վերանայողները</h3>

<p class="mt-4">Յուրաքանչյուր վերանայող ստանում է concept-ի ամփոփումը, տեխնոլոգիական պրոֆիլը, աշխատանքային տարածքի ֆայլերի ծառը և հիմնական ֆայլերը, օրինակ՝ կախվածությունների manifest-ները, Dockerfile-ը, CI կոնֆիգուրացիան, README-ն և մուտքի կետերը։ Այն կարող է խնդրել ավելի շատ ֆայլեր՝ մինչև երեք փուլ ութական ֆայլով։ <code>.env</code> ֆայլերի արժեքները փոխարինվում են միայն փոփոխականների անուններով, 400 KB-ից մեծ ֆայլերը երբեք չեն կարդացվում, և ամբողջ repository-ն երբեք չի ուղարկվում մոդելին։</p>

<p class="mt-4">Վերանայումը աշխատում է միայն Ձեր Think4Ever աշխատանքային տարածքում գտնվող կոդի պատճենի վրա։ Այն երբեք չի միանում Ձեր համակարգչին կամ սկզբնական repository-ին։ Գործարկման ամփոփումը և յուրաքանչյուր դատավճիռ՝ իր ապացույցով և առաջարկությամբ, պահվում են Ձեր նախագծի հետ։</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Ձեր գաղտնիքները մնում են վերանայումից դուրս։</strong> Ձեր MongoDB միացման տողը երբեք չի պահվում Think4Ever-ի կողմից, և <code>.env</code> ֆայլերի ցանկացած բանալի կրճատվում է մինչև իր անունը՝ նախքան որևէ բան մոդելին ուղարկելը։</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Կարդացեք հաշվետվությունը</h3>

<p class="mt-4">Յուրաքանչյուր ստուգում ավարտվում է չորս կարգավիճակներից մեկով՝</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Կարգավիճակ</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Ինչ է նշանակում</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Վերանայողը գտել է ապացույց, որ ստուգումը բավարարված է։</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Մասամբ բավարարված։ Կրում է լրջություն, որը ասում է, թե որքան շուտ զբաղվել դրանով։</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Չբավարարված։ Կրում է լրջություն (ստուգման լռելյայն արժեք, որը վերանայողը կարող է ճշգրտել կոնկրետ գտածոյի համար)։</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Ստուգումը չի կարող կիրառվել հայտնաբերված ստեկի վրա, ուստի բաց է թողնվում՝ նախքան որևէ վերանայողի գործարկումը։ Ստուգումը, որ ավարտվում է առանց դատավճռի, գրանցվում է որպես սխալ և նույնպես թվարկվում է այստեղ։</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Յուրաքանչյուր արդյունք բացատրում է հիմնավորումը և նշում ճշգրիտ ֆայլերն ու տողերի միջակայքերը, որոնց վրա հիմնված է, ուստի կարող եք բացել կոդը և ինքներդ տեսնել խնդիրը։ Օգտագործեք ստուգաթերթի վերևի ֆիլտրերը՝ միայն failed, warning, passed կամ not-applicable ստուգումները ցույց տալու համար։ Սկսեք <strong>Failed</strong>-ից։</p>

<p class="mt-4">Հաշվետվության վերնագիրը ամփոփում է գործարկումը՝ միավորը և գնահատականը, քանակները ըստ կարգավիճակի, ամենահրատապ խնդիրների պարզ լեզվով ամփոփումը, երբ է սկսվել գործարկումը և որքան է տևել, հայտնաբերված ստեկը, սկանավորված ֆայլերի քանակը և օգտագործված մոդելը ու մոդելի կանչերի քանակը։</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ինչպես է հաշվարկվում միավորը</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Score = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Արդյունքը կլորացվում է մինչև ամբողջ թիվ։ Not-applicable ստուգումները և առանց դատավճռի ստուգումները բացառվում են, ուստի փոքր հավելվածը չի տուգանվում այն ֆունկցիաների համար, որ չունի։ Լրջությունը չի փոխում միավորը. այն միայն որոշում է, թե ինչ հերթականությամբ ուղղել։ Օրինակ՝ 25 passed, 6 warning և 4 failed տալիս է 100 × (25 + 3) ÷ 35 = 80։</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Ուղղեք գտածոները</h3>

<p class="mt-4">Կարող եք ուղղել ամեն ինչ միանգամից կամ մեկ գտածո միանգամից՝</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong>-ը հանձնում է բոլոր ձախողված ստուգումները, գումարած կրիտիկական և բարձր լրջության նախազգուշացումները՝ միանգամից մինչև 12։</li>
<li><strong>Fix this check</strong>-ը, ցանկացած արդյունքի կողքին, հանձնում է միայն այդ մեկ գտածոն։</li>
</ul>

<p class="mt-4">Ամեն դեպքում հետո ընտրում եք, թե ով է կատարում ուղղումը։</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Տարբերակ 1. Think4Ever-ի developer agent-ը</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Agent-ը կարդում է որպես ապացույց նշված ֆայլերը։</li>
<li>Նախքան որևէ բան փոխելը, այն ցույց է տալիս պլան՝ յուրաքանչյուր ֆայլ, որ կստեղծի, կթարմացնի կամ կջնջի, ինչ է անում յուրաքանչյուր փոփոխություն և որ ստուգումներին է այն անդրադառնում։</li>
<li>Սեղմեք <strong>Confirm &amp; Apply</strong>՝ շարունակելու համար, կամ <strong>Reject</strong>՝ պլանը մերժելու համար։ Ոչինչ չի փոխվում, մինչև չհաստատեք։</li>
</ol>

<p class="mt-4">Այս տարբերակը օգտագործում է հարթակի կրեդիտներ։ Agent-ը գրում է ուղղակիորեն Ձեր Think4Ever աշխատանքային տարածքի ֆայլերում և հետո գործարկում է նախագծի առկա թեստերը կամ lint-ը, եթե կան։ Այն pull request չի բացում և կոմիտ չի անում Ձեզ համար. կոմիտ և push արեք Version Control պատուհանից (GitHub, GitLab կամ Bitbucket)։ Ապա սեղմեք <strong>Update the app</strong>-ը <strong>Publish App</strong> պատուհանում (կամ խնդրեք agent-ին փոփոխությունը դնել առցանց)՝ որպեսզի ուղղումները հասնեն Ձեր կենդանի հասցեին։</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Տարբերակ 2. Ձեր սեփական կոդավորման agent-ը (MCP)</h3>

<p class="mt-4">Պատճենեք ուղղման հարցումը Claude Code-ի, Cursor-ի կամ Codex-ի մեջ։ Այն պարունակում է գտածոները, ապացույցները, առաջարկվող ուղղումները և thinkMCP կանչերը, որոնք Ձեր գործիքը կարող է օգտագործել՝ ամբողջական արդյունքներն ու գնահատման կանոնները բերելու համար։ Ձեր գործիքը խմբագրում է կոդի Ձեր տեղական պատճենը իր սեփական բաժանորդագրությամբ, ուստի Think4Ever կրեդիտներ չեն օգտագործվում։</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Կարևոր.</strong> վերանայումը միշտ աուդիտ է անում Ձեր Think4Ever աշխատանքային տարածքում գտնվող կոդի պատճենը։ Եթե ուղղում եք տեղայնորեն, նորից ներմուծեք կոդը կամ գրեք այն հետ ֆայլերի API-ով՝ նախքան վերանայումը նորից գործարկելը։ Հակառակ դեպքում հաջորդ գործարկումը կգնահատի հին կոդը։</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Ստուգեք և պահեք ամրացված</h3>

<p class="mt-4">Առանձին ստուգման քայլ չկա. հաջորդ վերանայումը ստուգումն է։ Սեղմեք <strong>Run again</strong> ուղղումների յուրաքանչյուր փուլից հետո և յուրաքանչյուր թողարկումից առաջ։ Սա բացահայտում է հետընթացները, օրինակ՝ կոդ վերադարձած գաղտնիք կամ հեռացված թույլտվության ստուգում։ Նախորդ գործարկումները մնում են վերանայման պատմության մեջ, որպեսզի կարողանաք համեմատել միավորները ժամանակի ընթացքում, և <strong>PDF</strong>-ը արտահանում է ցանկացած հաշվետվություն՝ Ձեր թիմի կամ հաճախորդի հետ կիսվելու համար։</p>

<p class="mt-4">Production Hardening-ը կարդում է կոդը, բայց չի կառուցում, չի գործարկում և չի թեստավորում հավելվածը։ Երկու բան լրացնում են այն՝</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Tester agent-ը (տես Test the app) փորձարկում է կենդանի հավելվածը՝ ուղղումները հրապարակելուց հետո։</li>
<li>Penetration թեստը խոշոր թողարկումից առաջ, քանի որ pen test-ը հարձակվում է աշխատող հավելվածի վրա, ինչը ստատիկ վերանայումը չի կարող անել։</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ինչին ուշադիր նայել Emergent հավելվածում</h3>

<p class="mt-4">Այս տեղափոխման որոշ մասեր հատուկ ուշադրության արժանի են, երբ կարդում եք հաշվետվությունը՝</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Տվյալների բազան։</strong> Ձեր MongoDB ցանցային կանոնը բաց է <code>0.0.0.0/0</code>-ի համար, ուստի այն պաշտպանում են տվյալների բազայի օգտանունն ու գաղտնաբառը։ Միացման տողի կամ հավատարմագրերի մշակման վերաբերյալ ցանկացած գտածո դիտարկեք հրատապ։</li>
<li><strong>Մուտքը։</strong> Emergent-ի մուտքի էջը չի տեղափոխվել Ձեր հավելվածի հետ։ Եթե խնդրել եք developer agent-ին ավելացնել Ձերը, Security գտածոները ցույց կտան՝ երթուղիներն ու տվյալները իրոք պաշտպանված են դրանով, թե ոչ։</li>
<li><strong>Վերբեռնումները և ֆոնային աշխատանքը։</strong> Սերվերի սկավառակին պահվող ֆայլերը ժամանակավոր են, և ժամաչափով աշխատանքները չեն աշխատում (Քայլ 9)։ Հուսալիության և Տվյալների գտածոները այս ոլորտներում սովորաբար նշանակում են պահոցի ծառայության ավելացում կամ աշխատանքի տեղափոխում։</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Լավ է իմանալ</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Այն չի փոխարինում Ձեր հարթակի սեփական անվտանգության սկանավորմանը։ Շարունակեք օգտագործել այն. Production Hardening-ը ավելացնում է մյուս ութ սյուները և աշխատում է ցանկացած աղբյուրից կոդի վրա։</li>
<li>Հաշվետվությունը SOC 2 սերտիֆիկացիա չէ։ Դա ապացույց է այն մասին, թե ինչ է ստուգվել և ինչ է գտնվել։ SOC 2-ը անկախ աուդիտորի վկայություն է։ SEC-03, SEC-09, PRIV-01 և PRIV-02 ստուգումները ընդգրկում են վերահսկողություններ, որոնք SOC 2 և GDPR վերանայումները ուսումնասիրում են։</li>
<li>Ավտոմատացրեք։ Սկսեք գործարկում <code>POST /v1/projects/{id}/hardening/run</code>-ով՝ օգտագործելով access token՝ <code>agents:submit</code> scope-ով (վերանայում կարդալու համար պետք է <code>projects:read</code>)։ Token-ները կարող են սահմանափակվել կոնկրետ նախագծերով։ <code>get_hardening_checklist</code>-ը <code>include_instructions</code>-ով վերադարձնում է ստուգաթերթը և գնահատման կանոնները API-ով կամ MCP-ով։</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Խորհուրդներ և հաճախ տրվող հարցեր</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Կարո՞ղ եմ տեղափոխել իմ Emergent հավելվածը անվճար պլանում։</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergent-ի <strong>Save to GitHub</strong>-ը նրա վճարովի պլանների մաս է։ Անվճար պլանում Emergent-ը ցույց է տալիս ֆայլերը, բայց չի հանձնում դրանք, ուստի կոդը GitHub-ի միջոցով հանել չեք կարող։</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Գրառումները և վերբեռնված ֆայլերը կգա՞ն հետը։</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ոչ։ Emergent-ը թույլ չի տալիս իր տվյալների բազային հասնել դրսից, ուստի գրառումները և վերբեռնված ֆայլերը մնում են այնտեղ։ Նոր MongoDB տվյալների բազան սկսվում է դատարկ, և հավելվածն ինքնուրույն կարգավորում է դրանում այն, ինչ պետք է։</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ինչու է տվյալների բազան ընդունում միացումներ 0.0.0.0/0-ից։</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ձեր հավելվածը աշխատում է հոսթի վրա, որը ֆիքսված հասցեներ չունի, ուստի տվյալների բազան պետք է ընդունի միացումներ ամենուրեք։ Այն պաշտպանում են տվյալների բազայի օգտանունը և գաղտնաբառը։</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever-ը պահո՞ւմ է իմ միացման տողը։</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ոչ։ Այն գնում է անմիջապես այն վայրը, որտեղ աշխատում է Ձեր հավելվածը։ Ահա թե ինչու Think4Ever-ը նորից հարցնում է այն, երբ կանգառից հետո սկսում եք հավելվածը։</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Իմ մուտքը գալիս էր Emergent-ից։ Ինչ անել հիմա։</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergent-ի մուտքի էջը պատկանում է Emergent-ին և չի տեղափոխվում։ Խնդրեք Think4Ever-ի developer agent-ին ավելացնել Ձեր սեփական մուտքը։</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Պատրա՞ստ եք բերել Ձեր հավելվածը։</strong> Սկսեք անվճար <a href="/hy/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>-ում, ընտրեք <strong>Analyze existing code</strong> և բերեք Ձեր Emergent նախագիծը։</p>
</section>
