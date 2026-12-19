---
title: 'كيفية جعل تطبيقات "vibe-coded" جاهزة للإنتاج'
date: '2026-10-15'
seoTitle: "كيفية جعل تطبيق vibe-coded جاهزًا للإنتاج (قائمة فحص)"
description: 'دقّق أي تطبيق مبني بالذكاء الاصطناعي من حيث الأمان والإعدادات والموثوقية والبيانات والنشر وأصلح الثغرات قبل الإطلاق عبر التحصين للإنتاج.'
category: 'التطوير'
readTime: '6 دقائق قراءة'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">تعرف السبب بالفعل؟ انتقل إلى التعليمات خطوة بخطوة &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">لماذا لا تكون تطبيقات vibe-coded جاهزة للمؤسسات</h2>

<p>تستطيع أدوات منشئ تطبيقات بالذكاء الاصطناعي مثل Lovable وEmergent تحويل فكرة إلى تطبيق عامل خلال ساعات. لكن هذه السرعة تأتي من بناء <strong>المسار المثالي</strong>: السيناريو الذي يتصرف فيه كل مستخدم كما هو متوقع، وتستجيب كل خدمة، ويبقى الضغط منخفضًا. أما التطبيقات المؤسسية فيجب أن تصمد أمام سوء الاستخدام، وتعطل الاعتماديات، وطفرات الزيارات، وأن تظل قابلة للصيانة بيد المهندسين الذين يرثونها.</p>

<p class="mt-4">ولتشغيل عرض تجريبي بسرعة، غالبًا ما تلجأ التطبيقات المبنية بـ "vibe coding" إلى اختصارات لا مكان لها في الأنظمة المؤسسية:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>الواجهة الأمامية تخاطب قاعدة البيانات مباشرة.</strong> يقرأ المتصفح البيانات ويكتبها مباشرة، ولا يحميه سوى قواعد على مستوى الصفوف في قاعدة البيانات، دون طبقة خادم تفرض منطق الأعمال أو تفحص الأذونات أو تتحقق من المدخلات.</li>
<li><strong>الثقة تعيش في المتصفح.</strong> يرسل العميل الهوية أو الأدوار أو الأسعار، ما يمكّن المستخدم من تعديلها.</li>
<li><strong>الأسرار والإعدادات مكتوبة ضمن الشيفرة.</strong> تقبع مفاتيح API داخل الشيفرة، ولا تُفصل التهيئة حسب البيئة.</li>
<li><strong>الإخفاقات غير معالجة.</strong> لا توجد إعادة محاولة أو بدائل احتياطية أو رسائل خطأ واضحة، وتتسرب تتبعات المكدس إلى المستخدمين.</li>
<li><strong>لا أحد يرى ما يجري.</strong> لا سجلات مهيكلة ولا تتبع للأخطاء ولا مقاييس أداء.</li>
<li><strong>بُني لمستخدم واحد.</strong> تنهار الحالة المخزنة في الذاكرة عند تشغيل التطبيق على أكثر من خادم، والقوائم غير مقسمة إلى صفحات.</li>
<li><strong>لا مسار واضح نحو الإنتاج.</strong> لا ترحيلات قاعدة بيانات مؤرخة بالإصدارات، ولا خط أنابيب CI، ولا نسخ احتياطية، ولا اختبارات، ولا دليل تشغيل.</li>
</ul>

<p class="mt-4">تساعد فحوصات ما قبل النشر الخاصة بتلك الأدوات، لكنها تفحص إعدادات أمان منصة واحدة فقط، ولا تغطي المتطلبات المؤسسية الأوسع: التهيئة، والموثوقية، والبيانات، وقابلية المراقبة، والأداء، والنشر، والاختبار، والخصوصية.</p>

<p class="mt-4">تسد ميزة <strong>Think4Ever Production Hardening</strong> هذه الفجوة؛ إذ تدقق أي قاعدة شيفرة، سواء كانت من Lovable أو Emergent أو وكيل برمجة أو فريق تقليدي، وفق قائمة فحص للجاهزية للإنتاج. وتحصل على درجة تقييم، وأدلة موثقة لكل نتيجة، وإصلاحات تعتمدها قبل تعديل أي شيء.</p>

<p class="mt-4">للمزيد: <a href="/ar/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">من النموذج الأولي إلى الإنتاج</a> و<a href="/docs/production_hardening/" class="text-blue-600 hover:underline">توثيق التحصين للإنتاج</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ما الذي يفحصه التحصين للإنتاج (Production Hardening)</h2>

<p>تغطي المراجعة تسع ركائز، ولكل ركيزة وكيل مراجعة خاص بها ومجموعة من الفحوصات.</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">الركيزة</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">الفحوصات</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">الثغرات الشائعة في تطبيقات vibe-coded</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">الأمان (Security)</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">قواعد أمان صفوف متساهلة، غياب التفويض على الخادم، جلسات ضعيفة، أسرار مكشوفة، غياب تحديد المعدل أو ترويسات الأمان</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">البيانات وقاعدة البيانات (Data &amp; Database)</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">غياب الترحيلات المؤرخة بالإصدارات، اتصالات غير محدودة، قيود وفهارس مفقودة، غياب النسخ الاحتياطية</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">قابلية المراقبة (Observability)</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">غياب التسجيل المهيكل، أو معرّفات الارتباط، أو تتبع الأخطاء، أو المقاييس</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">الموثوقية ومعالجة الأخطاء (Reliability &amp; Error Handling)</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">استثناءات غير معالجة، تسرب تتبعات المكدس، غياب البديل الاحتياطي عند فشل اعتمادية</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">الأداء والقابلية للتوسع (Performance &amp; Scalability)</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">حالة في الذاكرة تنهار عبر النسخ المتعددة، قوائم غير مقسمة إلى صفحات، استعلامات N+1، مهام بطيئة ضمن الطلب</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">البناء والنشر والعمليات (Build, Deploy &amp; Operations)</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">بيئات تشغيل غير مثبتة الإصدار، غياب CI، حاويات تعمل بصلاحية root مع أسرار مدمجة، غياب دليل التشغيل</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">الإعدادات والبيئة (Configuration &amp; Environment)</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">معاملات مضمنة في الشيفرة، متغيرات بيئة غير متحقق منها، انحراف في الإعدادات</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">الاختبار والجودة (Testing &amp; Quality)</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">تغطية اختبار آلي ضئيلة أو معدومة</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">الخصوصية والامتثال (Privacy &amp; Compliance)</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">عدم تقليل أو تشفير البيانات الشخصية، غياب مسار الحذف، غياب سجل تدقيق للإجراءات الحساسة</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">لكل ركيزة قائمة فحص خاصة بها تتضمن معرّفًا، وما يتطلبه الفحص، ودرجة خطورة افتراضية. وتُعد ركيزة الأمان هي الأكبر:</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="قائمة فحص ركيزة الأمان (SEC-01 إلى SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">توجد قوائم الفحص لجميع الركائز التسع في علامة التبويب <strong>Full checklist</strong>.</p>

<p class="mt-4">يحصل كل فحص على إحدى أربع نتائج، مع التعليل والملفات ونطاقات الأسطر التي استند إليها:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed (ناجح):</strong> الفحص مستوفى.</li>
<li><strong>Warning (تحذير):</strong> فجوة جزئية، مع درجة خطورة.</li>
<li><strong>Failed (فاشل):</strong> فجوة واضحة، مع درجة خطورة.</li>
<li><strong>Not applicable (غير منطبق):</strong> الفحص لا ينطبق على حزمتك التقنية، مثل أمان مستوى الصفوف عندما لا توجد قاعدة بيانات مكشوفة للعميل.</li>
</ul>

<p class="mt-6">تُحسب <strong>درجة الجاهزية للإنتاج (Production Readiness Score)</strong> كنسبة الفحوصات المنطبقة التي تنجح، مع احتساب التحذيرات بنصف نقطة، وتُصنّف من A إلى E:</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">لا تغيّر درجة الخطورة النتيجة الحسابية، بل تحدد ترتيب الأولوية في الإصلاح.</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="مقياس تصنيف الجاهزية للإنتاج (A إلى E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>مثال من المدونة:</strong> جرت مراجعة تطبيق مراسلة مبني بـ React عبر Lovable، وهو <strong>Natter</strong> (86 ملفًا)، في أقل من ست دقائق وحصل على <strong>57، بتقدير D</strong>. وكانت النتيجة الأكثر إلحاحًا أن هوية المستخدم تُرسل بالكامل من المتصفح، بحيث يستطيع أي مستخدم انتحال شخصية مستخدم آخر. ولأن التطبيق لم يمتلك قاعدة بيانات، لم يكن لفحص يركز على أمان مستوى الصفوف أن يكتشف شيئًا.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="مراجعة التحصين للإنتاج لتطبيق Natter" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">خطوة بخطوة</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">الخطوة 1: ابدأ مشروع تحصين</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>في شاشة الترحيب في Think4Ever (<em>"ما الذي تحتاج إلى فهمه أو تغييره؟"</em>)، اختر <strong>Production hardening &rarr; Harden a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="اختر Production hardening في شاشة الترحيب" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>أحضر قاعدة الشيفرة بإحدى ثلاث طرق:</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP:</strong> لاستخدام مشروع محلي دون ربط حساب تحكم بالإصدارات</li>
<li><strong>Public GitHub URL:</strong> للصق رابط مستودع عام واختيار الفرع</li>
<li><strong>Connect a repository:</strong> لتفويض مستودع GitHub أو GitLab أو Bitbucket أو Git أو SVN ببيانات الاعتماد</li>
</ul>
<p class="mt-2">لتطبيق مبني في Lovable أو Emergent، اربط مستودع GitHub الذي يتزامن معه، أو صدّر الشيفرة كملف ZIP.</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="إدخال قاعدة الشيفرة لتحصينها" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">الخطوة 2: دع Think4Ever يرسم خريطة النظام</h3>

<p>تكتشف Think4Ever الحزمة التقنية وتبني مفهوم المشروع: تدفقات الأعمال (مع الدور والشاشة والبيانات لكل خطوة)، والأدوار والأذونات، وكائنات البيانات. وتُقيّم الفحوصات مقابل هذه الخريطة، فتفهم المراجعة ما يُفترض أن يفعله التطبيق لا مجرد مظهر الشيفرة. وتنتظر المراجعة حتى تكتمل الخريطة.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="بناء المفهوم انطلاقًا من قاعدة الشيفرة" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">الخطوة 3: شغّل المراجعة</h3>

<p>يتولى وكيل مراجعة واحد لكل ركيزة فحص عناصرها. يقرأ كل وكيل ملخص المفهوم وشجرة الملفات والملفات الأساسية مثل قوائم الاعتماديات وDockerfile وإعدادات CI وREADME ونقاط الدخول، ويمكنه طلب المزيد من ملفات المصدر. يُحدّث التقدم لحظيًا، ويمكنك إغلاق النافذة أثناء التشغيل.</p>

<p class="mt-4">المراجعة عبارة عن <strong>قراءة ساكنة للشيفرة المصدرية</strong>؛ ولا تبني تطبيقك أو تشغّله أو تختبره. كما تُخفى القيم الموجودة في ملفات <code>.env</code> عن المراجعين، فلا يرون سوى أسماء المتغيرات.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="مراجعة قاعدة الشيفرة للجاهزية للإنتاج" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">الخطوة 4: اقرأ التقرير</h3>

<p>يعرض رأس التقرير الدرجة والتقدير، وعدد الفحوصات في كل حالة، وملخصًا بلغة واضحة لأكثر المشكلات إلحاحًا، والحزمة التقنية المكتشفة، وعدد الملفات المفحوصة، والنموذج المستخدم. استخدم <strong>Report Filters</strong> لعرض الفحوصات الفاشلة أو التحذيرات أو الناجحة أو غير المنطبقة. وتستشهد كل نتيجة بالملفات والأسطر التي استندت إليها.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="درجة الجاهزية للإنتاج وملخص النتائج" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">استخدم زر <strong>PDF</strong> لتصدير التقرير لفريقك أو للمدققين. وتبقى الجولات السابقة محفوظة في سجل المراجعات.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="تقرير المراجعة الكامل وزر Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">الخطوة 5: أصلح النتائج</h3>

<p>انقر على <strong>Fix findings</strong> لإصلاح كل فحص فاشل بالإضافة إلى التحذيرات الحرجة وعالية الخطورة، بحد أقصى 12 في المرة الواحدة، أو انقر على <strong>Fix this check</strong> لنتيجة واحدة. ثم اختر من يتولى التنفيذ:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="النقر على Fix findings" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="اختيار طريقة إصلاح النتائج" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">وكيل التطوير في Think4Ever</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">وكيل البرمجة الخاص بك</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">الآلية</td>
<td class="p-3 border border-gray-200">يعمل في وضع DEV داخل Think4Ever</td>
<td class="p-3 border border-gray-200">انسخ طلب الإصلاح إلى Claude Code أو Cursor أو Codex</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">التحكم</td>
<td class="p-3 border border-gray-200">يعرض خطة تسرد كل ملف سينشئه أو يعدّله أو يحذفه وأي فحص يصلحه كل تغيير. لا يتغير شيء حتى تنقر على <strong>Confirm &amp; Apply</strong></td>
<td class="p-3 border border-gray-200">تعدّل أداتك نسختك المحلية وفق قواعد الموافقة الخاصة بها</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">التكلفة</td>
<td class="p-3 border border-gray-200">يستخدم رصيد Think4Ever</td>
<td class="p-3 border border-gray-200">يستخدم اشتراكك الخاص، دون استهلاك رصيد Think4Ever</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">حفظ النتيجة</td>
<td class="p-3 border border-gray-200">يكتب في ملفات مساحة العمل. اعتمد التغييرات وادفعها من <strong>Version Control</strong></td>
<td class="p-3 border border-gray-200">أعد استيراد الشيفرة المصححة إلى Think4Ever قبل إعادة تشغيل المراجعة</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="مراجعة التغييرات المخططة والنقر على Confirm and Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">يتضمن طلب الإصلاح للأدوات الخارجية النتائج والأدلة والتوصيات واستدعاءات Think MCP التي تجلب النتائج الكاملة وقواعد التقييم.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">الخطوة 6: أعد التشغيل قبل كل إصدار</h3>

<p>انقر على <strong>Run again</strong> بعد كل جولة إصلاحات وقبل كل إصدار. تتحقق الجولة الجديدة من إصلاحاتك وتكتشف التراجعات، مثل سر تسلّل مجددًا أو فحص تفويض أُزيل. ويمكنك أيضًا تشغيل الجولات عبر REST API (<code>POST /v1/projects/{id}/hardening/run</code>) أو عبر MCP، مثلًا من خط أنابيب CI.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">المسار الموصى به نحو الإنتاج</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>شغّل فحص الأمان الخاص بمنشئ التطبيقات لديك، مثل فحوصات ما قبل النشر في Lovable.</li>
<li>حصّن التطبيق عبر Think4Ever عبر جميع الركائز التسع.</li>
<li>أعد تشغيل مراجعة Think4Ever قبل كل إصدار.</li>
<li>أجرِ اختبار اختراق قبل الإصدارات الرئيسية.</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">الأسئلة الشائعة</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل يغني هذا عن الفحص المدمج في منشئ التطبيقات؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>لا. واصل استخدامه. يغطي التحصين للإنتاج جميع الركائز التسع، وليس الأمان وحده، ويعمل على الشيفرة من أي مصدر.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل يُعد التقرير شهادة امتثال SOC 2؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>لا. إنه دليل على ما جرى فحصه واكتشافه، مما يساعد في مراجعات SOC 2 وGDPR، لكنه ليس تصديقًا من مدقق مستقل.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل يحل محل اختبار الاختراق؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>لا. إنه يقرأ الشيفرة المصدرية دون تشغيل التطبيق. أجرِ اختبار اختراق قبل الإصدارات الرئيسية.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>ماذا يحدث لشيفرتي؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>لا تقرأ المراجعة سوى النسخة المستوردة إلى مساحة عملك في Think4Ever، ولا تتصل أبدًا بجهازك أو مستودعك الأصلي. ويرى المراجعون ملخصًا وشجرة الملفات ومجموعة محدودة من الملفات مع إخفاء قيم <code>.env</code>. ولا تُقرأ الملفات التي يتجاوز حجمها 400 KB مطلقًا.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل يجب أن أصلح كل شيء داخل Think4Ever؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>لا. يمكنك إرسال النتائج إلى Claude Code أو Cursor أو Codex وإصلاحها في بيئتك الخاصة دون استخدام رصيد Think4Ever. راجع <a href="/ar/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">كيفية التصميم في Think والبرمجة في Claude</a> لربط أداتك.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل سترتفع الدرجة بعد إصلاح المشكلات؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>أعد تشغيل المراجعة. تُحفظ كل جولة بدرجتها وأحكامها الخاصة، لتتمكن من تتبع التقدم ورصد أي تراجعات.</p>
</div>
</details>
</div>
</section>

</div>