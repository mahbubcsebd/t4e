---
title: "كيف بنينا لوحة مؤشرات النمو باستخدام think4ever وCursor"
description: "صمّم النظام في think4ever، وسلّم موجز البناء إلى Cursor، ثم تحقّق من النتيجة مقابل التصميم. هكذا بنينا لوحة مؤشرات النمو الداخلية خلال يومين فقط."
date: "17 نوفمبر 2026"
readTime: "8 دقائق قراءة"
category: "المنتج"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>تبدأ كل أداة داخلية في think4ever كتصميم داخل think4ever وتنتهي كشيفرة يكتبها وكيل برمجة بالذكاء الاصطناعي. نصمّم النظام في think4ever، ثم نسلّم موجز البناء إلى الوكيل الأنسب للمهمة: Codex أو Claude أو، كما في هذا المقال، Cursor.</p>
<p class="mt-4">إليك مثالًا واقعيًا واحدًا: لوحة التحكم التي يستخدمها فريق القيادة لدينا لمتابعة نمو think4ever. وهي تتّبع النمط نفسه المشروح في دليلنا التعليمي <a href="/ar/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">التصميم في Think والبرمجة في Codex</a>، مع قيام Cursor بكتابة الشيفرة.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="لوحة التحكم النهائية: جميع مصادر البيانات في مكان واحد." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">لوحة التحكم النهائية: جميع مصادر البيانات في مكان واحد.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">المشكلة: كانت أرقامنا مبعثرة في ثمانية أماكن</h2>
<p>كانت بيانات النمو لدينا موزّعة عبر ثماني أدوات، تقيس كل واحدة منها جزءًا مختلفًا من مسار التحويل، مع أرقام متداخلة ودون طريقة سهلة لإزالة التكرارات. وأرادت القيادة رؤية واحدة لمسار الاستحواذ والتحويل، ومعرفة مواضع الاحتكاك الأكبر، منذ لحظة رؤية الشخص للإعلان وحتى لحظة إنشائه مشروعًا.</p>
<p class="mt-4">لذلك قررنا بناء لوحة تحكم واحدة تقوم بما يلي:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>تتبّع الحسابات الجديدة كل شهر ومسار التحويل كاملًا، من ظهور الإعلان إلى إنشاء المشروع</li>
<li>عرض الإنفاق الإعلاني حسب المنصة وزيارات صفحات الهبوط حسب القناة</li>
<li>سحب البيانات من HubSpot وGoogle Analytics 4 وGoogle Tag Manager وPostHog وMicrosoft Clarity وMeta وLinkedIn وGoogle Ads</li>
<li>السماح لفريقنا فقط بتسجيل الدخول عبر تسجيل الدخول الموحّد للشركة</li>
</ul>
<p class="mt-4">وفي الداخل، يحمل كل شخص واحدًا من ثلاثة أدوار:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">الدور</th><th class="py-3 px-4 font-bold border-b border-gray-200">من هم</th><th class="py-3 px-4 font-bold border-b border-gray-200">ما الذي يمكنهم فعله</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">الفريق الذي يبني لوحة التحكم</td><td class="py-3 px-4">كل شيء: ربط ومزامنة مصادر البيانات وتعديل البيانات وإعداد المؤشرات للقيادة</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">القيادة وكل من يحتاج إلى الأرقام</td><td class="py-3 px-4">عرض كل مؤشر</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">فريق التسويق</td><td class="py-3 px-4">كل ما يفعله القارئ، إضافةً إلى أداة تحميل الإعلانات: رفع إعلان مرة واحدة ونشره على Meta وLinkedIn وGoogle Ads</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">الخطوة 1: صمّمها في think4ever</h2>
<p>لم نبدأ في محرر شيفرة، بل بدأنا في think4ever عبر التصميم انطلاقًا من الهدف (Design from intent).</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>وصف الهدف.</strong> كتبنا المؤشرات التي نريدها، وكيفية تقسيمها إلى أقسام، ومن سيستخدم لوحة التحكم، وكيف يبدو «الاكتمال».</li>
<li><strong>حسم القرارات الكبيرة أولًا.</strong> طرح think4ever الأسئلة المفتوحة مبكرًا: كم مرة تتجدد البيانات، وأي قاعدة بيانات نستخدم، وكيف نعرّف المستخدم النشط، وكيف نربط كل مصدر بيانات.</li>
<li><strong>الإجابة عن أسئلة المتطلبات.</strong> على مدى ثلاث جولات ثبتنا تعريفات المؤشرات والنطاقات الزمنية وقواعد الوصول، ولم نترك الذكاء الاصطناعي يقرر إلا عندما لم يكن للخيار أثر جوهري.</li>
<li><strong>اعتماد المخطط.</strong> راجعنا الأهداف والأدوار والقواعد وسير العمل والقرارات التقنية، ثم نقرنا على Approve &amp; Build.</li>
<li><strong>مراجعة الشاشات.</strong> ولّد think4ever جميع الشاشات التسع، من تسجيل الدخول إلى ملاحظات الجدول الزمني، ففحصناها في Preview Designs وسددنا الفجوات قبل وجود أي شيفرة.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="المتطلبات: الأهداف والأدوار والمزايا المتفق عليها قبل أي شيفرة." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">المتطلبات: الأهداف والأدوار والمزايا المتفق عليها قبل أي شيفرة.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="المخطط في think4ever: كل شاشة وكتلة في لوحة التحكم." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">المخطط في think4ever: كل شاشة وكتلة في لوحة التحكم.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="الشاشات التسع المولّدة، جاهزة للمراجعة." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">الشاشات التسع المولّدة، جاهزة للمراجعة.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="شاشة مصادر البيانات كما صُمّمت في think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">شاشة مصادر البيانات كما صُمّمت في think4ever.</figcaption>
</figure>
<p class="mt-4">كانت النتيجة مصدر حقيقة واحدًا: كل مؤشر معرّف وكل شاشة متفق عليها. وهذا ما جعل الخطوة التالية سريعة.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">الخطوة 2: تسليم التصميم إلى Cursor</h2>
<p>بعد اعتماد التصميم، تركنا Cursor يكتب الشيفرة. يقرأ Cursor التصميم مباشرة من think4ever عبر MCP، فلا يضيع شيء في مواصفات منسوخة يدويًا. وتشرح <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">وثائق Think MCP</a> كيفية ربط Claude وCodex وCursor.</p>
<p class="mt-4"><strong>اربط Cursor مرة واحدة.</strong> داخل المشروع افتح MCP &amp; Tools وأنشئ رمز وصول. أضف خادم think4ever إلى إعدادات MCP في Cursor، وأعد تشغيل Cursor، وتأكد من تحميل أدوات think4ever. والخطوات هي نفسها في دليلنا التعليمي <a href="/ar/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">التصميم في Think والبرمجة في Codex</a>.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="يمنحك think4ever مقتطف إعداد Cursor. يظهر الرمز مرة واحدة فقط." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">يمنحك think4ever مقتطف إعداد Cursor. يظهر الرمز مرة واحدة فقط.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="think4ever متصلًا داخل Cursor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever متصلًا داخل Cursor.</figcaption>
</figure>
<p class="mt-4"><strong>انسخ موجز البناء.</strong> في UI Designs، انقر على Build UI وانسخ الموجز. وهو يوجّه الوكيل إلى تحميل المفهوم والمتطلبات التقنية وتصاميم الشاشات قبل كتابة أي شيفرة.</p>
<p class="mt-4"><strong>ابدأ في مجلد فارغ.</strong> فتحنا مجلدًا جديدًا في Cursor، ولصقنا الموجز، وتركنا Cursor يسحب التصميم.</p>
<p class="mt-4">ومن هناك، بنى Cursor تطبيق Node.js وExpress مع قاعدة بيانات MySQL وواجهة أمامية بـ JavaScript الخالصة. وربط مصادر البيانات وبنى كل شاشة وفق التصاميم المعتمدة. ونظرًا لأن البناء يجري داخل Cursor، فإنه لا يستهلك أي رصيد من think4ever.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor يبني لوحة التحكم انطلاقًا من تصميم think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor يبني لوحة التحكم انطلاقًا من تصميم think4ever.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">إعادة الشيفرة إلى المنصة</h3>
<p>وللحفاظ على اتساق التصميم والشيفرة معًا، ربطنا المشروع بـ GitHub عبر إدارة الإصدارات في think4ever. وبعملية push واحدة من Cursor وعملية pull واحدة داخل think4ever، قرأ think4ever الشيفرة ورسم خريطة ما بناه Cursor.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="شيفرة لوحة التحكم على GitHub." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">شيفرة لوحة التحكم على GitHub.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="يعيد think4ever قراءة الشيفرة ويربطها بالتصميم." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">يعيد think4ever قراءة الشيفرة ويربطها بالتصميم.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="كيف تترابط الأجزاء: كل مصدر يصل إلى قاعدة بيانات واحدة قبل أن تقرأه لوحة التحكم." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">كيف تترابط الأجزاء: كل مصدر يصل إلى قاعدة بيانات واحدة قبل أن تقرأه لوحة التحكم.</figcaption>
</figure>
<p class="mt-4">كما فحص think4ever الشيفرة مقابل قواعد البناء الخاصة بنا؛ ونبّه إلى أن مسارات API كلها تقع في ملف خادم واحد بدلًا من مجلدات منفصلة. وهذا مقبول لأداة داخلية الآن، وستخبرنا مراجعة التحصين للإنتاج ما إذا كان علينا تقسيمها قبل توسعها.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">الخطوة 3: التحقق منها مقابل التصميم</h2>
<p>لأن التصميم يعيش داخل think4ever، فإن سؤال «هل انتهينا؟» له إجابة واضحة. وطلبنا من Cursor فحص عمله مقابل المخطط:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>لكل شاشة في التصاميم صفحة مقابلة</li>
<li>تعريفات المؤشرات في الشيفرة تطابق ما اتفقنا عليه</li>
<li>الأدوار مفروضة: لا يمكن للقراء تعديل البيانات أو مزامنة المصادر</li>
<li>لكل رسم بياني حالات الفراغ والتحميل والخطأ</li>
<li>تمر الاختبارات والبناء بنجاح على نسخة نظيفة</li>
</ul>
<p class="mt-4">وعندما انحرفت الشيفرة، لم نجادل الوكيل، بل طلبنا منه إعادة تحميل الشاشات والقواعد المعنية من think4ever وإصلاح الفجوة. وعندما أردنا تغييرًا، أجريناه في التصميم أولًا، ثم جعلنا Cursor يعيد البناء انطلاقًا من الموجز المحدّث.</p>
<p class="mt-4">استغرق الأمر من أول موجّه نصي حتى لوحة تحكم يستخدمها الفريق يوميًا يومين فقط، بما في ذلك التعديلات التي أجراها أعضاء الفريق بالتوازي.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">تصميم واحد، والعديد من وكلاء البرمجة</h2>
<p>ليست لوحة التحكم حالة فردية؛ فكل أداة داخلية نبنيها تتبع الحلقة نفسها: صمّم في think4ever، وابنِ بأي وكيل برمجة بالذكاء الاصطناعي يناسب المهمة، وتحقق من النتيجة مقابل التصميم.</p>
<p class="mt-4">ويتيح لنا ذلك اختيار الوكيل لكل مشروع دون تغيير طريقة عملنا: Cursor عندما نرغب في البقاء داخل المحرر، وCodex للتشغيلات المستقلة الطويلة، وClaude لمراجعة الأداة واكتشاف الفجوات في منطقها. ولاستخدام Claude Code كبانٍ بدلًا منه، راجع دليلنا التعليمي <a href="/ar/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">التصميم في Think والبرمجة في Claude</a>. فالتصميم والقواعد وقائمة التحقق تبقى كما هي.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="تصميم واحد في think4ever يغذّي كل وكيل برمجة." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">تصميم واحد في think4ever يغذّي كل وكيل برمجة.</figcaption>
</figure>
<p class="mt-4">ومن الأدوات الأخرى التي بنيناها بهذه الطريقة أداة لبرنامج البنّائين المبكرين لدينا ومركز الأبحاث Research Hub، الذي يتتبع ما أنجزناه وما لا يزال مفقودًا.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ما تعلّمناه</h2>
<p><strong>عرّف المؤشرات قبل الشيفرة.</strong> معظم أخطاء لوحات التحكم هي أخطاء في التعريف؛ وقد وفّر علينا حسم معنى المستخدم النشط أثناء المتطلبات كثيرًا من إعادة العمل.</p>
<p class="mt-4"><strong>عدّل التصميم، لا الموجّه.</strong> عندما يلزم تعديل شيء، حدّثه في think4ever وأعد البناء؛ فيبقى التصميم مصدر الحقيقة.</p>
<p class="mt-4"><strong>أبقِ الموجز محدّثًا.</strong> انسخه مجددًا كلما عدّلت التصميم أو بدّلت المشاريع، وإلا عمل الوكيل على نسخة قديمة.</p>
<p class="mt-4"><strong>عامل الرموز ككلمات مرور.</strong> أبقها خارج الشيفرة ولقطات الشاشة، وألغِ أي رمز يتسرّب.</p>
<p class="mt-4"><strong>استخدم كل أداة فيما تتقنه.</strong> هناك وكلاء ذكاء اصطناعي أكثر من أي وقت مضى، والمهارة هي معرفة الأنسب لكل مهمة وربطهم ببعض؛ ويسهّل think4ever هذا الربط ويمنع ضياع السياق.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">جرّبها بنفسك</h2>
<p>اختر أداة داخلية واحدة كنت تؤجل بناءها. صمّمها في think4ever، واربط وكيل البرمجة المفضل لديك ودعه يبني انطلاقًا من الموجز. يمكنك <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">البدء مجانًا</a> مع 500 رصيد.</p>
<p class="mt-4">هل تريد خطوات الإعداد بالتفصيل؟ راجع دليلنا التعليمي <a href="/ar/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">التصميم في Think والبرمجة في Codex</a>؛ فالخطوات نفسها تعمل مع Cursor.</p>
</section>
</div>
