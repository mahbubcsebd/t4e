---
title: "Як перенести свій застосунок Rocket.new до Think4Ever"
seoTitle: "Rocket.new закривається: перенесіть застосунок у Think4Ever"
date: '2026-12-03'
description: "Rocket.new закривається 31 грудня 2026 року. Експортуйте код із Rocket.new, опублікуйте його в Think4Ever з HTTPS, збережіть дані в Supabase, а потім змінюйте, тестуйте та запускайте застосунок."
seoDescription: "Rocket.new закривається 31 грудня 2026 року. Експортуйте код, опублікуйте його в Think4Ever з HTTPS і збережіть дані в Supabase."
author: 'Sunil'
category: "Міграція"
readTime: "10 хв читання"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Огляд</h2>

<p class="mt-4">Rocket.new закривається 31 грудня 2026 року. Компанія попросила користувачів завантажити свій код і дані до цієї дати й більше не продає нові плани (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Не розраховуйте, що ваш застосунок залишиться доступним у Rocket після 31 грудня. Якщо ви створили застосунок у Rocket, до цієї дати йому потрібен новий дім.</p>

<p class="mt-4">Think4Ever бере код, який у вас уже є, і повертає його онлайн, зазвичай за одну-дві хвилини. Нічого не генерується заново: <strong>ви приносите код, натискаєте Publish, і ваш застосунок працює за новою адресою з HTTPS</strong>. Якщо застосунок зберігає дані в Supabase, вони залишаються у вашому власному проєкті Supabase, і застосунок далі працює з тими самими даними.</p>

<p class="mt-4">Коли застосунок онлайн, ви продовжуєте його розвивати, просто описуючи зміни словами. Агент-розробник змінює код і оновлює робочий застосунок, агент-тестувальник перевіряє його так, як це зробив би відвідувач, а Think4Ever може перетворити ваш код на <strong>живий план</strong>: карту всіх екранів, бізнес-процесів, правил та об'єктів даних вашого застосунку.</p>

<p class="mt-4">У цьому посібнику три шляхи. Оберіть той, що підходить вашому застосунку:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Шлях 1: ваш застосунок Rocket без бази даних.</strong> Сайт, магазин або лендинг. Ви приносите код і натискаєте Publish. Підключати нічого не треба, вводити теж.</li>
<li><strong>Шлях 2: ваш застосунок Rocket використовує базу даних Supabase.</strong> Ви приносите код, одним кліком підключаєте обліковий запис Supabase і натискаєте Publish. Ваші дані нікуди не переїжджають.</li>
<li><strong>Шлях 3: коду немає, або ви хочете почати з чистого аркуша.</strong> Опишіть застосунок своїми словами. Think4Ever спроєктує його, збере на Next.js і Supabase та виведе онлайн.</li>
</ul>

<p class="mt-4">Усі три шляхи закінчуються в одному місці: застосунок онлайн, який ви можете змінювати, тестувати, зупиняти й запускати з одного вікна. Цю частину описано один раз, після трьох шляхів.</p>

<p class="mt-4"><strong>Не чекайте останнього тижня.</strong> Експортуйте код із Rocket уже зараз, навіть якщо переноситимете пізніше. Think4Ever не пов'язаний із Rocket; ми написали цей посібник, щоб допомогти тим, хто будував у Rocket, зберегти свої застосунки робочими.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Перш ніж почати: заберіть код із Rocket</h2>

<p class="mt-4">Think4Ever імпортує код вашого застосунку в одній із двох форм:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>ZIP</strong>, завантажений зі свого проєкту Rocket.</li>
<li><strong>Репозиторій GitHub</strong>, якщо ви ввімкнули синхронізацію з GitHub у Rocket. Підходить і публічний, і приватний репозиторій.</li>
</ul>

<p class="mt-4">Скористайтеся одним із них до 31 грудня. Якщо можете, користуйтеся синхронізацією з GitHub: ZIP із Rocket може не містити частини налаштувань бази даних, а файл, який ви завантажуєте, має бути саме .zip. Якщо чогось бракує, Think4Ever повідомляє, чого саме, і, якщо це можна виправити, підказує як. У Rocket завантаження коду та синхронізація з GitHub — функції платних планів. Якщо ви були на безкоштовному плані Rocket і не можете експортувати, скористайтеся <strong>Шляхом 3</strong> і опишіть свій застосунок.</p>

<p class="mt-4">Якщо ваш застосунок використовує Supabase, з бази даних нічого експортувати не потрібно. База даних, ваші користувачі та файли вже лежать у вашому власному проєкті Supabase, а застосунок знову підключається до нього з Think4Ever.</p>

<p class="mt-4">Потім зареєструйтеся в Think4Ever на <a href="/uk/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Безкоштовний план, Think Free, не має плати за платформу й містить 500 кредитів. Кожен збережений проєкт використовує 90 кредитів на місяць. Think Free містить один проєкт безкоштовно.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шлях 1: застосунок Rocket без бази даних</h2>

<p class="mt-4">Для застосунку, який не зберігає даних на сервері: сайт, магазин, лендинг. У цьому прикладі переноситься сайт кондитерської. Від імпорту до виходу онлайн минає кілька хвилин, і підключати жодного облікового запису не треба.</p>

<p class="mt-4"><strong>Що Think4Ever робить сам:</strong> розпізнає експорт із Rocket, пропонує адресу й перевіряє, чи вона вільна, збирає застосунок, дає йому адресу з HTTPS і виводить онлайн.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Крок 1: додайте код</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Оберіть Analyze existing code.</strong> Натисніть <strong>Create New Project</strong>. На першому екрані оберіть <strong>Analyze existing code</strong>.</li>
<li><strong>Оберіть, звідки береться код:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> або <strong>Connect a repository</strong> для приватного.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Оберіть, звідки береться код" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Вставте адресу репозиторію або виберіть ZIP і натисніть Import.</strong> Імпорт займає кілька секунд.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Імпорт репозиторію або ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Крок 2: опублікуйте</h3>

<p class="mt-4">Коли код додано, вікно <strong>Publish App</strong> відкривається саме. Воно вже знає, що знайшло: застосунок Next.js, створений у Rocket. Назву для адреси вже заповнено; змініть її, якщо хочете. Рядок під полем одразу каже, чи адреса вільна.</p>

<p class="mt-4"><strong>Other settings</strong> призначені для ключів сервісів, які може використовувати ваш застосунок, наприклад аналітики. Залиште поле порожнім, якщо ваш застосунок цим не користується. Натисніть <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Вікно Publish App із назвою для адреси" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Вікно показує кожен крок. Це займає одну-дві хвилини. Ви можете закрити вікно; публікація триває.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Прогрес публікації крок за кроком" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Крок 3: ваш застосунок онлайн</h3>

<p class="mt-4">Вікно показує адресу. <strong>Open</strong> відкриває застосунок, <strong>Copy</strong> копіює адресу.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="Застосунок онлайн" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="Кондитерська за новою адресою" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Кондитерська, перенесена з Rocket, за новою адресою.</figcaption>
</figure>

<p class="mt-4">Ваш застосунок перенесено. Щоб змінити його, протестувати або зупинити й запустити, перейдіть до розділу <strong>Після перенесення</strong> нижче. Якщо застосунку згодом знадобиться зберігати дані, наприклад із контактної форми, попросіть про це агента-розробника: він запропонує Supabase, і далі застосунок працюватиме як у Шляху 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шлях 2: застосунок Rocket із базою даних Supabase</h2>

<p class="mt-4">Для застосунку, створеного в Rocket, який зберігає дані в Supabase. Він і далі працює з тими самими даними, але за новою адресою. У цьому прикладі переноситься менеджер завдань.</p>

<p class="mt-4"><strong>Ваші дані нікуди не переїжджають.</strong> База даних, ваші користувачі та файли залишаються у вашому власному проєкті Supabase. Перенесення нічого в ньому не змінює.</p>

<p class="mt-4"><strong>Що Think4Ever робить сам:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Розпізнає експорт із Rocket і те, що потрібно застосунку.</li>
<li>Підставляє адресу та ключ вашого проєкту Supabase. Нічого копіювати й запускати SQL не треба.</li>
<li>Залишає наявні таблиці та дані такими, як вони є.</li>
<li>Збирає застосунок, дає йому адресу з HTTPS і виводить онлайн.</li>
<li>Пізніше, коли зміні потрібна нова таблиця чи стовпець, додає їх у вашому проєкті Supabase під час оновлення.</li>
</ul>

<p class="mt-4"><strong>Що вам потрібно:</strong> код вашого застосунку (ZIP із Rocket або його репозиторій GitHub) і обліковий запис Supabase, яким ваш застосунок уже користується. Ви входите в Supabase один раз.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Крок 1: додайте код</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Натисніть <strong>Create New Project</strong>. На першому екрані оберіть <strong>Analyze existing code</strong>.</li>
<li>Оберіть, звідки береться код: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> або <strong>Connect a repository</strong> для приватного.</li>
<li>Виберіть файл і натисніть <strong>Import</strong>. Імпорт займає кілька секунд.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Імпорт коду застосунку" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Крок 2: підключіть Supabase й опублікуйте</h3>

<p class="mt-4">Коли код додано, вікно <strong>Publish App</strong> відкривається саме. Перший рядок повідомляє, що воно знайшло: застосунок Next.js, створений у Rocket, із Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Оберіть адресу.</strong> Назву вже заповнено; змініть її, якщо хочете. Рядок під полем одразу каже, чи адреса вільна.</li>
<li><strong>Натисніть Connect Supabase.</strong> Відкриється вікно Supabase. Увійдіть, якщо воно попросить, оберіть свою організацію та натисніть <strong>Authorize</strong>. Вікно закриється саме.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Підключення Supabase у вікні Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Оберіть організацію, в якій лежить проєкт вашого застосунку. Supabase надає доступ до однієї організації за раз. Якщо ви обрали іншу, вікно повідомить про це й запропонує <strong>Connect again</strong>.</p>

<p class="mt-4">Тепер вікно показує ваш проєкт Supabase. Його адресу та ключ підставлено за вас, а таблиці застосунку знайдено на місці. Якщо в організації кілька проєктів Supabase, оберіть той, який використовує цей застосунок.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Проєкт Supabase підключено, таблиці знайдено" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> призначені для ключів інших сервісів, які може використовувати ваш застосунок. Залиште поле порожнім, якщо ваш застосунок цим не користується.</li>
<li><strong>Натисніть Publish.</strong> Вікно показує кожен крок. Це займає одну-дві хвилини. Ви можете закрити вікно; публікація триває.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Публікація застосунку із Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Крок 3: ваш застосунок онлайн</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="Менеджер завдань онлайн" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Менеджер завдань за новою адресою" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Менеджер завдань за новою адресою, із даними, які в ньому були раніше.</figcaption>
</figure>

<p class="mt-4">Supabase ви підключаєте один раз. Наступний застосунок, який ви принесете, лише запитає, який проєкт Supabase він використовує.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шлях 3: почніть з нуля за описом</h2>

<p class="mt-4">Для тих, хто будував у Rocket, але не має коду для експорту або хоче чисто перебудувати застосунок. Ви описуєте застосунок; Think4Ever проєктує його, пише на Next.js і Supabase, налаштовує його базу даних і виводить онлайн. У цьому прикладі — сторінка реєстрації на корпоративний день воркшопів.</p>

<p class="mt-4"><strong>Що вам потрібно:</strong> обліковий запис Supabase з проєктом у ньому. Безкоштовного достатньо. Ви входите в нього один раз; нічого копіювати з нього й запускати SQL не треба.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Крок 1: опишіть застосунок</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Натисніть <strong>Create New Project</strong>. На першому екрані оберіть <strong>Design from intent</strong>.</li>
<li>Напишіть своїми словами, що має робити застосунок. Якщо ви перебудовуєте свій застосунок Rocket, опишіть, що він робить: його сторінки, що можуть робити відвідувачі та що він зберігає.</li>
<li>У розділі <strong>Where the app will run</strong> оберіть <strong>Next.js + Supabase</strong> і натисніть <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Опишіть застосунок і оберіть, де він працюватиме" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Опис, використаний у цьому прикладі:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Застосунок для реєстрації на корпоративний день воркшопів. Відвідувач відкриває сторінку, бачить подію (її назву, дату й місце) і реєструється за допомогою форми: ім'я, електронна пошта, на яку сесію він іде (ранкову, денну чи обидві) і коротка примітка. Під формою всі бачать список реєстрацій, найновіші зверху. Друга сторінка, Summary, показує, скільки людей іде на кожну сесію, і загальну кількість реєстрацій. Ніхто не входить в обліковий запис.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Крок 2: дайте відповіді на кілька запитань</h3>

<p class="mt-4">Асистент читає опис і запитує про те, що в ньому лишилося відкритим. Оберіть відповідь, додайте власну або позначте <strong>Let AI decide</strong>. Натисніть <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Запитання від асистента" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Потім він показує вимоги, за якими збиратиме застосунок. Зніміть позначку з усього, чого не хочете, і натисніть <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Крок 3: план і дизайн екранів</h3>

<p class="mt-4">Think4Ever будує план застосунку: його екрани, бізнес-процеси, дані, ролі та правила. Ви можете спостерігати, як він будується; у цьому прикладі це зайняло менше трьох хвилин. Кожен екран — це картка з його текстами, полями та кнопками.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="План застосунку" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Відкрийте вкладку <strong>UI Designs</strong> і натисніть <strong>Build UI screens</strong>.</li>
<li>Оберіть тему та натисніть <strong>Create Design</strong>. Екрани з'являються на вкладці в міру готовності.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Дизайн екранів на вкладці UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> відкриває їх як єдиний застосунок, по якому можна клікати, на комп'ютері, планшеті чи телефоні.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Крок 4: зберіть застосунок</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Натисніть кнопку <strong>Dev Mode</strong>.</li>
<li>У вікні <strong>What's next?</strong> натисніть <strong>Develop the app</strong> і оберіть <strong>Think4Ever Agents</strong>. Ви також можете передати дизайн у Claude Code, Cursor або Codex через Think MCP Server.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Оберіть, як збирати застосунок" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Натисніть <strong>Draft plan</strong>. Перегляньте план і натисніть <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Агенти крок за кроком пишуть увесь застосунок за планом і дизайном. У цьому прикладі це зайняло вісім хвилин.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Крок 5: опублікуйте</h3>

<p class="mt-4">Коли застосунок зібрано, вікно <strong>Publish App</strong> відкривається саме. Від вас потрібні дві речі: адреса вашого застосунку та ваш проєкт Supabase. Натисніть <strong>Connect Supabase</strong>, увійдіть, оберіть свою організацію та натисніть <strong>Authorize</strong>, як у Шляху 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Вікно Publish App із Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Натисніть <strong>Publish</strong>. Think4Ever створює таблиці застосунку у вашому проєкті Supabase, збирає застосунок і виводить його онлайн. Це займає одну-дві хвилини.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="Застосунок для реєстрації на воркшоп за своєю адресою" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Застосунок для реєстрації на воркшоп за своєю адресою. Те, що відвідувачі надсилають через форму, зберігається у вашому проєкті Supabase.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Після перенесення: змінюйте, тестуйте й запускайте застосунок</h2>

<p class="mt-4">Відтепер кожен застосунок працює однаково, яким би шляхом він сюди потрапив.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Змініть застосунок</h3>

<p class="mt-4">Натисніть кнопку <strong>Dev Mode</strong>. Файли вашого застосунку — праворуч, чат з агентом-розробником — ліворуч, а верх сторінки показує, де застосунок онлайн.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode із чатом агента-розробника" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Просіть про зміну власними словами. Скажіть про зміну й що хочете її онлайн — в одному повідомленні:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Додай до завдань необов'язковий строк виконання: поле з датою і підписом «Due date» у формі нового завдання, яке зберігається разом із завданням і показується поруч із ним у списку. Потім онови робочий застосунок.</p>
</blockquote>

<p class="mt-4">Агент спершу показує, що збирається робити. <strong>Нічого не змінюється, доки ви не натиснете Confirm &amp; Apply.</strong> Потім він змінює код і оновлює робочий застосунок. Невелика зміна зазвичай з'являється онлайн приблизно за дві хвилини.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="Агент-розробник показує зміну перед застосуванням" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Коли зміні потрібен новий стовпець у базі даних, Think4Ever додає його у вашому проєкті Supabase під час оновлення. Вручну нічого запускати не треба. Таблиці та дані, які вже були у вашому застосунку, оновлення ніколи не зачіпає, а зміну, що видалила б дані, вам показують наперед, і вона виконується лише після вашого «так».</p>

<p class="mt-4">Якщо ви просите про зміну, не просячи виводити її онлайн, агент змінює лише код. Виведіть її онлайн пізніше через <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Протестуйте застосунок</h3>

<p class="mt-4">Запитайте в тому самому чаті:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Протестуй робочий застосунок: додай завдання зі строком виконання, перевір, що воно з'являється в списку разом зі строком, і перевір у базі даних, що його збережено.</p>
</blockquote>

<p class="mt-4">Агент-тестувальник відкриває ваш опублікований застосунок у власному браузері, користується ним так, як це робила б людина, зазирає в базу даних і повідомляє, що працює, а що ні. Знайдену проблему зберігають як задачу (issue), яку можна передати агентові-розробнику.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Звіт агента-тестувальника" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Тестувальник працює із застосунком, що перебуває онлайн, тож опублікуйте зміну, перш ніж просити її протестувати. Він відкриває лише ваш застосунок і може читати базу даних, але не змінювати її.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Запуск, зупинка й оновлення</h3>

<p class="mt-4">Усе в одному вікні, <strong>Publish App</strong>. У Dev Mode воно в меню <strong>Run</strong>; у Design Mode — у розділі <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App у меню Run" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Ви хочете</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Зробіть це</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Запустити застосунок (вивести онлайн)</td>
<td class="py-3 px-4 text-gray-800">Натисніть <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Вивести онлайн зміну коду</td>
<td class="py-3 px-4 text-gray-800">Натисніть <strong>Update the app</strong> або попросіть агента: «онови робочий застосунок»</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Зупинити застосунок</td>
<td class="py-3 px-4 text-gray-800">Натисніть <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Запустити його знову після зупинки</td>
<td class="py-3 px-4 text-gray-800">Натисніть <strong>Publish</strong>. Адреса та сама, Supabase досі підключено; нічого вводити знову не треба</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Зупинити публікацію, що триває</td>
<td class="py-3 px-4 text-gray-800">Натисніть <strong>Stop</strong> у вікні прогресу</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Побачити, чи застосунок онлайн</td>
<td class="py-3 px-4 text-gray-800">Подивіться на верх Dev Mode або запитайте агента: «чи мій застосунок онлайн?»</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Дізнатися, чому оновлення не завершилося</td>
<td class="py-3 px-4 text-gray-800">Вікно показує причину. <strong>Show the build log</strong> відкриває весь журнал</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Використати власний домен</td>
<td class="py-3 px-4 text-gray-800">Введіть його в розділі <strong>Your own domain</strong> і натисніть <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Змінити ключ іншого сервісу</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, потім <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> спершу запитує підтвердження. Адреса перестає відповідати приблизно за півхвилини. Ваш проєкт, ваш код і ваші дані в Supabase не зачіпаються. Щоб запустити застосунок знову, натисніть <strong>Publish</strong>; адресу та проєкт Supabase запам'ятовано.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Підтвердження Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Зрозумійте свій застосунок</h3>

<p class="mt-4">Think4Ever може прочитати код, який ви принесли, і побудувати з нього <strong>живий план</strong> застосунку: його екрани, бізнес-процеси, дані, ролі та правила. Відкрийте проєкт і натисніть <strong>Analyze my codebase</strong>. З плану можна також отримати дизайн кожного екрана: відкрийте <strong>UI Designs</strong> і натисніть <strong>Build UI screens</strong>. Повний покроковий приклад дивіться в посібнику <a href="/uk/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Як перетворити наявний код на живий план</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Поради та поширені запитання</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Експортуйте зараз.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket попросив користувачів завантажити свій код і дані до 31 грудня. Заберіть свій код уже зараз, навіть якщо переноситимете пізніше.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Кажіть «онови робочий застосунок».</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Поєднайте зміну й прохання опублікувати її в одному повідомленні, і агент зробить обидві речі.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Публікуйте перед тестуванням.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Агент-тестувальник завжди працює із застосунком, що перебуває онлайн.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Чи пов'язаний Think4Ever із Rocket?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ні. Rocket оголосив, що закриється 31 грудня 2026 року, а ми написали цей посібник, щоб допомогти тим, хто будував у ньому, перенести свої застосунки.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Чи переїжджають мої дані?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ні. Якщо ваш застосунок використовує Supabase, база даних, користувачі та файли залишаються у вашому власному проєкті Supabase. Think4Ever підключає до нього застосунок і залишає наявні таблиці та дані такими, як вони є.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Чи можна імпортувати приватний репозиторій?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Так. Оберіть <strong>Connect a repository</strong> або завантажте ZIP, який ви отримали з Rocket.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Яку адресу отримає мій застосунок?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Назву на ваш вибір на thinkapp.ai з HTTPS, наприклад <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Також можна підключити власний домен у розділі <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>А якщо в моєму застосунку Rocket не було бази даних, а я хочу додати її пізніше?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Попросіть агента-розробника про те, що вам потрібно, наприклад про контактну форму, яка зберігає повідомлення. Він запропонує Supabase, і далі застосунок працюватиме як у Шляху 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Я був на безкоштовному плані Rocket і не можу експортувати код. Чи можу я все одно перейти?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Так. Скористайтеся Шляхом 3: опишіть, що робить ваш застосунок, і Think4Ever знову спроєктує та збере його на Next.js і Supabase.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Скільки це коштує?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Плати за платформу немає. Think Free коштує $0 і містить 500 кредитів та один проєкт, а свій ключ ШІ ви приносите самі. Якщо ви переносите більше одного застосунку, пакети кредитів Think New починаються від $25 за 500 кредитів, з кількістю проєктів до 10, і ви платите лише за те, що використовуєте. Кожен збережений проєкт використовує 90 кредитів на місяць.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Чи можна й далі працювати в Claude Code або Cursor?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Так. Підключіть їх до свого проєкту через Think MCP Server. Зовнішні інструменти працюють за вашою власною підпискою і не витрачають кредитів Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Готові перенести свій застосунок?</strong> Почніть безкоштовно на <a href="/uk/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, оберіть <strong>Analyze existing code</strong> і перенесіть свій застосунок Rocket до 31 грудня.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Часті запитання</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Коли закривається Rocket.new і що я ще можу зробити?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new закривається 31 грудня 2026 року. Компанія попросила користувачів завантажити свій код і дані до цієї дати й більше не продає нові плани. До 31 грудня код іще можна експортувати, але не розраховуйте, що ваш застосунок залишиться доступним у Rocket після цієї дати.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Як забрати свій код із Rocket.new?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Завантажте ZIP зі свого проєкту Rocket або скористайтеся синхронізацією з GitHub та імпортуйте репозиторій, публічний чи приватний. Синхронізація з GitHub — надійніший вибір, адже ZIP із Rocket може не містити частини налаштувань бази даних. У Rocket завантаження коду та синхронізація з GitHub — функції платних планів; на безкоштовному плані опишіть свій застосунок (Шлях 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Чи втрачу я дані Supabase під час перенесення?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ні. База даних, ваші користувачі та файли вже лежать у вашому власному проєкті Supabase. Застосунок знову підключається до нього з Think4Ever, тож ваші дані нікуди не переїжджають і застосунок далі працює з тими самими даними.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Скільки триває перенесення і чи перебудовується мій застосунок?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Зазвичай одну-дві хвилини. Нічого не генерується заново: ви приносите код, натискаєте Publish, і ваш застосунок працює за новою адресою з HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Порівняйте Think4Ever з іншими AI-конструкторами застосунків</a></p>
</section>
