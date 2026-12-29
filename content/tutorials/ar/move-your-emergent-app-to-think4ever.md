---
title: 'انقل تطبيقك من Emergent إلى Think4Ever واحصل على تقرير Production Hardening'
seoTitle: 'من Emergent إلى Think4Ever: Production Hardening'
date: '2026-12-17'
description: 'صدّر شيفرة تطبيقك من Emergent واستوردها في Think4Ever واحصل على تقرير Production Hardening بدرجة وملاحظات موثقة وإصلاحات.'
author: 'Sunil'
category: 'الترحيل'
readTime: '6 دقيقة قراءة'
hideThumbnail: true
---

<section>
<p class="mt-4">صدّر الشيفرة مرة واحدة واستوردها مرة واحدة، ودع تسعة وكلاء مراجعين يفحصونها. تحصل على درجة جاهزية، وحكم على كل فحص، والملفات التي تستند إليها كل ملاحظة.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="ملخص جاهزية الإنتاج من تقرير نموذجي: الدرجة 33، التقدير E، مع 14 فحصًا فاشلًا و20 تحذيرًا وفحصين ناجحين و3 لا تنطبق" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">قبل أن تبدأ</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>مشروع على Emergent ضمن خطة مدفوعة. في الخطة المجانية يعرض Emergent الملفات لكنه لا يسلّمها.</li>
<li>حساب على GitHub</li>
<li>حساب على Think4Ever. <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">سجّل في think4ever.com</a>. الخطة المجانية Think Free بلا رسوم منصة وتتضمن 500 رصيد ومشروعًا واحدًا يُستخدم بمفتاح الذكاء الاصطناعي الخاص بك.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ما الذي ينتقل</h2>

<p class="mt-4">شيفرتك فقط: جزء الويب بلغة React وخادم Python. لا تحتاج إلى إعداد قاعدة بيانات MongoDB للحصول على التقرير.</p>
<p class="mt-4">تبقى السجلات والملفات المرفوعة ومفتاح الذكاء الاصطناعي وصفحة تسجيل الدخول الخاصة بـ Emergent داخل Emergent.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 1: أخرج الشيفرة من Emergent</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>في Emergent، افتح مشروعك.</li>
<li>اضغط <strong>+</strong> أسفل يسار مربع الرسائل واختر <strong>Save to GitHub</strong>.</li>
<li>اسمح لـ Emergent باستخدام حسابك على GitHub، واختر مستودعًا أو أنشئه، ثم اضغط <strong>Save</strong>. دوّن اسم الفرع إذا طُلب منك.</li>
<li>افتح المستودع على GitHub. إذا كان <strong>عامًا</strong> فانسخ عنوانه. وإذا كان <strong>خاصًا</strong> فاختر <strong>Code → Download ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="قائمة علامة الجمع في مربع رسائل Emergent مع تمييز Save to GitHub" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">يوجد Save to GitHub في قائمة + بمربع الرسائل.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 2: انقل الشيفرة إلى Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>في Think4Ever، أنشئ مشروعًا جديدًا. في الشاشة الأولى ابحث عن <strong>Production hardening</strong> واختر <strong>Harden a project</strong>.</li>
<li>اختر مصدر الشيفرة:
<ul class="list-disc pl-6 mt-2 space-y-2">
<li><strong>Public GitHub URL</strong> للمستودع العام. الصق عنوانه واختر الفرع الذي حفظت فيه.</li>
<li><strong>Upload a ZIP</strong> للمستودع الخاص. اختر ملف ZIP من الخطوة 1.</li>
</ul>
</li>
<li>اضغط <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="الشاشة الأولى في Think4Ever مع تمييز بطاقة Production hardening" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">اختر Production hardening وليس Analyze existing code.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="اختيار قاعدة الشيفرة المراد تحصينها مع تمييز Upload a ZIP وPublic GitHub URL" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">اختر ملف ZIP أو عنوان GitHub العام.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="رفع المشروع كملف ZIP مع اختيار الملف وتمييز زر Import" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">مع ملف ZIP: اختر الملف ثم Import.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 3: دع المراجعة تعمل</h2>

<p class="mt-4">تبدأ المراجعة تلقائيًا بعد الاستيراد. يرسم Think4Ever أولًا خريطة تطبيقك: تقنياته (React وPython وMongoDB) ومسارات العمل والأدوار والصلاحيات وكائنات البيانات.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="رسالة: يجري بناء المفهوم من قاعدة الشيفرة، وتبدأ مراجعة Production Hardening مباشرة بعد ذلك" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">ثم يعمل تسعة وكلاء مراجعين على قائمة الفحص، واحد لكل مجال: الأمان، والإعدادات والبيئة، والموثوقية ومعالجة الأخطاء، والبيانات وقاعدة البيانات، وقابلية المراقبة، والأداء وقابلية التوسع، والبناء والنشر والتشغيل، والاختبار والجودة، والخصوصية والامتثال.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="مراجعة جارية عند 44 بالمئة، مع تعليم المجالات المنتهية وظهور النتائج في القائمة" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">تظهر الفحوصات مع انتهاء كل مجال. يمكنك إغلاق النافذة وتستمر المراجعة.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>تبقى قيم .env خارج المراجعة.</strong> لا يرى المراجعون سوى أسماء المتغيرات. ولا يُرسل المستودع كاملًا إلى النموذج أبدًا.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 4: اقرأ تقريرك</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>ابدأ بالملخص في الأعلى. يعرض درجتك وتقديرك وعدد الفحوصات لكل حالة وأكثر المشكلات إلحاحًا.</li>
<li>استخدم المرشحات أعلى القائمة. افتح <strong>Failed</strong> أولًا ثم <strong>Warnings</strong>.</li>
<li>افتح أي فحص لترى الملاحظة والملفات والأسطر المعنية والإصلاح الموصى به.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="قائمة فحص التقرير بمرشحات الفاشلة والتحذيرات والناجحة وغير المنطبقة، وتعرض فحوصات الأمان" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">قائمة الفحص من تقرير نموذجي لتطبيق آخر، مع المرشحات في الأعلى.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">معنى كل حالة</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed (ناجح)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">تُظهر الشيفرة أن الفحص مستوفى.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning (تحذير)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">مستوفى جزئيًا مع تحديد درجة الخطورة.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed (فاشل)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">غير مستوفى مع تحديد درجة الخطورة.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable (لا ينطبق)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">لا يناسب تطبيقك. لا يدخل في الدرجة.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">معنى كل تقدير</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">التقدير</th><th class="py-3 px-4 font-semibold text-gray-900">الدرجة</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90 فأكثر</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">من 75 إلى 89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">من 60 إلى 74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">من 40 إلى 59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">أقل من 40</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">كيف تُحسب الدرجة</h3>

<p class="mt-4">يُحسب الفحص الناجح بواحد، والتحذير بنصف، والفاشل بصفر. والدرجة هي هذا المجموع كنسبة مئوية من كل الفحوصات المقيّمة.</p>

<p class="mt-4">في التقرير النموذجي فحصان ناجحان و20 تحذيرًا و14 فاشلًا: (2 + 10) ÷ 36 = <strong>33</strong>. لا تغيّر الخطورة الدرجة. استخدمها لتحديد ما تصلحه أولًا.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ما ينبغي تدقيقه في تطبيق Emergent</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>الوصول إلى قاعدة البيانات:</strong> تعامل بصفة عاجلة مع الملاحظات حول طريقة تعامل الشيفرة مع سلسلة اتصال MongoDB أو كلمة المرور.</li>
<li><strong>تسجيل الدخول:</strong> إذا كان تطبيقك يستخدم صفحة دخول Emergent فخطط لصفحة خاصة بك. تُظهر ملاحظات الأمان ما إذا كانت الصفحات والبيانات محمية.</li>
<li><strong>الرفع والمهام المجدولة:</strong> تعني ملاحظات الموثوقية والبيانات هنا عادةً إضافة تخزين للملفات أو نقل العمل إلى مكان آخر.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 5: أصلح الملاحظات</h2>

<p class="mt-4">أصلح ملاحظة واحدة عبر <strong>Fix this check</strong> داخل الفحص المفتوح. أو اضغط <strong>Fix findings</strong> أسفل التقرير لإرسال كل الفحوصات الفاشلة مع التحذيرات الحرجة والعالية، حتى 12 في المرة الواحدة.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="فحص مفتوح يعرض الملاحظة والدليل والتوصية مع تمييز زر Fix this check" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">فحص مفتوح: الملاحظة والدليل والتوصية وFix this check.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="شريط أسفل التقرير بعدد الملاحظات الجاهزة للإصلاح مع تمييز زر Fix findings" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">يرسل Fix findings الأهم منها دفعة واحدة.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">اختر من يُصلح</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">وكلاء Think4Ever (وضع DEV)</th><th class="py-3 px-4 font-semibold text-gray-900">أداة البرمجة الخاصة بك عبر MCP</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>ما الذي تفعله</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">اقرأ التغييرات المخطط لها ثم اضغط <strong>Confirm &amp; Apply</strong> أو <strong>Reject</strong>.</td>
<td class="py-3 px-4 text-gray-800 align-top">انسخ طلب الإصلاح إلى Claude Code أو Cursor أو Codex أو أداة MCP أخرى.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>أين تتغير الشيفرة</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">في مساحة عملك على Think4Ever</td>
<td class="py-3 px-4 text-gray-800 align-top">في نسختك المحلية</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>التكلفة</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">رصيد Think4Ever</td>
<td class="py-3 px-4 text-gray-800 align-top">اشتراكك الخاص، دون رصيد</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>قبل المراجعة التالية</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">لا شيء</td>
<td class="py-3 px-4 text-gray-800 align-top">استورد الشيفرة المعدّلة مجددًا، وإلا ستقيّم المراجعة الشيفرة القديمة.</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="كيف تريد الإصلاح: Claude Code أو Cursor أو Codex أو وكلاء Think4Ever في وضع DEV" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">اختر أداتك أو وكلاء Think4Ever.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="التغييرات المخطط لها ملفًا بملف مع زري Reject وConfirm and Apply" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">تسرد الخطة كل ملف. لا يتغير شيء قبل تأكيدك.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>لا تظهر الإصلاحات في Emergent من تلقاء نفسها.</strong> لا ينفّذ الوكلاء عملية commit نيابة عنك. لحفظ الإصلاحات نفّذ commit وpush من نافذة <strong>Version Control</strong>. وإذا كنت تواصل البناء في Emergent أيضًا، فاسحب هناك أحدث نسخة من GitHub قبل استخدام Save to GitHub مجددًا حتى لا تتعارض النسختان.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 6: أعد التشغيل وصدّر التقرير</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>اضغط <strong>Run again</strong>. تُظهر المراجعة الجديدة ما إذا نجحت إصلاحاتك.</li>
<li>قارن الدرجة الجديدة بالمرات السابقة في السجل.</li>
<li>كرر الخطوتين 5 و6 حتى ترضى بالنتيجة.</li>
<li>اضغط <strong>PDF</strong> لتصدير التقرير ومشاركته.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="أعلى التقرير مع سهم يشير إلى Run again وتمييز زر PDF" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">يوجد Run again وPDF في أعلى التقرير على اليمين.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 7: انشر التطبيق</h2>

<p class="mt-4">تطبيقك ليس متاحًا على الإنترنت بعد. افتح <strong>Publish App</strong> (في Dev Mode يوجد في قائمة <strong>Run</strong>، وفي Design Mode ضمن <strong>MCP &amp; Tools</strong>)، واختر عنوانًا ثم اضغط <strong>Publish</strong>. يستغرق ذلك من دقيقة إلى دقيقتين ويعمل التطبيق عبر HTTPS. إذا كان تطبيقك يستخدم Supabase فاربطه في النافذة نفسها. كل مشروع تحتفظ به يستهلك 90 رصيدًا شهريًا، وتتضمن خطة Think Free مشروعًا واحدًا دون تكلفة.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">من المفيد أن تعرف</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>تقرأ المراجعة الشيفرة فقط.</strong> فهي لا تبني تطبيقك ولا تشغّله ولا تختبره، ولا ترى إعدادات قاعدة البيانات. لا تُقرأ الملفات الأكبر من 400 KB.</li>
<li><strong>ليست شهادة SOC 2.</strong> إنها دليل على ما جرى فحصه. تغطي SEC-03 وSEC-09 وPRIV-01 وPRIV-02 ضوابط تدققها مراجعات SOC 2 وGDPR.</li>
<li><strong>لا تغني عن الفحص الأمني أو اختبار الاختراق.</strong> استخدمهما إلى جانب التقرير.</li>
<li><strong>يمكنك أتمتتها.</strong> استدعِ <code>POST /v1/projects/{id}/hardening/run</code> برمز يحمل النطاق <code>agents:submit</code>. وتتطلب قراءة النتائج <code>projects:read</code>.</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">أسئلة</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>كم تستغرق المراجعة؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>يعتمد ذلك على شيفرتك. استغرق التقرير النموذجي 3 دقائق و45 ثانية لـ 86 ملفًا.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>كم مرة ينبغي تشغيلها؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>بعد كل جولة إصلاحات وقبل كل إصدار.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل يمكنني ذلك على خطة Emergent المجانية؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>لا. يتطلب Save to GitHub خطة Emergent مدفوعة.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل تنتقل سجلاتي وملفاتي المرفوعة؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>لا. تُستورد الشيفرة فقط.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل Think4Ever تابع لشركة Emergent؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>لا.</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">تابع القراءة</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">توثيق Production Hardening</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">كيفية إضافة مطوّرين مشاركين ومتعاونين إلى مشروعك</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">كيفية بناء تطبيق انطلاقًا من النية في Think4Ever</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">قارن Think4Ever بمنشئي التطبيقات الآخرين بالذكاء الاصطناعي</a></li>
</ul>

</section>
