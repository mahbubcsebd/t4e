---
title: "Ինչպես կառուցեցինք մեր աճի մետրիկաների dashboard-ը Think4Ever-ով և Cursor-ով"
seoTitle: "Մեր աճի dashboard-ը՝ ստեղծված Think4Ever-ով և Cursor-ով"
description: "Նախագծեք համակարգը Think4Ever-ում, build brief-ը հանձնեք Cursor-ին և ստուգեք արդյունքը դիզայնի դեմ։ Ահա, թե ինչպես երկու օրում կառուցեցինք մեր ներքին աճի մետրիկաների dashboard-ը։"
seoDescription: "Նախագծեք Think4Ever-ում, build brief-ը հանձնեք Cursor-ին և արդյունքը համեմատեք դիզայնի հետ։ Այսպես երկու օրում ստեղծեցինք մեր dashboard-ը։"
date: "17 նոյեմբերի, 2026 թ."
readTime: "8 րոպե ընթերցանություն"
category: "Ապրանք"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Think4Ever-ի յուրաքանչյուր ներքին գործիք սկսվում է որպես դիզայն Think4Ever-ում և ավարտվում է որպես AI կոդավորման գործակալի գրած կոդ։ Մենք նախագծում ենք համակարգը Think4Ever-ում, ապա build brief-ը հանձնում ենք այն գործակալին, որը համապատասխանում է աշխատանքին՝ Codex-ին, Claude-ին կամ, այս գրառման մեջ, Cursor-ին։</p>
<p class="mt-4">Ահա մեկ իրական օրինակ՝ dashboard-ը, որով մեր ղեկավար թիմը տեսնում է, թե ինչպես է աճում Think4Ever-ը։ Այն հետևում է նույն օրինաչափությանը, ինչ մեր <a href="/hy/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Նախագծեք Think-ում, կոդավորեք Codex-ով</a> ուսումնական նյութը, միայն կոդը գրում է Cursor-ը։</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Պատրաստի dashboard-ը՝ տվյալների բոլոր աղբյուրները մեկ տեղում։" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Պատրաստի dashboard-ը՝ տվյալների բոլոր աղբյուրները մեկ տեղում։</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Խնդիրը. մեր թվերը ապրում էին ութ տեղում</h2>
<p>Մեր աճի տվյալները սփռված էին ութ գործիքի վրա, որոնցից յուրաքանչյուրը չափում էր ձագարի տարբեր մասը՝ համընկնող թվերով և առանց դրանք կրկնօրինակներից մաքրելու հեշտ ձևի։ Ղեկավարությունը ուզում էր մեկ տեսք, թե ինչպես են ընթանում ներգրավումն ու փոխարկումը, և որտեղ է ամենամեծ շփումը՝ այն պահից, երբ մեկը տեսնում է գովազդը, մինչև այն պահը, երբ նա ստեղծում է նախագիծ։</p>
<p class="mt-4">Այդ պատճառով մենք որոշեցինք կառուցել մեկ dashboard, որը՝</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Հետևում է ամսական նոր հաշիվներին և ամբողջ ձագարին՝ գովազդի ցուցադրումից մինչև նախագծի ստեղծումը</li>
<li>Ցույց է տալիս գովազդի ծախսը ըստ հարթակի և վայրէջքի էջերի այցելությունները ըստ ալիքի</li>
<li>Վերցնում է տվյալներ HubSpot-ից, Google Analytics 4-ից, Google Tag Manager-ից, PostHog-ից, Microsoft Clarity-ից, Meta-ից, LinkedIn-ից և Google Ads-ից</li>
<li>Թույլ է տալիս մուտք գործել միայն մեր թիմին՝ ընկերության single sign-on-ով</li>
</ul>
<p class="mt-4">Ներսում յուրաքանչյուր մարդ ունի երեք դերերից մեկը՝</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Դեր</th><th class="py-3 px-4 font-bold border-b border-gray-200">Ով</th><th class="py-3 px-4 font-bold border-b border-gray-200">Ինչ կարող է անել</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">Թիմը, որը կառուցում է dashboard-ը</td><td class="py-3 px-4">Ամեն ինչ. միացնել և համաժամեցնել տվյալների աղբյուրները, խմբագրել տվյալները և պատրաստել մետրիկաները ղեկավարության համար</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">Ղեկավարությունը և ցանկացած մարդ, ում թվերը պետք են</td><td class="py-3 px-4">Դիտել յուրաքանչյուր մետրիկա</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">Մարքեթինգի թիմը</td><td class="py-3 px-4">Այն ամենը, ինչ կարող է կարդացողը, գումարած ad loader-ը՝ գովազդը բեռնել մեկ անգամ և հրապարակել Meta-ում, LinkedIn-ում և Google Ads-ում</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Քայլ 1. նախագծեք այն Think4Ever-ում</h2>
<p>Մենք չսկսեցինք կոդի խմբագրիչից։ Մենք սկսեցինք Think4Ever-ից՝ Design from intent-ով։</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Նկարագրեք նպատակը.</strong> Մենք գրեցինք այն մետրիկաները, որ ուզում էինք, ինչպես բաժանել դրանք բաժինների, ով կօգտագործի dashboard-ը և ինչ տեսք ունի «ավարտված»-ը։</li>
<li><strong>Նախ լուծեք մեծ որոշումները.</strong> Think4Ever-ը ի սկզբանե բարձրացրեց բաց հարցերը. որքան հաճախ են տվյալները թարմացվում, ինչ տվյալների բազա օգտագործել, ինչպես սահմանել ակտիվ օգտատիրոջը և ինչպես միացնել յուրաքանչյուր տվյալների աղբյուր։</li>
<li><strong>Պատասխանեք պահանջների հարցերին.</strong> Երեք փուլով մենք ճշգրտեցինք մետրիկաների սահմանումները, ամսաթվերի տիրույթները և մուտքի կանոնները։ AI-ին թույլ տվեցինք որոշել միայն այնտեղ, որտեղ ընտրությունը կարևոր չէր։</li>
<li><strong>Հաստատեք blueprint-ը.</strong> Մենք վերանայեցինք նպատակները, դերերը, կանոնները, հոսքերը և տեխնիկական որոշումները, ապա սեղմեցինք Approve &amp; Build։</li>
<li><strong>Վերանայեք էկրանները.</strong> Think4Ever-ը գեներացրեց բոլոր ինը էկրանները՝ մուտքից մինչև ժամանակացույցի նշումներ։ Մենք ստուգեցինք դրանք Preview Designs-ում և ուղղեցինք բացերը՝ նախքան որևէ կոդի գոյությունը։</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Պահանջներ. նպատակներ, դերեր և հնարավորություններ, համաձայնեցված՝ նախքան որևէ կոդ։" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Պահանջներ. նպատակներ, դերեր և հնարավորություններ, համաձայնեցված՝ նախքան որևէ կոդ։</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Blueprint-ը Think4Ever-ում. dashboard-ի յուրաքանչյուր էկրան և բլոկ։" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Blueprint-ը Think4Ever-ում. dashboard-ի յուրաքանչյուր էկրան և բլոկ։</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="Գեներացված ինը էկրանները՝ վերանայման պատրաստ։" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Գեներացված ինը էկրանները՝ վերանայման պատրաստ։</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Data Sources էկրանը՝ ինչպես նախագծված է Think4Ever-ում։" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Data Sources էկրանը՝ ինչպես նախագծված է Think4Ever-ում։</figcaption>
</figure>
<p class="mt-4">Արդյունքը ճշմարտության մեկ աղբյուր էր. յուրաքանչյուր մետրիկա սահմանված, յուրաքանչյուր էկրան՝ համաձայնեցված։ Հենց դա արագացրեց հաջորդ քայլը։</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Քայլ 2. դիզայնը հանձնեք Cursor-ին</h2>
<p>Դիզայնը հաստատելուց հետո մենք թույլ տվեցինք Cursor-ին գրել կոդը։ Cursor-ը կարդում է դիզայնը ուղիղ Think4Ever-ից MCP-ով, ուստի ոչինչ չի կորչում պատճենել-տեղադրել սպեցիֆիկացիայի մեջ։ Մեր <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP փաստաթղթերը</a> բացատրում են, թե ինչպես միացնել Claude-ը, Codex-ը և Cursor-ը։</p>
<p class="mt-4"><strong>Միացրեք Cursor-ը մեկ անգամ.</strong> Նախագծում բացեք MCP &amp; Tools և ստեղծեք մուտքի թոքեն։ Ավելացրեք Think4Ever սերվերը Cursor-ի MCP կարգավորումներում, վերագործարկեք Cursor-ը և ստուգեք, որ Think4Ever գործիքները բեռնվում են։ Քայլերը նույնն են, ինչ մեր <a href="/hy/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Նախագծեք Think-ում, կոդավորեք Codex-ով</a> ուսումնական նյութում։</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="Think4Ever-ը տալիս է Cursor-ի կարգավորման հատվածը։ Ձեր թոքենը ցուցադրվում է միայն մեկ անգամ։" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever-ը տալիս է Cursor-ի կարգավորման հատվածը։ Ձեր թոքենը ցուցադրվում է միայն մեկ անգամ։</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="Think4Ever-ը միացված է Cursor-ում։" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever-ը միացված է Cursor-ում։</figcaption>
</figure>
<p class="mt-4"><strong>Պատճենեք build brief-ը.</strong> UI Designs-ում սեղմեք Build UI և պատճենեք brief-ը։ Այն գործակալին ասում է բեռնել concept-ը, տեխնիկական պահանջները և էկրանների դիզայնները՝ նախքան որևէ կոդ գրելը։</p>
<p class="mt-4"><strong>Սկսեք դատարկ թղթապանակից.</strong> Մենք Cursor-ում բացեցինք նոր թղթապանակ, տեղադրեցինք brief-ը և թույլ տվեցինք Cursor-ին քաշել դիզայնը։</p>
<p class="mt-4">Այնտեղից Cursor-ը կառուցեց Node.js և Express հավելված՝ MySQL տվյալների բազայով և պարզ JavaScript frontend-ով։ Այն միացրեց տվյալների աղբյուրները և կառուցեց յուրաքանչյուր էկրան՝ հաստատված դիզայններին համապատասխան։ Կառուցումը աշխատում է Cursor-ում, ուստի Think4Ever կրեդիտներ չի օգտագործում։</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor-ը կառուցում է dashboard-ը Think4Ever դիզայնից։" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor-ը կառուցում է dashboard-ը Think4Ever դիզայնից։</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Կոդի հետ բերումը</h3>
<p>Դիզայնը և կոդը համաժամանակ պահելու համար մենք նախագիծը միացրեցինք GitHub-ին Think4Ever-ի տարբերակների կառավարման միջոցով։ Մեկ push Cursor-ից և մեկ pull Think4Ever-ում, և Think4Ever-ը կարդաց կոդը ու քարտեզագրեց, թե ինչ էր կառուցել Cursor-ը։</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Dashboard-ի կոդը GitHub-ում։" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Dashboard-ի կոդը GitHub-ում։</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="Think4Ever-ը կարդում է կոդը և քարտեզագրում այն դիզայնին։" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever-ը կարդում է կոդը և քարտեզագրում այն դիզայնին։</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Ինչպես են տարրերը տեղավորվում. յուրաքանչյուր աղբյուր հայտնվում է մեկ տվյալների բազայում՝ նախքան dashboard-ի կարդալը։" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Ինչպես են տարրերը տեղավորվում. յուրաքանչյուր աղբյուր հայտնվում է մեկ տվյալների բազայում՝ նախքան dashboard-ի կարդալը։</figcaption>
</figure>
<p class="mt-4">Think4Ever-ը նաև ստուգեց կոդը մեր սեփական build կանոնների դեմ։ Այն նշեց, որ API route-ները բոլորը գտնվում են մեկ սերվերային ֆայլում՝ առանձին թղթապանակների փոխարեն։ Ներքին գործիքի համար առայժմ դա լավ է, և մեր production hardening վերանայումը կասի, թե արդյոք պետք է այն բաժանել՝ նախքան աճելը։</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Քայլ 3. ստուգեք այն դիզայնի դեմ</h2>
<p>Քանի որ դիզայնը ապրում է Think4Ever-ում, «ավարտվե՞լ է» հարցը հստակ պատասխան ունի։ Մենք խնդրեցինք Cursor-ին ստուգել իր աշխատանքը blueprint-ի դեմ՝</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Դիզայնի յուրաքանչյուր էկրան ունի էջ</li>
<li>Կոդում մետրիկաների սահմանումները համապատասխանում են համաձայնեցվածներին</li>
<li>Դերերը կիրառվում են. կարդացողները չեն կարող խմբագրել տվյալները կամ համաժամեցնել աղբյուրները</li>
<li>Յուրաքանչյուր գծապատկեր ունի դատարկ, բեռնման և սխալի վիճակներ</li>
<li>Թեստերն ու build-ը անցնում են մաքուր checkout-ից</li>
</ul>
<p class="mt-4">Երբ կոդը շեղվեց, մենք չվիճեցինք գործակալի հետ։ Մենք ասացինք նրան վերաբեռնել համապատասխան էկրաններն ու կանոնները Think4Ever-ից և ուղղել բացը։ Երբ ուզում էինք փոփոխություն, մենք առաջինը այն անում էինք դիզայնում, ապա Cursor-ին թողնում էինք վերակառուցել թարմացված brief-ից։</p>
<p class="mt-4">Առաջին prompt-ից մինչև թիմի ամեն օր օգտագործվող dashboard-ը տևեց երկու օր՝ ներառյալ թիմի անդամների զուգահեռ կատարած փոփոխությունները։</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Մեկ դիզայն, բազմաթիվ կոդավորման գործակալներ</h2>
<p>Dashboard-ը մեկանգամյա չէ։ Մեր կառուցած յուրաքանչյուր ներքին գործիք հետևում է նույն օղակին. նախագծեք Think4Ever-ում, կառուցեք աշխատանքին համապատասխանող AI կոդավորման գործակալով և ստուգեք արդյունքը դիզայնի դեմ։</p>
<p class="mt-4">Սա թույլ է տալիս ընտրել գործակալը ըստ նախագծի՝ առանց փոխելու մեր աշխատանքի ձևը. Cursor՝ երբ ուզում ենք մնալ խմբագրիչում, Codex՝ երկար ինքնավար գործարկումների համար, և Claude՝ գործիքը վերանայելու և դրա տրամաբանության բացերը գտնելու համար։ Claude Code-ը որպես կառուցող օգտագործելու համար տեսեք մեր <a href="/hy/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Նախագծեք Think-ում, կոդավորեք Claude-ով</a> ուսումնական նյութը։ Դիզայնը, կանոնները և ստուգացանկը մնում են նույնը։</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Մեկ դիզայն Think4Ever-ում սնուցում է կոդավորման յուրաքանչյուր գործակալին։" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Մեկ դիզայն Think4Ever-ում սնուցում է կոդավորման յուրաքանչյուր գործակալին։</figcaption>
</figure>
<p class="mt-4">Այլ գործիքներ, որ մենք այսպես կառուցել ենք, ներառում են մեր վաղ կառուցողների ծրագրի գործիք և Research Hub, որը հետևում է, թե ինչ ենք արել և ինչ է դեռ պակասում։</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ինչ սովորեցինք</h2>
<p><strong>Սահմանեք մետրիկաները նախքան կոդը.</strong> Dashboard-ի սխալների մեծ մասը սահմանման սխալներ են։ Պահանջների ընթացքում ակտիվ օգտատիրոջ սահմանումը հստակեցնելը խնայեց մեզ վերաշխատանքից։</p>
<p class="mt-4"><strong>Փոխեք դիզայնը, ոչ թե prompt-ը.</strong> Երբ ինչ-որ բան պետք է փոխվի, թարմացրեք այն Think4Ever-ում և վերակառուցեք։ Դիզայնը մնում է ճշմարտության աղբյուրը։</p>
<p class="mt-4"><strong>Պահեք brief-ը թարմ.</strong> Պատճենեք այն կրկին, երբ փոխում եք դիզայնը կամ անցնում եք այլ նախագծի, այլապես գործակալը աշխատում է հին տարբերակով։</p>
<p class="mt-4"><strong>Թոքենները վերաբերվեք որպես գաղտնաբառերի.</strong> Պահեք դրանք կոդից և սքրինշոթներից դուրս և չեղարկեք արտահոսածները։</p>
<p class="mt-4"><strong>Յուրաքանչյուր գործիք օգտագործեք այն բանի համար, որն ամենալավն է անում.</strong> AI գործակալներ կան ավելի շատ, քան երբևէ։ Աշխատանքը իմանալն է, թե որն է համապատասխանում յուրաքանչյուր առաջադրանքին, և դրանք միացնելը։ Think4Ever-ը այդ կապը դարձնում է հեշտ և թույլ չի տալիս կոնտեքստի կորուստը։</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Փորձեք ինքներդ</h2>
<p>Ընտրեք մեկ ներքին գործիք, որ հետաձգում էիք։ Նախագծեք այն Think4Ever-ում, միացրեք Ձեր սիրելի կոդավորման գործակալը և թույլ տվեք այն կառուցել brief-ից։ Կարող եք <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">սկսել անվճար</a>՝ 500 կրեդիտով։</p>
<p class="mt-4">Ուզու՞մ եք քայլ առ քայլ կարգավորումը։ Տեսեք մեր ուսումնական նյութը՝ <a href="/hy/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Նախագծեք Think-ում, կոդավորեք Codex-ով</a>։ Նույն քայլերը աշխատում են Cursor-ի համար։</p>
</section>
</div>
