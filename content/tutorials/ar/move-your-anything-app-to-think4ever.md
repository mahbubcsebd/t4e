---
title: 'كيفية نقل تطبيق Anything الخاص بك إلى Think4Ever'
seoTitle: "إغلاق Anything: انقل تطبيقك إلى Think4Ever"
date: '2026-12-10'
description: 'تطبيق Anything (Create سابقًا) سيتوقف. انقل تطبيقك إلى Think4Ever: صدّره، واربطه بقاعدة بيانات Neon Postgres خاصة بك، وانشره عبر HTTPS، ثم واصل تعديله واختباره هنا.'
seoDescription: "سيتوقف Anything (Create سابقًا). صدّر تطبيقك، واربطه بقاعدة بيانات Neon Postgres خاصة بك، وانشره عبر HTTPS، ثم واصل تطويره في Think4Ever."
author: 'Sunil'
category: 'الترحيل'
readTime: '10 دقائق قراءة'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">نظرة عامة</h2>

<p class="mt-4">يمكنك الآن نقل تطبيق بنيته باستخدام Anything (anything.com) إلى Think4Ever. إنه تطبيق ويب يضم صفحات ودوال خاصة به وقاعدة بيانات Postgres. <strong>تُحضر ملف تصدير تطبيقك، وتُدخل عنوان قاعدة بيانات خاصة بك، ثم تضغط «Publish».</strong> وبعد نحو دقيقة يصبح التطبيق متاحًا على الإنترنت بعنوانه الخاص، بصفحاته ودوالّه وسجلاته، ومن بعدها تُجري التعديلات عليه هنا.</p>
<p class="mt-4">يتبع هذا الدليل مثالًا واحدًا: موقع صندوق مجتمعي يضم مشاريع وتبرعات ومتطوعين.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>ما تحتاج إليه:</strong> ملف تصدير تطبيقك من Anything (ملف ZIP واحد)، وقاعدة بيانات Postgres خاصة بك على Neon، وتكفي النسخة المجانية. توقف Anything الاستضافة في 4 يناير 2027، وتحذف ما لم يُصدَّر في 4 مارس 2027.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ما تفعله Think4Ever تلقائيًا</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>تتعرّف على أن التطبيق أُنشئ باستخدام Anything، أيًّا كان المكان الذي وضع فيه التصدير ملفاته.</li>
<li>تبني صفحات التطبيق ودوالّه وتشغّلها معًا على عنوان واحد، كما كانت تعمل في Anything.</li>
<li>تتحقق من عنوان قاعدة بياناتك قبل بناء أي شيء.</li>
<li>تضع سجلات تطبيقك في قاعدة بياناتك، انطلاقًا من تصدير قاعدة البيانات من Anything.</li>
<li>تنشئ جداول تسجيل الدخول عندما يضم التطبيق حسابات، إضافةً إلى المفتاح السري الذي يُوقَّع به تسجيل الدخول.</li>
<li>تمنح التطبيق عنوانًا يعمل عبر HTTPS وتنشره على الإنترنت.</li>
<li>تسأل التطبيق المنشور هل بدأ العمل وهل تستجيب قاعدة بياناته، ثم تُعلمك بالنتيجة.</li>
<li>تنفّذ تغييرات قاعدة البيانات التي يكتبها الوكيل لاحقًا في كل مرة تحدّث فيها التطبيق.</li>
</ul>
<p class="mt-4">أنشئ حسابًا في Think4Ever عبر <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> قبل أن تبدأ.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ما الذي ينتقل وما الذي يبقى</h2>

<p class="mt-4">تنتقل بعض أجزاء تطبيقك مع الشيفرة، بينما يبقى بعضها الآخر في Anything، وعليك أن تستبدل به شيئًا من عندك.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>جزء من تطبيقك</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>بعد النقل</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">شيفرة التطبيق: الصفحات والدوال</td>
<td class="py-3 px-4 text-gray-800">في مشروعك على Think4Ever. تعدّلها هنا من الآن فصاعدًا.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">قاعدة البيانات</td>
<td class="py-3 px-4 text-gray-800">قاعدة بيانات Postgres خاصة بك على Neon. استخدمت Anything النوع نفسه، لذا يعمل التطبيق معها كما هو.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">السجلات</td>
<td class="py-3 px-4 text-gray-800">تنتقل معك: يُدرَج الملف <code>production.sql</code> من التصدير في قاعدة بياناتك عند أول نشر.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">حسابات مستخدميك</td>
<td class="py-3 px-4 text-gray-800">هي سجلات أيضًا وتنتقل معك. يسجّل الأشخاص دخولهم بالبريد الإلكتروني وكلمة المرور اللذين كانا لديهم.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">الخدمات المدمجة في Anything (الذكاء الاصطناعي والتكاملات الأخرى)</td>
<td class="py-3 px-4 text-gray-800">تردّ عليها خوادم Anything نفسها وتتوقف حين توقفها Anything. تذكر النافذة الخدمات التي يستخدمها تطبيقك، ويستطيع الوكيل هنا استبدالها بخدمة من عندك.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">الملفات التي رفعها مستخدموك</td>
<td class="py-3 px-4 text-gray-800">تبقى الملفات المرفوعة سابقًا حيث تشير روابطها. أما الرفع الجديد فيحتاج إلى تخزين خاص بك، ويستطيع الوكيل إضافته.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">المدفوعات</td>
<td class="py-3 px-4 text-gray-800">أدخل المفتاح السري لحساب Stripe الخاص بك في الإعدادات. لا تتخلَّ عن حساب Stripe في Anything إلا بعد أن يصبح التطبيق يعمل هنا.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">تطبيق الجوال</td>
<td class="py-3 px-4 text-gray-800">يعرض Publish App تطبيق الويب على الإنترنت فقط. أما تطبيق الجوال فلا يبنيه.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 1: أخرِج تطبيقك من Anything</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>سجّل الدخول عبر <strong>anything.com/migrate</strong>، واختر <strong>Export</strong> ثم اضغط <strong>Continue to export</strong>.</li>
<li>حدّد مشروعك واضغط <strong>Export selected</strong>. سترسل إليك Anything بالبريد الإلكتروني رابطًا لملف ZIP واحد يضم شيفرة التطبيق وقاعدة البيانات والأصول والمفاتيح السرية.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>إذا كانت لديك شيفرة التطبيق فقط</strong> (<strong>Code → Download Project</strong>)، فاحصل على السجلات بشكل منفصل: افتح عارض قاعدة البيانات في Anything واضغط <strong>Export database</strong>. سيضم ملف ZIP الذي تحصل عليه ملفين، والملف <code>production.sql</code> هو الذي يحوي سجلات تطبيقك الحي. تبيّن الخطوة 4 مكان إضافته.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 2: احصل على قاعدة بيانات</h2>

<p class="mt-4">داخل Anything تتولى Anything حفظ قاعدة بيانات تطبيقك. أما هنا فيستخدم التطبيق قاعدة بيانات Postgres مملوكة لك. إذا كانت لديك قاعدة بيانات على Neon فخذ سلسلة الاتصال الخاصة بها وانتقل إلى الخطوة 3. وإن لم تكن لديك، فإن إنشاء قاعدة مجانية يستغرق دقيقتين:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>أنشئ حسابًا ومشروعًا على <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a>. أي منطقة تصلح، والأفضل أقربها إلى مستخدميك.</li>
<li>في صفحة المشروع اضغط <strong>Connect</strong>، ثم <strong>Show password</strong>، وانسخ سلسلة الاتصال. تبدو هكذا: <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>استخدم قاعدة بيانات جديدة وفارغة.</strong> تُدرَج سجلات التصدير في قاعدة بيانات لا تحتوي بعدُ على أي جداول من التطبيق.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 3: استورد ملف التصدير</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>في Think4Ever اضغط <strong>Create New Project</strong>. في الشاشة الأولى اختر <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="شاشة البداية في Think4Ever مع خيار Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>اختر <strong>Upload a ZIP</strong>. وإذا كنت تحتفظ بالشيفرة في مستودع GitHub، فاختر بدلًا من ذلك <strong>Public GitHub URL</strong> أو <strong>Connect a repository</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="اختر Upload a ZIP أو Public GitHub URL أو Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>اختر ملف ZIP الخاص بالتصدير واضغط <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="رفع مشروعك كملف ZIP مع اختيار ملف التصدير" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 4: انشر التطبيق</h2>

<p class="mt-4">بعد استيراد التصدير تُفتح نافذة <strong>Publish App</strong> تلقائيًا. يذكر السطر الأول ما عثرت عليه: تطبيق React بدوال خاصة به، أُنشئ باستخدام Anything، وبقاعدة بيانات PostgreSQL. وتحته توضح النافذة ما سينتقل وما لن ينتقل. وهي تطلب منك أمرًا واحدًا.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="نافذة Publish App قبل إدخال سلسلة الاتصال" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>اختر العنوان. يكون اسم مقترح مملوءًا مسبقًا، ويمكنك تغييره إن شئت. ويخبرك السطر الواقع أسفل الحقل فورًا هل العنوان متاح.</li>
<li>الصق سلسلة الاتصال من الخطوة 2 في <strong>Database connection string</strong>. تذهب مباشرة إلى المكان الذي يعمل فيه تطبيقك، ولا تحتفظ بها Think4Ever.</li>
<li>اضغط <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="نافذة Publish App وقد أُدخل العنوان وسلسلة الاتصال" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">تُجرَّب سلسلة الاتصال قبل بناء أي شيء. فإذا كانت كلمة المرور خاطئة، أو بقي فيها نص نائب، أو لم تكن قاعدة البيانات على Neon، فستخبرك النافذة بذلك فورًا ولن يُنشر شيء.</p>
<p class="mt-4">تعرض النافذة كل خطوة. ويستغرق الأمر نحو دقيقة. يمكنك إغلاق النافذة، وسيستمر النشر.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="نافذة Publish App تعرض كل خطوة من خطوات النشر" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">إذا كان ملف ZIP يحوي الشيفرة فقط</h3>

<p class="mt-4">ستذكر النافذة حينها أن السجلات لم تأتِ مع المشروع. اضغط <strong>Add the database export (.sql)</strong> واختر الملف <code>production.sql</code> من الخطوة 1. وسيُدرَج في قاعدة بياناتك عند النشر.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="نافذة Publish App تطلب تصدير قاعدة البيانات عندما يحوي ملف ZIP الشيفرة فقط" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 5: تطبيقك يعمل على الإنترنت</h2>

<p class="mt-4">تعرض النافذة العنوان. وتحته تذكر Think4Ever ما وجدته حين سألت التطبيق المنشور: التطبيق يستجيب، وقاعدة بياناته كذلك. ويذكر السطر التالي عدد الجداول والسجلات التي جرى نقلها.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="التطبيق يعمل على الإنترنت وقاعدة بياناته تستجيب" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">وإذا لم تستجب قاعدة البيانات، فسيذكر المكان نفسه السبب وما ينبغي تغييره.</p>
<p class="mt-4">التطبيق على عنوانه الجديد، ومعه سجلاته:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="موقع الصندوق المجتمعي المنشور على عنوانه الجديد مع سجلاته" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 6: عدّل التطبيق</h2>

<p class="mt-4">اضغط زر <strong>Dev Mode</strong>. تظهر ملفات تطبيقك على أحد الجانبين، والمحادثة مع وكيل المطوّر على الجانب الآخر، وتبيّن أعلى الصفحة أين يعمل التطبيق على الإنترنت.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="وضع Dev Mode مع محادثة وكيل المطوّر وملفات التطبيق" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">اطلب التعديل بكلماتك الخاصة، كما كنت تفعل في Anything. اذكر التعديل وأنك تريده منشورًا، في رسالة واحدة:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a location to projects: a new text column "location" in the database with the default value "Riverside district". Return it from the functions that read projects, and show it on each project card of the home page, under the title, as "Location: ...". Then update the live app.</p>
</blockquote>

<p class="mt-4">يعرض الوكيل أولًا ما ينوي فعله. <strong>لا يتغير شيء حتى تضغط Confirm &amp; Apply.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="قائمة التغييرات المخططة مع زر Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">ثم يعدّل الشيفرة ويحدّث التطبيق الحي. احتاج هذا التعديل إلى عمود جديد في قاعدة البيانات: كتبه الوكيل في ملف SQL صغير داخل المشروع، ونفّذت Think4Ever ذلك الملف في قاعدة بياناتك قبل أن تنشر النسخة الجديدة. لا تكتب شيئًا ولا تلصقه لذلك. وفي هذا المثال استغرق الأمر أكثر من دقيقتين بقليل.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="وكيل المطوّر يبلّغ بأن التعديل تم وأنه يعمل على الإنترنت" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">التطبيق على عنوانه، مع التعديل:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="التطبيق الحي يعرض الموقع على كل بطاقة مشروع" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">وإذا طلبت تعديلًا دون أن تطلب نشره، فإن الوكيل يعدّل الشيفرة فقط. انشره لاحقًا عبر <strong>Update the app</strong>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 7: اختبر التطبيق</h2>

<p class="mt-4">اطلب في المحادثة نفسها:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: open the home page and check that each of the three project cards shows "Location: Riverside district". Then open the page /admin and check that the dashboard shows the total raised and the recent donations.</p>
</blockquote>

<p class="mt-4">يفتح وكيل الاختبار تطبيقك المنشور في متصفح خاص به، ويتنقل فيه كما يفعل الشخص، ثم يبلّغ بما يعمل وما لا يعمل. وأي مشكلة يجدها تُحفظ كمسألة (issue) يمكنك تسليمها إلى وكيل المطوّر.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="وكيل الاختبار يتنقل في التطبيق الحي ويبلّغ بالنتيجة" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">يعمل وكيل الاختبار على التطبيق المنشور على الإنترنت، لذا انشر أي تعديل قبل أن تطلب اختباره.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 8: التشغيل والإيقاف والتحديث</h2>

<p class="mt-4">كل شيء في نافذة واحدة هي <strong>Publish App</strong>. في Dev Mode تجدها في القائمة <strong>Run</strong>، وفي Design Mode تحت <strong>MCP &amp; Tools</strong>.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>ما تريده</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>افعل هذا</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">تشغيل التطبيق (نشره على الإنترنت)</td>
<td class="py-3 px-4 text-gray-800">اضغط <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">نشر تعديل في الشيفرة</td>
<td class="py-3 px-4 text-gray-800">اضغط <strong>Update the app</strong>، أو اطلب من الوكيل: «update the live app»</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">إيقاف التطبيق</td>
<td class="py-3 px-4 text-gray-800">اضغط <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">تشغيله مجددًا بعد إيقاف</td>
<td class="py-3 px-4 text-gray-800">الصق سلسلة الاتصال مرة أخرى واضغط <strong>Publish</strong>. العنوان محفوظ، وسجلاتك في قاعدة بياناتك</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">العودة إلى حالة سابقة للملفات</td>
<td class="py-3 px-4 text-gray-800">اضغط <strong>Versions</strong> واختر الحالة التي تريدها</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">معرفة سبب عدم اكتمال تحديث</td>
<td class="py-3 px-4 text-gray-800">تعرض النافذة السبب. ويفتح <strong>Show the build log</strong> السجل كاملًا</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">استخدام نطاقك الخاص</td>
<td class="py-3 px-4 text-gray-800">اكتبه تحت <strong>Your own domain</strong> واضغط <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">تغيير قاعدة البيانات أو مفتاح خدمة أخرى</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>، ثم <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">يسألك <strong>Take offline</strong> أولًا قبل التنفيذ. يتوقف العنوان عن الاستجابة خلال نحو نصف دقيقة. ولا يُمسّ مشروعك ولا شيفرتك ولا السجلات الموجودة في قاعدة بياناتك.</p>
<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-15.jpg" alt="مربع حوار Take the app offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">لتشغيل التطبيق مجددًا، الصق سلسلة الاتصال واضغط <strong>Publish</strong>. لا تحتفظ Think4Ever بسلسلة الاتصال، لذا تطلبها منك مرة أخرى، أما العنوان فمحفوظ.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="نافذة Publish App مع زر Versions، جاهزة للنشر من جديد" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">التحصين للإنتاج</h2>

<p class="mt-4">اقرأ كيف يعمل ذلك في <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">وثائق التحصين للإنتاج (Production Hardening)</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الأسئلة الشائعة</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>متى تتوقف Anything؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>توقف Anything (Create سابقًا) الاستضافة في 4 يناير 2027، وتحذف ما لم يُصدَّر في 4 مارس 2027. صدّر تطبيقك قبل ذلك.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>ما الذي أحتاج إليه لنقل تطبيق Anything الخاص بي؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>ملف تصدير تطبيقك من Anything (ملف ZIP واحد)، وقاعدة بيانات Postgres خاصة بك على Neon (تكفي النسخة المجانية)، وحساب على Think4Ever.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل تنتقل سجلاتي مع التطبيق؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>نعم. تضع Think4Ever سجلات تطبيقك في قاعدة بياناتك الخاصة انطلاقًا من تصدير قاعدة البيانات من Anything. وعندما يضم التطبيق حسابات، فإنها تنشئ أيضًا جداول تسجيل الدخول.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>كم يستغرق نشر تطبيق Anything؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>نحو دقيقة بعد أن تضغط Publish. تتحقق Think4Ever أولًا من عنوان قاعدة بياناتك، ثم تبني الصفحات والدوال، وتمنح التطبيق عنوانًا يعمل عبر HTTPS، وتسأل التطبيق المنشور هل بدأ العمل وهل تستجيب قاعدة بياناته.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">قارن Think4Ever بمنشئي التطبيقات الآخرين بالذكاء الاصطناعي</a></p>
</section>
