---
title: 'Как проектировать в Think и писать код в Claude'
date: '2026-10-07'
description: 'Узнайте, как подключить Claude Code к Think4Ever и построить свой проект.'
author: 'Sunil'
category: 'Разработка'
readTime: '5 мин чтения'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Обзор</h2>
<p>Think4Ever хранит дизайн вашего проекта: концепции, требования, потоки, экраны интерфейса и задачи. Claude Code пишет код. Сервер Think MCP соединяет их, поэтому Claude Code читает ваш дизайн из Think и строит приложение по нему.</p>

<p class="mt-4">В этом руководстве вы узнаете, как:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Подключить проект Claude Code к Think4Ever примерно за две минуты</li>
<li>Выбрать, как и где будет создаваться код</li>
<li>Собрать, протестировать и запустить приложение по публичному URL Think4Ever</li>
<li>Поддерживать Think4Ever и код в синхронизации</li>
</ul>

<p class="mt-4">Те же шаги подходят для любого агента для кода с поддержкой MCP, например Cursor или OpenAI Codex.</p>

<p class="mt-4"><strong>Для кого это.</strong> Если вы работаете один над небольшим проектом, возможно, вам хватит одного Claude Code. Используйте Think4Ever вместе с Claude Code, когда над проектом работают несколько разработчиков или когда нужно видеть и контролировать стоящие за ним бизнес-потоки. Think4Ever хранит общий «мозг» проекта, поэтому участники команды могут работать параллельно из собственных сессий Claude Code.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Как связаны части" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Как связаны части</figcaption>
</figure>

<p>Claude Code читает дизайн из вашего проекта Think4Ever и записывает код в рабочее пространство Think4Ever, где запускается приложение.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Прежде чем начать</h2>
<p>Вам понадобятся:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Аккаунт Think4Ever и проект с готовой концепцией (требования, потоки и, в идеале, экраны интерфейса)</li>
<li>Claude Code, установленный на Windows или macOS</li>
<li>Пустая папка на компьютере для этого проекта</li>
<li>По желанию: Git или другая система контроля версий, если вы хотите хранить код в собственном репозитории</li>
</ul>

<p class="mt-4"><strong>Совет:</strong> спроектируйте экраны интерфейса в Think4Ever, прежде чем начинать писать код. В демонстрационном приложении этот шаг пропустили, поэтому Claude Code сам придумал экраны. Если экраны сначала запланированы в Think4Ever, приложение строится экран за экраном по ним, и результат выглядит гораздо лучше.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Шаг 1. Подключите Claude Code к Think4Ever</h2>
<p>Подключение выполняется один раз для каждого проекта. Это занимает около двух минут.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Создайте на компьютере папку для проекта, откройте терминал, перейдите в неё командой <code>cd</code> и запустите Claude Code.</li>
<li>В Think4Ever откройте проект и выберите <strong>MCP & Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="Меню MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Нажмите <strong>Create token</strong> и сразу скопируйте токен. Он показывается только один раз. Управлять токенами или отзывать их можно позже в разделе <strong>API → Access Tokens</strong>.</li>
<li>Скопируйте команду <strong>Add the server</strong> с этой же страницы. Она выглядит так:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="Страница MCP Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>Вставьте команду в терминал или в Claude Code, чтобы он выполнил её сам. Claude Code подтвердит, что MCP-сервер Think4Ever добавлен и подключён.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Настройка в терминале Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Перезапустите Claude Code в той же папке. Инструменты нового MCP-сервера загружаются только в новой сессии. Чтобы убедиться, что они загружены, можно выполнить <code>/mcp</code>.</li>
<li>Проверьте подключение. Спросите Claude Code что-нибудь вроде <em>«Ты видишь мой проект Think4Ever?»</em> Он должен назвать ваш проект.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Проверка подключения в Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Чтобы поделиться настройкой с командой, на этой же странице есть вариант <code>--scope user</code> (доступно в каждом проекте) и файл <code>.mcp.json</code>, который можно закоммитить в репозиторий. Никогда не помещайте токен в файл, который вы коммитите. Пусть общий файл читает токен из переменной окружения, а каждый участник создаёт свой собственный токен.</p>

<p class="mt-4">После подключения Claude Code может использовать инструменты Think MCP, чтобы читать и изменять ваш проект:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Область</th><th class="px-6 py-3 border border-gray-200">Что может агент</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Проекты</td><td class="px-6 py-4 border border-gray-200">Перечислять, получать, создавать и обновлять проекты</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Концепция</td><td class="px-6 py-4 border border-gray-200">Получать активную концепцию, перечислять варианты технологий</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Задачи</td><td class="px-6 py-4 border border-gray-200">Перечислять задачи, получать задачу</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Файлы</td><td class="px-6 py-4 border border-gray-200">Получать дерево файлов, искать файлы, искать внутри файлов, находить и заменять, удалять файлы</td></tr>
</tbody>
</table>
</div>

<p>Чтобы увидеть все инструменты, откройте в проекте Think4Ever <strong>MCP & Tools → Tools & Test</strong> и нажмите <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="Список инструментов MCP" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Шаг 2. Выберите способ сборки</h2>
<p>Спросите Claude Code, как можно разрабатывать этот проект, например: <em>«Какие у нас есть варианты разработки?»</em> Говорить «локально» или «в облаке» не нужно. Сервер Think MCP уже сообщает Claude Code о вариантах, и тот перечисляет их вам.</p>

<p class="mt-4">Во всех сценариях вы проектируете в Think4Ever. Меняется лишь то, кто создаёт код и где он выполняется.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Сценарий</th>
<th class="px-6 py-3 border border-gray-200">Кто создаёт</th>
<th class="px-6 py-3 border border-gray-200">Где выполняется</th>
<th class="px-6 py-3 border border-gray-200">Использование ИИ</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Проектирование в Think4Ever, сборка в Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Агенты Think4Ever (Developer, Database, Security, Test Cases и другие) пишут код по вашему дизайну</td>
<td class="px-6 py-4 border border-gray-200">Облако Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Кредиты ИИ Think4Ever</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Проектирование в Think4Ever, локальная сборка с Claude Code</td>
<td class="px-6 py-4 border border-gray-200">Claude Code читает дизайн через MCP и строит приложение в вашей локальной папке</td>
<td class="px-6 py-4 border border-gray-200">Ваш компьютер. Сервер приложения, базу данных и сервисы вы запускаете локально (например, Node и MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Ваш тариф Claude Code</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Проектирование в Think4Ever, сборка в облаке Think4Ever через Claude Code (рекомендуется)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code читает дизайн и записывает код прямо в ваше рабочее пространство Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Облачные инструменты Think4Ever: сервер приложения, база данных, сервисы и публичный URL</td>
<td class="px-6 py-4 border border-gray-200">Ваш тариф Claude Code</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code может называть их по-своему. В демонстрации он назвал их «Develop inside Think4Ever» (сценарий 1), «Develop locally with me» (сценарий 2) и «Hybrid» (сценарий 3).</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Варианты разработки в Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Рекомендуется сценарий 3.</strong> Claude Code пишет код по вашему тарифу, а Think4Ever хранит дизайн, размещённое приложение и его базу данных в одном месте, общем для вашей команды.</p>

<p class="mt-4">Для сценария 3 Claude Code затем спрашивает, <strong>как создавать код внутри Think4Ever</strong>. Выберите <strong>I write it into Think4Ever</strong>. Тогда Claude Code записывает каждый файл прямо в ваше рабочее пространство Think4Ever. Остальные варианты передают написание кода агентам Think4Ever — это сценарий 1, и он расходует кредиты ИИ Think4Ever.</p>

<p class="mt-4">Если Claude Code всё равно начнёт писать файлы локально, скажите ему <em>«не локально»</em>. Он спросит, удалить ли локальный каркас, и переключится на запись в Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Выбор способа создания кода" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Шаг 3. Соберите, протестируйте и запустите приложение</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Начните разработку.</strong> Скажите Claude Code начать сборку. Он записывает файлы в ваш проект Think4Ever, и вы можете наблюдать, как они появляются в обозревателе файлов проекта по мере записи.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Появление файлов в Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Запустите сервис.</strong> Скажите Claude Code запустить сервис. Think4Ever размещает приложение и даёт вам публичный URL, который может открыть любой. Передайте этот URL Claude Code.</li>
<li><strong>Позвольте Claude Code протестировать.</strong> Claude Code открывает публичный URL в браузере, проверяет страницы и исправляет найденные ошибки. Вся отладка происходит в Claude Code.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code тестирует приложение" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Добавьте демонстрационные данные.</strong> Новое приложение пустое. Попросите Claude Code <em>«также добавить демонстрационные данные»</em>. В демонстрации он добавил скрипт заполнения с демонстрационными исполнителями и треками с обложками.</li>
<li><strong>Пусть проблемы исправляет и Think4Ever.</strong> Агент Think4Ever может заметить проблемы в коде, отправленном Claude Code. Отправьте их на исправление из Think4Ever. Здесь два агента работают над одним проектом.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever и Claude Code работают вместе" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Проверьте и дорабатывайте.</strong> Откройте публичный URL, проверьте приложение и просите Claude Code о любых изменениях дизайна или функций.</li>
</ol>

<p class="mt-4"><strong>Управляйте тем, насколько глубоко думает Claude Code.</strong> В Claude Code можно задать уровень усилий (например, high, medium или max). Более высокий уровень означает более долгие рассуждения на каждом шаге и больший расход токенов.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Советы и устранение неполадок</h2>

<p class="mt-4"><strong>Claude Code собирает локально, хотя я сказал собирать в Think4Ever.</strong> Claude Code не всегда следует инструкциям. Он может сначала собрать и протестировать на вашем компьютере, а затем отправить в Think4Ever. Если вам это не нужно, скажите чётко в самом начале: <em>«Ничего не запускай локально. Собирай и запускай только внутри Think4Ever».</em> Напоминайте, если он отклоняется.</p>

<p class="mt-4"><strong>Два агента перезаписывают код друг друга.</strong> Не позволяйте Claude Code и агенту Think4Ever менять одни и те же файлы одновременно. Дождитесь завершения одного или остановите его, прежде чем начнёт другой.</p>

<p class="mt-4"><strong>Приложение в Think4Ever не показывает мои последние изменения.</strong> Возможно, Claude Code ещё выполняет развёртывание или собрал код локально и ещё не отправил его. Дождитесь окончания развёртывания и снова запустите приложение в Think4Ever.</p>

<p class="mt-4"><strong>После переноса кода ссылки указывают на локальную базу данных.</strong> Код, изначально написанный для вашего компьютера (ссылки на базу данных, строки подключения), нужно обновить, прежде чем он заработает в Think4Ever. Попросите Claude Code исправить их для среды Think4Ever.</p>

<p class="mt-4"><strong>Концепция Think4Ever устарела после написания кода.</strong> Попросите Think4Ever запустить новое сканирование кода. Он обновит структуру проекта и концепции в соответствии с ним.</p>

<p class="mt-4"><strong>Контроль версий.</strong> У вас есть два варианта: хранить код локально и подключить Git или SVN со своего компьютера либо использовать контроль версий Think4Ever. Выберите то, что подходит вашей команде.</p>

<p class="mt-4"><strong>Работа в команде.</strong> Дайте коллегам доступ к проекту Think4Ever. Каждый подключает собственную сессию Claude Code (шаг 1) и работает параллельно, не ломая чужую работу.</p>

<p class="mt-4"><strong>Другие агенты для кода.</strong> Cursor, OpenAI Codex и другие агенты с поддержкой MCP подключаются так же и получают те же инструменты Think MCP.</p>
</section>

</div>
