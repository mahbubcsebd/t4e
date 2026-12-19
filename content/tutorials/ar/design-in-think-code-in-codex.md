---
title: 'كيفية التصميم في Think والبرمجة في Codex'
date: '2026-10-15'
description: 'تعلّم كيفية ربط OpenAI Codex بمنصة Think4Ever عبر بروتوكول MCP لقراءة المخططات وبناء تطبيقك البرمجي بخطوات واضحة وموثوقة.'
category: 'التطوير'
readTime: '5 دقائق قراءة'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">نظرة عامة</h2>
<p>تصمّم التطبيق في Think4Ever، من قصد الأعمال إلى المخطط المعتمد وشاشات واجهة المستخدم. ثم يبنيه OpenAI Codex على جهازك عبر قراءة التصميم من Think4Ever بواسطة بروتوكول MCP. تبقى Think4Ever مصدر الحقيقة للتصميم بينما يكتب Codex الشيفرة ويختبرها على اشتراكك الخاص في OpenAI.</p>

<p class="mt-4">يتتبع هذا الدليل التعليمي مثالًا حقيقيًا، هو <strong>AppointFlow</strong>: نظام حجز مواعيد يربط العملاء بمقدّمي الخدمات، مع لوحات تحكم منفصلة للعملاء ومقدّمي الخدمات والمسؤولين. ويغطي:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>تصميم التطبيق انطلاقًا من القصد واعتماد المخطط</li>
<li>اختيار سمة بصرية وتوليد شاشات واجهة المستخدم</li>
<li>ربط Codex بمنصة Think4Ever</li>
<li>تسليم موجز البناء إلى Codex والتحقق مما يبنيه</li>
</ul>

<p class="mt-4">ويعمل الأسلوب نفسه مع Claude Code. راجع <a href="/ar/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">كيفية التصميم في Think والبرمجة في Claude</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">قبل أن تبدأ</h2>
<p>ستحتاج إلى:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>حساب في Think4Ever</li>
<li>تثبيت Codex وتسجيل الدخول بحساب OpenAI الخاص بك</li>
<li>Node.js، ليتمكن Codex من تشغيل جسر npx الذي يربطه بمنصة Think4Ever</li>
<li>مجلد فارغ على جهازك للتطبيق</li>
</ul>

<p class="mt-4">أبقِ رموز الوصول خارج لقطات الشاشة وخارج مستودع التحكم بالإصدارات.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">الخطوة 1: صمّم التطبيق في Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>اختر Design from intent.</strong> أنشئ مشروعًا واختر <strong>Design from intent &rarr; Design a system</strong>. يحوّل هذا المسار نتيجة الأعمال إلى تصميم نظام قابل للمراجعة قبل كتابة أي شيفرة.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="اختر Design from intent في Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>صف هدف الأعمال.</strong> اذكر ما ينبغي للتطبيق إنجازه: المستخدمون، والتدفقات الرئيسية، وقيود الأعمال، والحزمة التقنية المفضلة، والتكاملات، وما الذي يعنيه النجاح. أرفق المواصفات أو النماذج الأولية إذا كانت مهمة، ثم انقر على <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="وصف هدف الأعمال" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>احسم القرارات الأولى.</strong> ترصد Think4Ever التعارضات والخيارات المفتوحة في وصفك، مثل عدم تطابق الحزمة التقنية أو أداة ORM أو نموذج الدفع وقنوات الإشعارات. اختر الخيار المقصود لكل منها حتى لا يستند التصميم إلى افتراضات خفية، ثم انقر على <strong>Submit</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="حسم القرارات الأولى" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>أكمل جولات تحليل المتطلبات.</strong> تطرح كل جولة أسئلة أكثر تحديدًا، مثل كيفية توليد فترات الحجز، أو آلية عمل العربون، أو ما إذا كان بإمكان العملاء الحجز كضيوف. اختر الخيار المطابق، أو أضف إجابتك عبر <strong>Add new item</strong>، أو حدد <strong>Let AI decide</strong> فقط عندما لا يهم الخيار فعلًا. انقر على <strong>Submit Answers</strong> بعد كل جولة.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="جولة تحليل المتطلبات 1" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="جولة تحليل المتطلبات 2" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>اعتمد المخطط.</strong> راجع الأهداف والأدوار والقواعد والتدفقات والقرارات التقنية المجمّعة. أصلح أي نقص أو تعارض، ثم انقر على <strong>Approve &amp; Build</strong>. هذه هي نقطة التسليم من تعريف المنتج إلى التصميم المولّد.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="اعتماد المخطط" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>اختر سمة بصرية.</strong> انتقِ السمة البصرية المناسبة للمنتج. انقر على <strong>Full Demo</strong> لاستكشاف سمة، ثم على <strong>Select Theme</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="اختيار سمة" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>ولّد واجهة المستخدم.</strong> ابدأ بناء واجهة المستخدم وانتظر اكتماله. تظهر الشاشات تباعًا فور إنجازها. حصل AppointFlow على 21 شاشة تغطي تدفقات العملاء ومقدّمي الخدمات والمسؤولين.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="توليد شاشات واجهة المستخدم" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>راجع الشاشات.</strong> افتح <strong>UI Designs</strong> وتفقّد المعرض والنموذج التفاعلي <strong>Preview Designs</strong> عبر جميع التدفقات الرئيسية. أصلح أي شاشات مفقودة أو قرارات منتج داخل Think4Ever قبل بدء البرمجة.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="مراجعة شاشات واجهة المستخدم" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">الخطوة 2: اربط Codex بمنصة Think4Ever</h2>

<p>تتصل مرة واحدة فقط. وبعدها تستطيع كل جلسة Codex على جهازك قراءة تصاميمك في Think4Ever.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>في مشروعك على Think4Ever، افتح <strong>MCP &amp; Tools &rarr; Codex</strong>.</li>
<li>انقر على <strong>Create token</strong> وانسخه فورًا، إذ يظهر مرة واحدة فقط. ويمكنك إدارة الرموز أو إلغاؤها لاحقًا من <strong>API &rarr; Access Tokens</strong>.</li>
<li>انسخ كتلة التهيئة المولّدة إلى ملف إعداد Codex لديك: <code>~/.codex/config.toml</code>. يصل Codex إلى خادم HTTP في Think4Ever عبر جسر mcp-remote. وتبدو الكتلة هكذا، مع عنوان خادمك ورمزك:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>[mcp_servers.think4ever]
command = "npx"
args = [
  "-y", "mcp-remote",
  "https://YOUR_THINK_CELL/mcp",
  "--header", "Authorization: Bearer tf_YOUR_TOKEN"
]</code></pre>
</div>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li>احفظ الملف وأعد تشغيل Codex. تُحمّل أدوات think4ever في الجلسة الجديدة.</li>
<li>تحقّق من الاتصال: اطلب من Codex سرد أدوات think4ever المتاحة لديه، أو ذكر اسم مشروعك النشط.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="لوحة MCP and Tools — Codex في Think4Ever" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">لا تعتمد رمز الوصول أبدًا داخل مستودعك.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">الخطوة 3: زوّد Codex بموجز البناء</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>اختر Build with Codex.</strong> في UI Designs، انقر على <strong>Build UI</strong>. وفي <strong>How do you want to build it?</strong>، اختر <strong>Codex</strong>. يبني Codex على جهازك باستخدام اشتراكك في OpenAI، فلا يستهلك أي رصيد من Think4Ever.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="اختيار Build with Codex في UI Designs" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>انسخ الموجز.</strong> تلخّص لوحة Codex الربط لمرة واحدة (مع رابط إلى <strong>Open the connection guide</strong>) وتعرض موجز بناء مخصصًا لمشروعك. انقر على <strong>Copy the brief</strong>. يذكر الموجز اسم مشروعك ومفهومك، ويوجه Codex لتحميل المفهوم النشط والمتطلبات التقنية وكل كتلة مفهوم وكل تصميم واجهة مستخدم قبل كتابة الشيفرة. انسخه مجددًا كلما بدّلت المشاريع أو أعدت بناء المفهوم.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="نسخ موجز البناء من لوحة Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>افتح مجلد مشروع فارغًا.</strong> في Codex، أنشئ أو اختر مجلدًا فارغًا وافتحه كجذر للمشروع. يكتب Codex التطبيق وتعليمات مشروعه هناك.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="فتح مجلد مشروع فارغ في Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>الصق الموجز وأرسله.</strong> ابدأ مهمة جديدة، والصق الموجز بالكامل، ثم أرسله. دع Codex يحمّل التصميم من Think4Ever قبل إنشاء أي ملفات. كما يوجّه الموجز Codex أن يسأل بدلًا من التخمين عند غموض المواصفات، وأن يتحقق من شيفرته وفق قائمة التحصين في Think4Ever قبل إعلان اكتمال البناء.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="لصق الموجز وإرساله إلى Codex" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">الخطوة 4: ابنِ التطبيق وتحقق منه</h2>

<p>يهيئ Codex هيكل التطبيق، ويثبّت الاعتماديات، ويشغّل فحوصاته، ويقارن النتيجة بتصميم Think4Ever. ولا تعتمد أي أمر إلا عندما يناسب مشروعك وبيئتك.</p>

<p class="mt-4">وعند انتهائه، تحقّق من الآتي:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>الحزمة التقنية تطابق المتطلبات التقنية في Think4Ever</li>
<li>كل شاشة مهمة في Think4Ever لها مسار أو حالة تطبيق مقابلة</li>
<li>الأدوار والأذونات والتحقق من المدخلات وحالات الخطأ وقواعد الأعمال منفّذة في الشيفرة</li>
<li>التخطيط والنماذج والتنقل والسلوك المتجاوب تطابق تصاميم واجهة المستخدم</li>
<li>الاختبارات وبناء الإنتاج ينجحان، والتطبيق ينطلق من نسخة نظيفة</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">مطالبات متابعة مفيدة</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>"Compare the current app with every Think UI design and list the remaining differences before changing code."</em> (قارن التطبيق الحالي مع كل تصميم واجهة في Think واسرد الفروق المتبقية قبل تعديل الشيفرة.)</li>
<li><em>"Run the tests and production build, fix failures, then summarize the commands and results."</em> (شغّل الاختبارات وبناء الإنتاج، وأصلح الإخفاقات، ثم لخّص الأوامر والنتائج.)</li>
<li><em>"Reload the Think role definitions and check every route for missing permission enforcement."</em> (أعد تحميل تعريفات الأدوار في Think وافحص كل مسار للتأكد من عدم وجود ثغرات في فرض الأذونات.)</li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">استكشاف الأخطاء وإصلاحها</h2>

<p class="mt-4"><strong>لا يرى Codex أدوات think4ever.</strong> أعد تشغيل Codex بعد تعديل <code>config.toml</code>. وإذا لم يبدأ الجسر بالعمل، فتأكد من تثبيت Node.js وnpx.</p>

<p class="mt-4"><strong>أخطاء المصادقة.</strong> أنشئ رمزًا جديدًا في Think4Ever، واستبدل القديم في <code>config.toml</code>، ثم أعد تشغيل Codex. وألغِ أي رمز تعرّض للكشف.</p>

<p class="mt-4"><strong>يفتح Codex التصميم الخطأ.</strong> انسخ موجز بناء جديدًا وتحقق من معرّفات المشروع والمفهوم فيه.</p>

<p class="mt-4"><strong>ينحرف التطبيق عن التصميم.</strong> اطلب من Codex إعادة تحميل شاشات Think4Ever وقواعد الأعمال المعنية قبل تعديل المزيد من الشيفرة.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">المراجع</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/ar/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">كيفية التصميم في Think والبرمجة في Claude</a>، مسار العمل نفسه باستخدام Claude Code</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">توثيق MCP لـ OpenAI Codex</a></li>
</ul>
</section>

</div>