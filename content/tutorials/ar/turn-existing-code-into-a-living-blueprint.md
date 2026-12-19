---
title: "كيفية تحويل الشيفرة الحالية إلى مخطط حي"
date: '2026-10-10'
description: "تعلّم كيف تحلّل Think4Ever مستودعك الحالي وتنشئ مجموعة متكاملة من مصنوعات التصميم التي تبقى محدثة ومزامنة مع الشيفرة باستمرار."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">نظرة عامة</h2>
<p>يكتب المطوّرون الشيفرة أسرع من أي وقت مضى بمساعدة الذكاء الاصطناعي، وغالبًا ما يكون ذلك على حساب السياق المعماري وقواعد الأعمال. وتلتقط المراجعات اليدوية للشيفرة والاختبارات بعض المشكلات، لكنها تعتمد على مستندات تصميم يُحدّثها شخص ما يدويًا. تحلّل Think4Ever مستودعك الحالي وتنشئ <strong>المخطط الحي</strong>: مجموعة متكاملة من مصنوعات التصميم التي تبقى متزامنةً ومحدّثة مع الشيفرة.</p>

<p class="mt-4">وانطلاقًا من شيفرتك، تبني Think4Ever:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>مواصفات المتطلبات</strong></li>
<li><strong>البنية الوظيفية:</strong> كل شاشة وتدفق، من البداية إلى النهاية</li>
<li><strong>البنية التقنية للتطبيق:</strong> واجهة المستخدم الأمامية، وواجهات API الخلفية، ونموذج البيانات، مع ربط كل كتلة بملفاتها</li>
<li><strong>خريطة المفاهيم:</strong> خريطة نظام للشاشات وكتل البناء، مع ملخصات بلغة واضحة</li>
<li><strong>تدفقات الأعمال</strong> و<strong>قواعد الأعمال</strong></li>
<li><strong>تصاميم واجهة المستخدم</strong> و<strong>كائنات البيانات</strong></li>
<li><strong>الأدوار والأذونات</strong>، إضافةً إلى خرائط التكامل، ونقاط نهاية API، وأحداث الحالة ودورة الحياة، والمهام المجدولة، والبيئات والإعدادات</li>
</ul>

<p class="mt-4">استخدمه لإدماج المطوّرين الجدد، أو لمراجعة نظام قبل تعديله، أو لجلب تطبيق قائم إلى Think4Ever بحيث يظل أي عمل جديد ملتزمًا بالتصميم.</p>

<p class="mt-4">يتتبع هذا الدليل التعليمي نموذج <a href="https://github.com/OpenAPITools/openapi-petstore" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAPI Petstore</a> العام، وهو واجهة API مبنية بـ Spring Boot للحيوانات الأليفة والطلبات والمستخدمين. يُعد تحليل الشيفرة الحالية إحدى نقطتي البداية، أما الأخرى فهي التصميم انطلاقًا من القصد والمشروحة في <a href="/ar/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">كيفية بناء تطبيق انطلاقًا من القصد</a>. وتؤدي كلتاهما إلى المخطط الحي نفسه.</p>

<p class="mt-4"><strong>شاهده أولًا:</strong> اطّلع على المسار الكامل في فيديو <a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">الشيفرة &rarr; التصميم</a> الذي تبلغ مدته دقيقتان، والمتوفر أيضًا على الصفحة الرئيسية لموقع <a href="/ar/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 1: أدخل شيفرتك</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>اختر Analyze existing code.</strong> عند بدء مشروع، تسألك Think4Ever: <em>"ما الذي تحتاج إلى فهمه أو تغييره؟"</em> اختر <strong>Analyze existing code &rarr; Analyze a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-1.jpg" alt="ما الذي تحتاج إلى فهمه أو تغييره؟" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>وجّه Think4Ever إلى المستودع.</strong> يستورد هذا الدليل من رابط GitHub عام. أدخل <strong>Repository URL</strong>، مثل <code>https://github.com/OpenAPITools/openapi-petstore.git</code>، و<strong>Branch</strong>، مثل <code>main</code>.</li>
<li><strong>انقر على Import.</strong> تنزّل Think4Ever لقطةً من المستودع إلى مجلد مشروعك وتبدأ برسم خريطة النظام.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-2.jpg" alt="الاستيراد من رابط GitHub عام" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 2: دع Think4Ever يحلّل الشيفرة</h2>
<p>تقرأ Think4Ever قاعدة الشيفرة ملفًا تلو الآخر وتبني المفهوم وتدفقات الأعمال وكائنات البيانات والأذونات أثناء تقدمها. ويُظهر شريط في الأعلى نسبة التقدم، مثل <strong>0/26 ملف</strong>. أبقِ الصفحة مفتوحة: يتزامن المفهوم تلقائيًا عند انتهاء التحليل.</p>

<p class="mt-4">وأثناء العمل، تمتلئ خريطة بنية المشروع (<strong>Project Structure Map</strong>). تُجمّع الشيفرات المترابطة في مجالات، مثل Pet Inventory Management وOrder Management وUser Account Management. وتُكتب كل نتيجة بلغة واضحة، وتُوسم بالمجال والدور والتقنية، وتُربط بملفات المصدر التي جاءت منها.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-3.jpg" alt="خريطة بنية المشروع" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">وعند انتهاء التحليل، يكون لديك مخطط تطبيق متكامل لقاعدة الشيفرة. وتوضح الخطوة التالية كيفية استكشافه.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 3: استكشف المخطط</h2>
<p>يُنظّم المخطط في علامات تبويب أعلى المشروع: <strong>Requirements</strong> و<strong>Functional Architecture</strong> و<strong>Concept</strong> و<strong>Business Flows</strong> و<strong>Roles &amp; Permissions</strong> و<strong>Business Rules</strong> و<strong>UI Designs</strong> وغيرها. وبالنسبة لتطبيق Petstore، رصدت Think4Ever 10 شاشات، و10 تدفقات أعمال، و11 قاعدة أعمال، و6 كائنات بيانات، و4 أدوار.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">الشاشات وكتل البناء</h3>
<p>تُعد علامة التبويب <strong>Concept</strong> خريطة نظام لكل وحدة برمجية وكيفية ارتباط الكتل ببعضها. ابدأ بالعرض الكامل للحصول على نظرة سريعة، ثم قرّب أي عقدة للتعمق. استخدمها لفهم التصميم ككل، والتحقق من اكتماله وظيفيًا، ورسم خريطة الاعتماديات.</p>

<p class="mt-4">تعرض كل شاشة وكتلة الحقول والأزرار والروابط التي تضمها. وظهر تطبيق Petstore في أربع وحدات: API Portal &amp; Auth وPet Management وStore &amp; Orders وUser Management. كما تظهر رحلة العميل: التفويض، والتصفح، وعرض حيوان أليف، وتقديم طلب، وإدارته.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-4.jpg" alt="خريطة النظام في علامة تبويب Concept" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">افتح أي كتلة لقراءة ملخصها (<strong>Summary</strong>): ما الذي يمكنك فعله على الشاشة، وموضعها في التطبيق، ومن يستخدمها، ونقاط مهمة معرفتها. ويمكنك نسخ الملخص أو إعادة بنائه.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-5.jpg" alt="نافذة الملخص" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">البنية الوظيفية والتقنية</h3>
<p>ترسم علامة التبويب <strong>Functional Architecture</strong> خريطة مفهوم التطبيق الكامل: جميع الشاشات والتدفقات من البداية إلى النهاية. فلم تعد بحاجة إلى قراءة الشيفرة لفهم ما يفعله التطبيق.</p>

<p class="mt-4">وتغطي <strong>البنية التقنية للتطبيق</strong> الحزمة الكاملة: واجهة المستخدم الأمامية، وواجهات API الخلفية، ونموذج البيانات. وتُجمع المكوّنات حسب الطبقة، مثل العميل وخادم الويب/API وخدمات التطبيق ومخزن البيانات والأمان والتفويض وCI/CD والنشر. وتدرج كل كتلة تقنياتها وتربطها بالملفات والسكربتات ووحدات الإعداد المحددة الكامنة خلفها. انقر على أي مجموعة لرؤية بيئة التشغيل ومكوّناتها وملفات مصدرها وعلاقاتها.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-6.jpg" alt="البنية التقنية" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">تدفقات الأعمال</h3>
<p>ترسم علامة التبويب <strong>Business Flows</strong> كل عملية من المحفّز إلى النتيجة، بما في ذلك مسارات النجاح والإخفاق والبيانات التي تمسها كل خطوة. انقر على أي تدفق لعرض وصفه ومحفّزه والجهات الفاعلة وخطواته المرقمة. على سبيل المثال، Pet Search &amp; Discovery: التحقق من قيم الحالة، واستعلام المستودع، ثم إرجاع قائمة الحيوانات الأليفة أو خطأ 400.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-7.jpg" alt="تدفقات الأعمال" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">استخدم التدفقات لمراجعة تفاعلات تجربة المستخدم وتغييرات الحالة ومنطق الأعمال واستكمالها، حتى يصبح التصميم تامًا.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">قواعد الأعمال</h3>
<p>تسرد علامة التبويب <strong>Business Rules</strong> القواعد المخفية داخل الشيفرة، بلغة واضحة وكصياغة موجزة. وتُظهر كل قاعدة نوعها (قيد أو تحقق أو أتمتة)، وشدتها، ومرحلة خارطة الطريق التي تنتمي إليها، والكائنات والتدفقات التي تمسها، وما يحدث <strong>عند الانتهاك</strong>. على سبيل المثال: "Username is the unique business key" (اسم المستخدم هو مفتاح الأعمال الفريد)، الذي يُرفض بخطأ 400 إذا كان اسم المستخدم موجودًا بالفعل.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-8.jpg" alt="قواعد الأعمال" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">ومع تغيّر التطبيق أو متطلبات الأعمال أو الامتثال، أضف قواعد جديدة هنا، ليواصل المخطط توثيق سبب سلوك الشيفرة على النحو الذي تسلكه.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">كائنات البيانات</h3>
<p>يعرض منظر <strong>Data Objects</strong> حقول كل كيان وأنواعه ومفاتيحه، وكيفية ارتباط الكيانات ببعضها، مثل انتماء حيوان أليف إلى فئة، أو وجود طلبات متعددة لكل حيوان أليف.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-9.jpg" alt="كائنات البيانات" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 4: عدّل النظام بثقة</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">صقل التصميم</h3>
<p>المخطط قابل للتحرير. في علامة التبويب <strong>Concept</strong>، افتح أي كتلة وانقر على edit لتعديل:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>اسمها ووصفها</li>
<li><strong>مرحلة خارطة الطريق</strong> التي تنتمي إليها، مثل Phase 2: Security &amp; Authorization</li>
<li><strong>عناصرها (items):</strong> الحقول والأزرار ومربعات الاختيار على الشاشة. استخدم <strong>Add New Item</strong> أو <strong>Remove</strong>.</li>
<li><strong>ارتباطاتها (connections)</strong> بالشاشات الأخرى، مع الإجراء الذي يربطها. استخدم <strong>Add New Connection</strong> أو <strong>Remove</strong>.</li>
</ul>

<p class="mt-4">ثم انقر على <strong>Save</strong>. ويمكنك أيضًا طلب إجراء التعديلات من ThinkBrain في المحادثة.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-10.jpg" alt="نافذة تحرير الكتلة" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">حافظ على التزام كل تغيير بالقصد</h3>
<p>خطّط التغييرات استنادًا إلى المخطط قبل أن تمس الشيفرة. قارن التنفيذ المقترح مع قواعد الأعمال المعتمدة، واستخدم التدفقات وكائنات البيانات والبنية لمعرفة ما الذي يؤثر فيه التغيير أيضًا.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ابنِ بالأدوات التي تستخدمها بالفعل</h3>
<p>يتيح خادم <strong>Think MCP Server</strong> المخطط المراجع لأدوات البرمجة لديك عبر بروتوكول Model Context Protocol، بما في ذلك Claude Code وCodex وCursor وVS Code وGemini CLI وDevin وWindsurf. وأيًا كانت الأداة أو النموذج الذي يكتب الشيفرة، فإنه يعمل انطلاقًا من التصميم نفسه. وللإعداد الكامل مع Claude Code، راجع <a href="/ar/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">كيفية التصميم في Think والبرمجة في Claude</a>. وإذا أردت أن تتولى وكلاء Think4Ever بناء التطبيق أو توسيعه بدلًا من ذلك، فاتبع الخطوة 4 في <a href="/ar/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">كيفية بناء تطبيق انطلاقًا من القصد</a>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-11.jpg" alt="خادم Think MCP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">الوضوح والتماسك والتحكم</h3>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>الوضوح</strong> بشأن كيفية عمل النظام بأكمله، لكل دور</li>
<li><strong>التماسك</strong> في آثار كل تغيير، متحققًا منه مقابل قواعد الأعمال المعتمدة</li>
<li><strong>التحكم</strong> في العمل عبر أدوات البرمجة والنماذج والبيئات الخاصة بك</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">نصائح وأسئلة شائعة</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>أبقِ الصفحة مفتوحة أثناء التحليل.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>يتزامن المفهوم تلقائيًا عند انتهاء التحليل.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>ابدأ بالملخصات.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>لإدماج شخص جديد، اجعله يقرأ ملخصات الشاشات وتدفقات الأعمال أولًا، ثم البنية؛ فذلك أسرع بكثير من قراءة الشيفرة.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>افحص قواعد الأعمال.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>غالبًا ما تكون القواعد التي ترصدها Think4Ever هي المنطق الذي لم يدونه أحد. راجعها مع مالك الأعمال وأصلح أي شيء لا يطابق القصد.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل تغيّر Think4Ever مستودعي؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>يأخذ الاستيراد لقطةً من المستودع إلى مجلد مشروعك في Think4Ever. ولا يُمس المستودع المصدري نفسه بأي تغيير.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>ماذا لو تغيّرت الشيفرة لاحقًا؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>اطلب من Think4Ever إجراء فحص جديد للشيفرة، فسيحدّث البنية والمفاهيم ليتطابق المخطط مع الشيفرة مجددًا.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل يمكنني البدء من فكرة بدلًا من ذلك؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>نعم. اختر <strong>Design from intent</strong>. راجع <a href="/ar/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">كيفية بناء تطبيق انطلاقًا من القصد</a>.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">هل أنت مستعد للتجربة؟ أنشئ أول مخطط حي لك مجانًا عبر <a href="/ar/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> واختر <strong>Analyze existing code</strong>.</p>
</section>