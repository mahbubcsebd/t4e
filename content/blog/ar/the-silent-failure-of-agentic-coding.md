---
title: "انحراف المواصفات: الإخفاق الصامت في البرمجة بالوكلاء"
description: "السياق لا يعني الامتثال: لماذا يحتاج وكلاء البرمجة إلى التصميم كإطار ضبط، وكيف يعيد تحليل الفجوات الشيفرة إلى ما قصدته تمامًا."
date: "23 نوفمبر 2026"
readTime: "6 دقائق قراءة"
category: "المنتج"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>إن تزويد وكيل البرمجة بسياق مفصّل — بل وحتى بتصميم كامل — لا يعني أنه سيبني التطبيق الذي قصدته. سيبني شيئًا يعمل، بينما ينحرف بهدوء عن المواصفات. نسمي هذا الظاهرة انحراف المواصفات (spec drift)، ولن يكون الوكيل هو من يخبرك بحدوثه.</p>
<p class="mt-4">وقد بنينا ميزة تحليل الفجوات (Gap Analysis)، أحدث مزايا think4ever، لاكتشافه. وإليك ما كشفت عنه في مشروع حقيقي.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ما الذي وجدناه</h2>
<p>ربطنا مشروع عميل حقيقي بـ Claude Code عبر خادم Think MCP. وكان التصميم الكامل متاحًا ليقرأه الوكيل: أكثر من 100 شاشة، و34 تدفق أعمال، و92 قاعدة أعمال، و26 دورًا، و126 كائن بيانات. قرأ Claude Code التصميم وبنى التطبيق مرحلة بمرحلة.</p>
<p class="mt-4">ثم قسنا الشيفرة مقابل التصميم. فوجد التحليل الأول لإحدى المراحل 72% من التصميم في الشيفرة، بينما وجد التحليل الأول للمرحلة التالية 8% فقط.</p>
<p class="mt-4">لم يكن السبب موجّهًا ضعيفًا أو مواصفات ناقصة؛ فقد كان لدى الوكيل كل شيء. لكن الفجوات من النوع الذي يبدو مكتملًا وهو ليس كذلك:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>شاشات وحقول مفقودة، بينما كانت الشاشات الرئيسية تعمل.</li>
<li>تدفقات توقفت عند المسار المثالي السعيد، دون بناء الاستثناءات والموافقات والخطوات اللاحقة أبدًا.</li>
<li>قواعد أعمال غير مطبّقة، رغم وجودها في التصميم الذي قرأه الوكيل.</li>
<li>دوال بالأسماء الصحيحة ولكن بأجسام فارغة، تبدو منجزة في الملخص.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">لماذا يحدث ذلك</h2>
<p>ليست هذه ثغرة في أداة واحدة، بل هي الطريقة التي يعمل بها وكلاء البرمجة اليوم:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>إنهم يحسّنون العمل ليحقق «إنه يعمل».</strong> تخبر المصرفات والاختبارات والمتصفح الوكيل أن الشيفرة تعمل، ولا شيء يخبره أن الشيفرة مكتملة.</li>
<li><strong>ينحرف السياق، فتنحرف الشيفرة عن المواصفات.</strong> التصميم الحقيقي كبير الحجم. وعلى مدى جلسة طويلة تسقط أجزاء منه من الذاكرة العاملة للوكيل، وتملأ الافتراضات المعقولة الفراغات. انحراف السياق هو السبب؛ وانحراف المواصفات هو النتيجة.</li>
<li><strong>«تم الإنجاز» تقرير ذاتي.</strong> يقرّر الوكيل متى يتوقف، ويقيّم عمله بنفسه.</li>
</ul>
<p class="mt-4">السرعة والسياق لا يعنيان المطابقة. وانحراف المواصفات صامت: فمن دون فحص مستقل مقابل التصميم، تبقى الفجوة بين «إنه يعمل» و«هذا ما قصدناه» غير مرئية حتى يكتشفها المستخدمون.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">التصميم هو إطار الضبط</h2>
<p>هذه أقوى حجة للتصميم أولًا. فمن دون تصميم، تكون البرمجة بالوكلاء ارتجالية: يخترع الوكيل الشاشات والبيانات والتدفقات أثناء العمل، ولا يستطيع أحد تحديد ما هو مفقود لأنه لا يوجد ما يحدّد ما ينبغي أن يكون موجودًا.</p>
<p class="mt-4">ومع وجود تصميم في think4ever، يصبح لكلمة «تم الإنجاز» تعريف واضح. غير أن تسليم التصميم إلى الوكيل لا يمنحه سوى السياق؛ إذ يحتاج إطار الضبط أيضًا إلى حلقة تغذية راجعة تقيس الشيفرة مقابل التصميم وتعيد إرسال الفجوات. وهذا ما يضيفه تحليل الفجوات (Gap Analysis).</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">تقديم تحليل الفجوات في think4ever</h2>
<p>تحليل الفجوات هو أحدث ميزة في think4ever. وهو يعرض ما بُني وما لا يزال مفقودًا: يقارن تصميمك في think4ever بالشيفرة الموجودة في مشروعك ويضع نسبة مئوية على كل جزء منه.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>كل جزء من التصميم يُقيّم:</strong> الشاشات وصولًا إلى كل حقل وزر، وتدفقات الأعمال خطوة بخطوة، وكائنات البيانات، وقواعد الأعمال، ونقاط نهاية API، والأدوار والمزيد. اللون الأحمر يعني مفقودًا في معظمه، والبرتقالي مبني جزئيًا، والأخضر مبني.</li>
<li><strong>كل درجة لها سبب:</strong> ما عُثر عليه، وما هو مفقود، والشيفرة نفسها مع تحديد موضع الفجوة.</li>
<li><strong>النتائج تتحول إلى مهام:</strong> يضع خيار &laquo;Create tasks from the findings&raquo; كل فجوة على لوحة المهام، مع مهمة فرعية لكل نقطة ناقصة.</li>
<li><strong>يعمل من وكيل البرمجة لديك:</strong> يستطيع Claude Code أو Cursor أو Codex بدء تحليل وقراءة الفجوات وإصلاحها عبر MCP، مثل قول: &laquo;أغلق فجوات هذه المهمة وافحصها مجددًا.&raquo;</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">الحلقة المغلقة</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">التصميم &larr; البناء &larr; إعادة الشيفرة &larr; تحليل الفجوات &larr; المهام &larr; الإصلاح &larr; الفحص مجددًا</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>صمّم في think4ever:</strong> المفهوم والتدفقات والبيانات والقواعد وشاشات واجهة المستخدم.</li>
<li><strong>ابنِ</strong> باستخدام Claude Code عبر MCP، أو Cursor أو Codex أو وكلاء think4ever.</li>
<li><strong>أعِد الشيفرة</strong> إلى think4ever وشغّل تحليل الفجوات مقابل التصميم.</li>
<li><strong>أنشئ قائمة المهام</strong> انطلاقًا من النتائج.</li>
<li><strong>سلّم المهام إلى Claude Code</strong> لإصلاحها، ثم أعِد الشيفرة المصلَحة.</li>
<li><strong>افحص مجددًا</strong> وكرّر حتى تصبح الأجزاء المهمة خضراء.</li>
</ol>
<p class="mt-4">ينفّذ وكيل البرمجة العمل، ويقرّر التصميم متى يكتمل.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">في الممارسة: مشروع حقيقي عبر الدورة</h2>
<p>تأتي الشاشات أدناه من مشروع عميل فعلي، وهو نظام ERP للتصنيع صُمّم في think4ever وبرمجه Claude Code عبر MCP أثناء مروره بهذه الدورة، مع تمويه التفاصيل المعرّفة بالعميل.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">المرحلة</th><th class="py-3 px-4 font-bold border-b border-gray-200">التحليل الأول</th><th class="py-3 px-4 font-bold border-b border-gray-200">بعد إغلاق الفجوات</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">المرحلة 2</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">94% بعد يوم واحد</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">المرحلة 3</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%، ثم 95% بعد يومين</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="تحليل الفجوات في think4ever: حفظ كل تحليل بالتاريخ والمرحلة مع الدرجة لكل جزء من التصميم." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">يُحفظ كل تحليل بالتاريخ والمرحلة: انتقلت المرحلة 3 من 8% إلى 87% إلى 95%، والمرحلة 2 من 72% إلى 94%.</figcaption>
</figure>
<p class="mt-4">عند نسبة 95%، كان كل عنصر من العناصر الـ 90 في المرحلة قد بُني. ومع ذلك التقط التحليل ما هو أهم: قواعد الأعمال. فتأكيد خطة القص لم يقفلها كما هو مصمّم، ولم يكن لقاعدة &laquo;منع خلط الألوان في الطبقة الواحدة&raquo; مسار رفض في الشيفرة. هذه هي الفجوات التي تنجح في العرض التوضيحي وتفشل في الإنتاج، ولم يُنبّه إليها إحساس الوكيل الذاتي بالاكتفاء.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="نتيجة تحليل الفجوات بنسبة 95%: فحص 90 عنصرًا مع إبراز فجوات القواعد المتبقية في الملخص." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">تحليل الـ 95%: فحص 90 عنصرًا مقابل أكثر من 1,100 ملف، مع إبراز فجوات القواعد المتبقية في الملخص.</figcaption>
</figure>
<p class="mt-4">وتحولت النقاط الـ 65 المفتوحة المتبقية إلى 65 مهمة مع 53 مهمة فرعية، دون تشغيل وكيل أو استهلاك رصيد. وتُسلّم المهام إلى Claude Code لإصلاحها، ثم تعود الشيفرة ويفحصها تحليل الفجوات من جديد.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="مربع حوار إنشاء مهام من النتائج، يحوّل 65 نقطة مفتوحة إلى 65 مهمة مع 53 مهمة فرعية." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">إنشاء مهام من النتائج: تصبح كل فجوة مهمة للفريق أو لوكيل البرمجة.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">الخلاصة العملية</h2>
<p>لا تطلب من وكيل البرمجة أن يحكم عمّا إذا كان قد بنى ما قصدته. امنحه تصميمًا، ثم قِس الشيفرة مقابل ذلك التصميم في كل مرة.</p>
<p class="mt-4">وكلاء البرمجة سريعون وقادرون، والتصميم عبر MCP يجعلهم أفضل بكثير. لكن حتى مع السياق الكامل، لا ينتجون التطبيق المقصود على نحو موثوق تلقائيًا. يحدّد التصميم معنى «تم الإنجاز»، ويقيس تحليل الفجوات ذلك، ويحوّل الفجوات إلى مهام، ويغلق الحلقة حتى تطابق الشيفرة التصميم.</p>
<p class="mt-4">جرّب تحليل الفجوات في think4ever على مشروعك الخاص: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">اعرف المزيد</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">وثائق تحليل الفجوات</a>: كيفية تشغيل التحليل وقراءة النتائج وإغلاق الفجوات</li>
<li><a href="/ar/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">دليل تعليمي: التصميم في Think والبرمجة في Claude</a>: ربط Claude Code بتصميمك في think4ever عبر MCP</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP مع Claude Code</a>: الإعداد والأدوات</li>
<li><a href="/ar/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">ورقة بيضاء: Think Design، إعادة تعريف إطار ضبط البرمجة بالذكاء الاصطناعي</a>: لماذا التصميم هو إطار الضبط</li>
<li><a href="/ar/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">التطوير بالوكلاء القائم على المعمارية أولًا مع think4ever</a></li>
<li><a href="/ar/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">توظيف المخطط في العمل الفعلي</a>: استخدام مخرجات تصميم think4ever عبر مراحل SDLC</li>
</ul>
</section>
</div>
