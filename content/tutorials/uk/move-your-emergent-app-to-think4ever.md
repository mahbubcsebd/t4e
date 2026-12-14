---
unlisted: true
title: "Як перенести свій застосунок Emergent до Think4Ever і створити звіт Production Hardening"
seoTitle: "Перенесіть застосунок Emergent до Think4Ever: Production Hardening"
date: '2026-12-09'
description: "Перенесіть застосунок, створений в Emergent, до Think4Ever. Підключіть власну базу даних MongoDB, опублікуйте з HTTPS, а потім проведіть перевірку Production Hardening, перш ніж з'являться справжні користувачі."
author: 'Sunil'
category: "Міграція"
readTime: "11 хв читання"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Огляд</h2>

<p class="mt-4">Тепер ви можете перенести до Think4Ever застосунок, створений в Emergent. Це вебзастосунок із власним сервером і базою даних MongoDB. <strong>Ви приносите код, вказуєте адресу власної бази даних і натискаєте Publish.</strong> Приблизно за хвилину застосунок працює онлайн за власною адресою, зі сторінками та сервером разом, а відтоді ви змінюєте його тут.</p>

<p class="mt-4">Цей посібник проходить один приклад — дошку завдань для команди.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Що вам потрібно:</strong> код вашого застосунку в репозиторії GitHub (Emergent зберігає його там) і власна база даних MongoDB. Безкоштовної в MongoDB Atlas достатньо.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Що Think4Ever робить сам</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Розпізнає, що застосунок створено в Emergent, з його вебчастиною та серверною частиною.</li>
<li>З'ясовує, які пакети серверна частина справді використовує, і встановлює їх.</li>
<li>Запускає серверну частину за тією самою адресою, що й сторінки, як вона працювала в Emergent.</li>
<li>Обирає назву бази даних і створює секрет, яким застосунок підписує свій вхід.</li>
<li>Перевіряє адресу вашої бази даних до початку будь-якої збірки.</li>
<li>Збирає застосунок, дає йому адресу з HTTPS і виводить його онлайн.</li>
<li>Запитує опублікований застосунок, чи запустилася його серверна частина і чи відповідає база даних, і повідомляє вам.</li>
</ul>

<p class="mt-4">Зареєструйтеся в Think4Ever на <a href="/uk/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, перш ніж почати.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Що переноситься, а що залишається</h2>

<p class="mt-4">Деякі частини вашого застосунку переносяться разом із кодом. Інші залишаються в Emergent, і ви замінюєте їх чимось власним.</p>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Код застосунку, вебчастина та серверна частина</td>
<td class="py-3 px-4 text-gray-800">У вашому проєкті Think4Ever. Відтепер ви змінюєте його тут.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">База даних</td>
<td class="py-3 px-4 text-gray-800">Ваша власна база даних MongoDB. Застосунок сам налаштовує в ній усе потрібне.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Записи та завантажені файли, що є в Emergent</td>
<td class="py-3 px-4 text-gray-800">Вони залишаються там: Emergent не дозволяє підключатися до своєї бази даних ззовні. Нова база даних починається порожньою.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ШІ-ключ Emergent</td>
<td class="py-3 px-4 text-gray-800">Він працює лише всередині Emergent. Ви вводите власний ключ від ШІ-сервісу, який використовує ваш застосунок; вікно каже, від якого саме.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Вхід через власну сторінку Emergent</td>
<td class="py-3 px-4 text-gray-800">Ця сторінка належить Emergent і не переноситься. Попросіть агента тут додати власний вхід.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 1: заберіть код з Emergent</h2>

<p class="mt-4">Emergent передає весь проєкт через GitHub. Ви робите це один раз.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>В Emergent відкрийте свій проєкт. Натисніть кнопку <strong>+</strong> унизу ліворуч від поля повідомлення й оберіть <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Меню + в Emergent із Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Дозвольте Emergent користуватися вашим обліковим записом GitHub, виберіть або створіть репозиторій і натисніть <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Тепер репозиторій у вашому обліковому записі GitHub. Його адреса знадобиться вам на кроці 3. Якщо вам зручніший файл, відкрийте репозиторій на GitHub і оберіть <strong>Code</strong>, потім <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> входить до платних планів Emergent. На безкоштовному плані Emergent показує файли, але не передає їх.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 2: отримайте базу даних</h2>

<p class="mt-4">В Emergent базу даних вашого застосунку зберігає Emergent. Тут застосунок використовує базу даних MongoDB, яка належить вам. Якщо у вас уже є така, візьміть її рядок підключення й переходьте до кроку 3. Якщо ні, безкоштовну можна створити за кілька хвилин:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>На <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> створіть обліковий запис і кластер та оберіть <strong>Free</strong>. MongoDB Atlas створює для вас користувача бази даних і один раз показує його пароль: збережіть його.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Відкрийте <strong>Network Access</strong>, натисніть <strong>Add IP Address</strong>, введіть <code>0.0.0.0/0</code> і натисніть <strong>Confirm</strong>. Ваш застосунок працює на хості без фіксованих адрес, тож база даних має приймати підключення звідусіль; захищають її ім'я користувача та пароль.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Add IP Access List Entry в MongoDB Atlas із 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Відкрийте свій кластер, натисніть <strong>Connect</strong>, оберіть <strong>Drivers</strong> і скопіюйте рядок підключення. Поставте пароль користувача бази даних замість <code>&lt;db_password&gt;</code>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Підключення до кластера за допомогою рядка підключення Drivers" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 3: додайте код до Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>У Think4Ever натисніть <strong>Create New Project</strong>. На першому екрані оберіть <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Оберіть Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Оберіть, звідки береться код: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> для приватного або <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Оберіть, звідки береться код" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Вставте адресу репозиторію або виберіть ZIP і натисніть <strong>Import</strong>. Імпорт займає кілька секунд.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Завантаження проєкту як ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 4: опублікуйте</h2>

<p class="mt-4">Коли код додано, вікно <strong>Publish App</strong> відкривається саме. Перший рядок повідомляє, що воно знайшло: застосунок React із сервером на Python, створений в Emergent, з MongoDB. Під ним вікно каже, що не переноситься. Воно просить одне.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Вікно Publish App до введення рядка підключення" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Оберіть адресу. Назву вже заповнено; змініть її, якщо хочете. Рядок під полем одразу каже, чи адреса вільна.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Вставте рядок підключення з кроку 2 у <strong>MongoDB connection string</strong>. Він іде прямо туди, де працює ваш застосунок; Think4Ever його не зберігає.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Натисніть <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Вікно Publish App із введеним рядком підключення" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Рядок підключення переглядається до початку будь-якої збірки. Якщо в ньому ще лишився заповнювач пароля або це адреса, яку Emergent використовував усередині власної машини, вікно одразу про це повідомляє, і нічого не публікується.</p>

<p class="mt-4">Вікно показує кожен крок. Це займає близько хвилини. Ви можете закрити вікно; публікація триває.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Прогрес публікації: підготовка, читання, надсилання, збірка, онлайн" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 5: ваш застосунок онлайн</h2>

<p class="mt-4">Вікно показує адресу. Під нею Think4Ever повідомляє, що знайшов, коли запитав опублікований застосунок: серверна частина відповідає, і її база даних теж.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="Застосунок онлайн, його сервер і база даних відповідають" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Якщо база даних не відповідає, те саме місце пояснює чому і що змінити, найчастіше — правило з кроку 2 у розділі <strong>Network Access</strong> або пароль у рядку підключення.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Дошка завдань за новою адресою" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Застосунок за новою адресою.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 6: змініть застосунок</h2>

<p class="mt-4">Натисніть кнопку <strong>Dev Mode</strong>. Файли вашого застосунку — праворуч, чат з агентом-розробником — ліворуч, а верх сторінки показує, де застосунок онлайн.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode із чатом агента-розробника та файлами застосунку" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Просіть про зміну власними словами, як ви робили в Emergent. Скажіть про зміну й що хочете її онлайн — в одному повідомленні:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Додай пріоритет до завдань: Low, Normal або High. Обирай його під час додавання завдання (за замовчуванням Normal), зберігай разом із завданням і показуй поруч із виконавцем у списку. Потім онови робочий застосунок.</p>
</blockquote>

<p class="mt-4">Агент спершу показує, що збирається робити. <strong>Нічого не змінюється, доки ви не натиснете Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="План агента з Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Потім він змінює код і оновлює робочий застосунок. Ця зміна зачепила обидві частини застосунку: серверна частина тепер зберігає пріоритет разом із кожним завданням, а вебчастина запитує його й показує. У цьому прикладі це зайняло близько двох хвилин.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="Агент повідомляє про зміни в серверній частині та вебчастині" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Дошка завдань з новим полем пріоритету" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Застосунок за своєю адресою, зі змінами.</figcaption>
</figure>

<p class="mt-4">Якщо ви просите про зміну, не просячи виводити її онлайн, агент змінює лише код. Виведіть її онлайн пізніше через <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 7: протестуйте застосунок</h2>

<p class="mt-4">Запитайте в тому самому чаті:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Протестуй робочий застосунок: додай завдання з назвою "Call the supplier", виконавцем "Anna", будь-яким строком і пріоритетом High. Перевір, що воно з'являється в списку зі своїм пріоритетом, потім познач його виконаним і перевір, що його враховано в Done.</p>
</blockquote>

<p class="mt-4">Агент-тестувальник відкриває ваш опублікований застосунок у власному браузері, проходить по ньому так, як це зробила б людина, і повідомляє, що працює, а що ні. Знайдену проблему зберігають як задачу (issue), яку можна передати агентові-розробнику.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="Агент-тестувальник проходить по робочому застосунку й повідомляє результат" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Тестувальник працює із застосунком, що перебуває онлайн, тож опублікуйте зміну, перш ніж просити її протестувати.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 8: запуск, зупинка й оновлення</h2>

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
<td class="py-3 px-4 text-gray-800">Вставте рядок підключення ще раз і натисніть <strong>Publish</strong>. Адресу та назву бази даних запам'ятовано, тож ваші записи на місці</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Змінити базу даних або ключ іншого сервісу</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, потім <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> спершу запитує підтвердження. Адреса перестає відповідати приблизно за півхвилини. Ваш проєкт, ваш код і записи у вашій базі даних не зачіпаються.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Підтвердження «Take the app offline?»" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Щоб запустити застосунок знову, вставте рядок підключення й натисніть <strong>Publish</strong>. Think4Ever не зберігає рядок підключення, тож запитує його ще раз; адресу запам'ятовано.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App після того, як застосунок виведено офлайн" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 9: що тут працює інакше</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Серверна частина вашого застосунку працює, поки відповідає на запит. Завдання, яке вона запускала за власним таймером, або живе з'єднання, яке вона тримала відкритим, тут не працює; вікно повідомляє про це до публікації, якщо у вашому застосунку таке є.</li>
<li>Файли, які ваш застосунок зберігає на диску свого сервера, тут тимчасові. Завантаження, які мають зберігатися, потребують сервісу зберігання; агент може його додати.</li>
<li>Ключ, який серверна частина читає під час запуску, показується у вікні окремим полем. Введіть його перед публікацією: без нього серверна частина може не запуститися, і тоді вікно називає цей ключ.</li>
</ul>

<p class="mt-4">Серверна частина з дуже важкими бібліотеками (машинне навчання, браузер) може бути надто великою, щоб працювати тут. Вікно повідомляє про це разом із розміром.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 10: зміцніть застосунок для продакшену</h2>

<p class="mt-4">Ваш застосунок онлайн, і ви його протестували. Перш ніж дати адресу справжнім користувачам, перевірте, чи код до них готовий. Emergent швидко дав вам робочий застосунок; Production Hardening розповідає, що потрібно, щоб запускати його безпечно й надійно.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Що робить Production Hardening</h3>

<p class="mt-4">Він перевіряє ваш код за чек-листом готовності до продакшену, що охоплює дев'ять стовпів: безпека; конфігурація та середовище; надійність і обробка помилок; дані та база даних; спостережуваність; продуктивність і масштабованість; збірка, розгортання та експлуатація; тестування та якість; приватність і відповідність. Ви отримуєте три речі:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Запустіть рецензію</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>На екрані онбордингу Think4Ever оберіть <strong>Production Hardening</strong>.</li>
<li>Імпортуйте той самий код, який ви переносили раніше: вставте публічну URL-адресу GitHub (можна вибрати гілку) або завантажте ZIP. Якщо репозиторій, який створив для вас Emergent, приватний, завантажте його як ZIP з GitHub (<strong>Code → Download ZIP</strong>) і завантажте цей архів. Приватні репозиторії потрібно імпортувати як ZIP.</li>
<li>Think4Ever визначає технологічний стек (для цього застосунку — вебчастина React із сервером на Python та MongoDB) і аналізує код, щоб відобразити його бізнес-процеси, ролі та дозволи й об'єкти даних. Рецензія починається, коли ця карта готова.</li>
<li>По одному агентові-рецензенту на стовп проходить свої перевірки, а ви можете стежити за прогресом стовп за стовпом. Можна закрити вікно; рецензія продовжує працювати.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">На що дивляться рецензенти</h3>

<p class="mt-4">Кожен рецензент отримує зведення концепції, технологічний профіль, дерево файлів робочого простору та ключові файли, як-от маніфести залежностей, Dockerfile, конфігурацію CI, README і точки входу. Він може запитати додаткові файли — до трьох раундів по вісім. Значення у файлах <code>.env</code> замінюються лише назвами змінних, файли понад 400 КБ ніколи не читаються, а весь репозиторій ніколи не надсилається моделі.</p>

<p class="mt-4">Рецензія працює лише з копією коду у вашому робочому просторі Think4Ever. Вона ніколи не підключається до вашого комп'ютера чи оригінального репозиторію. Зведення запуску та кожен вердикт, з доказами й рекомендацією, зберігаються разом із вашим проєктом.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Ваші секрети залишаються поза рецензією.</strong> Ваш рядок підключення MongoDB Think4Ever ніколи не зберігає, а будь-які ключі у файлах <code>.env</code> зводяться до їхніх назв, перш ніж щось надсилається моделі.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Прочитайте звіт</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Виправте висновки</h3>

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

<p class="mt-4">Цей варіант витрачає кредити платформи. Агент записує безпосередньо у файли у вашому робочому просторі Think4Ever і після цього запускає наявні тести чи лінтер проєкту, якщо вони є. Він не відкриває pull request і не робить коміт за вас; робіть коміт і надсилайте зі вікна Version Control (GitHub, GitLab або Bitbucket). Потім натисніть <strong>Update the app</strong> у вікні <strong>Publish App</strong> (або попросіть агента вивести зміну онлайн), щоб виправлення потрапили на вашу робочу адресу.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Варіант 2: ваш власний агент програмування (MCP)</h3>

<p class="mt-4">Скопіюйте запит на виправлення в Claude Code, Cursor або Codex. Він містить висновки, докази, рекомендовані виправлення та виклики thinkMCP, які ваш інструмент може використати, щоб отримати повні результати та правила оцінювання. Ваш інструмент редагує вашу локальну копію коду за власною підпискою, тож кредити Think4Ever не витрачаються.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Важливо:</strong> рецензія завжди перевіряє копію коду у вашому робочому просторі Think4Ever. Якщо ви виправляєте локально, повторно імпортуйте код або запишіть його назад через API файлів, перш ніж знову запускати рецензію. Інакше наступний запуск оцінюватиме старий код.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Перевірте й підтримуйте зміцнення</h3>

<p class="mt-4">Окремого кроку перевірки немає: наступна рецензія і є перевіркою. Натискайте <strong>Run again</strong> після кожного раунду виправлень і перед кожним випуском. Це виявляє регресії, як-от секрет, що повернувся в код, або видалену перевірку авторизації. Попередні запуски залишаються в історії рецензій, щоб ви могли порівнювати оцінки з часом, а <strong>PDF</strong> експортує будь-який звіт, щоб поділитися з командою чи клієнтом.</p>

<p class="mt-4">Production Hardening читає код, але не збирає, не запускає й не тестує застосунок. Його доповнюють дві речі:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Агент-тестувальник (див. «Протестуйте застосунок») перевіряє робочий застосунок після публікації виправлень.</li>
<li>Тест на проникнення перед великим випуском, оскільки тест на проникнення атакує запущений застосунок, чого статична рецензія зробити не може.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">На що дивитися уважно в застосунку Emergent</h3>

<p class="mt-4">Деякі частини цього перенесення заслуговують на додаткову увагу під час читання звіту:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>База даних.</strong> Мережеве правило вашої MongoDB відкрите для <code>0.0.0.0/0</code>, тож захищають її ім'я користувача й пароль бази даних. Вважайте терміновим будь-який висновок про те, як обробляється рядок підключення чи облікові дані.</li>
<li><strong>Вхід.</strong> Сторінка входу Emergent не переїхала разом із вашим застосунком. Якщо ви попросили агента-розробника додати власну, висновки з безпеки покажуть, чи справді маршрути та дані нею захищені.</li>
<li><strong>Завантаження та фонова робота.</strong> Файли, збережені на диск сервера, тимчасові, а завдання за таймером не працюють (Крок 9). Висновки щодо надійності та даних у цих областях зазвичай означають додавання сервісу зберігання або перенесення роботи.</li>
</ul>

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
<span>Чи можна перенести мій застосунок Emergent на безкоштовному плані?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p><strong>Save to GitHub</strong> в Emergent входить до платних планів. На безкоштовному плані Emergent показує файли, але не передає їх, тож ви не можете забрати код через GitHub.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Чи перенесуться мої записи та завантажені файли?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ні. Emergent не дозволяє підключатися до своєї бази даних ззовні, тож записи та завантажені файли залишаються там. Нова база даних MongoDB починається порожньою, а застосунок сам налаштовує в ній усе потрібне.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Чому база даних приймає підключення з 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ваш застосунок працює на хості без фіксованих адрес, тож база даних має приймати підключення звідусіль. Захищають її ім'я користувача й пароль бази даних.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Чи зберігає Think4Ever мій рядок підключення?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ні. Він іде прямо туди, де працює ваш застосунок. Саме тому Think4Ever питає його знову, коли ви запускаєте застосунок після зупинки.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Мій вхід був від Emergent. Що тепер?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Сторінка входу Emergent належить Emergent і не переноситься. Попросіть агента-розробника в Think4Ever додати власний вхід.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Готові перенести свій застосунок?</strong> Почніть безкоштовно на <a href="/uk/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, оберіть <strong>Analyze existing code</strong> і перенесіть свій проєкт Emergent.</p>
</section>
