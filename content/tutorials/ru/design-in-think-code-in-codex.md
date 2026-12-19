---
title: 'Как проектировать в Think и писать код в Codex'
date: '2026-10-15'
description: 'Узнайте, как подключить OpenAI Codex к Think4Ever по MCP и построить свой проект.'
category: 'Разработка'
readTime: '5 мин чтения'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Обзор</h2>
<p>Вы проектируете приложение в Think4Ever: от бизнес-намерения до утверждённого плана и экранов интерфейса. Затем OpenAI Codex создаёт его на вашем компьютере, читая дизайн из Think4Ever по MCP. Think4Ever остаётся источником истины для дизайна, пока Codex пишет и тестирует код по вашей собственной подписке OpenAI.</p>

<p class="mt-4">Это руководство построено на реальном примере — <strong>AppointFlow</strong>: системе записи на приём, которая связывает клиентов с поставщиками услуг, с отдельными панелями для клиентов, поставщиков и администраторов. В руководстве рассматриваются:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Проектирование приложения от намерения и утверждение плана</li>
<li>Выбор темы и создание экранов интерфейса</li>
<li>Подключение Codex к Think4Ever</li>
<li>Передача Codex задания на сборку и проверка результата</li>
</ul>

<p class="mt-4">Тот же подход работает и с Claude Code. См. <a href="/ru/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Как проектировать в Think и писать код в Claude</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Прежде чем начать</h2>
<p>Вам понадобятся:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Аккаунт Think4Ever</li>
<li>Установленный Codex с входом через аккаунт OpenAI</li>
<li>Node.js, чтобы Codex мог запустить мост npx, соединяющий его с Think4Ever</li>
<li>Пустая папка на компьютере для приложения</li>
</ul>

<p class="mt-4">Не показывайте токены доступа на скриншотах и не храните их в системе контроля версий.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Шаг 1. Спроектируйте приложение в Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Выберите Design from intent.</strong> Создайте проект и выберите <strong>Design from intent &rarr; Design a system</strong>. Этот путь превращает бизнес-результат в проверяемый системный дизайн ещё до написания кода.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="Выбор Design from intent в Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Опишите бизнес-цель.</strong> Расскажите, чего должно достичь приложение: пользователи, основные рабочие процессы, бизнес-ограничения, предпочитаемый технологический стек, интеграции и что считать успехом. При необходимости приложите спецификации или макеты. Затем нажмите <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="Описание бизнес-цели" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Разберите первые решения.</strong> Think4Ever отмечает конфликты и открытые вопросы в вашем описании, например несоответствие стека, ORM, модель оплаты и каналы уведомлений. Выберите нужный вариант для каждого, чтобы дизайн не опирался на скрытые допущения, и нажмите <strong>Submit</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="Разбор первых решений" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Пройдите раунды Requirements Analysis.</strong> Каждый раунд задаёт более конкретные вопросы, например как формируются слоты записи, как работают депозиты или могут ли клиенты записываться как гости. Выберите подходящий вариант, добавьте собственный ответ через <strong>Add new item</strong> или отметьте <strong>Let AI decide</strong>, только если выбор действительно не важен. После каждого раунда нажимайте <strong>Submit Answers</strong>.</li>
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
<li><strong>Утвердите план.</strong> Просмотрите собранные цели, роли, правила, рабочие процессы и технические решения. Исправьте всё неполное или противоречивое, затем нажмите <strong>Approve &amp; Build</strong>. Это передача от определения продукта к созданию дизайна.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="Утверждение плана" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Выберите тему.</strong> Подберите визуальную тему, подходящую продукту. Нажмите <strong>Full Demo</strong>, чтобы изучить тему, затем <strong>Select Theme</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="Выбор темы" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>Создайте интерфейс.</strong> Запустите создание интерфейса и дождитесь завершения. Экраны появляются по мере готовности. Для AppointFlow получилось 21 экран, охватывающий сценарии клиента, поставщика и администратора.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="Создание экранов интерфейса" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>Просмотрите экраны.</strong> Откройте <strong>UI Designs</strong> и проверьте галерею и интерактивный макет <strong>Preview Designs</strong> по всем основным сценариям. Исправьте недостающие экраны или продуктовые решения в Think4Ever, прежде чем начинать писать код.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="Просмотр экранов интерфейса" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Шаг 2. Подключите Codex к Think4Ever</h2>

<p>Подключение выполняется один раз. После этого каждая сессия Codex на вашем компьютере сможет читать ваши дизайны из Think4Ever.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>В проекте Think4Ever откройте <strong>MCP &amp; Tools &rarr; Codex</strong>.</li>
<li>Нажмите <strong>Create token</strong> и сразу скопируйте токен. Он показывается только один раз. Управлять токенами или отзывать их можно позже в разделе <strong>API &rarr; Access Tokens</strong>.</li>
<li>Скопируйте сгенерированный блок конфигурации в файл конфигурации Codex <code>~/.codex/config.toml</code>. Codex обращается к HTTP-серверу Think4Ever через мост mcp-remote. Блок выглядит так, с вашим адресом сервера и токеном:</li>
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
<li>Сохраните файл и перезапустите Codex. Инструменты think4ever загрузятся в новой сессии.</li>
<li>Проверьте подключение: попросите Codex перечислить инструменты think4ever или назвать ваш активный проект.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="Панель MCP and Tools — Codex в Think4Ever" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Никогда не коммитьте токен в репозиторий.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Шаг 3. Дайте Codex задание на сборку</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Выберите Build with Codex.</strong> В UI Designs нажмите <strong>Build UI</strong>. В окне <strong>How do you want to build it?</strong> выберите <strong>Codex</strong>. Codex выполняет сборку на вашем компьютере по вашей подписке OpenAI, поэтому кредиты Think4Ever не расходуются.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="Выбор Build with Codex в UI Designs" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Скопируйте задание.</strong> Панель Codex напоминает об одноразовом подключении (со ссылкой <strong>Open the connection guide</strong>) и показывает задание на сборку для вашего проекта. Нажмите <strong>Copy the brief</strong>. В задании указаны ваш проект и концепция, а Codex получает указание загрузить активную концепцию, технические требования, каждый блок концепции и каждый дизайн интерфейса, прежде чем писать код. Копируйте его заново при каждой смене проекта или пересборке концепции.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Копирование задания на сборку из панели Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Откройте пустую папку проекта.</strong> В Codex создайте или выберите пустую папку и откройте её как корень проекта. Codex запишет туда приложение и инструкции проекта.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Открытие пустой папки проекта в Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Вставьте задание и отправьте его.</strong> Начните новую задачу, вставьте задание целиком и отправьте. Дайте Codex загрузить дизайн из Think4Ever, прежде чем он создаст какие-либо файлы. В задании также сказано, что Codex должен спрашивать, а не гадать, если спецификация неясна, и сверять свой код с чек-листом укрепления Think4Ever, прежде чем объявлять сборку завершённой.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="Вставка задания и отправка в Codex" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Шаг 4. Соберите и проверьте приложение</h2>

<p>Codex создаёт каркас приложения, устанавливает зависимости, запускает свои проверки и сравнивает результат с дизайном Think4Ever. Подтверждайте каждую команду, только если она подходит вашему проекту и среде.</p>

<p class="mt-4">Когда всё готово, убедитесь, что:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Технологический стек соответствует техническим требованиям Think4Ever</li>
<li>У каждого важного экрана в Think4Ever есть маршрут или состояние приложения</li>
<li>Роли, права, валидация, состояния ошибок и бизнес-правила реализованы в коде</li>
<li>Макет, формы, навигация и адаптивное поведение соответствуют дизайну интерфейса</li>
<li>Тесты и сборка для продакшена проходят, а приложение запускается из чистой копии репозитория</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">Полезные последующие промпты</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>«Сравни текущее приложение с каждым дизайном интерфейса из Think и перечисли оставшиеся различия, прежде чем менять код».</em></li>
<li><em>«Запусти тесты и сборку для продакшена, исправь сбои, затем кратко опиши команды и результаты».</em></li>
<li><em>«Перезагрузи определения ролей из Think и проверь каждый маршрут на отсутствие проверки прав».</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Устранение неполадок</h2>

<p class="mt-4"><strong>Codex не видит инструменты think4ever.</strong> Перезапустите Codex после изменения <code>config.toml</code>. Если мост не запускается, убедитесь, что установлены Node.js и npx.</p>

<p class="mt-4"><strong>Ошибки аутентификации.</strong> Создайте в Think4Ever новый токен, замените им старый в <code>config.toml</code> и перезапустите Codex. Отзовите любой токен, который мог быть раскрыт.</p>

<p class="mt-4"><strong>Codex открывает не тот дизайн.</strong> Скопируйте свежее задание на сборку и проверьте идентификаторы проекта и концепции.</p>

<p class="mt-4"><strong>Приложение расходится с дизайном.</strong> Попросите Codex перезагрузить нужные экраны и бизнес-правила из Think4Ever, прежде чем он продолжит править код.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ссылки</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/ru/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Как проектировать в Think и писать код в Claude</a> — тот же процесс с Claude Code</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Документация OpenAI Codex по MCP</a></li>
</ul>
</section>

</div>
