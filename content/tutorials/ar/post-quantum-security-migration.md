---
title: 'توصي NSA بالانتقال الفوري إلى تشفير ما بعد الكم لحماية أنظمة الأمن القومي'
seoTitle: 'ترحيل أمان ما بعد الكم: استعد لتوجيه NSA PQC الآن'
date: '2026-12-07'
description: 'اكتشف التشفير القابل للكسر بالحواسيب الكمومية في شيفرتك، وتعرّف على ما يجب تغييره وموعده، واحصل على الشيفرة المعدّلة جنبًا إلى جنب مع الأصلية.'
author: 'Sunil'
category: 'الأمان'
readTime: '8 دقائق قراءة'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">المصدر: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">بيان صحفي من NSA: توصي NSA بالانتقال الفوري إلى تشفير ما بعد الكم</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>فورت ميد، ماريلاند — توصي وكالة الأمن القومي الأمريكية (NSA) مالكي ومشغّلي ومورّدي أنظمة الأمن القومي (NSS) بالإسراع فورًا في الانتقال إلى تشفير ما بعد الكم (PQC). إن تأخير التحديث يعرّض المعلومات الحساسة للخطر، ويزيد التكاليف، ويعطّل أنظمة المهام الحيوية.</p>
<p class="mt-4">تواصلت شركات رائدة في قطاع الأمن والمعلومات مع الحكومة الأمريكية للإفصاح المسؤول عن اكتشافات حديثة تؤثر على أمان بعض أنظمة التشفير المستخدمة حاليًا. ويمثل هذا التهديد، إلى جانب المخاوف القائمة بشأن الحوسبة الكمومية، خطرًا كبيرًا على أنظمة التشفير التي تحمي المعلومات الحساسة. وتعتمد أنظمة الأمن القومي والبنية التحتية الحيوية وجميع جوانب التقنية الحديثة تقريبًا على التشفير لتأمين الاتصالات والأنظمة الموثوقة، بينما يجمع الخصوم بالفعل المعلومات المشفرة لفك تشفيرها فور توفر القدرات اللازمة.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">النص أعلاه مقتبس من البيان الصحفي لوكالة NSA. وليست Think4Ever تابعة لوكالة NSA أو معتمدةً منها.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الترحيل الأمني لما بعد الكم في Think4Ever</h2>

<p class="mt-4">اكتشف مواضع التشفير في شيفرتك التي يكسرها الحاسوب الكمومي، وتعرّف على ما يجب تغييره وموعده، واحصل على الشيفرة المعدّلة جنبًا إلى جنب مع الأصلية مع بيان سبب كل تغيير.</p>

<p class="mt-4">يمكن كسر خوارزميات RSA وDiffie-Hellman وكل خوارزميات المنحنيات الإهليلجية بواسطة حاسوب كمومي كبير، بأي حجم مفتاح. فحركة البيانات والملفات المسجلة اليوم يمكن فك تشفيرها لاحقًا، ويمكن تزوير التوقيعات لاحقًا. وقد نُشرت المعايير البديلة (ML-KEM لتبادل المفاتيح، وML-DSA وSLH-DSA للتوقيعات)، وحدد معهد NIST المواعيد: تُعد الخوارزميات الكلاسيكية مهملة بعد عام 2030 وممنوعة بعد عام 2035.</p>

<p class="mt-4">يقرأ الترحيل قاعدة الشيفرة وإعداداتها ويجيب عن أربعة أسئلة:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>أين يُستخدم التشفير، مع اسم الملف ورقم السطر؟</li>
<li>أي منها يكسره الحاسوب الكمومي، وأي منها ضعيف منذ اليوم بالفعل؟</li>
<li>ما الذي يستبدل كل استخدام باللغة والمكتبة المستخدمة لديك؟</li>
<li>كيف تبدو الشيفرة بعد التغيير؟</li>
</ul>

<p class="mt-4">يعمل المسار على ثلاث خطوات. يسرد الفحص كل مرجع؛ وتُنتج الشيفرة نفسها القائمة نفسها دائمًا. ثم يقرأ وكلاء المراجعة الشيفرة المحيطة بالنتائج ويكتبون ما تعجز القائمة عن إظهاره: ما الذي يحميه كل مفتاح، ومن الطرف الآخر، وما الذي لن يعود متوافقًا. وأخيرًا، وبناءً على طلبك، يعدّل وكلاء التحويل الشيفرة. <strong>لا تُمس مساحة عملك حتى تأمر بذلك.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 1: فعّل الميزة</h2>

<p class="mt-4">الترحيل قدرة اختيارية تكون متوقفة حتى تفعّلها. افتح قائمة المشاريع، وانتقل إلى <strong>API Keys &amp; Usage</strong>، وابحث عن بطاقة <strong>Additional capabilities</strong>. فعّل <strong>Post-Quantum Security Migration</strong>. يُحفظ الإعداد فورًا ويرتبط بحسابك.</p>

<p class="mt-4">ومنذ هذه اللحظة يظهر الترحيل في موضعين: كمسار عند إنشاء مشروع، وداخل كل مشروع ضمن <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="بطاقة Additional capabilities مع تفعيل Post-Quantum Security Migration" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 2: ابدأ بمشروع جديد</h2>

<p class="mt-4">أنشئ مشروعًا. تسألك شاشة البداية عما تريد فعله؛ اختر <strong>Migration assessment</strong>. وتسمّي البطاقة مسارات الترحيل التي فعّلتها.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="شاشة البداية لمشروع جديد مع مسار Migration assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">بعد ذلك حدد مصدر الشيفرة: مستودع GitHub أو ملف ZIP أو نظام التحكم بالإصدارات الخاص بك. وبالنسبة لـ GitHub، الصق العنوان والفرع واضغط الزر.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="خطوة مصدر الشيفرة مع عنوان GitHub والفرع" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">لا يُطلب منك أي شيء آخر. تُستورد الشيفرة، ويقرؤها المشروع ويبني مخططه، ثم يبدأ تقييم الترحيل تلقائيًا بالخيارات الافتراضية. وتُفتح النافذة عند انتهاء الفحص وتمتلئ أثناء عمل المراجعين.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="تقييم الترحيل الذي بدأ تلقائيًا بعد الاستيراد" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 3: أو ابدأ في مشروع لديك بالفعل</h2>

<p class="mt-4">في مشروع يحتوي على شيفرة بالفعل، افتح <strong>MCP &amp; Tools</strong> واختر <strong>Migration Assessment</strong> ضمن مجموعة <strong>Quality</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment في مجموعة Quality ضمن MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">قبل التشغيل الأول تطلب النافذة تحديد أمرين. <strong>السياسة (Policy)</strong> هي مجموعة القواعد التي تُفحص الشيفرة وفقها. ولا تتفق الجهات المعيارية فيما بينها، لذا تختار واحدة:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (الافتراضية): ML-KEM-768 وML-DSA-65، وتبادل المفاتيح الهجين، وتبقى AES-128 وSHA-256 مقبولة.</li>
<li><strong>CNSA 2.0</strong>، لأنظمة الأمن القومي الأمريكية: ML-KEM-1024 وML-DSA-87 فقط، وAES-256 وSHA-384.</li>
<li><strong>الملف الأوروبي (European profile)</strong>: تُستخدم خوارزمية ما بعد الكم دائمًا مع خوارزمية كلاسيكية.</li>
</ul>

<p class="mt-4">أما الثاني فهو <strong>مدة بقاء البيانات سرية</strong>، وهو ما لا يمكن قراءته من الشيفرة. إذا كانت البيانات ستبقى حساسة بعد عشر سنوات، فإن حركة البيانات المسجلة اليوم هي الخطر الأكبر ويأتي تبادل المفاتيح أولًا. وإذا لم تكن تعرف، اترك القيمة الافتراضية.</p>

<p class="mt-4">اضغط <strong>Start the assessment</strong>. يستغرق بضع دقائق ولا يغيّر شيئًا في شيفرتك.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="النافذة قبل التشغيل الأول مع الخيارين وزر البدء" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 4: اقرأ النتيجة</h2>

<p class="mt-4">الجانب الأيسر يعرض الحكم النهائي. الرقم هو الجاهزية من 0 إلى 100 والحرف هو التقدير؛ وبجانبهما الجهد المقدّر والخيارات التي أُجري التشغيل بها. وتفرز المربعات الملوّنة كل ما وُجد بحسب طبيعة التغيير، من الأخف إلى الأثقل:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> خوارزميات ما بعد الكم القياسية أو الهجينة، وبيئات التشغيل التي تدعمها بالفعل.</li>
<li><strong>Not affected:</strong> خوارزميات التشفير المتماثل والتجزئة. تُدرج ليكون الجرد مكتملًا ولا تدخل في احتساب الجاهزية.</li>
<li><strong>Tests &amp; docs:</strong> الاختبارات والأمثلة والتوثيق، وتُفصل عن شيفرة المنتج.</li>
<li><strong>Waits:</strong> شهادات الويب العامة، والبروتوكولات التي لم يكتمل معيارها بعد، والعتاد، وشيفرات الطرف الثالث. تُرصد وتُدرج ولا تُعدّل.</li>
<li><strong>Settings:</strong> قائمة منحنيات ثابتة، أو حد إصدار TLS. سطر واحد يتغيّر أو يُزال.</li>
<li><strong>Upgrade:</strong> إصدار أحدث من بيئة التشغيل أو المكتبة يتضمن دعم ما بعد الكم بالفعل.</li>
<li><strong>Replace:</strong> التوقيعات والاتفاق على المفاتيح مع وجود نظير قياسي بديل.</li>
<li><strong>Weak today:</strong> إصدارات بروتوكولات قديمة، ودوال تجزئة مخترقة، ومفاتيح قصيرة، ومفاتيح محفوظة مع الشيفرة. تأتي هذه أولًا مهما حدث مع الحواسيب الكمومية.</li>
<li><strong>Redesign:</strong> التشفير بالمفتاح العام وتغليف المفاتيح. لا يوجد بديل مباشر هنا؛ بل يتغيّر التصميم.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="تقييم مكتمل مع الحكم النهائي على اليسار والوحدات على اليمين" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 5: ثلاث طرق لعرض النتائج نفسها</h2>

<p class="mt-4">تُظهر بطاقة <strong>Quantum status</strong> مقدار ما يكسره الحاسوب الكمومي مما وُجد، ومقدار ما هو ضعيف اليوم، ومقدار ما هو آمن بالفعل.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="بطاقة Quantum status" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">وترتّب بطاقة <strong>What it protects</strong> النتائج نفسها حسب الغرض: الاتصالات، والبيانات المخزنة، والتوقيعات، والرموز المميزة، والمفاتيح والشهادات، والمكتبات.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="بطاقة What it protects" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">أما بطاقة <strong>What comes when</strong> فتضعها على الجدول الزمني للسياسة المختارة. يأتي تبادل المفاتيح والتشفير أولًا، لأن ما يُسجّل اليوم يمكن فك تشفيره لاحقًا؛ ثم التوقيعات؛ وما ليس له معيار بعد في النهاية. انقر على أي سطر في هذه البطاقات لتعرض القائمة على اليمين النتائج المطابقة فقط.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: النتائج مقابل تواريخ السياسة المختارة" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 6: المكتبات والخطة والأحجام</h2>

<p class="mt-4">تسمّي بطاقة <strong>Libraries and tools</strong> كل مكتبة تشفير وبيئة تشغيل وخادم جرى رصده وتوضح ما يمنحه دعم ما بعد الكم: وغالبًا ما يكون رقم إصدار.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="المكتبات والأدوات، مع ما تتحول إليه كل منها" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">وترتّب خطة الترحيل (<strong>Migration plan</strong>) العمل بالتسلسل: إزالة ما هو ضعيف اليوم، والترقية وتحرير الإعدادات، واستبدال تبادل المفاتيح والتوقيعات، وإعادة تصميم التشفير بالمفتاح العام، ومواءمة الاختبارات والتوثيق. أما الخطوة الأخيرة — الشهادات والعتاد والمورّدون — فتُحسم خارج الشيفرة.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="بطاقتا What it protects وWhat comes when" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">مفاتيح ما بعد الكم وتوقيعاتها أكبر حجمًا بكثير من تلك التي تحل محلها. ويعطي جدول <strong>How much larger keys and signatures become</strong> الأرقام الدقيقة، حتى يتسنى فحص أعمدة قواعد البيانات والرموز المميزة والمخازن المؤقتة مقابلها.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="بطاقة What comes when مع تواريخ السياسة" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 7: الوحدات والنتائج</h2>

<p class="mt-4">يعرض الجانب الأيمن وحدات قاعدة الشيفرة، الأشد صعوبة أولًا. افتح إحداها لقراءة ملاحظات المراجع: ماذا تفعل الوحدة بالتشفير، والمخاطر المكتشفة في الشيفرة مع الملف والسطر، وترتيب العمل.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="وحدة مفتوحة: المخاطر مع الملف والسطر وما ينبغي فعله" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">وعلامة التبويب <strong>What was found</strong> هي الجرد الكامل. يوضح كل بند ما هو، وما يتحول إليه، وعدد مرات ظهوره ومكانه. ابحث بالاسم، أو صفِّ حسب المجموعة أو الوحدة، أو انتقل إلى هنا من إحدى طرق العرض الثلاث.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="ما جرى العثور عليه، مصفّى على سطر واحد من الجدول الزمني" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 8: عدّل الشيفرة</h2>

<p class="mt-4">أسفل الحكم النهائي يوجد زر <strong>Convert the code</strong>. يحسم التحويل أولًا ما يعتمد عليه أكثر من ملف واحد، مثل صيغة المفتاح الجديد والملف الذي يعرّفها. ثم يُجري وكيل واحد لكل ملف التغييرات، وتتأكد تمريرة أخيرة من أن الملفات المعدّلة لا تزال متوافقة معًا.</p>

<p class="mt-4">تعرض علامة التبويب <strong>Converted code</strong> النتيجة. في الأعلى تظهر القرارات المتخذة على مستوى المشروع كله. وعلى اليسار الملفات؛ وعلى اليمين النسخة الأصلية والمعدّلة جنبًا إلى جنب.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="الشيفرة المحوّلة: قرارات المشروع كله والملفات والمقارنة" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="الشيفرة الأصلية والمحوّلة جنبًا إلى جنب" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">وفوق المقارنة يُسرد كل تغيير مع سببه، وتبيّن ملاحظات المراجعة ما تُرك للتدخل البشري ولماذا.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="كل تغيير مع سببه وملاحظات المراجعة" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">لم تتغير مساحة عملك حتى الآن. نزّل أيًا من النسختين كملف ZIP، أو اضغط <strong>Use the converted code</strong> لوضع الملفات المعدّلة في مساحة العمل. ويعيد زر <strong>Put the original back</strong> الوضع إلى ما كان عليه.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الخطوة 9: خُذ النتائج معك</h2>

<p class="mt-4">يعطيك زر <strong>PDF</strong> في الترويسة التقييم كاملًا كتقرير. وتحت الخطة، يتيح <strong>Take the inventory with you</strong> ملفين: قائمة مواد تشفيرية (CBOM) بصيغة CycloneDX مع الملف والسطر لكل بند، والجرد نفسه كجدول بيانات.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="جدول المكتبات والأدوات، صفوف الرموز المميزة وبيئات التشغيل" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">ولفحص الشيفرة مقابل سياسة أخرى، اخترها ضمن <strong>Assess again with other choices</strong> واضغط <strong>Run again</strong>. وتبقى التقييمات السابقة في القائمة بالأسفل.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="جدول المكتبات والأدوات، الصفوف الأولى" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ما يغطيه وما يتركه لك</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>يقرأ الشيفرة المصدرية والإعدادات داخل المشروع، ولا يرى داخل منتجات الطرف الثالث المغلقة أو وحدات العتاد أو حركة الشبكة الحية.</li>
<li>تبقى شهادات الويب العامة كلاسيكية حاليًا: لا تصدر أي سلطة تصديق عامة شهادات ما بعد الكم لخوادم الويب. أما شهادات سلطتك الخاصة فيمكن ترحيلها.</li>
<li>لا تمتلك بروتوكولات SAML وWebAuthn وDNSSEC وKerberos معيارًا مكتملًا لما بعد الكم بعد؛ لذا تُرصد وتُدرج ولا تُعدّل.</li>
<li>حيثما لا تتوفر للغة أو المكتبة نسخة منشورة تدعم ما بعد الكم، تكون النتيجة ملاحظةً لا تعديلًا.</li>
<li>عندما لا يكون الطرف الآخر في التبادل داخل المشروع (شريك أو فريق آخر أو جهاز)، تبقى الشيفرة كما هي وتوضح ملاحظةٌ من يجب أن يتحرك أولًا.</li>
<li>راجع الشيفرة المعدّلة كما تراجع أي تغيير قبل إطلاقه حيًا، بدءًا بملاحظات المراجعة.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ما يتم فحصه</h2>

<p class="mt-4">أربعة وستون فحصًا ضمن عشر مجموعات:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>خوارزميات المفتاح العام في الشيفرة:</strong> RSA وDiffie-Hellman والمنحنيات الإهليلجية؛ نوع المنحنى وحجم المفتاح؛ والغرض من كل استخدام.</li>
<li><strong>خوارزميات التشفير المتماثل والتجزئة والعشوائية:</strong> الخوارزميات الضعيفة، وأنماط التشغيل، ومصدر العشوائية للمفاتيح.</li>
<li><strong>شيفرة ما بعد الكم الموجودة مسبقًا:</strong> Kyber وDilithium ما قبل المعيار، ومجموعات المعاملات، وكيفية بناء الهجائن.</li>
<li><strong>البروتوكولات والرموز المميزة:</strong> إصدارات ومجموعات TLS، وSSH، وVPN، وJWT، وSAML، وتشفير البريد الإلكتروني والملفات.</li>
<li><strong>الإعدادات والبنية التحتية والاعتماديات:</strong> خوادم الويب، وقواعد البيانات، وخوادم البريد، والمفاتيح السحابية، والحاويات، وإصدارات المكتبات.</li>
<li><strong>المفاتيح والشهادات في المستودع:</strong> ملفات المفاتيح، وأوامر المفاتيح، والمفاتيح المكتوبة داخل الشيفرة، وتغليف المفاتيح.</li>
<li><strong>التعرّض والأولوية:</strong> المسجّل الآن والمفكوك لاحقًا، والمزوّر لاحقًا، وتواريخ السياسة المختارة.</li>
<li><strong>ما سيتأثر بالتغيير:</strong> أحجام الحقول والمخازن المؤقتة، والرموز في ملفات تعريف الارتباط، والبيانات المخزنة، والأطراف الأخرى، والعتاد.</li>
<li><strong>القابلية للتغيير مجددًا:</strong> توحيد أسماء الخوارزميات في مكان واحد، وحفظ علامة الخوارزمية مع البيانات.</li>
<li><strong>نقاط الضعف القديمة المصادفة في الطريق:</strong> المفاتيح القصيرة، وTLS القديم، وSHA-1، والرموز غير الموقّعة.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>هل أنت مستعد لفحص شيفرتك؟</strong> ابدأ مجانًا عبر <a href="/ar/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>، وفعّل <strong>Post-Quantum Security Migration</strong>، وشغّل تقييمك الأول.</p>
</section>