---
title: "Як проєктувати в Think і кодувати в Claude"
date: '2026-10-07'
description: "Дізнайтеся, як підключити Claude Code до Think4Ever і збудувати свій проєкт."
author: 'Sunil'
category: "Розробка"
readTime: "5 хв читання"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Огляд</h2>
<p>Think4Ever зберігає дизайн вашого проєкту: концепції, вимоги, процеси, екрани UI та завдання. Claude Code пише код. MCP-сервер Think з'єднує їх, тож Claude Code читає ваш дизайн Think і будує відповідно до нього.</p>

<p class="mt-4">Цей посібник показує, як:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Підключити проєкт Claude Code до Think4Ever приблизно за дві хвилини</li>
<li>Обрати, як і де буде збудовано код</li>
<li>Збудувати, протестувати й запустити застосунок на публічній URL-адресі Think4Ever</li>
<li>Тримати Think4Ever і ваш код синхронізованими</li>
</ul>

<p class="mt-4">Ті самі кроки працюють з будь-яким агентом програмування, що підтримує MCP, наприклад Cursor чи OpenAI Codex.</p>

<p class="mt-4"><strong>Для кого це.</strong> Якщо ви працюєте самі над невеликим проєктом, вам може вистачити самого Claude Code. Використовуйте Think4Ever разом із Claude Code, коли над проєктом працює кілька розробників або коли вам потрібно бачити й контролювати бізнес-процеси за ним. Think4Ever зберігає спільний «мозок» проєкту, тож учасники команди можуть працювати паралельно зі своїх сесій Claude Code.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Як з'єднуються частини" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Як з'єднуються частини</figcaption>
</figure>

<p>Claude Code читає дизайн із вашого проєкту Think4Ever і записує код у робочий простір Think4Ever, де працює застосунок.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Перш ніж почати</h2>
<p>Вам потрібні:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Обліковий запис Think4Ever і проєкт із готовою концепцією (вимоги, процеси та, в ідеалі, екрани UI)</li>
<li>Встановлений Claude Code на Windows або macOS</li>
<li>Порожня папка на вашому комп'ютері для цього проєкту</li>
<li>За бажанням: Git або інша система контролю версій, якщо ви хочете мати код у власному репозиторії</li>
</ul>

<p class="mt-4"><strong>Порада:</strong> спроєктуйте екрани UI у Think4Ever, перш ніж почати кодувати. У демонстраційному застосунку цей крок пропустили, тому Claude Code сам спроєктував екрани. Коли екрани заплановано в Think4Ever заздалегідь, застосунок будується екран за екраном за ними, і результат виглядає набагато краще.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Крок 1: підключіть Claude Code до Think4Ever</h2>
<p>Ви підключаєтеся один раз на проєкт. Це займає близько двох хвилин.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Створіть на комп'ютері папку для проєкту, відкрийте термінал, перейдіть у неї командою <code>cd</code> і запустіть Claude Code.</li>
<li>У Think4Ever відкрийте свій проєкт і оберіть <strong>MCP & Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="Меню MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Натисніть <strong>Create token</strong> і одразу скопіюйте токен. Він показується лише один раз. Керувати токенами чи відкликати їх можна пізніше в <strong>API → Access Tokens</strong>.</li>
<li>Скопіюйте команду <strong>Add the server</strong> з тієї самої сторінки. Вона виглядає так:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="Сторінка MCP Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>Вставте команду в термінал або в Claude Code і дозвольте йому її виконати. Claude Code підтвердить, що MCP-сервер Think4Ever додано й підключено.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Налаштування Claude Code в терміналі" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Перезапустіть Claude Code в тій самій папці. Інструменти нового MCP-сервера завантажуються лише в новій сесії. Також можна виконати <code>/mcp</code>, щоб переконатися, що їх завантажено.</li>
<li>Перевірте підключення. Запитайте Claude Code щось на кшталт <em>«Ти бачиш мій проєкт Think4Ever?»</em> Він має назвати ваш проєкт.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Перевірка підключення в Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Щоб поділитися налаштуванням із командою, та сама сторінка пропонує також <code>--scope user</code> (доступно в кожному проєкті) і файл <code>.mcp.json</code>, який можна закомітити в репозиторій. Ніколи не вносьте токен у файл, який ви комітите. Нехай спільний файл читає токен зі змінної середовища, а кожна людина створює свій власний токен.</p>

<p class="mt-4">Після підключення Claude Code може використовувати інструменти Think MCP, щоб читати й змінювати ваш проєкт:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Область</th><th class="px-6 py-3 border border-gray-200">Що може робити агент</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Проєкти</td><td class="px-6 py-4 border border-gray-200">Переглядати список, отримувати, створювати й оновлювати проєкти</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Концепція</td><td class="px-6 py-4 border border-gray-200">Отримувати активну концепцію, переглядати варіанти технологій</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Завдання</td><td class="px-6 py-4 border border-gray-200">Переглядати список завдань, отримувати завдання</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Файли</td><td class="px-6 py-4 border border-gray-200">Отримувати дерево файлів, шукати файли, шукати всередині файлів, знаходити й замінювати, видаляти файли</td></tr>
</tbody>
</table>
</div>

<p>Щоб побачити всі інструменти, відкрийте <strong>MCP & Tools → Tools & Test</strong> у вашому проєкті Think4Ever і натисніть <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="Список інструментів MCP" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Крок 2: оберіть спосіб збірки</h2>
<p>Запитайте Claude Code, як можна розробляти цей проєкт, наприклад: <em>«Які в нас є варіанти розробки?»</em> Не потрібно казати «локально» чи «в хмарі». MCP-сервер Think уже розповідає Claude Code про варіанти, і він перелічує їх вам.</p>

<p class="mt-4">У кожному сценарії ви проєктуєте в Think4Ever. Змінюється лише те, хто будує код і де він працює.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Сценарій</th>
<th class="px-6 py-3 border border-gray-200">Хто будує</th>
<th class="px-6 py-3 border border-gray-200">Де працює</th>
<th class="px-6 py-3 border border-gray-200">Використання ШІ</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Проєктуємо в Think4Ever, будуємо в Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Агенти Think4Ever (Developer, Database, Security, Test Cases та інші) пишуть код за вашим дизайном</td>
<td class="px-6 py-4 border border-gray-200">Хмара Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">ШІ-кредити Think4Ever</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Проєктуємо в Think4Ever, будуємо локально з Claude Code</td>
<td class="px-6 py-4 border border-gray-200">Claude Code читає дизайн через MCP і будує застосунок у вашій локальній папці</td>
<td class="px-6 py-4 border border-gray-200">Ваша машина. Ви самі запускаєте сервер застосунку, базу даних і сервіси локально (наприклад, Node і MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Ваш план Claude Code</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Проєктуємо в Think4Ever, будуємо в хмарі Think4Ever через Claude Code (рекомендовано)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code читає дизайн і записує код прямо у ваш робочий простір Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Хмарні інструменти Think4Ever: сервер застосунку, база даних, сервіси та публічна URL-адреса</td>
<td class="px-6 py-4 border border-gray-200">Ваш план Claude Code</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code може використовувати власні назви для них. У демонстрації він назвав їх «Develop inside Think4Ever» (сценарій 1), «Develop locally with me» (сценарій 2) і «Hybrid» (сценарій 3).</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Варіанти розробки в Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Рекомендовано: сценарій 3.</strong> Claude Code виконує кодування на вашому плані, а Think4Ever зберігає дизайн, розміщений застосунок і його базу даних в одному місці, спільному для вашої команди.</p>

<p class="mt-4">Для сценарію 3 Claude Code далі запитає, <strong>як саме код має збудуватися всередині Think4Ever</strong>. Оберіть <strong>I write it into Think4Ever</strong>. Тоді Claude Code записує кожен файл прямо у ваш робочий простір Think4Ever. Інші варіанти передають кодування агентам Think4Ever — це сценарій 1, і він витрачає ШІ-кредити Think4Ever.</p>

<p class="mt-4">Якщо Claude Code все одно починає писати файли локально, скажіть йому <em>«не локально»</em>. Він запитає, чи видалити локальний каркас, і переключиться на запис у Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Вибір способу збірки коду" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Крок 3: збудуйте, протестуйте й запустіть застосунок</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Почніть розробку.</strong> Скажіть Claude Code починати збірку. Він записує файли у ваш проєкт Think4Ever, а ви можете спостерігати, як вони з'являються в провіднику файлів проєкту в міру запису.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Спостереження за появою файлів у Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Запустіть сервіс.</strong> Скажіть Claude Code запустити сервіс. Think4Ever розміщує застосунок і дає вам публічну URL-адресу, яку може відкрити будь-хто. Поділіться цією адресою з Claude Code.</li>
<li><strong>Дайте Claude Code протестувати.</strong> Claude Code відкриває публічну URL-адресу в браузері, перевіряє сторінки й виправляє знайдені помилки. Усе налагодження відбувається в Claude Code.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code тестує застосунок" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Додайте демонстраційні дані.</strong> Новий застосунок порожній. Попросіть Claude Code <em>«також додати демонстраційні дані»</em>. У демонстрації він додав скрипт початкових даних із демонстраційними виконавцями й треками з обкладинками.</li>
<li><strong>Нехай Think4Ever теж виправляє проблеми.</strong> Агент Think4Ever може помітити проблеми в коді, який надіслав Claude Code. Надішліть їх на виправлення з Think4Ever. Тут над одним проєктом працюють два агенти.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever і Claude Code працюють разом" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Перегляньте й ітеруйте.</strong> Відкрийте публічну URL-адресу, перевірте застосунок і просіть Claude Code про будь-які зміни дизайну чи функцій.</li>
</ol>

<p class="mt-4"><strong>Керуйте тим, наскільки глибоко думає Claude Code.</strong> У Claude Code можна встановити рівень зусиль (наприклад, high, medium або max). Вищі зусилля означають довші міркування на кожному кроці та більші витрати токенів.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Поради та усунення несправностей</h2>

<p class="mt-4"><strong>Claude Code будує локально, хоча я сказав будувати в Think4Ever.</strong> Claude Code не завжди виконує інструкції. Він може спершу збудувати й протестувати на вашій машині, а потім надіслати в Think4Ever. Якщо ви цього не хочете, скажіть чітко на початку: <em>«Нічого не запускай локально. Будуй і запускай лише всередині Think4Ever».</em> Нагадайте йому, якщо він відхиляється.</p>

<p class="mt-4"><strong>Два агенти перезаписують код один одного.</strong> Не дозволяйте Claude Code та агентові Think4Ever змінювати ті самі файли одночасно. Дочекайтеся завершення одного або зупиніть одного, перш ніж почне інший.</p>

<p class="mt-4"><strong>Застосунок у Think4Ever не показує мої останні зміни.</strong> Claude Code може ще розгортати, або він збудував локально й ще не надіслав. Дочекайтеся завершення розгортання, а потім запустіть застосунок у Think4Ever знову.</p>

<p class="mt-4"><strong>Посилання вказують на локальну базу даних після перенесення коду.</strong> Код, спершу написаний для вашої машини (посилання на базу даних, рядки підключення), потрібно оновити, перш ніж він запрацює в Think4Ever. Попросіть Claude Code виправити їх для середовища Think4Ever.</p>

<p class="mt-4"><strong>Концепція Think4Ever застаріла після кодування.</strong> Попросіть Think4Ever розпочати нове сканування коду. Він оновить структуру проєкту та концепції, щоб вони збігалися.</p>

<p class="mt-4"><strong>Контроль версій.</strong> У вас є два варіанти: зберігати код локально й підключити Git або SVN зі своєї машини або використовувати контроль версій Think4Ever. Оберіть той, що підходить вашій команді.</p>

<p class="mt-4"><strong>Робота в команді.</strong> Надайте колегам доступ до проєкту Think4Ever. Кожен підключає власну сесію Claude Code (Крок 1) і працює паралельно, не ламаючи роботу інших.</p>

<p class="mt-4"><strong>Інші агенти програмування.</strong> Cursor, OpenAI Codex та інші агенти з підтримкою MCP підключаються так само й отримують ті самі інструменти Think MCP.</p>
</section>

</div>
