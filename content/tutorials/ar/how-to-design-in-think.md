---
title: 'كيفية التصميم في Think والبرمجة في Claude'
date: '2026-10-07'
description: 'تعلّم كيفية ربط Claude Code بمنصة Think4Ever عبر خادم MCP لقراءة المخططات وتصميم الشاشات وبناء مشروعك وتشغيله سحابيًا بسهولة.'
author: 'Sunil'
category: 'التطوير'
readTime: '5 دقائق قراءة'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">نظرة عامة</h2>
<p>تحتفظ Think4Ever بتصميم مشروعك: المفاهيم والمتطلبات والتدفقات وشاشات واجهة المستخدم والمهام. بينما يكتب Claude Code الشيفرة. ويربط خادم Think MCP بين الاثنين، بحيث يقرأ Claude Code تصميمك في Think ويبني استنادًا إليه.</p>

<p class="mt-4">يوضح لك هذا الدليل التعليمي كيفية:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>ربط مشروع Claude Code بمنصة Think4Ever في نحو دقيقتين</li>
<li>اختيار كيفية ومكان بناء الشيفرة</li>
<li>بناء التطبيق واختباره وتشغيله على عنوان URL عام في Think4Ever</li>
<li>الحفاظ على مزامنة Think4Ever وشيفرتك</li>
</ul>

<p class="mt-4">تعمل الخطوات نفسها مع أي وكيل برمجة يدعم MCP، مثل Cursor أو OpenAI Codex.</p>

<p class="mt-4"><strong>لمن هذا الدليل؟</strong> إذا كنت تعمل وحدك على مشروع صغير، فقد يكفي Claude Code بمفرده. استخدم Think4Ever مع Claude Code عندما يتشارك عدة مطوّرين في مشروع واحد، أو عندما تحتاج إلى رؤية تدفقات الأعمال الكامنة خلفه والتحكم فيها. تحتفظ Think4Ever بـ"العقل" المشترك للمشروع، ليتمكن أعضاء الفريق من العمل بالتوازي من جلسات Claude Code الخاصة بهم.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="كيف تترابط الأجزاء" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">كيف تترابط الأجزاء</figcaption>
</figure>

<p>يقرأ Claude Code التصميم من مشروعك في Think4Ever ويكتب الشيفرة في مساحة عمل Think4Ever، حيث يعمل التطبيق.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">قبل أن تبدأ</h2>
<p>ستحتاج إلى:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>حساب في Think4Ever ومشروع مكتمل المفهوم (المتطلبات والتدفقات، ومن الأفضل شاشات واجهة المستخدم أيضًا)</li>
<li>تثبيت Claude Code على Windows أو macOS</li>
<li>مجلد فارغ على جهازك لهذا المشروع</li>
<li>اختياري: Git أو نظام تحكم بالإصدارات آخر، إذا كنت تريد حفظ الشيفرة في مستودعك الخاص</li>
</ul>

<p class="mt-4"><strong>نصيحة:</strong> صمّم شاشات واجهة المستخدم في Think4Ever قبل بدء البرمجة. تخطّى التطبيق التجريبي هذه الخطوة، فصمّم Claude Code الشاشات بنفسه. وعندما تُخطّط الشاشات في Think4Ever أولًا، يُبنى التطبيق شاشة بشاشة وفقًا لها وتبدو النتيجة أفضل بكثير.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">الخطوة 1: اربط Claude Code بمنصة Think4Ever</h2>
<p>تربط مرة واحدة لكل مشروع. يستغرق الأمر نحو دقيقتين.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>أنشئ مجلدًا للمشروع على جهازك، وافتح الطرفية، وانتقل إليه بأمر <code>cd</code> ثم شغّل Claude Code.</li>
<li>في Think4Ever، افتح مشروعك واختر <strong>MCP &amp; Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="قائمة MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>انقر على <strong>Create token</strong> وانسخ الرمز فورًا. يظهر الرمز مرة واحدة فقط. ويمكنك إدارة الرموز أو إلغاؤها لاحقًا ضمن <strong>API → Access Tokens</strong>.</li>
<li>انسخ أمر <strong>Add the server</strong> من الصفحة نفسها. ويبدو هكذا:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="صفحة MCP لـ Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>الصق الأمر في طرفيتك، أو داخل Claude Code ودعه يشغّله. يؤكد Claude Code أن خادم Think4Ever MCP قد أُضيف واتصل.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="إعداد طرفية Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>أعد تشغيل Claude Code في المجلد نفسه. لا تُحمّل أدوات خادم MCP الجديد إلا في جلسة جديدة. ويمكنك أيضًا تشغيل <code>/mcp</code> للتأكد من تحميلها.</li>
<li>تحقّق من الاتصال. اسأل Claude Code مثلًا: <em>"Do you see my Think4Ever project?"</em> (هل ترى مشروعي في Think4Ever؟) وينبغي أن يذكر اسم مشروعك.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="التحقق من الاتصال مع Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">لمشاركة الإعداد مع فريقك، توفر الصفحة نفسها أيضًا خيار <code>--scope user</code> (متاح في كل مشروع) وملف <code>.mcp.json</code> يمكنك اعتماده في المستودع. لا تضع الرمز المميز (token) أبدًا في ملف تقوم برفعه (commit). اجعل الملف المشترك يقرأ الرمز من متغير بيئة، وليُنشئ كل شخص رمزه الخاص.</p>

<p class="mt-4">بمجرد الاتصال، يستطيع Claude Code استخدام أدوات Think MCP لقراءة مشروعك وتعديله:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">المجال</th><th class="px-6 py-3 border border-gray-200">ما يمكن للوكيل فعله</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">المشاريع (Projects)</td><td class="px-6 py-4 border border-gray-200">سرد المشاريع وجلبها وإنشاؤها وتحديثها</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">المفهوم (Concept)</td><td class="px-6 py-4 border border-gray-200">جلب المفهوم النشط، وسرد خيارات التقنية</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">المهام (Tasks)</td><td class="px-6 py-4 border border-gray-200">سرد المهام وجلب مهمة محددة</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">الملفات (Files)</td><td class="px-6 py-4 border border-gray-200">جلب شجرة الملفات، والبحث عن الملفات، والبحث داخل الملفات، والبحث والاستبدال، وحذف الملفات</td></tr>
</tbody>
</table>
</div>

<p>لرؤية كل أداة، افتح <strong>MCP &amp; Tools → Tools &amp; Test</strong> في مشروعك على Think4Ever وانقر على <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="قائمة أدوات MCP" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">الخطوة 2: اختر طريقة البناء</h2>
<p>اسأل Claude Code كيف يمكنك تطوير هذا المشروع، مثلًا: <em>"Which development options do we have?"</em> (ما خيارات التطوير المتاحة لدينا؟). لست بحاجة إلى تحديد محلي أو سحابي؛ فخادم Think MCP يخبر Claude Code بالخيارات بالفعل، وهو يسردها لك.</p>

<p class="mt-4">في كل سيناريو تصمّم في Think4Ever. وما يتغيّر هو من يبني الشيفرة وأين تعمل.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">السيناريو</th>
<th class="px-6 py-3 border border-gray-200">من يبني</th>
<th class="px-6 py-3 border border-gray-200">أين يعمل</th>
<th class="px-6 py-3 border border-gray-200">استهلاك الذكاء الاصطناعي</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. التصميم في Think4Ever، والبناء في Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">تكتب وكلاء Think4Ever (Developer وDatabase وSecurity وTest Cases وغيرها) الشيفرة انطلاقًا من تصميمك</td>
<td class="px-6 py-4 border border-gray-200">سحابة Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">رصيد Think4Ever AI</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. التصميم في Think4Ever، والبناء محليًا عبر Claude Code</td>
<td class="px-6 py-4 border border-gray-200">يقرأ Claude Code التصميم عبر MCP ويبني التطبيق في مجلدك المحلي</td>
<td class="px-6 py-4 border border-gray-200">جهازك؛ تشغّل خادم التطبيق وقاعدة البيانات والخدمات محليًا (مثل Node وMySQL)</td>
<td class="px-6 py-4 border border-gray-200">خطة Claude Code الخاصة بك</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. التصميم في Think4Ever، والبناء في سحابة Think4Ever عبر Claude Code (موصى به)</td>
<td class="px-6 py-4 border border-gray-200">يقرأ Claude Code التصميم ويكتب الشيفرة مباشرة في مساحة عملك على Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">أدوات سحابة Think4Ever: خادم التطبيق وقاعدة البيانات والخدمات وعنوان URL عام</td>
<td class="px-6 py-4 border border-gray-200">خطة Claude Code الخاصة بك</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">قد يستخدم Claude Code أسماءه الخاصة لهذه الخيارات. في العرض التجريبي سماها "Develop inside Think4Ever" (السيناريو 1)، و"Develop locally with me" (السيناريو 2)، و"Hybrid" (السيناريو 3).</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="خيارات التطوير في Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>موصى به: السيناريو 3.</strong> يتولى Claude Code البرمجة على خطتك الخاصة، وتحتفظ Think4Ever بالتصميم والتطبيق المستضاف وقاعدة بياناته في مكان واحد يتشاركه فريقك.</p>

<p class="mt-4">وبالنسبة للسيناريو 3، يسأل Claude Code بعد ذلك <strong>كيف ينبغي بناء الشيفرة داخل Think4Ever</strong>. اختر <strong>I write it into Think4Ever</strong>. عندها يكتب Claude Code كل ملف مباشرة في مساحة عملك على Think4Ever. أما الخيارات الأخرى فتسلم البرمجة إلى وكلاء Think4Ever، وهو السيناريو 1 ويستهلك رصيد Think4Ever AI.</p>

<p class="mt-4">وإذا بدأ Claude Code كتابة الملفات محليًا على أي حال، فأخبره بـ <em>"not locally"</em>. سيسأل عما إذا كان عليه حذف الهيكل المحلي وينتقل إلى الكتابة داخل Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="اختيار كيفية بناء الشيفرة" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">الخطوة 3: ابنِ التطبيق واختبره وشغّله</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>ابدأ التطوير.</strong> اطلب من Claude Code البدء بالبناء. سيكتب الملفات في مشروعك على Think4Ever، ويمكنك مشاهدتها تظهر في مستكشف ملفات المشروع فور كتابتها.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="مشاهدة ظهور الملفات في Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>شغّل الخدمة.</strong> اطلب من Claude Code تشغيل الخدمة. تستضيف Think4Ever التطبيق وتمنحك عنوان URL عامًا يمكن لأي شخص فتحه. شارك هذا العنوان مع Claude Code.</li>
<li><strong>دع Claude Code يختبره.</strong> يفتح Claude Code عنوان URL العام في المتصفح، ويفحص الصفحات، ويصلح الأخطاء التي يجدها. تجري جميع عمليات التصحيح داخل Claude Code.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code يختبر التطبيق" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>أضف بيانات تجريبية.</strong> يكون التطبيق الجديد فارغًا. اطلب من Claude Code: <em>"also add demo data"</em> (أضف بيانات تجريبية أيضًا). في العرض التجريبي، أضاف سكربت تهيئة يضم فنانين ومقاطع تجريبية مع صور أغلفة.</li>
<li><strong>دع Think4Ever يصلح المشكلات أيضًا.</strong> يستطيع وكيل Think4Ever رصد المشكلات في الشيفرة التي أرسلها Claude Code. أرسلها للإصلاح من داخل Think4Ever. وهنا يعمل وكيلان على المشروع نفسه.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever وClaude Code يعملان معًا" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>راجع وحسّن بالتكرار.</strong> افتح عنوان URL العام، وتفقّد التطبيق، واطلب من Claude Code أي تعديلات في التصميم أو الميزات.</li>
</ol>

<p class="mt-4"><strong>تحكّم في مستوى تفكير Claude Code.</strong> يمكنك في Claude Code ضبط مستوى الجهد (مثل high أو medium أو max). فالمستوى الأعلى يعني تفكيرًا أعمق في كل خطوة واستهلاكًا أكبر للرموز.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">نصائح واستكشاف الأخطاء</h2>

<p class="mt-4"><strong>يبني Claude Code محليًا رغم أنني قلت له أن يبني في Think4Ever.</strong> لا يتبع Claude Code التعليمات دائمًا؛ فقد يبني ويختبر على جهازك أولًا ثم يرفع إلى Think4Ever. إذا كنت لا تريد ذلك، فقل بوضوح في البداية: <em>"Do not run anything locally. Build and run only inside Think4Ever."</em> وذكّره إذا حاد عن ذلك.</p>

<p class="mt-4"><strong>وكيلان يكتبان فوق شيفرة بعضهما.</strong> لا تدع Claude Code ووكيل Think4Ever يعدّلان الملفات نفسها في الوقت نفسه. انتظر انتهاء أحدهما، أو أوقفه، قبل أن يبدأ الآخر.</p>

<p class="mt-4"><strong>التطبيق في Think4Ever لا يعرض أحدث تغييراتي.</strong> قد يكون Claude Code لا يزال ينشر، أو أنه بنى محليًا ولم يرفع بعد. انتظر اكتمال النشر، ثم شغّل التطبيق مرة أخرى في Think4Ever.</p>

<p class="mt-4"><strong>الروابط تشير إلى قاعدة بيانات محلية بعد نقل الشيفرة.</strong> الشيفرة المكتوبة أولًا لجهازك (روابط قواعد البيانات وسلاسل الاتصال) يجب تحديثها قبل تشغيلها في Think4Ever. اطلب من Claude Code تعديلها لتلائم بيئة Think4Ever.</p>

<p class="mt-4"><strong>أصبح المفهوم في Think4Ever قديمًا بعد البرمجة.</strong> اطلب من Think4Ever بدء فحص جديد للشيفرة، فسيحدّث بنية المشروع والمفاهيم لتطابقها.</p>

<p class="mt-4"><strong>التحكم بالإصدارات.</strong> لديك خياران: الاحتفاظ بالشيفرة محليًا وربط Git أو SVN من جهازك، أو استخدام نظام التحكم بالإصدارات في Think4Ever. اختر ما يناسب فريقك.</p>

<p class="mt-4"><strong>العمل كفريق.</strong> امنح زملاءك صلاحية الوصول إلى مشروع Think4Ever. يربط كل واحد منهم جلسة Claude Code الخاصة به (الخطوة 1) ويعمل الجميع بالتوازي دون تخريب عمل بعضهم.</p>

<p class="mt-4"><strong>وكلاء برمجة آخرون.</strong> يتصل Cursor وOpenAI Codex وغيرهما من الوكلاء الداعمين لبروتوكول MCP بالطريقة نفسها ويحصلون على أدوات Think MCP نفسها.</p>
</section>

</div>
