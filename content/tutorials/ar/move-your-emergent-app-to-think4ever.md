---
unlisted: true
title: 'كيفية نقل تطبيق Emergent الخاص بك إلى Think4Ever وإنشاء تقرير التحصين للإنتاج'
seoTitle: "نقل تطبيق Emergent إلى Think4Ever والتحصين للإنتاج"
date: '2026-12-09'
description: "انقل تطبيقًا بنيته باستخدام Emergent إلى Think4Ever. اربطه بقاعدة بيانات MongoDB خاصة بك، وانشره عبر HTTPS، ثم أجرِ مراجعة التحصين للإنتاج قبل وصول المستخدمين الفعليين."
author: 'Sunil'
category: 'الترحيل'
readTime: '11 دقيقة قراءة'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">نظرة عامة</h2>

<p class="mt-4">يمكنك الآن نقل تطبيق بنيته باستخدام Emergent إلى Think4Ever. إنه تطبيق ويب له خادم خاص وقاعدة بيانات MongoDB. <strong>تُحضر الشيفرة، وتُدخل عنوان قاعدة بيانات خاصة بك، ثم تضغط «Publish».</strong> وبعد نحو دقيقة يصبح التطبيق متاحًا على الإنترنت بعنوانه الخاص، بصفحاته وخادمه معًا، ومن بعدها تُجري التعديلات عليه هنا.</p>

<p class="mt-4">يتبع هذا الدليل مثالًا واحدًا: لوحة مهام لفريق.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>ما تحتاج إليه:</strong> شيفرة تطبيقك في مستودع GitHub (تحفظها Emergent هناك)، وقاعدة بيانات MongoDB خاصة بك. وتكفي نسخة مجانية على MongoDB Atlas.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ما تفعله Think4Ever تلقائيًا</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>تتعرّف على أن التطبيق أُنشئ باستخدام Emergent، بجزئه الخاص بالويب وجزئه الخاص بالخادم.</li>
<li>تحدّد الحزم التي يستخدمها جزء الخادم فعلًا، وتثبّتها.</li>
<li>تشغّل جزء الخادم على العنوان نفسه الذي تعمل عليه الصفحات، كما كان يعمل في Emergent.</li>
<li>تختار اسم قاعدة البيانات، وتنشئ المفتاح السري الذي يوقّع به التطبيق تسجيل الدخول.</li>
<li>تتحقق من عنوان قاعدة بياناتك قبل بناء أي شيء.</li>
<li>تبني التطبيق، وتمنحه عنوانًا يعمل عبر HTTPS، وتنشره على الإنترنت.</li>
<li>تسأل التطبيق المنشور هل بدأ جزء الخادم العمل وهل تستجيب قاعدة البيانات، ثم تُعلمك بالنتيجة.</li>
</ul>

<p class="mt-4">أنشئ حسابًا في Think4Ever عبر <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> قبل أن تبدأ.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ما الذي ينتقل وما الذي يبقى</h2>

<p class="mt-4">تنتقل بعض أجزاء تطبيقك مع الشيفرة، بينما يبقى بعضها الآخر في Emergent، وعليك أن تستبدل به شيئًا من عندك.</p>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">شيفرة التطبيق: جزء الويب وجزء الخادم</td>
<td class="py-3 px-4 text-gray-800">في مشروعك على Think4Ever. تعدّلها هنا من الآن فصاعدًا.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">قاعدة البيانات</td>
<td class="py-3 px-4 text-gray-800">قاعدة بيانات MongoDB خاصة بك. يجهّز التطبيق فيها ما يحتاج إليه بنفسه.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">السجلات والملفات المرفوعة الموجودة في Emergent</td>
<td class="py-3 px-4 text-gray-800">تبقى هناك: لا تسمح Emergent بالوصول إلى قاعدة بياناتها من الخارج. وتبدأ قاعدة البيانات الجديدة فارغة.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">مفتاح الذكاء الاصطناعي في Emergent</td>
<td class="py-3 px-4 text-gray-800">لا يعمل إلا داخل Emergent. تُدخل مفتاحًا خاصًا بك من خدمة الذكاء الاصطناعي التي يستخدمها تطبيقك، وتذكر النافذة أيّ خدمة هي.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">تسجيل الدخول عبر صفحة Emergent نفسها</td>
<td class="py-3 px-4 text-gray-800">تلك الصفحة تخص Emergent ولا تُنقل. اطلب من الوكيل هنا إضافة تسجيل دخول خاص بك.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 1: أخرِج الشيفرة من Emergent</h2>

<p class="mt-4">تسلّم Emergent المشروع كاملًا عبر GitHub. تفعل ذلك مرة واحدة.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>افتح مشروعك في Emergent. اضغط الزر <strong>+</strong> في الجهة السفلية من مربع الرسائل، واختر <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="القائمة + في Emergent مع خيار Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>اسمح لـ Emergent باستخدام حسابك في GitHub، واختر مستودعًا أو أنشئ واحدًا، ثم اضغط <strong>Save</strong>.</li>
</ol>

<p class="mt-4">أصبح المستودع الآن في حسابك على GitHub. ستحتاج إلى عنوانه في الخطوة 3. وإن كنت تفضّل ملفًا، فافتح المستودع على GitHub واختر <strong>Code</strong> ثم <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> ميزة ضمن الخطط المدفوعة في Emergent. وفي الخطة المجانية تعرض Emergent الملفات لكنها لا تسلّمها.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 2: احصل على قاعدة بيانات</h2>

<p class="mt-4">داخل Emergent تتولى Emergent حفظ قاعدة بيانات تطبيقك. أما هنا فيستخدم التطبيق قاعدة بيانات MongoDB مملوكة لك. إذا كانت لديك قاعدة بيانات فخذ سلسلة الاتصال الخاصة بها وانتقل إلى الخطوة 3. وإن لم تكن لديك، فإن إنشاء قاعدة مجانية يستغرق بضع دقائق:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>أنشئ حسابًا وعنقودًا (cluster) على <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a>، واختر <strong>Free</strong>. ينشئ MongoDB Atlas مستخدمًا لقاعدة البيانات ويعرض كلمة مروره مرة واحدة فقط: احتفظ بها.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>افتح <strong>Network Access</strong>، واضغط <strong>Add IP Address</strong>، وأدخل <code>0.0.0.0/0</code> ثم اضغط <strong>Confirm</strong>. يعمل تطبيقك على مضيف لا يملك عناوين ثابتة، لذا يجب أن تقبل قاعدة البيانات الاتصالات من أي مكان، واسم المستخدم وكلمة المرور هما ما يحميها.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="إضافة مدخل إلى قائمة الوصول بعناوين IP في MongoDB Atlas بالقيمة 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>افتح عنقودك، واضغط <strong>Connect</strong>، واختر <strong>Drivers</strong> وانسخ سلسلة الاتصال. ضع كلمة مرور مستخدم قاعدة البيانات مكان <code>&lt;db_password&gt;</code>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="الاتصال بالعنقود عبر سلسلة اتصال Drivers" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 3: أحضر الشيفرة إلى Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>في Think4Ever اضغط <strong>Create New Project</strong>. في الشاشة الأولى اختر <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="اختيار Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>اختر مصدر الشيفرة: <strong>Public GitHub URL</strong>، أو <strong>Connect a repository</strong> للمستودع الخاص، أو <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="اختيار مصدر الشيفرة" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>الصق عنوان المستودع، أو اختر ملف ZIP، ثم اضغط <strong>Import</strong>. يستغرق الاستيراد بضع ثوانٍ.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="رفع مشروعك كملف ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 4: انشر التطبيق</h2>

<p class="mt-4">بعد استيراد الشيفرة تُفتح نافذة <strong>Publish App</strong> تلقائيًا. يذكر السطر الأول ما عثرت عليه: تطبيق React بخادم Python، أُنشئ باستخدام Emergent، وبقاعدة بيانات MongoDB. وتحته توضح النافذة ما لا ينتقل. وهي تطلب منك أمرًا واحدًا.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="نافذة Publish App قبل إدخال سلسلة الاتصال" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>اختر العنوان. يكون اسم مقترح مملوءًا مسبقًا، ويمكنك تغييره إن شئت. ويخبرك السطر الواقع أسفل الحقل فورًا هل العنوان متاح.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>الصق سلسلة الاتصال من الخطوة 2 في <strong>MongoDB connection string</strong>. تذهب مباشرة إلى المكان الذي يعمل فيه تطبيقك، ولا تحتفظ بها Think4Ever.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>اضغط <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="نافذة Publish App وقد أُدخلت سلسلة الاتصال" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">تُفحص سلسلة الاتصال قبل بناء أي شيء. فإذا كان نص كلمة المرور النائب ما زال فيها، أو كانت هي العنوان الذي استخدمته Emergent داخل جهازها الخاص، فستخبرك النافذة بذلك فورًا ولن يُنشر شيء.</p>

<p class="mt-4">تعرض النافذة كل خطوة. ويستغرق الأمر نحو دقيقة. يمكنك إغلاق النافذة، وسيستمر النشر.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="تقدّم النشر: التحضير، القراءة، الإرسال، البناء، العمل على الإنترنت" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 5: تطبيقك يعمل على الإنترنت</h2>

<p class="mt-4">تعرض النافذة العنوان. وتحته تذكر Think4Ever ما وجدته حين سألت التطبيق المنشور: جزء الخادم يستجيب، وقاعدة بياناته كذلك.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="التطبيق يعمل على الإنترنت والخادم وقاعدة البيانات يستجيبان" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">وإذا لم تستجب قاعدة البيانات، فسيذكر المكان نفسه السبب وما ينبغي تغييره، وغالبًا ما يكون القاعدة التي أضفتها في الخطوة 2 تحت <strong>Network Access</strong>، أو كلمة المرور في سلسلة الاتصال.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="لوحة المهام على عنوانها الجديد" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">التطبيق على عنوانه الجديد.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 6: عدّل التطبيق</h2>

<p class="mt-4">اضغط زر <strong>Dev Mode</strong>. تظهر ملفات تطبيقك على أحد الجانبين، والمحادثة مع وكيل المطوّر على الجانب الآخر، وتبيّن أعلى الصفحة أين يعمل التطبيق على الإنترنت.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="وضع Dev Mode مع محادثة وكيل المطوّر وملفات التطبيق" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">اطلب التعديل بكلماتك الخاصة، كما كنت تفعل في Emergent. اذكر التعديل وأنك تريده منشورًا، في رسالة واحدة:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a priority to tasks: Low, Normal or High. Choose it when adding a task (Normal by default), save it with the task and show it next to the owner in the list. Then update the live app.</p>
</blockquote>

<p class="mt-4">يعرض الوكيل أولًا ما ينوي فعله. <strong>لا يتغير شيء حتى تضغط Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="خطة الوكيل مع زر Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">ثم يعدّل الشيفرة ويحدّث التطبيق الحي. شمل هذا التعديل جزأي التطبيق: صار جزء الخادم يحفظ الأولوية مع كل مهمة، وصار جزء الويب يطلبها ويعرضها. وفي هذا المثال استغرق الأمر نحو دقيقتين.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="الوكيل يبلّغ بالتغييرات في جزء الخادم وجزء الويب" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="لوحة المهام مع حقل الأولوية الجديد" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">التطبيق على عنوانه، مع التعديل.</figcaption>
</figure>

<p class="mt-4">وإذا طلبت تعديلًا دون أن تطلب نشره، فإن الوكيل يعدّل الشيفرة فقط. انشره لاحقًا عبر <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 7: اختبر التطبيق</h2>

<p class="mt-4">اطلب في المحادثة نفسها:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: add a task with the title "Call the supplier", owner "Anna", any due date and priority High. Check that it appears in the list with its priority, then mark it done and check that it is counted under Done.</p>
</blockquote>

<p class="mt-4">يفتح وكيل الاختبار تطبيقك المنشور في متصفح خاص به، ويتنقل فيه كما يفعل الشخص، ثم يبلّغ بما يعمل وما لا يعمل. وأي مشكلة يجدها تُحفظ كمسألة (issue) يمكنك تسليمها إلى وكيل المطوّر.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="وكيل الاختبار يتنقل في التطبيق الحي ويبلّغ بالنتيجة" class="w-full h-auto" />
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
<td class="py-3 px-4 text-gray-800">الصق سلسلة الاتصال مرة أخرى واضغط <strong>Publish</strong>. العنوان واسم قاعدة البيانات محفوظان، لذا تبقى سجلاتك موجودة</td>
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
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="تأكيد Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">لتشغيل التطبيق مجددًا، الصق سلسلة الاتصال واضغط <strong>Publish</strong>. لا تحتفظ Think4Ever بسلسلة الاتصال، لذا تطلبها منك مرة أخرى، أما العنوان فمحفوظ.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="نافذة Publish App بعد إيقاف التطبيق" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 9: ما الذي يعمل بشكل مختلف هنا</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>يعمل جزء الخادم في تطبيقك طوال الوقت الذي يردّ فيه على طلب. أما المهمة التي كان يشغّلها بمؤقّت خاص بها، أو الاتصال الحي الذي كان يبقيه مفتوحًا، فلا تعمل هنا. وتذكر النافذة ذلك قبل النشر إن كان تطبيقك يحوي شيئًا من هذا.</li>
<li>الملفات التي يحفظها تطبيقك على قرص خادمه مؤقتة هنا. أما الملفات المرفوعة التي يجب أن تبقى فتحتاج إلى خدمة تخزين، ويستطيع الوكيل إضافتها.</li>
<li>المفتاح الذي يقرؤه جزء الخادم عند بدء التشغيل يظهر في النافذة كحقل مستقل. أدخله قبل النشر: فبدونه قد لا يبدأ جزء الخادم العمل، وحينها تذكر النافذة اسم المفتاح.</li>
</ul>

<p class="mt-4">وقد يكون جزء الخادم الذي يحمل مكتبات ثقيلة جدًا (تعلّم الآلة، أو متصفح) أكبر من أن يعمل هنا. وتذكر النافذة ذلك مع الحجم.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 10: حصّن تطبيقك للإنتاج</h2>

<p class="mt-4">تطبيقك يعمل على الإنترنت وقد اختبرته. وقبل أن تمنح العنوان لمستخدمين فعليين، تحقق هل الشيفرة جاهزة لهم. لقد أعطتك Emergent تطبيقًا يعمل بسرعة؛ أما التحصين للإنتاج (Production Hardening) فيخبرك بما يلزم لتشغيله بأمان وموثوقية.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 ما الذي يفعله التحصين للإنتاج</h3>

<p class="mt-4">يراجع شيفرتك وفق قائمة فحص لجاهزية الإنتاج تغطي تسعة محاور: الأمان؛ والإعدادات والبيئة؛ والموثوقية ومعالجة الأخطاء؛ والبيانات وقاعدة البيانات؛ والمراقبة؛ والأداء وقابلية التوسع؛ والبناء والنشر والتشغيل؛ والاختبار والجودة؛ والخصوصية والامتثال. وتحصل في المقابل على ثلاثة أشياء:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>درجة جاهزية للإنتاج مع تقدير عام،</li>
<li>حكم على كل فحص، مع الدليل الذي وجده في شيفرتك،</li>
<li>طلبات إصلاح يمكنك تسليمها إلى وكيل المطوّر في Think4Ever أو إلى وكيل البرمجة الخاص بك.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="تقرير التحصين للإنتاج: درجة الجاهزية والتقنية المكتشفة وأولى فحوص محور الأمان" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">اقرأ المزيد عن التقرير ومحاوره وفحوصه في <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">وثائق التحصين للإنتاج (Production Hardening)</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 ابدأ مراجعة</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>في شاشة البدء في Think4Ever، اختر <strong>Production Hardening</strong>.</li>
<li>استورد الشيفرة نفسها التي نقلتها سابقًا: الصق عنوان GitHub العام (ويمكنك اختيار فرع) أو ارفع ملف ZIP. وإذا كان المستودع الذي أنشأته لك Emergent خاصًا، فنزّله كملف ZIP من GitHub (<strong>Code → Download ZIP</strong>) وارفعه. يجب استيراد المستودعات الخاصة كملف ZIP.</li>
<li>تكتشف Think4Ever حزمة التقنيات (في هذا التطبيق: جزء ويب بـ React وخادم Python وقاعدة MongoDB) وتحلّل الشيفرة لرسم خريطة تدفقات العمل والأدوار والصلاحيات وكائنات البيانات. وتبدأ المراجعة حين تكتمل هذه الخريطة.</li>
<li>يعمل وكيل مراجِع واحد لكل محور على فحوصه، ويمكنك متابعة التقدم محورًا بعد محور. ويمكنك إغلاق النافذة؛ فالمراجعة تواصل العمل.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ما الذي ينظر فيه المراجِعون</h3>

<p class="mt-4">يتلقى كل مراجِع ملخص المفهوم، وملف التقنيات، وشجرة ملفات مساحة العمل، والملفات الأساسية مثل ملفات التبعيات وDockerfile وإعدادات CI وملف README ونقاط الدخول. ويستطيع طلب ملفات إضافية، بحد أقصى ثلاث جولات من ثمانية ملفات. تُستبدل القيم في ملفات <code>.env</code> بأسماء المتغيرات فقط، ولا تُقرأ الملفات التي تتجاوز 400 KB أبدًا، ولا يُرسل المستودع كاملًا إلى النموذج في أي حال.</p>

<p class="mt-4">تعمل المراجعة على نسخة الشيفرة الموجودة في مساحة عمل Think4Ever فقط. ولا تتصل أبدًا بجهازك ولا بالمستودع الأصلي. ويُحفظ ملخص التشغيل وكل حكم، مع دليله وتوصيته، ضمن مشروعك.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>أسرارك تبقى خارج المراجعة.</strong> لا تحفظ Think4Ever سلسلة اتصال MongoDB الخاصة بك أبدًا، وتُختزل أي مفاتيح في ملفات <code>.env</code> إلى أسمائها قبل إرسال أي شيء إلى النموذج.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 اقرأ التقرير</h3>

<p class="mt-4">ينتهي كل فحص بإحدى أربع حالات:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>الحالة</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>معناها</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed (ناجح)</strong></td>
<td class="py-3 px-4 text-gray-800">وجد المراجِع دليلًا على استيفاء الفحص.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning (تحذير)</strong></td>
<td class="py-3 px-4 text-gray-800">مستوفى جزئيًا. يحمل درجة خطورة تبيّن لك مدى استعجال معالجته.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed (فاشل)</strong></td>
<td class="py-3 px-4 text-gray-800">غير مستوفى. يحمل درجة خطورة (افتراضية للفحص، ويستطيع المراجِع تعديلها للنتيجة المحددة).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable (غير منطبق)</strong></td>
<td class="py-3 px-4 text-gray-800">لا يمكن تطبيق الفحص على حزمة التقنيات المكتشفة، فيُتخطى قبل أن يعمل أي مراجِع. ويُسجَّل الفحص الذي ينتهي دون حكم كخطأ ويُدرج هنا أيضًا.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">تشرح كل نتيجة منطقها وتشير إلى الملفات ونطاقات الأسطر الدقيقة التي تستند إليها، لتتمكن من فتح الشيفرة ومعاينة المشكلة بنفسك. استخدم المرشّحات الواقعة فوق قائمة الفحص لعرض الفحوص الفاشلة أو التحذيرية أو الناجحة أو غير المنطبقة فقط. وابدأ بـ <strong>Failed</strong>.</p>

<p class="mt-4">يلخّص رأس التقرير التشغيل: الدرجة والتقدير العام، وعدد الفحوص لكل حالة، وملخصًا بلغة واضحة لأكثر المشكلات إلحاحًا، ووقت بدء التشغيل ومدته، والحزمة التقنية المكتشفة، وعدد الملفات المفحوصة، والنموذج المستخدم وعدد استدعاءاته.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">كيف تُحسب الدرجة</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>الدرجة = 100 × (الناجحة + 0.5 × التحذيرات) ÷ (الناجحة + التحذيرات + الفاشلة)</p>
</blockquote>

<p class="mt-4">يُقرَّب الناتج إلى عدد صحيح. وتُستبعد الفحوص غير المنطبقة والفحوص التي لا حكم لها، فلا يُعاقَب التطبيق الصغير على ميزات لا يملكها. ولا تغيّر درجة الخطورة الدرجة؛ بل تحدد ترتيب إصلاح الأمور فقط. فمثلًا، 25 ناجحًا و6 تحذيرات و4 فاشلة تعطي 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 أصلح النتائج</h3>

<p class="mt-4">يمكنك إصلاح كل شيء دفعة واحدة أو نتيجة تلو الأخرى:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>يسلّم <strong>Fix findings</strong> جميع الفحوص الفاشلة إضافةً إلى التحذيرات ذات الخطورة الحرجة والعالية، بحد أقصى 12 في المرة الواحدة.</li>
<li>يسلّم <strong>Fix this check</strong>، الموجود بجانب أي نتيجة، تلك النتيجة وحدها.</li>
</ul>

<p class="mt-4">وفي الحالتين تختار بعد ذلك من يتولى الإصلاح.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">الخيار 1: وكيل المطوّر في Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>يقرأ الوكيل الملفات المذكورة كدليل.</li>
<li>وقبل تغيير أي شيء يعرض خطة: كل ملف سينشئه أو يحدّثه أو يحذفه، وما يفعله كل تغيير، وأي الفحوص يعالجها.</li>
<li>اضغط <strong>Confirm &amp; Apply</strong> للمتابعة، أو <strong>Reject</strong> لتجاهل الخطة. لا يتغير شيء حتى تؤكد.</li>
</ol>

<p class="mt-4">يستهلك هذا الخيار رصيد المنصة. يكتب الوكيل مباشرة في ملفات مساحة عمل Think4Ever، ثم يشغّل اختبارات المشروع أو فحص الشيفرة (lint) الموجودة فيه إن وُجدت. ولا يفتح طلب دمج (pull request) ولا يجري commit نيابةً عنك؛ نفّذ commit وpush من نافذة التحكم في الإصدارات (GitHub أو GitLab أو Bitbucket). ثم اضغط <strong>Update the app</strong> في نافذة <strong>Publish App</strong> (أو اطلب من الوكيل نشر التعديل) لتصل الإصلاحات إلى عنوانك الحي.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">الخيار 2: وكيل البرمجة الخاص بك (MCP)</h3>

<p class="mt-4">انسخ طلب الإصلاح إلى Claude Code أو Cursor أو Codex. يحتوي على النتائج والأدلة والإصلاحات الموصى بها واستدعاءات thinkMCP التي تستطيع أداتك استخدامها لجلب النتائج الكاملة وقواعد التقييم. وتعدّل أداتك نسختك المحلية من الشيفرة ضمن اشتراكها الخاص، فلا يُستهلك أي رصيد من Think4Ever.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>مهم:</strong> تدقّق المراجعة دائمًا نسخة الشيفرة الموجودة في مساحة عمل Think4Ever. وإذا أصلحت الأمور محليًا، فأعد استيراد الشيفرة أو اكتبها مجددًا عبر واجهة الملفات البرمجية قبل أن تشغّل المراجعة من جديد. وإلا فستقيّم المراجعة التالية الشيفرة القديمة.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 تحقق وحافظ على التحصين</h3>

<p class="mt-4">لا توجد خطوة تحقق منفصلة: المراجعة التالية هي التحقق. اضغط <strong>Run again</strong> بعد كل جولة إصلاحات وقبل كل إصدار. يكشف ذلك التراجعات، مثل سرّ عاد إلى الشيفرة أو فحص صلاحيات أُزيل. تبقى التشغيلات السابقة في سجل المراجعات لتقارن الدرجات عبر الزمن، ويصدّر <strong>PDF</strong> أي تقرير لمشاركته مع فريقك أو مع عميل.</p>

<p class="mt-4">يقرأ التحصين للإنتاج الشيفرة لكنه لا يبني التطبيق ولا يشغّله ولا يختبره. ويكمّله أمران:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>وكيل الاختبار (انظر «اختبر التطبيق») يجرّب التطبيق الحي بعد نشر الإصلاحات.</li>
<li>اختبار اختراق قبل أي إصدار كبير، لأن اختبار الاختراق يهاجم التطبيق وهو يعمل، وهو ما لا تستطيعه المراجعة الساكنة.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ما الذي يستحق تدقيقًا خاصًا في تطبيق Emergent</h3>

<p class="mt-4">تستحق بعض أجزاء هذا النقل عناية إضافية عند قراءة التقرير:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>قاعدة البيانات.</strong> قاعدة الشبكة في MongoDB لديك مفتوحة على <code>0.0.0.0/0</code>، فاسم مستخدم قاعدة البيانات وكلمة مروره هما ما يحميها. تعامل مع أي نتيجة تتعلق بطريقة التعامل مع سلسلة الاتصال أو بيانات الاعتماد على أنها عاجلة.</li>
<li><strong>تسجيل الدخول.</strong> لم تنتقل صفحة تسجيل الدخول في Emergent مع تطبيقك. وإذا طلبت من وكيل المطوّر إضافة تسجيل دخول خاص بك، فستبيّن نتائج الأمان هل المسارات والبيانات محمية به فعلًا.</li>
<li><strong>الملفات المرفوعة والأعمال الخلفية.</strong> الملفات المحفوظة على قرص الخادم مؤقتة، والمهام القائمة على مؤقّت لا تعمل (الخطوة 9). وتعني نتائج الموثوقية والبيانات في هذه المجالات عادةً إضافة خدمة تخزين أو نقل العمل إلى مكان آخر.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">من المفيد معرفته</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>لا يحل محل الفحص الأمني الخاص بمنصتك. واصل استخدامه؛ فالتحصين للإنتاج يضيف المحاور الثمانية الأخرى ويعمل على شيفرة من أي مصدر.</li>
<li>التقرير ليس شهادة SOC 2. إنه دليل على ما فُحص وما وُجد. أما SOC 2 فهو إفادة صادرة عن مدقق مستقل. وتغطي الفحوص SEC-03 وSEC-09 وPRIV-01 وPRIV-02 ضوابط تفحصها مراجعات SOC 2 وGDPR.</li>
<li>يمكنك أتمتته. ابدأ تشغيلًا عبر <code>POST /v1/projects/{id}/hardening/run</code> باستخدام رمز وصول بنطاق <code>agents:submit</code> (وتتطلب قراءة المراجعة <code>projects:read</code>). ويمكن حصر الرموز في مشاريع محددة. ويعيد <code>get_hardening_checklist</code> مع <code>include_instructions</code> قائمة الفحص وقواعد التقييم عبر واجهة API أو MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">نصائح وأسئلة شائعة</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل يمكنني نقل تطبيق Emergent الخاص بي على الخطة المجانية؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>ميزة <strong>Save to GitHub</strong> في Emergent ضمن خططها المدفوعة. وفي الخطة المجانية تعرض Emergent الملفات لكنها لا تسلّمها، لذا لا يمكنك إخراج الشيفرة عبر GitHub.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل ستنتقل سجلاتي والملفات المرفوعة معي؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>لا. لا تسمح Emergent بالوصول إلى قاعدة بياناتها من الخارج، فتبقى السجلات والملفات المرفوعة هناك. وتبدأ قاعدة MongoDB الجديدة فارغة، ويجهّز التطبيق فيها ما يحتاج إليه بنفسه.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>لماذا تقبل قاعدة البيانات الاتصالات من 0.0.0.0/0؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>يعمل تطبيقك على مضيف لا يملك عناوين ثابتة، لذا يجب أن تقبل قاعدة البيانات الاتصالات من أي مكان. واسم مستخدم قاعدة البيانات وكلمة مروره هما ما يحميها.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل تحتفظ Think4Ever بسلسلة الاتصال الخاصة بي؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>لا. تذهب مباشرة إلى المكان الذي يعمل فيه تطبيقك. ولهذا تطلبها Think4Ever منك مرة أخرى عندما تشغّل التطبيق بعد إيقاف.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>كان تسجيل الدخول عندي من Emergent. ماذا أفعل الآن؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>صفحة تسجيل الدخول في Emergent تخص Emergent ولا تُنقل. اطلب من وكيل المطوّر في Think4Ever إضافة تسجيل دخول خاص بك.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>هل أنت مستعد لنقل تطبيقك؟</strong> ابدأ مجانًا عبر <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>، واختر <strong>Analyze existing code</strong>، وانقل مشروع Emergent الخاص بك.</p>
</section>
