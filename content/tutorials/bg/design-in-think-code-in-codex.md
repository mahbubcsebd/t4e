---
title: 'Как да проектирате в Think и кодирате в Codex'
date: '2026-10-15'
description: 'Научете как да свържете OpenAI Codex към Think4Ever чрез MCP, да предадете одобрения жив план и да изградите проекта си локално.'
category: 'Разработка'
readTime: '5 мин четене'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Общ преглед</h2>
<p>Проектирате приложението в Think4Ever — от бизнес цел до одобрен план и UI екрани. След това OpenAI Codex го изгражда на Вашия компютър, четейки дизайна от Think4Ever през MCP. Think4Ever остава източникът на истина за дизайна, докато Codex пише и тества кода по Вашия собствен абонамент за OpenAI.</p>

<p class="mt-4">Това ръководство проследява реален пример — <strong>AppointFlow</strong>: система за запазване на часове, свързваща клиенти с доставчици на услуги, с отделни табла за клиенти, доставчици и администратори. То обхваща:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Проектиране на приложението от цел и одобряване на плана</li>
<li>Избор на тема и генериране на UI екраните</li>
<li>Свързване на Codex към Think4Ever</li>
<li>Предаване на задание за изграждане към Codex и проверка на резултата</li>
</ul>

<p class="mt-4">Същият подход работи и с Claude Code. Вижте <a href="/bg/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Как да проектирате в Think и кодирате в Claude</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Преди да започнете</h2>
<p>Ще са Ви нужни:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Акаунт в Think4Ever</li>
<li>Инсталиран Codex с вход във Вашия OpenAI акаунт</li>
<li>Node.js, за да може Codex да стартира npx моста за връзка с Think4Ever</li>
<li>Празна папка на компютъра Ви за приложението</li>
</ul>

<p class="mt-4">Пазете токените за достъп извън екранни снимки и извън контрола на версиите.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Стъпка 1: Проектирайте приложението в Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Изберете Design from intent.</strong> Създайте проект и изберете <strong>Design from intent &rarr; Design a system</strong>. Този път превръща бизнес резултат в проверим системен дизайн преди писането на код.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="Избор на Design from intent в Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Опишете бизнес целта.</strong> Посочете какво трябва да постига приложението: потребителите, основните работни процеси, бизнес ограниченията, предпочитания стек, интеграциите и как изглежда успехът. Прикачете спецификации или макети, ако са важни. После кликнете <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="Описание на бизнес целта" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Разрешете първите решения.</strong> Think4Ever отбелязва конфликти и отворени избори в описанието Ви — например несъответствие в стека, ORM, платежен модел и канали за известия. Изберете желаната опция за всяко, за да не стъпва дизайнът на скрити допускания, след което кликнете <strong>Submit</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="Разрешаване на първите решения" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Преминете през кръговете на Requirements Analysis.</strong> Всеки кръг задава по-конкретни въпроси — например как се генерират слотовете за часове, как работят депозитите или дали гости могат да резервират. Изберете подходящия отговор, добавете свой с <strong>Add new item</strong> или отметнете <strong>Let AI decide</strong> само когато изборът наистина няма значение. Кликнете <strong>Submit Answers</strong> след всеки кръг.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="Кръг 1 на Requirements Analysis" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="Кръг 2 на Requirements Analysis" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>Одобрете плана.</strong> Прегледайте събраните цели, роли, правила, работни процеси и технически решения. Поправете всичко непълно или противоречиво, след което кликнете <strong>Approve &amp; Build</strong>. Това е преходът от продуктова дефиниция към генериран дизайн.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="Одобряване на плана" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Изберете тема.</strong> Посочете визуалната тема, подходяща за продукта. Кликнете <strong>Full Demo</strong> за разглеждане на тема, после <strong>Select Theme</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="Избор на тема" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>Генерирайте UI.</strong> Стартирайте изграждането на интерфейса и изчакайте завършването. Екраните се появяват, щом са готови. AppointFlow получи 21 екрана за клиентски, доставчически и административни потоци.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="Генериране на UI екраните" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>Прегледайте екраните.</strong> Отворете <strong>UI Designs</strong> и проверете галерията и интерактивния макет <strong>Preview Designs</strong> за всички основни потоци. Поправете липсващи екрани или продуктови решения в Think4Ever, преди да започнете кодирането.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="Преглед на UI екраните" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Стъпка 2: Свържете Codex към Think4Ever</h2>

<p>Свързвате се веднъж. След това всяка сесия на Codex на Вашия компютър може да чете дизайните Ви от Think4Ever.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Във Вашия Think4Ever проект отворете <strong>MCP &amp; Tools &rarr; Codex</strong>.</li>
<li>Кликнете <strong>Create token</strong> и го копирайте веднага. Показва се само веднъж. По-късно можете да управлявате или отменяте токени под <strong>API &rarr; Access Tokens</strong>.</li>
<li>Копирайте генерирания конфигурационен блок във Вашия конфигурационен файл на Codex <code>~/.codex/config.toml</code>. Codex достига HTTP сървъра на Think4Ever през моста mcp-remote. Блокът изглежда така, с Вашия адрес на сървър и токен:</li>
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
<li>Запазете файла и рестартирайте Codex. Инструментите на Think4Ever се зареждат в новата сесия.</li>
<li>Проверете връзката: помолете Codex да изброи инструментите си Think4Ever или да назове активния Ви проект.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="Панел MCP and Tools — Codex в Think4Ever" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Никога не комитвайте токена в хранилището си.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Стъпка 3: Предайте заданието на Codex</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Изберете Build with Codex.</strong> В UI Designs кликнете <strong>Build UI</strong>. В <strong>How do you want to build it?</strong> изберете <strong>Codex</strong>. Codex изгражда на Вашия компютър по абонамента Ви за OpenAI, без да се ползват кредити на Think4Ever.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="Избор на Build with Codex в UI Designs" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Копирайте заданието.</strong> Панелът Codex обобщава еднократната връзка (с препратка към <strong>Open the connection guide</strong>) и показва конкретно задание за проекта. Кликнете <strong>Copy the brief</strong>. То назовава проекта и концепцията Ви и инструктира Codex да зареди активната концепция, техническите изисквания, всеки блок и всеки UI дизайн, преди да пише код. Копирайте го отново при смяна на проект или преизграждане на концепцията.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Копиране на заданието от панела Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Отворете празна папка на проект.</strong> В Codex създайте или изберете празна папка и я отворете като корен на проекта. Codex ще запише приложението и инструкциите му там.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Отваряне на празна папка на проект в Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Поставете заданието и го изпратете.</strong> Започнете нова задача, поставете цялото задание и го изпратете. Оставете Codex да зареди дизайна от Think4Ever преди да създаде файлове. Заданието също така казва на Codex да пита вместо да гадае при неяснота и да провери кода спрямо контролния списък за укрепване (hardening) на Think4Ever, преди да обяви работата за готова.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="Поставяне и изпращане на заданието към Codex" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Стъпка 4: Изградете и проверете приложението</h2>

<p>Codex създава структурата на приложението, инсталира зависимостите, пуска проверките и сравнява резултата с дизайна в Think4Ever. Одобрявайте всяка команда само когато подхожда на проекта и средата Ви.</p>

<p class="mt-4">Когато приключи, проверете дали:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Технологичният стек отговаря на техническите изисквания в Think4Ever</li>
<li>Всеки важен екран в Think4Ever има маршрут или състояние в приложението</li>
<li>Ролите, разрешенията, валидациите, грешките и бизнес правилата се спазват в кода</li>
<li>Оформлението, формулярите, навигацията и адаптивността съответстват на UI дизайните</li>
<li>Тестовете и продукционният билд минават и приложението стартира на чисто</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">Полезни последващи подкани</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>„Compare the current app with every Think UI design and list the remaining differences before changing code.“</em></li>
<li><em>„Run the tests and production build, fix failures, then summarize the commands and results.“</em></li>
<li><em>„Reload the Think role definitions and check every route for missing permission enforcement.“</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Отстраняване на проблеми</h2>

<p class="mt-4"><strong>Codex не вижда инструментите на Think4Ever.</strong> Рестартирайте Codex след промяна на <code>config.toml</code>. Ако мостът не стартира, проверете дали Node.js и npx са инсталирани.</p>

<p class="mt-4"><strong>Грешки при удостоверяване.</strong> Създайте нов токен в Think4Ever, заменете стария в <code>config.toml</code> и рестартирайте Codex. Отменете всеки изтекъл токен.</p>

<p class="mt-4"><strong>Codex отваря грешен дизайн.</strong> Копирайте ново задание и проверете ID-тата на проекта и концепцията.</p>

<p class="mt-4"><strong>Приложението се отклонява от дизайна.</strong> Поискайте от Codex да презареди съответните екрани и бизнес правила от Think4Ever преди нови редакции.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Препратки</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/bg/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Как да проектирате в Think и кодирате в Claude</a> — същият процес с Claude Code</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Документация за OpenAI Codex MCP</a></li>
</ul>
</section>

</div>