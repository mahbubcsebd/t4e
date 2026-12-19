---
title: "Як проєктувати в Think і кодувати в Codex"
date: '2026-10-15'
description: "Дізнайтеся, як підключити OpenAI Codex до Think4Ever через MCP і збудувати свій проєкт."
category: "Розробка"
readTime: "5 хв читання"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Огляд</h2>
<p>Ви проєктуєте застосунок у Think4Ever — від бізнес-наміру до затвердженого плану та екранів UI. Потім OpenAI Codex будує його на вашому комп'ютері, читаючи дизайн із Think4Ever через MCP. Think4Ever залишається джерелом істини для дизайну, а Codex пише й тестує код на вашій власній підписці OpenAI.</p>

<p class="mt-4">Цей посібник проходить реальний приклад — <strong>AppointFlow</strong>: систему бронювання записів, що з'єднує клієнтів із постачальниками послуг, з окремими панелями для клієнтів, постачальників і адміністраторів. Він охоплює:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Проєктування застосунку з наміру та затвердження плану</li>
<li>Вибір теми та генерацію екранів UI</li>
<li>Підключення Codex до Think4Ever</li>
<li>Передачу Codex завдання на збірку та перевірку того, що він збудував</li>
</ul>

<p class="mt-4">Той самий підхід працює з Claude Code. Див. <a href="/uk/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Як проєктувати в Think і кодувати в Claude</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Перш ніж почати</h2>
<p>Вам потрібні:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Обліковий запис Think4Ever</li>
<li>Встановлений Codex із виконаним входом у ваш обліковий запис OpenAI</li>
<li>Node.js, щоб Codex міг запустити міст npx, що з'єднує його з Think4Ever</li>
<li>Порожня папка на вашому комп'ютері для застосунку</li>
</ul>

<p class="mt-4">Не показуйте токени доступу на знімках екрана й не додавайте їх до системи контролю версій.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Крок 1: спроєктуйте застосунок у Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Оберіть Design from intent.</strong> Створіть проєкт і виберіть <strong>Design from intent &rarr; Design a system</strong>. Цей шлях перетворює бізнес-результат на дизайн системи, придатний до рецензування, ще до написання будь-якого коду.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="Оберіть Design from intent у Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Опишіть бізнес-мету.</strong> Скажіть, чого має досягати застосунок: користувачі, основні процеси, бізнес-обмеження, бажаний технологічний стек, інтеграції та що вважатиметься успіхом. Додайте специфікації чи макети, якщо вони важливі. Потім натисніть <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="Опишіть бізнес-мету" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Розв'яжіть перші рішення.</strong> Think4Ever позначає конфлікти та відкриті вибори у вашому описі, як-от невідповідність стека, ORM, модель оплати та канали сповіщень. Оберіть задуманий варіант для кожного, щоб дизайн не спирався на приховані припущення, а потім натисніть <strong>Submit</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="Розв'язання перших рішень" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Пройдіть раунди Requirements Analysis.</strong> Кожен раунд ставить конкретніші запитання, наприклад як генеруються слоти бронювання, як працюють депозити або чи можуть клієнти бронювати як гості. Оберіть відповідний варіант, додайте власну відповідь через <strong>Add new item</strong> або позначте <strong>Let AI decide</strong> лише тоді, коли вибір справді неважливий. Натискайте <strong>Submit Answers</strong> після кожного раунду.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="Requirements Analysis, раунд 1" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="Requirements Analysis, раунд 2" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>Затвердьте план.</strong> Перегляньте зібрані цілі, ролі, правила, процеси та технічні рішення. Виправте все неповне чи суперечливе, потім натисніть <strong>Approve &amp; Build</strong>. Це передача від визначення продукту до згенерованого дизайну.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="Затвердьте план" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Оберіть тему.</strong> Виберіть візуальну тему, що пасує продукту. Натисніть <strong>Full Demo</strong>, щоб розглянути тему, а потім <strong>Select Theme</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="Оберіть тему" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>Згенеруйте UI.</strong> Запустіть створення UI та дочекайтеся завершення. Екрани з'являються в міру готовності. AppointFlow отримав 21 екран, що охоплюють процеси клієнта, постачальника й адміністратора.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="Генерація екранів UI" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>Перегляньте екрани.</strong> Відкрийте <strong>UI Designs</strong> і перевірте галерею та інтерактивний макет <strong>Preview Designs</strong> у всіх основних процесах. Виправте відсутні екрани чи продуктові рішення в Think4Ever, перш ніж почати кодувати.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="Перегляд екранів UI" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Крок 2: підключіть Codex до Think4Ever</h2>

<p>Ви підключаєтеся один раз. Після цього кожна сесія Codex на вашому комп'ютері може читати ваші дизайни Think4Ever.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>У проєкті Think4Ever відкрийте <strong>MCP &amp; Tools &rarr; Codex</strong>.</li>
<li>Натисніть <strong>Create token</strong> і одразу скопіюйте його. Він показується лише один раз. Керувати токенами чи відкликати їх можна пізніше в <strong>API &rarr; Access Tokens</strong>.</li>
<li>Скопіюйте згенерований блок конфігурації у файл конфігурації Codex <code>~/.codex/config.toml</code>. Codex звертається до HTTP-сервера Think4Ever через міст mcp-remote. Блок виглядає так, з вашою власною адресою сервера й токеном:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>[mcp_servers.think4ever]
command = "npx"
args = [
  "-y", "mcp-remote",
  "https://YOUR_THINK_CELL/mcp",
  "--header", "Authorization: Bearer tf_YOUR_TOKEN"
]</code></pre>
</div>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li>Збережіть файл і перезапустіть Codex. Інструменти Think4Ever завантажаться в новій сесії.</li>
<li>Перевірте підключення: попросіть Codex перелічити його інструменти Think4Ever або назвати ваш активний проєкт.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="Панель MCP and Tools — Codex у Think4Ever" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ніколи не додавайте токен до свого репозиторію.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Крок 3: передайте Codex завдання на збірку</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Оберіть Build with Codex.</strong> У UI Designs натисніть <strong>Build UI</strong>. У розділі <strong>How do you want to build it?</strong> виберіть <strong>Codex</strong>. Codex будує на вашому комп'ютері з вашою підпискою OpenAI, тож кредити Think4Ever не витрачаються.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="Оберіть Build with Codex у UI Designs" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Скопіюйте завдання.</strong> Панель Codex нагадує про одноразове підключення (з посиланням <strong>Open the connection guide</strong>) і показує завдання на збірку для вашого проєкту. Натисніть <strong>Copy the brief</strong>. Завдання називає ваш проєкт і концепцію та велить Codex завантажити активну концепцію, технічні вимоги, кожен блок концепції та кожен дизайн UI перед написанням коду. Копіюйте його знову щоразу, коли перемикаєте проєкти або перебудовуєте концепцію.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Скопіюйте завдання на збірку з панелі Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Відкрийте порожню папку проєкту.</strong> У Codex створіть або виберіть порожню папку й відкрийте її як корінь проєкту. Codex записує туди застосунок та інструкції проєкту.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Відкрийте порожню папку проєкту в Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Вставте завдання й надішліть його.</strong> Почніть нове завдання, вставте все завдання на збірку та надішліть. Дайте Codex завантажити дизайн із Think4Ever, перш ніж він створить будь-які файли. Завдання також велить Codex питати, а не вгадувати, коли специфікація неясна, і перевіряти свій код за контрольним списком зміцнення Think4Ever, перш ніж вважати збірку завершеною.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="Вставте завдання й надішліть його в Codex" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Крок 4: збудуйте й перевірте застосунок</h2>

<p>Codex створює каркас застосунку, встановлює залежності, запускає свої перевірки та порівнює результат із дизайном Think4Ever. Схвалюйте кожну команду лише тоді, коли вона підходить вашому проєкту й середовищу.</p>

<p class="mt-4">Коли він закінчить, перевірте, що:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Технологічний стек відповідає технічним вимогам Think4Ever</li>
<li>Кожен важливий екран у Think4Ever має маршрут або стан застосунку</li>
<li>Ролі, дозволи, валідація, стани помилок і бізнес-правила забезпечено в коді</li>
<li>Макет, форми, навігація та адаптивна поведінка відповідають дизайнам UI</li>
<li>Тести та продакшен-збірка проходять, а застосунок запускається з чистого checkout</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">Корисні наступні запити</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>«Порівняй поточний застосунок із кожним дизайном UI Think і перелічи решту відмінностей, перш ніж змінювати код».</em></li>
<li><em>«Запусти тести та продакшен-збірку, виправ збої, а потім підсумуй команди та результати».</em></li>
<li><em>«Перезавантаж визначення ролей Think і перевір кожен маршрут на відсутність забезпечення дозволів».</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Усунення несправностей</h2>

<p class="mt-4"><strong>Codex не бачить інструментів Think4Ever.</strong> Перезапустіть Codex після зміни <code>config.toml</code>. Якщо міст не запускається, перевірте, що Node.js і npx встановлено.</p>

<p class="mt-4"><strong>Помилки автентифікації.</strong> Створіть новий токен у Think4Ever, замініть старий у <code>config.toml</code> і перезапустіть Codex. Відкличте будь-який токен, що був розкритий.</p>

<p class="mt-4"><strong>Codex відкриває не той дизайн.</strong> Скопіюйте свіже завдання на збірку та перевірте ідентифікатори проєкту й концепції в ньому.</p>

<p class="mt-4"><strong>Застосунок відходить від дизайну.</strong> Попросіть Codex перезавантажити відповідні екрани та бізнес-правила Think4Ever, перш ніж він редагуватиме код далі.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Посилання</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/uk/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Як проєктувати в Think і кодувати в Claude</a> — той самий процес із Claude Code</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Документація OpenAI Codex щодо MCP</a></li>
</ul>
</section>

</div>
