---
unlisted: true
title: "Як перенести свій застосунок Lovable до Think4Ever і створити звіт Production Hardening"
seoTitle: "Перенесіть застосунок Lovable до Think4Ever: Production Hardening"
date: '2026-12-04'
description: "Перенесіть свій застосунок Lovable до Think4Ever. Опублікуйте його з HTTPS, із базою даних чи без, із серверними функціями та ШІ, а потім продовжуйте змінювати його тут."
author: 'Sunil'
category: "Міграція"
readTime: "13 хв читання"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Огляд</h2>

<p class="mt-4">Тепер ви можете перенести до Think4Ever проєкт, створений у Lovable, і Think4Ever його розмістить. <strong>Ви приносите код і натискаєте Publish. Think4Ever усе налаштовує й запускає ваш застосунок у себе</strong>, за власною адресою з HTTPS. Відтоді ви працюєте над ним у Think4Ever: просите про зміни своїми словами, як у Lovable, а агенти змінюють код і оновлюють робочий застосунок.</p>

<p class="mt-4">Існує два способи перенести застосунок Lovable. Який із них ваш, залежить від того, що робить застосунок:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Шлях A</span>
<p class="mt-3 text-lg font-bold text-gray-900">Застосунок без бази даних</p>
<p class="mt-2 text-sm text-gray-600">Він не зберігає даних на сервері: калькулятор, інструмент, сайт, лендинг.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Вам потрібен:</strong> лише код. Підключати нічого не треба, вводити теж.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Онлайн за:</strong> приблизно хвилину.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Шлях B</span>
<p class="mt-3 text-lg font-bold text-gray-900">Застосунок із базою даних, серверними функціями або ШІ</p>
<p class="mt-2 text-sm text-gray-600">Він зберігає дані, впускає людей через вхід, запускає серверні функції або використовує ШІ Lovable.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Вам потрібні:</strong> код і власний проєкт Supabase, підключений одним кліком.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Онлайн за:</strong> приблизно хвилину. Таблиці та функції налаштовуються за вас.</p>
</div>
</div>

<p class="mt-6">Обидва шляхи починаються однаково: ви забираєте код із Lovable і приносите його до Think4Ever. Цю частину описано один раз. Потім ідіть шляхом, що підходить вашому застосунку. Обидва закінчуються в одному місці: застосунок онлайн, який ви можете змінювати, тестувати, зупиняти й запускати з одного вікна.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Що Think4Ever робить сам</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Розпізнає, що застосунок створено в Lovable, який це різновид проєкту Lovable і що йому потрібно.</li>
<li>Встановлює й збирає його так, як це робив Lovable.</li>
<li>Пропонує адресу й перевіряє, чи вона вільна.</li>
<li><strong>Лише Шлях B:</strong> підставляє адресу та ключ вашого проєкту Supabase, створює там таблиці застосунку й розміщує його серверні функції. З'ясовує, які ключі функції читають, і запитує лише їх.</li>
<li><strong>Лише Шлях B:</strong> робить так, що на запити ваших функцій до ШІ Lovable відповідає Claude.</li>
<li>Збирає застосунок, дає йому адресу з HTTPS і виводить онлайн.</li>
</ul>

<p class="mt-4">Зареєструйтеся в Think4Ever на <a href="/uk/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, перш ніж почати. Безкоштовний план, Think Free, не має плати за платформу й містить 500 кредитів.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 1: заберіть код із Lovable</h2>

<p class="mt-4">Lovable передає весь проєкт через Git. Ви робите це один раз, для обох шляхів.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>У Lovable відкрийте свій проєкт. Відкрийте меню з назвою проєкту й оберіть <strong>Settings</strong>.</li>
<li>Відкрийте <strong>Developer</strong>, потім <strong>Git</strong> і оберіть <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Налаштування Lovable: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Натисніть <strong>Add connection</strong> і дозвольте Lovable користуватися вашим обліковим записом GitHub. Lovable створює репозиторій із кодом вашого проєкту.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Add connection до GitHub у Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Тепер репозиторій у вашому обліковому записі GitHub. Його адреса знадобиться вам на наступному кроці. Якщо вам зручніший файл, відкрийте репозиторій на GitHub і оберіть <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 2: додайте код до Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>У Think4Ever натисніть <strong>Create New Project</strong>. На першому екрані оберіть <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Оберіть Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Оберіть, звідки береться код: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> для приватного або <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Оберіть, звідки береться код" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Вставте адресу репозиторію або виберіть ZIP і натисніть <strong>Import</strong>. Імпорт займає кілька секунд.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Завантаження проєкту як ZIP та імпорт" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Коли код додано, вікно <strong>Publish App</strong> відкривається саме. Що воно запитає далі, залежить від вашого застосунку: ідіть <strong>Шляхом A</strong>, якщо застосунок не зберігає даних, або <strong>Шляхом B</strong>, якщо в нього є база даних, серверні функції чи ШІ.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шлях A: застосунок Lovable без бази даних</h2>

<p class="mt-4">У цьому прикладі переноситься калькулятор харчування.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Опублікуйте</h3>

<p class="mt-4">Перший рядок вікна <strong>Publish App</strong> повідомляє, що воно знайшло: застосунок React, створений у Lovable. Назву для адреси вже заповнено; змініть її, якщо хочете. Рядок під полем одразу каже, чи адреса вільна. Натисніть <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Вікно Publish App із назвою для адреси" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Вікно показує кожен крок. Це займає близько хвилини. Ви можете закрити вікно; публікація триває.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Прогрес публікації крок за кроком" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ваш застосунок онлайн</h3>

<p class="mt-4">Вікно показує адресу. <strong>Open</strong> відкриває застосунок, <strong>Copy</strong> копіює адресу.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="Застосунок онлайн" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="Калькулятор харчування за новою адресою" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Калькулятор харчування, перенесений з Lovable, за новою адресою.</figcaption>
</figure>

<p class="mt-4">Ваш застосунок перенесено. Щоб змінити його, протестувати або зупинити й запустити, перейдіть до розділу <strong>Після перенесення</strong> нижче.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шлях B: застосунок Lovable із базою даних, серверними функціями та ШІ</h2>

<p class="mt-4">У цьому прикладі переноситься сайт із переліком подій для розробників. У нього чотири таблиці, чотири серверні функції, вхід, а три з його функцій використовують ШІ Lovable.</p>

<p class="mt-4"><strong>Що вам потрібно:</strong> обліковий запис Supabase з новим порожнім проєктом у ньому. Безкоштовного достатньо. Ви входите в нього один раз. Нічого копіювати з нього й запускати SQL не треба.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Що переноситься, а що залишається</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Частина вашого застосунку</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Після перенесення</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Код застосунку</td>
<td class="py-3 px-4 text-gray-800">У вашому проєкті Think4Ever. Відтепер ви змінюєте його тут.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Таблиці, правила та вхід</td>
<td class="py-3 px-4 text-gray-800">Створюються у вашому власному проєкті Supabase такими самими, якими були.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Серверні функції</td>
<td class="py-3 px-4 text-gray-800">Працюють у вашому власному проєкті Supabase.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ШІ Lovable</td>
<td class="py-3 px-4 text-gray-800">Він відповідає лише всередині Lovable. На ті самі запити відповідає Claude, із вашим власним ключем Anthropic.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Рядки та облікові записи користувачів у базі даних Lovable</td>
<td class="py-3 px-4 text-gray-800">Вони залишаються там; нова база даних починається порожньою. У перенесеному застосунку люди реєструються знову.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Підключіть свій проєкт Supabase</h3>

<p class="mt-4">Перший рядок вікна <strong>Publish App</strong> повідомляє, що воно знайшло: застосунок React, створений у Lovable, із Supabase. Також вікно перелічує серверні функції застосунку та ключі, які вони читають.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Оберіть адресу.</strong> Назву вже заповнено; змініть її, якщо хочете. Рядок під полем одразу каже, чи адреса вільна.</li>
<li><strong>Натисніть Connect Supabase.</strong> Відкриється вікно Supabase. Увійдіть, якщо воно попросить, оберіть свою організацію та натисніть <strong>Authorize</strong>. Вікно закриється саме.</li>
<li><strong>Оберіть проєкт Supabase для цього застосунку:</strong> новий, порожній. Вікно перелічує проєкти цієї організації.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Оберіть проєкт Supabase для застосунку" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Оберіть організацію, в якій лежить ваш проєкт. Supabase надає доступ до однієї організації за раз. Якщо ви обрали іншу, натисніть <strong>Connect again</strong> і оберіть там потрібну організацію. Supabase ви підключаєте один раз: наступний застосунок лише запитає, який проєкт Supabase він використовує.</p>

<p class="mt-4">Тепер вікно показує ваш проєкт Supabase. Його адресу та ключ підставлено за вас. Таблиці та серверні функції налаштовуються, коли ви публікуєте.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Проєкт Supabase підключено, серверні функції перелічено" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Введіть ключі своїх функцій</h3>

<p class="mt-4">Серверні функції часто читають ключі інших сервісів. Think4Ever знаходить назви ключів, які читають ваші функції, тож запитує лише їх. Натисніть <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Ключі ваших функцій" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Ключ, який ви вводите, іде прямо у ваш проєкт Supabase.</strong> Think4Ever його не зберігає.</li>
<li><strong>Ваш ключ Anthropic</strong> запитується, коли функція використовує ШІ Lovable. ШІ Lovable відповідає лише всередині Lovable; з вашим ключем на ті самі запити відповідає Claude. Ваші функції не переписуються.</li>
<li><strong>Інші ключі</strong> — ті, які ваш застосунок уже мав у Lovable. У цьому прикладі це ключ сервісу, що читає вебсторінки. Введіть ті, які використовує ваш застосунок; функція, якій бракує ключа, не працює, доки ви його не введете.</li>
</ul>

<p class="mt-4">Можна спершу опублікувати, а ключі ввести пізніше: вікно зберігає список і повідомляє, які ключі ще не введено.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Опублікуйте</h3>

<p class="mt-4">Натисніть <strong>Publish</strong>. Think4Ever створює таблиці у вашому проєкті Supabase, розміщує функції, збирає застосунок і виводить його онлайн. У цьому прикладі це зайняло менше хвилини. Ви можете закрити вікно; публікація триває.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Публікація: таблиці та функції у вашому проєкті Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ваш застосунок онлайн</h3>

<p class="mt-4">Вікно показує адресу, проєкт Supabase і те, що всі функції на місці.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="Застосунок онлайн зі своїм проєктом Supabase та функціями" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>У ваш застосунок входять люди? Повідомте Supabase нову адресу.</strong> Вікно показує, що саме ввести, у розділі <strong>Left for you to do</strong>: у Supabase відкрийте <strong>Authentication → URL Configuration</strong> і вкажіть там дві адреси. Без цього вхід перенаправлятиме людей на стару адресу.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Сайт подій за новою адресою" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Сайт подій, перенесений з Lovable, за новою адресою.</figcaption>
</figure>

<p class="mt-4">У вашому проєкті Supabase можна побачити, що було налаштовано. Таблиці застосунку:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Таблиці застосунку в Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">І його серверні функції:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Серверні функції застосунку в Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Після перенесення: змінюйте, тестуйте й запускайте застосунок</h2>

<p class="mt-4">Відтепер кожен застосунок працює однаково, яким би шляхом він сюди потрапив.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Змініть застосунок</h3>

<p class="mt-4">Натисніть кнопку <strong>Dev Mode</strong>. Файли вашого застосунку — праворуч, чат з агентом-розробником — ліворуч, а верх сторінки показує, де застосунок онлайн.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode із чатом агента-розробника" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Просіть про зміну власними словами, як ви робили в Lovable. Скажіть про зміну й що хочете її онлайн — в одному повідомленні. Для калькулятора харчування зі Шляху A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Додай короткий рядок під заголовком у шапці: «Безкоштовно для всіх. Реєстрація не потрібна». Потім онови робочий застосунок.</p>
</blockquote>

<p class="mt-4">Агент спершу показує, що збирається робити. <strong>Нічого не змінюється, доки ви не натиснете Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="Агент-розробник показує зміну перед застосуванням" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Потім він змінює код і оновлює робочий застосунок. У цьому прикладі це зайняло близько двох хвилин.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="Агент повідомляє, що зміна онлайн" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="Калькулятор із новим рядком під заголовком" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Застосунок за своєю адресою, зі змінами.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Коли зміні потрібна база даних</h3>

<p class="mt-4">Для застосунку зі Шляху B усе працює так само. Для сайту подій:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Додай до подій необов'язковий текст «Organizer»: зберігай його разом із подією й показуй на картці події, якщо його вказано. Потім онови робочий застосунок.</p>
</blockquote>

<p class="mt-4">Ця зміна потребує нового стовпця в базі даних, тож у плані є файл для нього. Нічого не змінюється, доки ви не натиснете <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="План містить зміну бази даних" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Потім він змінює код і оновлює робочий застосунок. У цьому прикладі це зайняло трохи більше хвилини.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="Зміну завершено й опубліковано" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever додав стовпець у вашому проєкті Supabase під час оновлення: у таблиці подій тепер на один стовпець більше. <strong>Вручну ви нічого не запускаєте.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="У таблиці подій на один стовпець більше" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Коли зміна торкається серверної функції, цю функцію під час оновлення розміщують знову. Решту залишають як є. Зміну, що видалила б дані, вам показують наперед, і вона виконується лише після вашого «так».</p>

<p class="mt-4">Якщо ви просите про зміну, не просячи виводити її онлайн, агент змінює лише код. Виведіть її онлайн пізніше через <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Протестуйте застосунок</h3>

<p class="mt-4">Запитайте в тому самому чаті й скажіть, що перевірити:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Протестуй робочий застосунок: перевір, що рядок «Безкоштовно для всіх. Реєстрація не потрібна» показано під заголовком, потім введи вік 35, зріст 70 і вагу 180 та перевір, що результати розраховано.</p>
</blockquote>

<p class="mt-4">Агент-тестувальник відкриває ваш опублікований застосунок у власному браузері, клікає по ньому так, як це робила б людина, і повідомляє, що працює, а що ні. Знайдену проблему зберігають як задачу (issue), яку можна передати агентові-розробнику.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Звіт агента-тестувальника" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Тестувальник працює із застосунком, що перебуває онлайн, тож опублікуйте зміну, перш ніж просити її протестувати. У застосунку з базою даних він може читати вашу базу даних, але не змінювати її.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Запуск, зупинка й оновлення</h3>

<p class="mt-4">Усе в одному вікні, <strong>Publish App</strong>. У Dev Mode воно в меню <strong>Run</strong>; у Design Mode — у розділі <strong>MCP &amp; Tools</strong>.</p>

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
<td class="py-3 px-4 text-gray-800">Натисніть <strong>Publish</strong>. Адреса та сама, а для Шляху B Supabase досі підключено; нічого вводити знову не треба</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Повернутися до попереднього стану файлів</td>
<td class="py-3 px-4 text-gray-800">Натисніть <strong>Versions</strong> і виберіть потрібну</td>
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
<td class="py-3 px-4 text-gray-800">Ключі ваших серверних функцій: <strong>Enter the keys</strong>. Інші ключі: <strong>Settings</strong>, потім <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> спершу запитує підтвердження. Адреса перестає відповідати приблизно за півхвилини. Ваш проєкт і ваш код не зачіпаються, а для Шляху B — і таблиці, функції та дані в Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Підтвердження Take offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Щоб запустити застосунок знову, натисніть <strong>Publish</strong>. Адресу запам'ятовано, так само як і проєкт Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Повторна публікація за тією самою адресою" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Зрозумійте свій застосунок</h3>

<p class="mt-4">Think4Ever може прочитати код, який ви принесли, і побудувати з нього <strong>живий план</strong> застосунку: його екрани, бізнес-процеси, дані, ролі та правила. Відкрийте проєкт і натисніть <strong>Analyze my codebase</strong>. Повний покроковий приклад дивіться в посібнику <a href="/uk/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Як перетворити наявний код на живий план</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Створіть звіт Production Hardening</h2>

<p class="mt-4">Ваш застосунок Lovable тепер працює в Think4Ever, і ви можете змінювати та тестувати його з одного вікна. Останній крок перед тим, як запросити справжніх користувачів, — з'ясувати, чи код готовий до продакшену. Для цього й призначений звіт Production Hardening.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Що робить Production Hardening</h3>

<p class="mt-4">Він перевіряє ваш код за чек-листом готовності до продакшену, що охоплює дев'ять стовпів: безпека; конфігурація та середовище; надійність і обробка помилок; дані та база даних; спостережуваність; продуктивність і масштабованість; збірка, розгортання та експлуатація; тестування та якість; приватність і відповідність. Він працює з кодом із будь-якого джерела: платформ vibe-кодингу на кшталт Lovable, агентів програмування чи звичайних команд. Ви отримуєте три речі:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>оцінку готовності до продакшену та клас,</li>
<li>вердикт щодо кожної перевірки з доказами, які він знайшов у вашому коді,</li>
<li>запити на виправлення, які можна передати агентові-розробнику Think4Ever або власному агентові програмування.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Звіт Production Hardening: оцінка готовності, визначена технологія та перші перевірки стовпа «Безпека»" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Докладніше про звіт, його стовпи та перевірки читайте в <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">документації Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Запустіть рецензію</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>На екрані онбордингу Think4Ever оберіть <strong>Production Hardening</strong>.</li>
<li>Імпортуйте той самий код, який ви переносили раніше: вставте публічну URL-адресу GitHub (можна вибрати гілку) або завантажте ZIP. Використайте репозиторій, який Lovable створив на Кроці 1. Якщо він приватний, завантажте його з GitHub як ZIP (<strong>Code → Download ZIP</strong>) і завантажте цей архів. Приватні репозиторії потрібно імпортувати як ZIP.</li>
<li>Think4Ever визначає технологічний стек (наприклад, застосунок React, а для застосунку зі Шляху B — ще й Supabase) і аналізує код, щоб відобразити його бізнес-процеси, ролі та дозволи й об'єкти даних. Рецензія починається, коли ця карта готова.</li>
<li>По одному агентові-рецензенту на стовп проходить свої перевірки, а ви можете стежити за прогресом стовп за стовпом. Можна закрити вікно; рецензія продовжує працювати.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">На що дивляться рецензенти</h3>

<p class="mt-4">Кожен рецензент отримує зведення концепції, технологічний профіль, дерево файлів робочого простору та ключові файли, як-от маніфести залежностей, Dockerfile, конфігурацію CI, README і точки входу. Він може запитати додаткові файли — до трьох раундів по вісім. Значення у файлах <code>.env</code> замінюються лише назвами змінних, файли понад 400 КБ ніколи не читаються, а весь репозиторій ніколи не надсилається моделі.</p>

<p class="mt-4">Рецензія працює лише з копією коду у вашому робочому просторі Think4Ever. Вона ніколи не підключається до вашого комп'ютера чи оригінального репозиторію. Зведення запуску та кожен вердикт, з доказами й рекомендацією, зберігаються разом із вашим проєктом.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Ваші ключі залишаються поза рецензією.</strong> Ключі, які ви ввели для своїх серверних функцій, пішли прямо у ваш проєкт Supabase і не зберігаються в Think4Ever, а будь-які значення у файлах <code>.env</code> зводяться до їхніх назв, перш ніж щось надсилається моделі.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Прочитайте звіт</h3>

<p class="mt-4">Кожна перевірка завершується одним із чотирьох статусів:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Статус</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Що це означає</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Рецензент знайшов докази, що перевірку виконано.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Виконано частково. Має серйозність, що підказує, наскільки швидко з цим слід розібратися.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Не виконано. Має серйозність (типове значення для перевірки, яке рецензент може скоригувати для конкретного висновку).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Перевірка не може стосуватися визначеного стека, тож її пропускають до запуску будь-якого рецензента. Перевірка, що завершується без вердикту, записується як помилка й також перелічується тут.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Кожен результат пояснює міркування та вказує точні файли й діапазони рядків, на яких він ґрунтується, тож ви можете відкрити код і побачити проблему самі. Використовуйте фільтри над чек-листом, щоб показати лише перевірки зі статусом failed, warning, passed або not-applicable. Починайте з <strong>Failed</strong>.</p>

<p class="mt-4">Заголовок звіту підсумовує запуск: оцінка та клас, кількість за кожним статусом, зрозуміле зведення найтерміновіших проблем, коли запуск розпочався й скільки тривав, визначений стек, кількість просканованих файлів, а також використана модель і кількість викликів моделі.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Як обчислюється оцінка</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Оцінка = 100 × (Passed + 0,5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Результат округлюється до цілого числа. Перевірки зі статусом not applicable та перевірки без вердикту не враховуються, тож малий застосунок не штрафується за функції, яких у нього немає. Серйозність не змінює оцінку; вона лише визначає порядок, у якому ви виправляєте. Наприклад, 25 passed, 6 warnings і 4 failed дають 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Виправте висновки</h3>

<p class="mt-4">Можна виправити все одразу або по одному висновку:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> передає всі невдалі перевірки плюс попередження критичної та високої серйозності — до 12 за раз.</li>
<li><strong>Fix this check</strong> біля будь-якого результату передає лише цей один висновок.</li>
</ul>

<p class="mt-4">У будь-якому разі далі ви обираєте, хто виконає виправлення.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Варіант 1: агент-розробник Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Агент читає файли, наведені як докази.</li>
<li>Перш ніж щось змінювати, він показує план: кожен файл, який він створить, оновить чи видалить, що робить кожна зміна та які перевірки вона охоплює.</li>
<li>Натисніть <strong>Confirm &amp; Apply</strong>, щоб продовжити, або <strong>Reject</strong>, щоб відхилити план. Нічого не змінюється, доки ви не підтвердите.</li>
</ol>

<p class="mt-4">Цей варіант витрачає кредити платформи. Агент записує безпосередньо у файли у вашому робочому просторі Think4Ever і після цього запускає наявні тести чи лінтер проєкту, якщо вони є. Він не відкриває pull request і не робить коміт за вас; робіть коміт і надсилайте зі вікна Version Control (GitHub, GitLab або Bitbucket). Потім натисніть <strong>Update the app</strong> (або попросіть агента вивести зміну онлайн), щоб виправлення потрапили на вашу робочу адресу. Для застосунку зі Шляху B будь-яка зміна бази даних у плані застосовується під час оновлення, а все, що видалило б дані, вам показують наперед.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Варіант 2: ваш власний агент програмування (MCP)</h3>

<p class="mt-4">Скопіюйте запит на виправлення в Claude Code, Cursor або Codex. Він містить висновки, докази, рекомендовані виправлення та виклики thinkMCP, які ваш інструмент може використати, щоб отримати повні результати та правила оцінювання. Ваш інструмент редагує вашу локальну копію коду за власною підпискою, тож кредити Think4Ever не витрачаються.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Важливо:</strong> рецензія завжди перевіряє копію коду у вашому робочому просторі Think4Ever. Якщо ви виправляєте локально, повторно імпортуйте код або запишіть його назад через API файлів, перш ніж знову запускати рецензію. Інакше наступний запуск оцінюватиме старий код.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Перевірте й підтримуйте зміцнення</h3>

<p class="mt-4">Окремого кроку перевірки немає: наступна рецензія і є перевіркою. Натискайте <strong>Run again</strong> після кожного раунду виправлень і перед кожним випуском. Це виявляє регресії, як-от секрет, що повернувся в код, або видалену перевірку авторизації. Попередні запуски залишаються в історії рецензій, щоб ви могли порівнювати оцінки з часом, а <strong>PDF</strong> експортує будь-який звіт, щоб поділитися з командою чи клієнтом.</p>

<p class="mt-4">Production Hardening читає код, але не збирає, не запускає й не тестує застосунок. Його доповнюють дві речі:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Агент-тестувальник (див. «Протестуйте застосунок») перевіряє робочий застосунок після публікації виправлень.</li>
<li>Тест на проникнення перед великим випуском, оскільки тест на проникнення атакує запущений застосунок, чого статична рецензія зробити не може.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Чого чекати для кожного шляху</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Шлях</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>На чому зазвичай зосереджується звіт</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Шлях A</strong>: без бази даних</td>
<td class="py-3 px-4 text-gray-800">Перевірки, яким потрібні база даних чи сервер, як-от Row Level Security, позначаються Not applicable і не враховуються в оцінці. Очікуйте, що увага буде зосереджена на конфігурації, збірці та розгортанні, продуктивності й безпеці фронтенду.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Шлях B</strong>: Supabase, функції, ШІ</td>
<td class="py-3 px-4 text-gray-800">Працює весь чек-лист. Ваш застосунок звертається до Supabase з браузера, тож застосовуються перевірки щодо бази даних, доступної клієнту, як-от Row Level Security. Спершу читайте висновки зі стовпів «Безпека» та «Дані та база даних» і уважно подивіться, як вхід захищає кожну таблицю та серверну функцію.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Порада:</strong> після виправлення висновків, пов'язаних із входом, переконайтеся, що ви також виконали ручний крок у розділі <strong>Left for you to do</strong>: вказали дві адреси в Supabase <strong>Authentication → URL Configuration</strong>. Рецензія читає ваш код, а не ваші налаштування Supabase.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Корисно знати</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Він не замінює власне сканування безпеки вашої платформи. Продовжуйте ним користуватися; Production Hardening додає решту вісім стовпів і працює з кодом із будь-якого джерела.</li>
<li>Звіт не є сертифікацією SOC 2. Це докази того, що було перевірено та знайдено. SOC 2 — це підтвердження від незалежного аудитора. Перевірки SEC-03, SEC-09, PRIV-01 і PRIV-02 охоплюють контролі, які розглядають огляди SOC 2 та GDPR.</li>
<li>Автоматизуйте. Запускайте перевірку через <code>POST /v1/projects/{id}/hardening/run</code>, використовуючи токен доступу з областю <code>agents:submit</code> (для читання рецензії потрібна <code>projects:read</code>). Токени можна обмежити конкретними проєктами. <code>get_hardening_checklist</code> з <code>include_instructions</code> повертає чек-лист і правила оцінювання через API або MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Поради та поширені запитання</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Який шлях мій?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Вирішувати наперед не потрібно. Після імпорту вікно Publish App повідомляє, що воно знайшло. Якщо там згадано Supabase або перелічено серверні функції, ідіть Шляхом B; інакше — Шляхом A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Чи переносяться також дані мого застосунку Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ні. Таблиці, правила та вхід створюються знову у вашому власному проєкті Supabase, але рядки та облікові записи користувачів у базі даних Lovable залишаються там. Нова база даних починається порожньою, а люди реєструються знову вже в перенесеному застосунку.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Навіщо мені ключ Anthropic?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Лише якщо функції вашого застосунку використовують ШІ Lovable. Цей ШІ відповідає лише всередині Lovable. З вашим власним ключем Anthropic на ті самі запити відповідає Claude, а ваші функції не переписуються.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Чи зберігає Think4Ever мої ключі?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ні. Ключ, який ви вводите для своїх функцій, іде прямо у ваш проєкт Supabase. Think4Ever його не зберігає.</p>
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
<p>Поєднайте зміну й прохання опублікувати її в одному повідомленні, і агент зробить обидві речі. Публікуйте перед тим, як просити про тест: агент-тестувальник завжди працює із застосунком, що перебуває онлайн.</p>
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
<p>Так. Оберіть <strong>Connect a repository</strong> або завантажте репозиторій як ZIP і оберіть <strong>Upload a ZIP</strong>.</p>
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
<p>Назву на ваш вибір на thinkapp.ai з HTTPS, наприклад <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Також можна підключити власний домен у розділі <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Чи пов'язаний Think4Ever із Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ні. Ми написали цей посібник, щоб допомогти тим, хто будує в Lovable, перенести свої застосунки до Think4Ever і продовжити працювати над ними тут.</p>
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
<p>Плати за платформу немає. Think Free коштує $0 і містить 500 кредитів та один проєкт, а свій ключ ШІ ви приносите самі. Якщо ви переносите більше одного застосунку, пакети кредитів Think New починаються від $25 за 500 кредитів, з необмеженою кількістю проєктів, і ви платите лише за те, що використовуєте.</p>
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

<p class="mt-8 text-gray-600"><strong>Готові перенести свій застосунок?</strong> Почніть безкоштовно на <a href="/uk/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, оберіть <strong>Analyze existing code</strong> і перенесіть свій проєкт Lovable.</p>
</section>
