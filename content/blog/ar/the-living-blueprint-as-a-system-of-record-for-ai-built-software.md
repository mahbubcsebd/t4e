---
title: "السياق ليس هو الهدف: المخطط الحي كسجل للنظام البرمجي"
seoTitle: "السياق ليس هو الهدف: المخطط الحي للبرمجيات المبنية بـ AI"
description: "كيف يكمّل المخطط الحي المعتمد وكلاء البرمجة بالذكاء الاصطناعي، ولماذا يختلف جذريًا عن أدوات البحث في الشيفرة وموسوعات المستودعات المولّدة تلقائيًا."
date: "20 أكتوبر 2026"
readTime: "8 دقائق قراءة"
category: "المعمارية"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">السياق ليس هو الهدف: المخطط الحي بوصفه سجل الحقيقة للبرمجيات المبنية بالذكاء الاصطناعي</h2>
<p class="text-lg font-medium text-gray-700 mb-6">كيف يكمّل مخطط حي ومعتمد وكلاء البرمجة بالذكاء الاصطناعي، ولماذا يمثّل فئة مختلفة عن البحث في الشيفرة وموسوعات المستودعات المولّدة تلقائيًا. يمكنك اعتباره التوثيق الحي للبرمجيات المبنية بالذكاء الاصطناعي</p>

<p>جعل الذكاء الاصطناعي كتابة الشيفرة رخيصة، لكنه لم يجعلها صحيحة.</p>

<p class="mt-4">بات بإمكان المطور الآن أن يطلب من Claude Code أو Cursor إضافة ميزة خصم على شاشة الطلب، ليحصل في جلسة واحدة على نقطة نهاية عاملة وواجهة مستخدم واختبارات. غير أن الجزء الأصعب قد انتقل؛ إذ لم يعد السؤال &ldquo;هل يمكننا كتابة هذا؟&rdquo; بل &ldquo;هل هذا ما اتفقنا على بنائه، وهل ينسجم مع بقية النظام، وهل نستطيع إثبات أنه آمن للإطلاق؟&rdquo;. يعمل وكلاء البرمجة انطلاقًا مما هو موجود في جلستهم، ويرى كل شخص شريحته الخاصة من النظام، ولا يمتلك أي منهما سجلًا مشتركًا ومعتمدًا لما يُفترض أن يكون عليه النظام.</p>

<p class="mt-4">هذا السجل هو ما يسمّيه Think4Ever <strong>المخطط الحي</strong>. يشرح هذا المقال ما يحتويه، وما يفعله كل دور في فريق التسليم به، وكيف يتكامل مع وكلاء البرمجة الذين تستخدمهم الفرق بالفعل، ولماذا يشكّل فئة مختلفة عن أدوات استكشاف الشيفرة مثل Sourcegraph وDeepWiki، رغم أن الثلاثة قادرة على الإجابة عن أسئلة حول قاعدة الشيفرة.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ما هو المخطط الحي</h2>
<p>ينتج كل مشروع على Think4Ever المجموعة نفسها من المخرجات المترابطة والقابلة للمراجعة، سواء بدأ من جملة تصف هدف الأعمال (<strong>Design from intent</strong>) أو من مستودع قائم (<strong>Analyze existing code</strong>). وهناك ثلاثة عشر مخرجًا في خمس مجموعات:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">المجموعة</th>
<th class="px-6 py-3 border border-gray-200">المخرجات</th>
<th class="px-6 py-3 border border-gray-200">السؤال الذي تحسمه</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">الهدف</td>
<td class="px-6 py-4 border border-gray-200">المتطلبات، خريطة المفهوم، المعمارية الوظيفية</td>
<td class="px-6 py-4 border border-gray-200">ما الذي نبنيه، ولمن؟</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">السلوك</td>
<td class="px-6 py-4 border border-gray-200">تدفقات الأعمال، قواعد الأعمال، الأدوار والصلاحيات</td>
<td class="px-6 py-4 border border-gray-200">كيف ينبغي أن يعمل، وما الذي يجب أن يبقى صحيحًا دائمًا؟</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">البنية</td>
<td class="px-6 py-4 border border-gray-200">كائنات البيانات، خرائط التكامل وواجهات API، المعمارية التقنية والمخططات</td>
<td class="px-6 py-4 border border-gray-200">ممَّ يتكوّن، وإلى أين تذهب البيانات؟</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">التجربة</td>
<td class="px-6 py-4 border border-gray-200">تصاميم واجهة المستخدم</td>
<td class="px-6 py-4 border border-gray-200">ما الذي سيراه المستخدمون؟</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">التسليم والضمان</td>
<td class="px-6 py-4 border border-gray-200">وثائق المتطلبات، خارطة الطريق وخطة البناء، تقرير الجاهزية للإنتاج</td>
<td class="px-6 py-4 border border-gray-200">ما الذي نطلقه، وبأي ترتيب، وهل هو جاهز؟</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">ثلاث خصائص تجعله أكثر من مجرد توثيق:</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>إنه معتمد، لا مجرد مولّد.</strong> يولّد ThinkBrain المتطلبات من هدفك وإجاباتك، ثم يراجعها البشر ويقلّصونها ويعتمدونها. وتُصاغ قواعد الأعمال بلغة واضحة وكتعبير موجز، مع نوع ودرجة خطورة وسلوك عند المخالفة. فقاعدة مثل &ldquo;Username is the unique business key&rdquo; تحمل التعبير <code>!exists(user, user.username)</code>، وترتبط بتدفقَي التسجيل والملف الشخصي، وتحدّد الرفض برمز 400 عند انتهاكها. وذلك أمر يستطيع مالك العمل التوقيع عليه والمختبر تنفيذه.</li>
<li><strong>إنه مترابط.</strong> ترتبط كتل المفهوم بالشاشات والتدفقات وكائنات البيانات والقواعد. عدّل كتلة واحدة وسترى فورًا أي تدفقات وقواعد وكائنات تمسّها قبل كتابة أي شيفرة.</li>
<li><strong>إنه حي في كلا الاتجاهين.</strong> البدء من الشيفرة يسترجع المخطط للأنظمة التي لم تمتلكه أبدًا، والبدء من الهدف ينتج المخطط قبل الشيفرة. وفي الحالتين، تعيد إعادة الفحص بعد التغييرات الخارجية للشيفرة مزامنة المخطط مع الواقع، وتُعاد توليد وثائق المتطلبات من الحالة الراهنة بضغطة Rebuild واحدة.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="ملخص جاهزية المفهوم: فقرة واحدة من الهدف أنتجت 75 عنصر مخطط لتطبيق تخطيط التقاعد بالذكاء الاصطناعي" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">ملخص جاهزية المفهوم: فقرة واحدة من الهدف أنتجت 75 عنصر مخطط لتطبيق تخطيط التقاعد بالذكاء الاصطناعي.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">مخطط واحد، ست شخصيات</h2>
<p>تخدم المخرجات نفسها أشخاصًا مختلفين تمامًا، وما يختلف هو النقرة الأولى.</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">المطورون: &ldquo;توقّف عن إعادة شرح منتجك لكل وكيل.&rdquo;</h3>
<p>يكمن عناء المطور في أول عشرين دقيقة من كل جلسة وكيل: إعادة وصف نموذج البيانات والقواعد والشاشات، ثم تصحيح الوكيل عندما يخترع مخططًا أو يعطّل مستدعيًا لدالة. ومع ربط المخطط عبر MCP، يسحب الوكيل المفهوم وكائنات البيانات والقواعد وواجهة المستخدم المخططة بدلًا من تخمينها. وفي المستودعات الموروثة، يقرأ المطور ملخصات الكتل وتدفقات الأعمال قبل قراءة الشيفرة.</p>
<p class="mt-2 text-sm text-gray-500"><strong>يفتح أولًا:</strong> خريطة المفهوم والملخصات، كائنات البيانات، قواعد الأعمال، تصاميم واجهة المستخدم. <strong>النتيجة:</strong> إعادة توجيه وإعادة عمل أقل، ووكلاء يتوقفون عن اختراع المخططات، واستيعاب أسرع داخل المحرر الذي يستخدمه بالفعل.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">المعماريون والقادة التقنيون: &ldquo;معماريتك، مفروضة عبر كل وكيل.&rdquo;</h3>
<p>عندما يكتب عشرة وكلاء الشيفرة بالتوازي، تنحرف المعمارية جلسةً تلو الأخرى، وتصبح المخططات المرسومة لمرة واحدة قديمة مع سباق التطوير التالي. يجعل المخطط من مخطط ERD وعقود API وخريطة التكامل والقواعد المسمّاة مصدر الحقيقة الذي يقرؤه كل وكيل. ويُفحص الأثر داخل المخطط قبل اعتماد أي تغيير، ويُشغّل التحصين للإنتاج قبل كل إصدار.</p>
<p class="mt-2 text-sm text-gray-500"><strong>يفتح أولًا:</strong> المعمارية التقنية، كائنات البيانات، خرائط التكامل، خريطة المفهوم. <strong>النتيجة:</strong> معمارية مفروضة فعليًا لا مجرد موثقة، وإعادة هيكلة وتحديث آمنان للأنظمة القديمة.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">مديرو المنتجات والأعمال: &ldquo;اعتمد الهدف. وتأكد أنه بُني.&rdquo;</h3>
<p>تنحرف المتطلبات بين الشرائح والتذاكر والشيفرة، ونادرًا ما تتوفر وسيلة للتحقق من أن ما شُحن يطابق ما اعتُمد. يعمل المديرون بلغة واضحة: أهداف، وتدفقات بمسارات النجاح والفشل، وقواعد بدرجات خطورة، ومعاينة واجهة قابلة للنقر. يعتمدون خطة البناء مرحلة بمرحلة، وتُتتبّع كل قاعدة إلى الشيفرة التي تحكمها.</p>
<p class="mt-2 text-sm text-gray-500"><strong>يفتح أولًا:</strong> المتطلبات، تدفقات الأعمال، قواعد الأعمال، تصاميم واجهة المستخدم. <strong>النتيجة:</strong> ما يُطلق يطابق ما اعتُمد، مع مفاجآت متأخرة أقل.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">ضمان الجودة والأمان والمخاطر والامتثال: &ldquo;راجع النظام، لا مجرد الفارق في الشيفرة.&rdquo;</h3>
<p>يُطلب من المراجعين على نحو متزايد اعتماد شيفرة مبنية بالذكاء الاصطناعي لم يوثّقها أحد. ويمنحهم المخطط تدفقات أعمال تشكّل مسارات فشلها مخططات اختبار جاهزة، وقواعد يحدّد سلوك مخالفتها النتيجة المتوقعة، ومصفوفة أدوار وصلاحيات لاختبار دور تلو الآخر، ومخططات تدفق بيانات وأمان، وتقرير جاهزية بنتائج مرتّبة حسب الخطورة.</p>
<p class="mt-2 text-sm text-gray-500"><strong>يفتح أولًا:</strong> تدفقات الأعمال، قواعد الأعمال، الأدوار والصلاحيات، تقرير الجاهزية. <strong>النتيجة:</strong> أدلة للمراجعة والتدقيق، ورؤية واضحة لشيفرة لم يكتبوها.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">قادة الأعمال: &ldquo;وسّع التطوير بالذكاء الاصطناعي دون فقدان السيطرة.&rdquo;</h3>
<p>يموّل رؤساء تقنية المعلومات والتكنولوجيا والمالية أدوات الذكاء الاصطناعي والتسليم الخارجي دون رؤية واضحة عمّا إذا كانت المخرجات متسقة أو آمنة، ومع بقاء معرفة النظام محصورة في أفراد أو موردين أو سجلات دردشة. المخطط هو سجل واحد محكوم عبر الفرق والموردين والوكلاء. يتحقق القادة من درجة الجاهزية والتقدير لكل مرشح إصدار، ويقرؤون ملخص المفهوم، ويطلبون مراحل خارطة الطريق قبل الميزانية لا بعدها.</p>
<p class="mt-2 text-sm text-gray-500"><strong>يفتح أولًا:</strong> تقرير الجاهزية للإنتاج، وثائق المتطلبات، مراحل خارطة الطريق. <strong>النتيجة:</strong> عائد على الاستثمار في الذكاء الاصطناعي مع سيطرة كاملة، ومعرفة تبقى داخل الشركة.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">الشركاء الاستشاريون وشركاء التسليم: &ldquo;افهم، رمّز، ابنِ، وحكّم.&rdquo;</h3>
<p>يكرّر الشركاء مرحلة الاستكشاف في كل مشروع ويفقدون السياق بين فرق الاستشارات والتسليم. ومع المخطط يرسمون خريطة نظام العميل القائم في الأسبوع الأول، ويتفقون على النطاق على المخطط بدل الشرائح، ويسلّمون المخطط والمواصفات المعاد بناؤها مع الشيفرة.</p>
<p class="mt-2 text-sm text-gray-500"><strong>يفتح أولًا:</strong> المعمارية الوظيفية، وثائق المتطلبات، خطة البناء. <strong>النتيجة:</strong> منهجية قابلة للتكرار تُباع كنتيجة ملموسة مع نقل المعرفة إلى العميل.</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">تغيير واحد، وكل شخصية في الحلقة</h3>
<p class="text-sm leading-relaxed text-gray-700">تلتقي الشخصيات حول تغيير واحد. يعتمد مدير عمليات المبيعات قاعدة: أي طلب بخصم يتجاوز 15% يحتاج موافقة مدير المبيعات، وتُسجّل الموافقة على الطلب. وبعد أسابيع يطلب مطور من Claude Code إضافة خصومات بالجملة لطلبات الشركاء الواردة عبر API؛ فيقرأ الوكيل القاعدة عبر Think MCP. يطبّق اقتراحه خصومات تصل إلى 25% تلقائيًا في مسار API، فينبّه Think4Ever إلى التعارض ويُظهر أثره على واجهة API للتسعير، وشاشة الطلب، وإشعارات الموافقة، والاختبارات. يراجع المعماري الأثر ويصحّحه ويعتمده. ويرى القادة وفريق الأمان القرار موثقًا، ويُعاد تشغيل التحصين قبل الإطلاق. لا شيء يُعاد شرحه، ولا شيء يُطلق دون اعتماد.</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">كيف يكمّل المخطط Claude Code وCursor</h2>
<p>لا يحاول Think4Ever استبدال وكيل البرمجة. يجيب Claude Code عن &ldquo;كيف أكتب هذه الشيفرة؟&rdquo; بينما يجيب Think4Ever عن &ldquo;ما الذي ينبغي أن يكون عليه هذا النظام؟&rdquo;. ويتصل الاثنان عبر Model Context Protocol، المعيار المفتوح الذي يستخدمه كل من <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a> و<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> للاتصال بالأدوات ومصادر البيانات الخارجية [<a href="#source-1" aria-label="1 – Anthropic: Connect Claude Code to tools via MCP" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor): Model Context Protocol (MCP)" class="text-blue-600 hover:underline">2</a>].</p>

<p class="mt-4"><strong>آلية العمل.</strong> تربط وكيلك بالمشروع مرة واحدة عبر <em>MCP &amp; Tools</em>، ثم يقدّم Think MCP المخطط إلى أي عميل MCP: Claude Code أو Cursor أو Codex أو Windsurf أو غيرها. يقرأ الوكيل المفاهيم والتدفقات والقواعد وكائنات البيانات والشاشات كبيانات مهيكلة. وتعمل الوكلاء الخارجية على اشتراكك الخاص دون استهلاك رصيد Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="يقدّم Think MCP المخطط إلى أي عميل MCP" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">يقدّم Think MCP المخطط إلى أي عميل MCP.</figcaption>
</figure>

<p><strong>ما الذي يتغيّر في التطبيق العملي.</strong> في إحدى جلسات Claude Code الموثّقة، طلب المطور من الوكيل بناء واجهة المستخدم محليًا. لم يصمّم الوكيل شيئًا: بل سحب 21 شاشة مكتملة كبيانات مهيكلة مع بنية الصفحات وملف الأنماط العام وعقد تصميم مكتوب، وحصل على تطبيق قابل للتصفح على localhost. وعندما طُلب منه بعد ذلك بناء دوال الخادم، سحب مخطط ERD من 23 كيانًا وقواعد الأعمال المسمّاة وبرمج قياسًا عليها دون أي إعادة شرح. تظهر نسخة مختصرة ومحاكاة من هذه الجلسة في <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">مواصفات واحدة، كل وكيل: توحيد منظومة المطورين الوكيلة عبر Think4Ever وMCP</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">أين تكمن قوة كل أداة</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">المجال</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">المخطط الحي في Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">كتابة الشيفرة وإعادة هيكلتها واختبارها</td>
<td class="px-6 py-4 border border-gray-200">أساسي</td>
<td class="px-6 py-4 border border-gray-200">يزوّد بالمواصفات التي يُبنى على أساسها</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">ذاكرة المنتج</td>
<td class="px-6 py-4 border border-gray-200">سياق جديد في كل جلسة، إضافةً إلى ملفات التعليمات التي يكتبها المطور: <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a> لـ Claude Code، و<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> لـ Cursor [<a href="#source-3" aria-label="3 – Anthropic: How Claude remembers your project (CLAUDE.md and auto memory)" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor): Rules" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">نموذج دائم ومراجَع يتشاركه كل وكيل وكل شخص</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">من يستطيع القراءة والتعديل</td>
<td class="px-6 py-4 border border-gray-200">المطورون</td>
<td class="px-6 py-4 border border-gray-200">المطورون والمعماريون والمديرون وQA والأمان والقادة والشركاء</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">قواعد الأعمال ومعايير القبول</td>
<td class="px-6 py-4 border border-gray-200">ما يرد في الموجّه أو في الشيفرة فحسب</td>
<td class="px-6 py-4 border border-gray-200">قواعد مسمّاة ومعتمدة بدرجة خطورة وسلوك عند المخالفة</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">تخطيط العمل</td>
<td class="px-6 py-4 border border-gray-200">يخطّط الوكيل لكل مهمة على حدة</td>
<td class="px-6 py-4 border border-gray-200">خطة بناء حسب مراحل خارطة الطريق، تسمّي كل خطوة الصفحات وواجهات API والبيانات والوكيل والشاشة المستهدفة؛ ولا يُنفّذ شيء قبل التأكيد</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">الجاهزية للإطلاق</td>
<td class="px-6 py-4 border border-gray-200">اختبارات يكتبها الوكيل</td>
<td class="px-6 py-4 border border-gray-200">39 فحصًا عبر 9 محاور، بتقدير من A إلى E، مع تسليم Fix findings إلى وكيلك عبر MCP</td>
</tr>
</tbody>
</table>
</div>

<p>تعمل الحلقة في الاتجاهين. تذهب نتائج التحصين إلى Claude Code أو Cursor عبر <em>Fix findings</em>، وتُعاد مسح الشيفرة التي تعدّلت خارج Think4Ever ليبقى المخطط محدّثًا. وتحتفظ الفرق بالمحرر والوكيل والنموذج الذي تفضّله، بينما يظل المخطط ثابتًا عندما تتغيّر تلك الأدوات.</p>

<p class="mt-4"><strong>نصيحة عملية من الدليل:</strong> ابنِ شاشة تلو الأخرى وفق واجهة المستخدم المخططة؛ فالفرق التي تتخطى تصميم واجهة المستخدم تترك أداة البرمجة تخترع الشاشات، ويظهر ذلك جليًا.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">كيف يختلف عن البحث في الشيفرة وموسوعات المستودعات</h2>
<p>منتجا Sourcegraph وDeepWiki ممتازان ويجيبان عن أسئلة حقيقية، لكن من المفيد أن نكون دقيقين بشأن الأسئلة التي يجيبان عنها.</p>

<p class="mt-4"><strong>Sourcegraph</strong> منصة مؤسسية للبحث في الشيفرة واستخبارها. تغطي <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">خطتها للمؤسسات</a> &ldquo;البحث والتنقل عبر قاعدة الشيفرة بأكملها&rdquo;، و<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a> (&ldquo;أداة بحث وكيلة في الشيفرة تفهم الأسئلة باللغة الطبيعية حول قاعدة الشيفرة&rdquo;)، و<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a> لإجراء &ldquo;تغييرات شيفرة واسعة النطاق عبر مستودعات ومضيفين متعددين&rdquo;، وخادم <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP</a> يربط وكلاء مثل <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a> وCodex و<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> بمحرك البحث في الشيفرة، مع نشر سحابي أحادي المستأجر أو استضافة ذاتية ابتداءً من $16K سنويًا [<a href="#source-5" aria-label="5 – Sourcegraph: Pricing (Enterprise plan)" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph: Sourcegraph MCP Server" class="text-blue-600 hover:underline">8</a>]. فإذا كان السؤال &ldquo;أين تُستدعى هذه الدالة عبر 4,000 مستودع؟&rdquo; أو &ldquo;غيّر استدعاء API هذا في كل مكان&rdquo;، فـ Sourcegraph مصمّم لذلك.</p>

<p class="mt-4"><strong>DeepWiki</strong> من شركة Cognition (الفريق وراء Devin) <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">أُطلق في مايو 2025</a> ليحوّل &ldquo;أي مستودع GitHub عام إلى توثيق محدّث يمكنك محادثته مجانًا&rdquo; [<a href="#source-9" aria-label="9 – Cognition: DeepWiki (announcement, May 2025)" class="text-blue-600 hover:underline">9</a>]. ووفقًا <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">لوثائق Devin</a>، فإنه &ldquo;يولّد تلقائيًا مخططات معمارية وتوثيقًا وروابط إلى الشيفرة المصدرية&rdquo; [<a href="#source-10" aria-label="10 – Devin Docs: DeepWiki" class="text-blue-600 hover:underline">10</a>]. ويمنح <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">خادم MCP</a> الخاص به الوكلاء ثلاث أدوات (<code>read_wiki_structure</code> و<code>read_wiki_contents</code> و<code>ask_question</code>) مجانًا للمستودعات العامة؛ بينما تمر المستودعات الخاصة عبر حساب Devin [<a href="#source-11" aria-label="11 – Devin Docs: DeepWiki MCP" class="text-blue-600 hover:underline">11</a>]. فإذا كان السؤال &ldquo;ساعدني على فهم هذا المستودع بسرعة&rdquo;، يصعب التفوق على DeepWiki.</p>

<p class="mt-6">كلاهما <strong>محركا سياق</strong>؛ يقرآن الشيفرة الموجودة ويسترجعانها أو يلخصانها. أما المخطط الحي فهو <strong>سجل الحقيقة للهدف</strong>، ويظهر الفرق في خمسة مواضع.</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>وصفي مقابل معياري.</strong> يخبرك محرك السياق بما تفعله الشيفرة، بينما يخبرك المخطط أيضًا بما يُفترض أن يفعله النظام كما اعتمده المسؤولون عنه. فعندما تعتمد الشيفرة تلقائيًا خصومات الشركاء حتى 25% وتقصرها القاعدة المعتمدة على 15% دون توقيع المدير، يبلّغ محرك السياق بأمانة عن نسبة 25%، بينما يكشف المخطط التعارض.</li>
<li><strong>مشتق مقابل مملوك.</strong> الموسوعة المولّدة من الشيفرة تُعاد توليدها من الشيفرة، ولا يمكنها حفظ قرار لم تعكسه الشيفرة بعد. أما مخرجات المخطط فيراجعها ويعدّلها ويعتمدها مسؤولو الأعمال والمعماريون وفريق الأمان، وتبقى محفوظة عندما تتغيّر الشيفرة.</li>
<li><strong>للأنظمة القائمة فقط مقابل الاتجاهين معًا.</strong> يحتاج استخبار الشيفرة إلى شيفرة موجودة. أما المخطط فيمكنه أن يبدأ من فقرة تصف الهدف قبل وجود سطر واحد (في مثال مخطّط التقاعد: 23 كتلة مفهوم، و20 كائن بيانات، و11 تدفق أعمال، و9 قواعد أعمال، و8 تكاملات، و4 أدوار)، أو من مستودع قائم؛ وينتهي كلاهما في النموذج نفسه.</li>
<li><strong>جمهور المطورين مقابل كل دور.</strong> تُكتب نتائج البحث والموسوعات المرتبطة بالشيفرة للمهندسين، بينما يعرض المخطط النظام نفسه كتدفق للمحلل، وقواعد لمسؤول الأعمال، ومصفوفة صلاحيات للأمان، ومخطط ERD للمهندس، وتقدير جاهزية للقائد.</li>
<li><strong>إجابات مقابل حوكمة.</strong> تساعدك محركات السياق على الإجابة عن سؤال أو إجراء تغيير، أما المخطط فيضيف الخطوات المحيطة بالتغيير: إظهار الأثر قبل التنفيذ، واعتماد خطة بناء قبل تشغيل الوكلاء، وبوابة جاهزية للإنتاج بأدلة قابلة للتصدير قبل الإطلاق.</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">تلخّص أعمدة Sourcegraph وDeepWiki صفحات المزودين المستشهد بها أعلاه [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>] كما رُوجعت في 19 أكتوبر 2026. وتعني &ldquo;لا&rdquo; أن تلك الصفحات لا تذكر وجود مثل هذه الميزة.</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">البُعد</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">المخطط الحي في Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">نقطة البداية</td>
<td class="px-6 py-4 border border-gray-200">شيفرة قائمة على نطاق المؤسسات</td>
<td class="px-6 py-4 border border-gray-200">مستودع قائم</td>
<td class="px-6 py-4 border border-gray-200">هدف الأعمال أو شيفرة قائمة</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">المخرج الأساسي</td>
<td class="px-6 py-4 border border-gray-200">نتائج بحث، رسم شيفرة، تعديلات واسعة النطاق</td>
<td class="px-6 py-4 border border-gray-200">موسوعة مولّدة، مخططات، سؤال وجواب مرتبط بالمصدر</td>
<td class="px-6 py-4 border border-gray-200">13 مخرجًا مترابطًا: المتطلبات والتدفقات والقواعد والأدوار والبيانات والمعمارية وUI والخطط والجاهزية</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">مصدر الحقيقة</td>
<td class="px-6 py-4 border border-gray-200">الشيفرة</td>
<td class="px-6 py-4 border border-gray-200">الشيفرة</td>
<td class="px-6 py-4 border border-gray-200">الهدف المعتمد، متزامنًا مع الشيفرة</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">قواعد الأعمال</td>
<td class="px-6 py-4 border border-gray-200">تُوجد في الشيفرة إذا بحثت عنها</td>
<td class="px-6 py-4 border border-gray-200">تُشرح إذا وُجدت في الشيفرة</td>
<td class="px-6 py-4 border border-gray-200">مرتبة أولى، معتمدة، مع الخطورة وسلوك المخالفة</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">المستخدمون الرئيسيون</td>
<td class="px-6 py-4 border border-gray-200">المطورون وفرق المنصة</td>
<td class="px-6 py-4 border border-gray-200">المطورون</td>
<td class="px-6 py-4 border border-gray-200">كل دور في فريق التسليم</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">يخدم الوكلاء عبر MCP</td>
<td class="px-6 py-4 border border-gray-200">نعم</td>
<td class="px-6 py-4 border border-gray-200">نعم</td>
<td class="px-6 py-4 border border-gray-200">نعم</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">الاعتماد والأثر قبل التغيير</td>
<td class="px-6 py-4 border border-gray-200">لا</td>
<td class="px-6 py-4 border border-gray-200">لا</td>
<td class="px-6 py-4 border border-gray-200">نعم</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">بوابة الجاهزية للإطلاق</td>
<td class="px-6 py-4 border border-gray-200">لا</td>
<td class="px-6 py-4 border border-gray-200">لا</td>
<td class="px-6 py-4 border border-gray-200">39 فحصًا، 9 محاور، تقدير من A إلى E</td>
</tr>
</tbody>
</table>
</div>

<p>بات تزويد الوكلاء بالسياق عبر MCP أمرًا شائعًا الآن، ولا يدّعي المخطط تفرّده بذلك؛ بل ما يضيفه هو أن السياق الذي يتلقاه الوكيل هو السياق الذي اعتمده العمل.</p>

<p class="mt-4">كما تتكامل هذه الأدوات معًا؛ إذ يمكن للمؤسسة استخدام Sourcegraph للبحث في رصيد شيفرة ضخم، وDeepWiki لاستيعاب اعتمادية مفتوحة المصدر بسرعة، والمخطط الحي بوصفه المواصفات المحكومة للمنتجات التي تبنيها وتعدّلها. يخبرك البحث بما هو موجود، بينما يخبرك المخطط بما يجب أن يكون موجودًا ويفحص الفارق قبل الإطلاق.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">كيف يبدو عبر دورة الحياة</h2>
<p>المخطط ليس مخرجًا لمرحلة التصميم يُركن على الرف؛ بل تواصل معظم المخرجات عملها عبر البناء والاختبار والتغيير.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">اللحظة</th>
<th class="px-6 py-3 border border-gray-200">دون المخطط الحي</th>
<th class="px-6 py-3 border border-gray-200">مع مخرجات Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">الانطلاقة</td>
<td class="px-6 py-4 border border-gray-200">متطلبات في شرائح وتذاكر يفسرها كل فريق بشكل مختلف</td>
<td class="px-6 py-4 border border-gray-200">أهداف وأدوار وملاحم وقصص معتمدة تُشتق منها كل المخرجات اللاحقة</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">مراجعة التصميم</td>
<td class="px-6 py-4 border border-gray-200">مخطط يُرسم مرة واحدة ويصبح قديمًا بحلول السباق التالي</td>
<td class="px-6 py-4 border border-gray-200">المفهوم والتدفقات والبيانات والشاشات تُولّد معًا وتُحفظ مترابطة</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">جلسة الوكيل</td>
<td class="px-6 py-4 border border-gray-200">قضاء بداية كل جلسة في إعادة وصف نموذج البيانات والقواعد</td>
<td class="px-6 py-4 border border-gray-200">يسحب الوكيل المخطط والقواعد والشاشات عبر MCP ويبني قياسًا عليها</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">الاختبار</td>
<td class="px-6 py-4 border border-gray-200">حالات اختبار مستخلصة عكسيًا من الشيفرة التي كُتبت</td>
<td class="px-6 py-4 border border-gray-200">حالات اختبار مأخوذة من التدفقات المعتمدة ومسارات مخالفة القواعد</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">الإطلاق</td>
<td class="px-6 py-4 border border-gray-200">قرار المضي أو التوقف بناءً على الثقة الحدسية</td>
<td class="px-6 py-4 border border-gray-200">درجة جاهزية وتقدير ونتائج مرتبة مع تسليم الإصلاحات للوكلاء</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">التغيير والتهيئة</td>
<td class="px-6 py-4 border border-gray-200">قراءة الشيفرة وسؤال من تبقى من الفريق</td>
<td class="px-6 py-4 border border-gray-200">قراءة الملخصات والتدفقات، وفحص الأثر في المخطط، وإعادة المسح للبقاء متزامنًا</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">مثالان من دليل مخرجات التصميم يوضّحان ذلك عمليًا:</p>

<div class="space-y-4">
<p><strong>استعادة المخطط من الشيفرة.</strong> جرى استيراد تطبيق OpenAPI Petstore العام — وهو واجهة Spring Boot API بلا وثيقة تصميم — من GitHub (26 ملفًا). فاستعاد Think4Ever 10 شاشات، و10 تدفقات أعمال، و11 قاعدة أعمال، و6 كائنات بيانات، و4 أدوار، و4 وحدات. وخرجت قواعد مثل &ldquo;Session token expires one hour after issue&rdquo; بلغة واضحة جاهزة ليؤكدها مالك العمل أو يصححها، دون أن يتغيّر مستودع المصدر.</p>

<p><strong>تقييد الإطلاق بالأدلة.</strong> بدا تطبيق Natter، وهو تطبيق مراسلة بـ React مبني على Lovable، منتهيًا. فقرأت مراجعة الجاهزية 86 ملفًا في أقل من ست دقائق ومنحته درجة 57، التقدير D. وكانت أبرز نتيجة غياب التفويض على جانب الخادم: إذ كانت الهوية تُقدّم من العميل، فكان بمقدور أي مستخدم انتحال شخصية أي مستخدم آخر. وذهبت النتيجة إلى وكيل عبر Fix findings بدلًا من أن تصل إلى الإنتاج.</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="تقرير الجاهزية للإنتاج لتطبيق Natter: 86 ملفًا، الدرجة 57، التقدير D" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">تقرير الجاهزية للإنتاج لتطبيق Natter: 86 ملفًا، الدرجة 57، التقدير D.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">البداية</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>اختر نقطة البداية.</strong> ابدأ من الهدف لمنتج جديد، أو وجّه <em>Analyze existing code</em> إلى مستودع وفرع لنظام قائم.</li>
<li><strong>راجع واعتمد.</strong> استعرض المتطلبات والتدفقات والقواعد مع الأشخاص المسؤولين عنها. واقرأ القواعد بصوت عالٍ مع مالك العمل؛ فهي القرارات الأكثر بقاءً في الخفاء.</li>
<li><strong>اربط وكيلك.</strong> أضف Think MCP إلى Claude Code أو Cursor أو Codex مرة واحدة، واطلب من الوكيل سحب المفهوم والمخطط والقواعد قبل كتابة الشيفرة.</li>
<li><strong>ضَع بوابة للإطلاق.</strong> شغّل التحصين للإنتاج، وأعد الفحوصات الفاشلة إلى وكيلك، وأعد بناء وثائق المتطلبات لتطابق المواصفات ما يُطلق فعلًا.</li>
</ol>

<p class="mt-6">الشرح الكامل بالخطوات، مع لقطات شاشة لكل مرحلة ولكل شخصية، متاح في <a href="/ar/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">دليل مخرجات التصميم</a>.</p>

<p class="mt-4 font-semibold text-gray-800">يكتب وكلاء الذكاء الاصطناعي الشيفرة. ويُبقيها المخطط الحي متسقة ومحكومة.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">المصادر</h2>
<p class="text-xs text-gray-400 mb-4">تمت مراجعة صفحات المزودين في 19 أكتوبر 2026.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Connect Claude Code to tools via MCP</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How Claude remembers your project (CLAUDE.md and auto memory)</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rules</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pricing (Enterprise plan)</a>&rdquo; &mdash; <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition, &ldquo;<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (announcement, May 2025)</a>&rdquo; &mdash; <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever, &ldquo;<a href="/ar/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">توظيف المخطط في العمل الفعلي (دليل مخرجات التصميم)</a>&rdquo; &mdash; <a href="/ar/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>
