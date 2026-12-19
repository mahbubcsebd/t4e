---
title: "كيفية بناء تطبيق انطلاقًا من القصد في Think4Ever"
date: '2026-10-10'
description: "تعلّم كيف تبدأ من نتيجة الأعمال وتدع Think4Ever يحوّلها إلى مخطط حي لتصميم الشاشات وتخطيط البناء وتشغيل التطبيق بالكامل."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">نظرة عامة</h2>
<p>قد يعمل التطبيق جيدًا لكنه يخطئ حاجة العمل. ولهذا يجدر الاتفاق على المستخدمين وقواعد الأعمال ونطاق الإصدار قبل البدء بالبناء. في Think4Ever تبدأ من نتيجة الأعمال، لا من موجه برمجي فارغ. تصف ما تريد بلغة واضحة، وتحوّله Think4Ever إلى <strong>المخطط الحي</strong>: تصميم مترابط واحد لتطبيقك تستخدمه المنصة لتصميم الشاشات وتخطيط البناء وتشغيل التطبيق.</p>

<p class="mt-4">هناك نقطتا بداية: قصد الأعمال أو الشيفرة الحالية. وكلتاهما تؤديان إلى المخطط الحي نفسه. يبدأ هذا الدليل التعليمي من القصد.</p>

<p class="mt-4">يضم المخطط كل ما يحتاج الفريق إلى الاتفاق عليه قبل البرمجة:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>مواصفات المتطلبات، وأدوار المستخدمين، والملاحم (Epics)، وقصص المستخدمين</li>
<li>تدفقات الأعمال وقواعد الأعمال</li>
<li>خريطة المفاهيم وكائنات البيانات</li>
<li>البنية الوظيفية، ونقاط نهاية API، وخرائط التكامل</li>
<li>تصميم واجهة المستخدم</li>
</ul>

<p class="mt-4">ولأن الشيفرة تُبنى انطلاقًا من المخطط، يبقى التصميم مصدر الحقيقة الوحيد مع نمو التطبيق.</p>

<p class="mt-4">يتتبع هذا الدليل مثالًا حقيقيًا من البداية حتى النهاية: تطبيق تخطيط التقاعد بالذكاء الاصطناعي يعمل بأسلوب مصرفي استثماري محترف.</p>

<p class="mt-4"><strong>شاهده أولًا:</strong> اطلع على المسار الكامل في فيديو <a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">التصميم &rarr; الشيفرة</a> الذي تبلغ مدته دقيقتان، والمتوفر أيضًا على الصفحة الرئيسية لموقع <a href="/ar/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">نظرة سريعة على الرحلة</h2>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-1.jpg" alt="نظرة سريعة على الرحلة" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">من القصد إلى تطبيق يعمل &middot; 6 مراحل</p>

<p class="mt-4">توضح القصد حتى يصبح مخططًا حيًا، ومن هذا المخطط تنبثق الشاشات وخطة البناء والتطبيق العامل.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 1: صف قصدك</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>اختر Design from intent.</strong> عند البدء تسألك Think4Ever: <em>"ما الذي تحتاج إلى فهمه أو تغييره؟"</em> اختر <strong>Design from intent &rarr; Design a system</strong>. واختر <strong>Analyze existing code</strong> بدلًا من ذلك إذا كانت لديك قاعدة شيفرة بالفعل.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-2.jpg" alt="ما الذي تحتاج إلى فهمه أو تغييره؟" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>حدّد هدف الأعمال.</strong> صف ما ينبغي للتطبيق إنجازه بمصطلحات الأعمال، مثل: <em>"يمكن للعملاء طلب استرداد الأموال، ويمكن للمديرين مراجعة الاستثناءات، ويبقى كل قرار مرئيًا للعميل."</em> ويمكنك أيضًا:
<ul class="list-disc pl-6 mt-2 space-y-1">
<li><strong>إرفاق ملفات</strong> مثل المواصفات أو النماذج الأولية</li>
<li><strong>الاستيراد من Jira وأدوات أخرى</strong></li>
<li>البدء من أحد 299 تصميم حل جاهز، مثل Teletherapy Session Hub أو Class Scheduling System</li>
</ul>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-3.jpg" alt="ما الذي ينبغي لهذا التطبيق إنجازه؟" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="3">
<li><strong>انقر على Continue.</strong> ينتقل قصدك إلى ThinkBrain، مساعد الذكاء الاصطناعي في Think4Ever. في المثال: <em>"هذا المشروع هو تطبيق شخصي لتخطيط التقاعد يحاكي نصائح مصرفي استثماري محترف، مدعوم بالذكاء الاصطناعي."</em></li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-4.jpg" alt="المحادثة مع ThinkBrain" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>أجب عن أسئلة ThinkBrain.</strong> يطرح ThinkBrain بضعة أسئلة في المحادثة، مثل هل هذه أداة شخصية أم يحصل كل مستخدم على حسابه الخاص، وهل لديك شيفرة أو مواصفات جاهزة، وما مدى العمق المطلوب قبل البرمجة. للمشاريع المهمة، اختر الاستكشاف التفصيلي الكامل.</li>
<li><strong>أكمل تحليل المتطلبات (Requirements Analysis).</strong> يطرح ThinkBrain بعد ذلك أسئلة محددة حول تطبيقك. حدد الخيارات المناسبة، أو أضف خياراتك عبر <strong>Add new item</strong>، أو حدد <strong>Let AI decide</strong>، ثم انقر على <strong>Submit Answers</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-5.jpg" alt="أسئلة تحليل المتطلبات" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="6">
<li><strong>راجع المتطلبات واعتمدها.</strong> يُنتج ThinkBrain الأهداف وأدوار المستخدمين والملاحم والميزات وقصص المستخدمين. راجع الملخص، وأزل التحديد عما لا تريده، وأكّد التوجه بالنقر على <strong>Approve &amp; Build</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-6.jpg" alt="ملخص تحليل المتطلبات" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 2: راجع مخطط التطبيق</h2>
<p>يبني ThinkBrain المفهوم انطلاقًا من متطلباتك المعتمدة. وعند الانتهاء، يعرض ملخص <strong>Concept Ready</strong> ما تم إنشاؤه. في تطبيق التقاعد كان الناتج 75 عنصرًا:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/2">جزء من المخطط</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/2">العناصر</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">كتل المفاهيم</td>
<td class="py-3 px-4 text-gray-800">23</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">كائنات البيانات</td>
<td class="py-3 px-4 text-gray-800">20</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">تدفقات الأعمال</td>
<td class="py-3 px-4 text-gray-800">11</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">قواعد الأعمال</td>
<td class="py-3 px-4 text-gray-800">9</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">تخطيط التكاملات</td>
<td class="py-3 px-4 text-gray-800">8</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">الأدوار والأذونات</td>
<td class="py-3 px-4 text-gray-800">4</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-7.jpg" alt="Concept Ready" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">راجع كل جزء في علامات التبويب أعلى المشروع: <strong>Requirements</strong> و<strong>Functional Architecture</strong> و<strong>Concept</strong> و<strong>Business Flows</strong> و<strong>Roles &amp; Permissions</strong> و<strong>Business Rules</strong> و<strong>UI Designs</strong>. وتُظهر تدفقات الأعمال مثلًا كل عملية خطوة بخطوة، بما في ذلك القرارات ومسارات النجاح والإخفاق والبيانات التي تمسها كل خطوة.</p>
</section>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-8.jpg" alt="خريطة تدفقات الأعمال" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">معًا، تمنح هذه المصنوعات فريقك رؤية شاملة 360 درجة للتطبيق قبل التطوير: قصد الأعمال، والمواصفات التقنية، والشكل والمظهر، وسير العمل التشغيلي. عدّل أي شيء غير صحيح قبل الانتقال، سواء بسؤال ThinkBrain في المحادثة أو بالتحرير المباشر؛ فإصلاح التصميم الآن يوفّر إعادة العمل لاحقًا.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 3: صمّم شاشات واجهة المستخدم</h2>
<ol class="list-decimal pl-6 space-y-4">
<li>في ملخص <strong>Concept Ready</strong>، انقر على <strong>Start UI screens creation</strong>. ويمكنك أيضًا اتباع قائمة <strong>What's next?</strong> التي تتبع تقدمك: إنشاء المفهوم &rarr; إنشاء شاشات الواجهة &rarr; تطوير التطبيق &rarr; تشغيل التطبيق &rarr; التحسين والصيانة.</li>
<li>يصمم ThinkBrain شاشة لكل كتلة مفهوم ويبلغك بكل شاشة في المحادثة فور إنشائها. حصل تطبيق التقاعد على 23 شاشة، من تسجيل الدخول ومعالج الإعداد الأولي إلى توزيع المحفظة ونمذجة السيناريوهات ولوحة المسؤول.</li>
<li>افتح علامة التبويب <strong>UI Designs</strong> لعرض كل شاشة. انقر على <strong>Preview Designs</strong> لاستعراض نموذج تفاعلي لجميع الشاشات، أو <strong>Open</strong> على أي شاشة لمعاينتها بالتفصيل.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-9.jpg" alt="علامة تبويب UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">اطلب من ThinkBrain أي تعديلات تصميمية. وعندما تكون جاهزًا، اختر <strong>Develop the app</strong> في قائمة <strong>What's next?</strong>. ينقل المخطط الحي تصميم النظام والسلوك الكامن خلف كل شاشة إلى مرحلة التطوير.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 4: ابنِ التطبيق وشغّله</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">اختر طريقة البناء</h3>
<p>تصميمك هو مواصفة كاملة قابلة للقراءة آليًا، لذا يمكنك بناؤه داخل Think4Ever أو تسليمه إلى أداة البرمجة التي تستخدمها بالفعل:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">الخيار</th>
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">كيف يعمل</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/3">يستخدم</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">think4ever Agents</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">تبني وكلاء Think4Ever التطبيق بالكامل على المنصة (قاعدة البيانات والخدمات وواجهة المستخدم)، ثم تشغّله وتختبره لك</td>
<td class="py-3 px-4 text-gray-800">رصيد Think4Ever</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Claude Code</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">يقرأ التصميم عبر MCP ويبنيه على جهازك</td>
<td class="py-3 px-4 text-gray-800">خطة Claude الخاصة بك</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cursor</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">يتصل مرة واحدة عبر MCP، ويبني Cursor انطلاقًا من التصميم داخل IDE لديك</td>
<td class="py-3 px-4 text-gray-800">اشتراك Cursor الخاص بك</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Codex</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">يسحب التصميم عبر MCP ويبنيه محليًا</td>
<td class="py-3 px-4 text-gray-800">اشتراك OpenAI الخاص بك</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">وتعمل منصات MCP الأخرى أيضًا، بما في ذلك Claude Desktop وVS Code وWindsurf وGemini CLI وAmazon Q وKiro. ولا تستهلك الأدوات الخارجية رصيد Think4Ever.</p>

<p class="mt-4"><strong>هل تبني عبر Claude Code أو أداة MCP أخرى؟</strong> يبقى التصميم داخل Think4Ever. تربط أداتك مرة واحدة لكل مشروع: افتح <strong>MCP &amp; Tools &rarr; Claude Code</strong>، وانقر على <strong>Create token</strong>، وشغّل أمر <strong>Add the server</strong>، ثم أعد تشغيل Claude Code. بعدها يستطيع Claude Code بناء التطبيق على جهازك أو كتابة الشيفرة مباشرة في مساحة عملك على Think4Ever، حيث يعمل على خادم التطبيقات وقاعدة البيانات في Think4Ever مع عنوان URL عام. للاطلاع على الشرح الكامل، راجع <a href="/ar/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">كيفية التصميم في Think والبرمجة في Claude</a>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-10.jpg" alt="كيف تريد بناءه؟" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">يستخدم باقي هذه الخطوة <strong>think4ever Agents</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">خطّط البناء</h3>
<ol class="list-decimal pl-6 space-y-4">
<li>في <strong>From Design &mdash; audit and plan</strong>، حدد المراحل المراد بناؤها الآن. وتأتي مراحل خارطة الطريق من تصميمك. احتوى تطبيق التقاعد على ثلاث مراحل: MVP؛ ثم AI Advice وAdvisor Portal &amp; Monitoring؛ ثم Monetization وDocuments &amp; Compliance Depth.</li>
<li>اختياريًا، أخبر Think4Ever بما ينبغي التركيز عليه، مثل خيارات الحزمة التقنية أو الميزات الإلزامية أو ما يجب تخطيه.</li>
<li>انقر على <strong>Draft plan</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-11.jpg" alt="التدقيق والتخطيط من التصميم" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>راجع الخطة.</strong> تسرد كل خطوة الصفحات وواجهات API والبيانات التي ستبنيها، والوكيل الذي ينفذها (مثل Developer أو Database) وشاشة الواجهة التي تطبقها. أزل التحديد عن أي خطوة لا تريدها، ثم انقر على <strong>Confirm and run</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-12.jpg" alt="مراجعة الخطة" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">راقب البناء</h3>
<p>ينفذ الوكلاء الخطة خطوة بخطوة. يظهر التقدم في المحادثة بعدّاد مثل <strong>22/22</strong>، وتظهر الملفات في <strong>Explorer</strong> فور كتابتها. وتُعلّم قائمة <strong>What's next?</strong> كلًا من <strong>Develop the app</strong> و<strong>Run the app</strong> كمكتملين بمجرد انتهاء البناء وتشغيل التطبيق.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-13.jpg" alt="بيئة توليد الشيفرة" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">شغّل التطبيق وحسّنه</h3>
<p>انقر على <strong>Open App</strong> لاستخدام التطبيق العامل. افتتح تطبيق التقاعد بتوجيه تمهيدي من أربع خطوات: About You وAssets &amp; Debts وImport &amp; Link وYour Goals.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-14.jpg" alt="التطبيق العامل" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">التطبيق العامل هو مخرج البناء، وليس دليلًا على استيفاء كل متطلب. افحص الملفات المولّدة، وجرّب التدفقات الرئيسية، وأجرِ اختبارات الوظائف والجودة قبل النشر إلى بيئة الإنتاج.</p>

<p class="mt-4">ومن هنا، استخدم <strong>Improve &amp; maintain</strong> للإبلاغ عن المشكلات وإضافة الميزات. عدّل التصميم أولًا، وستحافظ Think4Ever على توافق الشيفرة معه.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">نصائح وأسئلة شائعة</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>اكتب الهدف بصيغة نتيجة مطلوبة.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>اذكر ما يجب أن يتمكن المستخدمون من فعله وما يجب أن يظل صحيحًا، لا إطار العمل الواجب استخدامه. يحوّل ThinkBrain النتائج إلى أدوار وتدفقات عمل وقواعد ومعايير قبول.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>استخدم Let AI decide عندما لا تكون متأكدًا.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>في تحليل المتطلبات، يمكنك ترك ThinkBrain يختار الإجابة لأي سؤال ومراجعة اختياره لاحقًا.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>راجع قبل أن تبني.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>تنتظر كل مرحلة موافقتك: تعتمد المتطلبات، وتراجع المفهوم، وتفحص الشاشات، وتؤكد خطة البناء. لا يُنفّذ شيء حتى تأذن بذلك.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>صمّم الشاشات قبل البرمجة.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>يمنح البناء شاشة بشاشة استنادًا إلى واجهة مستخدم مخطط لها نتائج أفضل من ترك أداة البرمجة تبتكر الشاشات. وينطبق ذلك سواء كتبت وكلاء Think4Ever الشيفرة أو أداة خارجية.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل أحتاج إلى شيفرة أو مواصفات حالية؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>لا. يمكنك البدء من جملة واحدة. وأرفق المواصفات أو النماذج الأولية أو عناصر Jira إن توفرت لديك، وسيستخدمها ThinkBrain لترسيخ التصميم.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل يمكنني بناء جزء فقط من التطبيق أولًا؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>نعم. عند تخطيط البناء، حدد فقط مراحل خارطة الطريق التي تريدها الآن وأضف الباقي لاحقًا.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل يمكنني استخدام أداة البرمجة الخاصة بي؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>نعم. يبني Claude Code وCursor وCodex وأدوات MCP الأخرى انطلاقًا من المخطط نفسه على اشتراكك الخاص دون استهلاك رصيد Think4Ever. راجع <a href="/ar/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">كيفية التصميم في Think والبرمجة في Claude</a>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل تغيّرت الشيفرة خارج Think4Ever؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>اطلب من Think4Ever إجراء فحص جديد للشيفرة، فسيحدّث بنية المشروع والمفاهيم ليتطابق المخطط مع الشيفرة مجددًا.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل لديك قاعدة شيفرة بالفعل؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>اختر <strong>Analyze existing code</strong> في البداية، وستحوّل Think4Ever مشروعك إلى خريطة مرئية وقابلة للمراجعة للنظام.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">هل أنت مستعد للتجربة؟ ابدأ مجانًا عبر <a href="/ar/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> واختر <strong>Design from intent</strong>.</p>
</section>
