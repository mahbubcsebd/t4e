---
title: 'كيفية نقل تطبيق Rocket.new الخاص بك إلى Think4Ever'
seoTitle: 'إغلاق Rocket.new: انقل تطبيقك إلى Think4Ever'
date: '2026-12-03'
description: 'يُغلق Rocket.new في 31 ديسمبر 2026. صدّر شيفرة تطبيقك، وانشرها على Think4Ever عبر HTTPS، واحتفظ ببيانات Supabase، ثم عدّل تطبيقك واختبره وشغّله.'
author: 'Sunil'
category: 'الترحيل'
readTime: '10 دقائق قراءة'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">نظرة عامة</h2>

<p class="mt-4">يُغلق Rocket.new في 31 ديسمبر 2026. وقد طلب من مستخدميه تنزيل شيفرتهم وبياناتهم قبل هذا الموعد، وتوقف عن بيع خطط جديدة (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). لا تعتمد على بقاء تطبيقك متاحًا على Rocket بعد 31 ديسمبر. فإذا كنت قد بنيت تطبيقًا على Rocket، فهو يحتاج إلى مكان جديد قبل ذلك الموعد.</p>

<p class="mt-4">تأخذ Think4Ever الشيفرة التي لديك أصلًا وتعيدها إلى الإنترنت، عادةً خلال دقيقة إلى دقيقتين. لا يُعاد توليد أي شيء من الصفر: <strong>تُحضر شيفرتك، وتضغط «Publish»، فيعمل تطبيقك على عنوانه الجديد عبر HTTPS</strong>. وإذا كان تطبيقك يحفظ بياناته في Supabase، فإنها تبقى في مشروع Supabase الخاص بك ويستمر التطبيق في العمل بالبيانات نفسها.</p>

<p class="mt-4">وبعد أن يصبح تطبيقك على الإنترنت، تواصل بناءه بالطلب بكلمات بسيطة. يعدّل وكيل المطوّر الشيفرة ويحدّث التطبيق الحي، ويفحصه وكيل الاختبار كما يفعل الزائر، ويمكن لـ Think4Ever تحويل شيفرتك إلى <strong>مخطط حي</strong> (Living Blueprint): خريطة لكل شاشة وتدفق عمل وقاعدة وكائن بيانات في تطبيقك.</p>

<p class="mt-4">يغطي هذا الدليل ثلاثة مسارات. اختر ما يناسب تطبيقك:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>المسار 1: تطبيق Rocket الخاص بك بلا قاعدة بيانات.</strong> موقع أو متجر أو صفحة هبوط. تُحضر الشيفرة وتضغط Publish. لا حساب تربطه ولا شيء تُدخله.</li>
<li><strong>المسار 2: تطبيق Rocket الخاص بك يستخدم قاعدة بيانات Supabase.</strong> تُحضر الشيفرة، وتربط حساب Supabase بنقرة واحدة، وتضغط Publish. بياناتك لا تنتقل.</li>
<li><strong>المسار 3: ليست لديك شيفرة لتُحضرها، أو تريد البدء من جديد.</strong> صف التطبيق بكلماتك. تصمّمه Think4Ever وتبنيه على Next.js وSupabase وتنشره على الإنترنت.</li>
</ul>

<p class="mt-4">تنتهي المسارات الثلاثة في المكان نفسه: تطبيق يعمل على الإنترنت ويمكنك تعديله واختباره وإيقافه وتشغيله من نافذة واحدة. ويُشرح ذلك الجزء مرة واحدة بعد المسارات الثلاثة.</p>

<p class="mt-4"><strong>لا تنتظر الأسبوع الأخير.</strong> صدّر شيفرتك من Rocket الآن، حتى لو نقلتها لاحقًا. لا ترتبط Think4Ever بـ Rocket؛ كتبنا هذا الدليل لمساعدة من بنوا تطبيقاتهم على Rocket في إبقاء تطبيقاتهم تعمل.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">قبل أن تبدأ: أخرِج شيفرتك من Rocket</h2>

<p class="mt-4">تستورد Think4Ever شيفرة تطبيقك بإحدى صورتين:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>ملف ZIP</strong> تنزّله من مشروعك في Rocket.</li>
<li><strong>مستودع GitHub</strong>، إذا فعّلت مزامنة GitHub في Rocket. ويصلح المستودع العام والخاص.</li>
</ul>

<p class="mt-4">استخدم أيًّا منهما قبل 31 ديسمبر. وإن أمكنك، فاستخدم مزامنة GitHub: فقد ينقص ملف ZIP القادم من Rocket جزءًا من إعداد قاعدة البيانات، ويجب أن يكون الملف الذي ترفعه بصيغة ‎.zip. وإذا كان هناك نقص، تخبرك Think4Ever بما هو، وتقترح كيفية إصلاحه حين يكون ذلك ممكنًا. وفي Rocket، تنزيل الشيفرة ومزامنة GitHub ميزتان في الخطط المدفوعة. فإذا كنت على الخطة المجانية في Rocket ولا تستطيع التصدير، فاتبع <strong>المسار 3</strong> وصف تطبيقك بدلًا من ذلك.</p>

<p class="mt-4">إذا كان تطبيقك يستخدم Supabase، فلا تصدّر شيئًا من قاعدة البيانات. فقاعدة البيانات ومستخدموك وملفاتك موجودة أصلًا في مشروع Supabase الخاص بك، ويتصل بها التطبيق من جديد من Think4Ever.</p>

<p class="mt-4">ثم أنشئ حسابًا في Think4Ever عبر <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. الخطة المجانية، Think Free، بلا رسوم منصة وتتضمن 500 رصيد. كل مشروع تحتفظ به يستهلك 90 رصيدًا شهريًا. تتضمن خطة Think Free مشروعًا واحدًا دون تكلفة.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">المسار 1: تطبيق Rocket بلا قاعدة بيانات</h2>

<p class="mt-4">لتطبيق لا يحفظ أي بيانات على خادم: موقع أو متجر أو صفحة هبوط. ينقل هذا المثال موقع محل كعك. من الاستيراد إلى العمل على الإنترنت يستغرق الأمر بضع دقائق، ولا يوجد حساب تربطه.</p>

<p class="mt-4"><strong>ما تفعله Think4Ever تلقائيًا:</strong> تتعرّف على التصدير القادم من Rocket، وتقترح عنوانًا وتتحقق من أنه متاح، وتبني التطبيق، وتمنحه عنوانًا يعمل عبر HTTPS، وتنشره على الإنترنت.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">الخطوة 1: استورد الشيفرة</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>اختر Analyze existing code.</strong> اضغط <strong>Create New Project</strong>. في الشاشة الأولى اختر <strong>Analyze existing code</strong>.</li>
<li><strong>اختر مصدر الشيفرة:</strong> <strong>Upload a ZIP</strong>، أو <strong>Public GitHub URL</strong>، أو <strong>Connect a repository</strong> للمستودع الخاص.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="اختيار مصدر الشيفرة" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>الصق عنوان المستودع، أو اختر ملف ZIP، ثم اضغط Import.</strong> يستغرق الاستيراد بضع ثوانٍ.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="استيراد المستودع أو ملف ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">الخطوة 2: انشر التطبيق</h3>

<p class="mt-4">بعد استيراد الشيفرة تُفتح نافذة <strong>Publish App</strong> تلقائيًا. إنها تعرف مسبقًا ما وجدته: تطبيق Next.js قادم من Rocket. ويكون اسم للعنوان مملوءًا مسبقًا؛ غيّره إن شئت. ويخبرك السطر الواقع أسفل الحقل فورًا هل العنوان متاح.</p>

<p class="mt-4">أما <strong>Other settings</strong> فهي لمفاتيح خدمات قد يستخدمها تطبيقك، مثل التحليلات. اترك الحقل فارغًا إن كان تطبيقك لا يستخدمه. ثم اضغط <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="نافذة Publish App مع اسم للعنوان" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">تعرض النافذة كل خطوة. ويستغرق الأمر من دقيقة إلى دقيقتين. يمكنك إغلاق النافذة، وسيستمر النشر.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="تقدّم النشر خطوة بخطوة" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">الخطوة 3: تطبيقك يعمل على الإنترنت</h3>

<p class="mt-4">تعرض النافذة العنوان. يفتح <strong>Open</strong> التطبيق، وينسخ <strong>Copy</strong> العنوان.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="التطبيق يعمل على الإنترنت" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="محل الكعك على عنوانه الجديد" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">محل الكعك، المنقول من Rocket، على عنوانه الجديد.</figcaption>
</figure>

<p class="mt-4">لقد انتقل تطبيقك. ولتعديله أو اختباره أو إيقافه وتشغيله، انتقل إلى <strong>بعد النقل</strong> أدناه. وإذا احتاج تطبيقك إلى حفظ بيانات لاحقًا، مثل نموذج اتصال، فاطلب ذلك من وكيل المطوّر: سيقترح Supabase، ومن حينها يعمل التطبيق كما في المسار 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">المسار 2: تطبيق Rocket بقاعدة بيانات Supabase</h2>

<p class="mt-4">لتطبيق بُني باستخدام Rocket ويحفظ بياناته في Supabase. يواصل العمل بالبيانات نفسها من عنوان جديد. ينقل هذا المثال مدير مهام.</p>

<p class="mt-4"><strong>بياناتك لا تنتقل.</strong> تبقى قاعدة بياناتك ومستخدموك وملفاتك في مشروع Supabase الخاص بك. ولا يتغير فيه شيء بسبب النقل.</p>

<p class="mt-4"><strong>ما تفعله Think4Ever تلقائيًا:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>تتعرّف على التصدير القادم من Rocket وعلى ما يحتاج إليه التطبيق.</li>
<li>تملأ عنوان مشروع Supabase ومفتاحه. لا شيء تنسخه ولا SQL تشغّله.</li>
<li>تترك الجداول والبيانات الموجودة كما هي.</li>
<li>تبني التطبيق، وتمنحه عنوانًا يعمل عبر HTTPS، وتنشره على الإنترنت.</li>
<li>وفي وقت لاحق، حين يحتاج تعديل إلى جدول أو عمود جديد، تضيفه في مشروع Supabase الخاص بك أثناء التحديث.</li>
</ul>

<p class="mt-4"><strong>ما تحتاج إليه:</strong> شيفرة تطبيقك (ملف ZIP من Rocket أو مستودع GitHub الخاص به) وحساب Supabase الذي يستخدمه تطبيقك أصلًا. تسجّل الدخول إلى Supabase مرة واحدة.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">الخطوة 1: استورد الشيفرة</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>اضغط <strong>Create New Project</strong>. في الشاشة الأولى اختر <strong>Analyze existing code</strong>.</li>
<li>اختر مصدر الشيفرة: <strong>Upload a ZIP</strong>، أو <strong>Public GitHub URL</strong>، أو <strong>Connect a repository</strong> للمستودع الخاص.</li>
<li>اختر الملف واضغط <strong>Import</strong>. يستغرق الاستيراد بضع ثوانٍ.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="استيراد شيفرة التطبيق" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">الخطوة 2: اربط Supabase وانشر</h3>

<p class="mt-4">بعد استيراد الشيفرة تُفتح نافذة <strong>Publish App</strong> تلقائيًا. يذكر السطر الأول ما عثرت عليه: تطبيق Next.js قادم من Rocket، ويستخدم Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>اختر العنوان.</strong> يكون اسم مقترح مملوءًا مسبقًا؛ غيّره إن شئت. ويخبرك السطر الواقع أسفل الحقل فورًا هل العنوان متاح.</li>
<li><strong>اضغط Connect Supabase.</strong> تُفتح نافذة Supabase. سجّل الدخول إن طُلب منك، واختر مؤسستك (organization) واضغط <strong>Authorize</strong>. تُغلق النافذة من تلقاء نفسها.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="ربط Supabase من نافذة Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">اختر المؤسسة التي تضم مشروع تطبيقك. تمنح Supabase الوصول لمؤسسة واحدة في كل مرة. فإذا اخترت مؤسسة أخرى، تخبرك النافذة بذلك وتعرض <strong>Connect again</strong>.</p>

<p class="mt-4">تعرض النافذة الآن مشروع Supabase الخاص بك. يُملأ عنوانه ومفتاحه تلقائيًا، وتُعثر على جداول التطبيق في مكانها. وإذا كانت المؤسسة تضم عدة مشاريع Supabase، فاختر المشروع الذي يستخدمه هذا التطبيق.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="مشروع Supabase مربوط والجداول موجودة" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> هي لمفاتيح الخدمات الأخرى التي قد يستخدمها تطبيقك. اترك الحقل فارغًا إن كان تطبيقك لا يستخدمه.</li>
<li><strong>اضغط Publish.</strong> تعرض النافذة كل خطوة. ويستغرق الأمر من دقيقة إلى دقيقتين. يمكنك إغلاق النافذة، وسيستمر النشر.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="نشر التطبيق مع Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">الخطوة 3: تطبيقك يعمل على الإنترنت</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="مدير المهام يعمل على الإنترنت" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="مدير المهام على عنوانه الجديد" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">مدير المهام على عنوانه الجديد، مع البيانات التي كانت لديه من قبل.</figcaption>
</figure>

<p class="mt-4">تربط Supabase مرة واحدة. وفي التطبيق التالي الذي تنقله، سيسألك فقط أي مشروع Supabase يستخدم.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">المسار 3: ابدأ من جديد بوصف</h2>

<p class="mt-4">لمن بنوا على Rocket وليست لديهم شيفرة لتصديرها، أو يفضّلون إعادة بناء تطبيقهم بشكل نظيف. تصف التطبيق؛ وتصمّمه Think4Ever وتكتبه على Next.js وSupabase وتجهّز قاعدة بياناته وتنشره على الإنترنت. هذا المثال صفحة تسجيل ليوم ورشة عمل في شركة.</p>

<p class="mt-4"><strong>ما تحتاج إليه:</strong> حساب Supabase يضم مشروعًا. ويكفي حساب مجاني. تسجّل الدخول إليه مرة واحدة؛ لا شيء تنسخه منه ولا SQL تشغّله.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">الخطوة 1: صف التطبيق</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>اضغط <strong>Create New Project</strong>. في الشاشة الأولى اختر <strong>Design from intent</strong>.</li>
<li>اكتب ما ينبغي أن يفعله التطبيق، بكلماتك. وإذا كنت تعيد بناء تطبيق Rocket الخاص بك، فصف ما يفعله: صفحاته، وما يستطيع الزوار فعله، وما يحفظه.</li>
<li>تحت <strong>Where the app will run</strong> اختر <strong>Next.js + Supabase</strong>، واضغط <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="وصف التطبيق واختيار مكان تشغيله" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">الوصف المستخدم في هذا المثال:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>A sign-up app for a company workshop day. A visitor opens the page, sees the event (its name, date and place) and signs up with a form: name, email, which session they join (morning, afternoon or both) and a short note. Under the form everybody sees the list of sign-ups, newest first. A second page, Summary, shows how many people join each session and the total number of sign-ups. Nobody signs in.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">الخطوة 2: أجب عن بعض الأسئلة</h3>

<p class="mt-4">يقرأ المساعد الوصف ويسأل عما تركه مفتوحًا. اختر إجابة، أو أضف إجابتك، أو فعّل <strong>Let AI decide</strong>. ثم اضغط <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="أسئلة من المساعد" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">ثم يعرض المتطلبات التي سيبني منها. ألغِ تحديد أي شيء لا تريده واضغط <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">الخطوة 3: المخطط وتصاميم الشاشات</h3>

<p class="mt-4">تبني Think4Ever مخطط التطبيق: شاشاته وتدفقات العمل والبيانات والأدوار والقواعد. يمكنك مشاهدته وهو يُبنى؛ وفي هذا المثال استغرق أقل من ثلاث دقائق. وكل شاشة بطاقة بنصوصها وحقولها وأزرارها.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="مخطط التطبيق" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>افتح علامة التبويب <strong>UI Designs</strong> واضغط <strong>Build UI screens</strong>.</li>
<li>اختر سمة (theme) واضغط <strong>Create Design</strong>. تظهر الشاشات في علامة التبويب فور اكتمالها.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="تصاميم الشاشات في علامة التبويب UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">يفتحها <strong>Preview Designs</strong> كتطبيق واحد تتنقل فيه، على سطح المكتب أو جهاز لوحي أو هاتف.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">الخطوة 4: ابنِ التطبيق</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>اضغط زر <strong>Dev Mode</strong>.</li>
<li>في نافذة <strong>What's next?</strong> اضغط <strong>Develop the app</strong> واختر <strong>Think4Ever Agents</strong>. ويمكنك أيضًا تسليم التصميم إلى Claude Code أو Cursor أو Codex عبر خادم Think MCP Server.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="اختيار طريقة بناء التطبيق" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>اضغط <strong>Draft plan</strong>. راجع الخطة ثم اضغط <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">تكتب الوكلاء التطبيق كله انطلاقًا من المخطط والتصاميم، خطوة بخطوة. وفي هذا المثال استغرق الأمر ثماني دقائق.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">الخطوة 5: انشر التطبيق</h3>

<p class="mt-4">بعد بناء التطبيق تُفتح نافذة <strong>Publish App</strong> تلقائيًا. وهي تحتاج منك إلى أمرين: عنوان تطبيقك، ومشروع Supabase الخاص بك. اضغط <strong>Connect Supabase</strong>، وسجّل الدخول، واختر مؤسستك واضغط <strong>Authorize</strong>، كما في المسار 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="نافذة Publish App مع Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">اضغط <strong>Publish</strong>. تنشئ Think4Ever جداول التطبيق في مشروع Supabase الخاص بك، وتبني التطبيق وتنشره على الإنترنت. ويستغرق الأمر من دقيقة إلى دقيقتين.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="تطبيق التسجيل في الورشة على عنوانه" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">تطبيق التسجيل في الورشة على عنوانه. ما يرسله الزوار عبر النموذج يُحفظ في مشروع Supabase الخاص بك.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">بعد النقل: عدّل تطبيقك واختبره وشغّله</h2>

<p class="mt-4">من هنا فصاعدًا يعمل كل تطبيق بالطريقة نفسها، أيًّا كان المسار الذي أدخله.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">عدّل التطبيق</h3>

<p class="mt-4">اضغط زر <strong>Dev Mode</strong>. تظهر ملفات تطبيقك على أحد الجانبين، والمحادثة مع وكيل المطوّر على الجانب الآخر، وتبيّن أعلى الصفحة أين يعمل التطبيق على الإنترنت.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="وضع Dev Mode مع محادثة وكيل المطوّر" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">اطلب التعديل بكلماتك الخاصة. اذكر التعديل وأنك تريده منشورًا، في رسالة واحدة:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add an optional due date to tasks: a date field labelled "Due date" in the form for a new task, saved with the task, and shown next to the task in the list. Then update the live app.</p>
</blockquote>

<p class="mt-4">يعرض الوكيل أولًا ما ينوي فعله. <strong>لا يتغير شيء حتى تضغط Confirm &amp; Apply.</strong> ثم يعدّل الشيفرة ويحدّث التطبيق الحي. وغالبًا ما يصبح التعديل الصغير على الإنترنت خلال دقيقتين تقريبًا.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="وكيل المطوّر يعرض التعديل قبل تطبيقه" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">وحين يحتاج التعديل إلى عمود جديد في قاعدة البيانات، تضيفه Think4Ever في مشروع Supabase الخاص بك أثناء التحديث. لا تشغّل شيئًا يدويًا. ولا يمسّ التحديث أبدًا الجداول والبيانات التي كانت لدى تطبيقك، والتعديل الذي من شأنه حذف بيانات يُعرض عليك أولًا ولا يُنفَّذ إلا بعد موافقتك.</p>

<p class="mt-4">وإذا طلبت تعديلًا دون أن تطلب نشره، فإن الوكيل يعدّل الشيفرة فقط. انشره لاحقًا عبر <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">اختبر التطبيق</h3>

<p class="mt-4">اطلب في المحادثة نفسها:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: add a task with a due date, check that it shows in the list with its due date, and check in the database that it was saved.</p>
</blockquote>

<p class="mt-4">يفتح وكيل الاختبار تطبيقك المنشور في متصفح خاص به، ويستخدمه كما يفعل الشخص، ويفحص قاعدة البيانات ثم يبلّغ بما يعمل وما لا يعمل. وأي مشكلة يجدها تُحفظ كمسألة (issue) يمكنك تسليمها إلى وكيل المطوّر.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="تقرير من وكيل الاختبار" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">يعمل وكيل الاختبار على التطبيق المنشور على الإنترنت، لذا انشر أي تعديل قبل أن تطلب اختباره. وهو لا يفتح إلا تطبيقك، ويستطيع قراءة قاعدة البيانات لكنه لا يغيّرها.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">التشغيل والإيقاف والتحديث</h3>

<p class="mt-4">كل شيء في نافذة واحدة هي <strong>Publish App</strong>. في Dev Mode تجدها في القائمة <strong>Run</strong>، وفي Design Mode تحت <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App في القائمة Run" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>ما تريده</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>افعل هذا</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">تشغيل التطبيق (نشره على الإنترنت)</td>
<td class="py-3 px-4 text-gray-800">اضغط <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">نشر تعديل في الشيفرة</td>
<td class="py-3 px-4 text-gray-800">اضغط <strong>Update the app</strong>، أو اطلب من الوكيل: «update the live app»</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">إيقاف التطبيق</td>
<td class="py-3 px-4 text-gray-800">اضغط <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">تشغيله مجددًا بعد إيقاف</td>
<td class="py-3 px-4 text-gray-800">اضغط <strong>Publish</strong>. العنوان نفسه، وSupabase ما زال مربوطًا؛ لا شيء تُدخله من جديد</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">إيقاف عملية نشر جارية</td>
<td class="py-3 px-4 text-gray-800">اضغط <strong>Stop</strong> في عرض التقدّم</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">معرفة هل التطبيق يعمل على الإنترنت</td>
<td class="py-3 px-4 text-gray-800">انظر إلى أعلى Dev Mode، أو اسأل الوكيل: «is my app online?»</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">معرفة سبب عدم اكتمال تحديث</td>
<td class="py-3 px-4 text-gray-800">تعرض النافذة السبب. ويفتح <strong>Show the build log</strong> السجل كاملًا</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">استخدام نطاقك الخاص</td>
<td class="py-3 px-4 text-gray-800">اكتبه تحت <strong>Your own domain</strong> واضغط <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">تغيير مفتاح خدمة أخرى</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>، ثم <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">يسألك <strong>Take offline</strong> أولًا قبل التنفيذ. يتوقف العنوان عن الاستجابة خلال نحو نصف دقيقة. ولا يُمسّ مشروعك ولا شيفرتك ولا بياناتك في Supabase. ولتشغيل التطبيق مجددًا اضغط <strong>Publish</strong>؛ فالعنوان ومشروع Supabase محفوظان.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="تأكيد Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">افهم تطبيقك</h3>

<p class="mt-4">تستطيع Think4Ever قراءة الشيفرة التي أحضرتها وبناء <strong>المخطط الحي</strong> (Living Blueprint) للتطبيق منها: شاشاته وتدفقات العمل والبيانات والأدوار والقواعد. افتح المشروع واضغط <strong>Analyze my codebase</strong>. ومن المخطط يمكنك أيضًا الحصول على تصميم كل شاشة: افتح <strong>UI Designs</strong> واضغط <strong>Build UI screens</strong>. راجع <a href="/ar/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">كيفية تحويل الشيفرة الموجودة إلى مخطط حي</a> للاطلاع على شرح كامل.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">نصائح وأسئلة شائعة</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>صدّر الآن.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>طلب Rocket من مستخدميه تنزيل شيفرتهم وبياناتهم قبل 31 ديسمبر. أخرِج شيفرتك الآن، حتى لو نقلتها لاحقًا.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>قل «update the live app».</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>ضع التعديل وطلب نشره في رسالة واحدة، فينفّذ الوكيل الأمرين.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>انشر قبل أن تختبر.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>يعمل وكيل الاختبار دائمًا على التطبيق الموجود على الإنترنت.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل ترتبط Think4Ever بـ Rocket؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>لا. أعلنت Rocket أنها ستُغلق في 31 ديسمبر 2026، وكتبنا هذا الدليل لمساعدة من بنوا عليها في نقل تطبيقاتهم.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل تنتقل بياناتي؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>لا. إذا كان تطبيقك يستخدم Supabase، فإن قاعدة بياناتك ومستخدميك وملفاتك تبقى في مشروع Supabase الخاص بك. تربط Think4Ever التطبيق به وتترك الجداول والبيانات الموجودة كما هي.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل يمكنني استيراد مستودع خاص؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>نعم. اختر <strong>Connect a repository</strong>، أو ارفع ملف ZIP الذي نزّلته من Rocket.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>ما العنوان الذي يحصل عليه تطبيقي؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>اسم من اختيارك على thinkapp.ai عبر HTTPS، مثل <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. ويمكنك أيضًا ربط نطاقك الخاص تحت <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>ماذا لو لم يكن في تطبيق Rocket الخاص بي قاعدة بيانات وأريد إضافة واحدة لاحقًا؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>اطلب من وكيل المطوّر ما تحتاج إليه، مثل نموذج اتصال يحفظ الرسائل. سيقترح Supabase، ومن حينها يعمل التطبيق كما في المسار 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>كنت على الخطة المجانية في Rocket ولا أستطيع تصدير شيفرتي. هل يمكنني النقل مع ذلك؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>نعم. اتبع المسار 3: صف ما يفعله تطبيقك، وتصمّمه Think4Ever وتبنيه من جديد على Next.js وSupabase.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>كم التكلفة؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>لا توجد رسوم منصة. خطة Think Free بسعر 0 دولار وتتضمن 500 رصيد ومشروعًا واحدًا، وتستخدم فيها مفتاح الذكاء الاصطناعي الخاص بك. وإذا نقلت أكثر من تطبيق، فتبدأ حزم أرصدة Think New من 25 دولارًا مقابل 500 رصيد، مع ما يصل إلى 10 مشاريع، وتدفع فقط مقابل ما تستخدمه. كل مشروع تحتفظ به يستهلك 90 رصيدًا شهريًا.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل يمكنني مواصلة البناء باستخدام Claude Code أو Cursor؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>نعم. اربطهما بمشروعك عبر خادم Think MCP Server. تعمل الأدوات الخارجية ضمن اشتراكك الخاص ولا تستهلك أرصدة Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>هل أنت مستعد لنقل تطبيقك؟</strong> ابدأ مجانًا عبر <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>، واختر <strong>Analyze existing code</strong>، وانقل تطبيق Rocket الخاص بك قبل 31 ديسمبر.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">الأسئلة الشائعة</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>متى يُغلق Rocket.new، وماذا يمكنني أن أفعل حتى ذلك الحين؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>يُغلق Rocket.new في 31 ديسمبر 2026. وقد طلب من مستخدميه تنزيل شيفرتهم وبياناتهم قبل هذا الموعد، وتوقف عن بيع خطط جديدة. وحتى 31 ديسمبر ما زال بإمكانك تصدير شيفرتك، لكن لا تعتمد على بقاء تطبيقك متاحًا على Rocket بعد هذا الموعد.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>كيف أُخرج شيفرتي من Rocket.new؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>نزّل ملف ZIP من مشروعك في Rocket، أو استخدم مزامنة GitHub واستورد المستودع، عامًّا كان أو خاصًا. مزامنة GitHub هي الخيار الأكثر أمانًا، لأن ملف ZIP القادم من Rocket قد ينقصه جزء من إعداد قاعدة البيانات. وفي Rocket، تنزيل الشيفرة ومزامنة GitHub ميزتان في الخطط المدفوعة؛ وفي الخطة المجانية صف تطبيقك بدلًا من ذلك (المسار 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>هل أفقد بيانات Supabase عند النقل؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>لا. قاعدة البيانات ومستخدموك وملفاتك موجودة أصلًا في مشروع Supabase الخاص بك. يتصل التطبيق به من جديد من Think4Ever، فلا تنتقل بياناتك ويستمر التطبيق في العمل بالبيانات نفسها.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>كم يستغرق النقل، وهل يُعاد بناء تطبيقي؟</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>عادةً من دقيقة إلى دقيقتين. لا يُعاد توليد أي شيء من الصفر: تُحضر شيفرتك وتضغط Publish، فيعمل تطبيقك على عنوانه الجديد عبر HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">قارن Think4Ever بمنشئي التطبيقات الآخرين بالذكاء الاصطناعي</a></p>
</section>
