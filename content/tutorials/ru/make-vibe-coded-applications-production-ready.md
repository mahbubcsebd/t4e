---
title: 'Как подготовить вайб-кодированные приложения к продакшену'
date: '2026-10-15'
seoTitle: "Как подготовить вайб-приложение к продакшену (чек-лист)"
description: 'Проверьте приложение, созданное ИИ, на безопасность, конфигурацию, надёжность, данные и развёртывание и исправьте недостающее до запуска.'
category: 'Разработка'
readTime: '6 мин чтения'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">Уже знаете, зачем это нужно? Перейдите к пошаговым инструкциям &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">Почему вайб-кодированные приложения не готовы для предприятий</h2>

<p>ИИ-конструкторы приложений, такие как Lovable и Emergent, могут за несколько часов превратить идею в работающее приложение. Эта скорость достигается тем, что строится <strong>счастливый путь</strong>: сценарий, где каждый пользователь ведёт себя правильно, каждый сервис отвечает, а нагрузка невелика. Корпоративные приложения должны выдерживать неправильное использование, отказы зависимостей и всплески трафика и оставаться сопровождаемыми для инженеров, которые их унаследуют.</p>

<p class="mt-4">Чтобы быстро получить работающую демонстрацию, вайб-кодированные приложения часто идут на упрощения, которым не место в корпоративной системе:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Фронтенд обращается прямо к базе данных.</strong> Браузер читает и записывает данные напрямую, защищённый лишь правилами на уровне строк базы данных. Нет серверного слоя, который применял бы бизнес-логику, проверял права или валидировал ввод.</li>
<li><strong>Доверие живёт в браузере.</strong> Идентификатор, роли или цены передаёт клиент, поэтому пользователь может их изменить.</li>
<li><strong>Секреты и настройки зашиты в код.</strong> Ключи API лежат в коде, а конфигурация не разделена по окружениям.</li>
<li><strong>Сбои не обрабатываются.</strong> Нет повторов, запасных вариантов и понятных ошибок, а трассировки стека видны пользователям.</li>
<li><strong>Никто не видит, что происходит.</strong> Нет структурированных логов, отслеживания ошибок и метрик.</li>
<li><strong>Оно построено для одного пользователя.</strong> Состояние в памяти ломается, когда приложение работает больше чем на одном сервере, а списки не разбиты на страницы.</li>
<li><strong>Нет пути в продакшен.</strong> Нет версионируемых миграций базы данных, конвейера CI, резервных копий, тестов и инструкции по эксплуатации.</li>
</ul>

<p class="mt-4">Собственные проверки конструкторов перед публикацией полезны, но они проверяют настройки безопасности одной платформы. Они не покрывают более широкие корпоративные требования: конфигурацию, надёжность, данные, наблюдаемость, производительность, развёртывание, тестирование и приватность.</p>

<p class="mt-4"><strong>Укрепление для продакшена Think4Ever</strong> закрывает этот пробел. Оно проверяет любую кодовую базу — из Lovable, Emergent, от агента для кода или традиционной команды — по чек-листу готовности к продакшену. Вы получаете оценку, подтверждённые ссылками доказательства по каждой находке и исправления, которые вы утверждаете, прежде чем что-либо изменится.</p>

<p class="mt-4">Дополнительное чтение: <a href="/ru/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">От прототипа к продакшену</a> и <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">документация по укреплению для продакшена</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Что проверяет укрепление для продакшена</h2>

<p>Проверка охватывает девять направлений. У каждого есть свой агент-проверяющий и набор проверок.</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Направление</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Проверок</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Типичные пробелы в вайб-кодированных приложениях</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Безопасность</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">Слишком разрешающая защита на уровне строк, нет серверной авторизации, слабые сессии, раскрытые секреты, нет ограничения частоты запросов и заголовков безопасности</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Данные и база данных</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Нет версионируемых миграций, неограниченное число подключений, отсутствуют ограничения и индексы, нет резервных копий</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Наблюдаемость</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Нет структурированного логирования, идентификаторов корреляции, отслеживания ошибок и метрик</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Надёжность и обработка ошибок</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Необработанные исключения, утечки трассировок стека, нет запасного варианта при отказе зависимости</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Производительность и масштабируемость</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Состояние в памяти, ломающееся при нескольких экземплярах, списки без разбивки на страницы, запросы N+1, медленная работа внутри запроса</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Сборка, развёртывание и эксплуатация</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Незафиксированные версии сред выполнения, нет конвейера CI, контейнеры от имени root с зашитыми секретами, нет инструкции по эксплуатации</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Конфигурация и окружение</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Зашитые в код параметры, непроверяемые переменные окружения, дрейф конфигурации</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Тестирование и качество</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Мало автоматических тестов или их нет совсем</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Приватность и комплаенс</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">Персональные данные не минимизированы и не зашифрованы, нет пути удаления, нет журнала аудита для чувствительных действий</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">У каждого направления свой чек-лист с идентификатором, требованием проверки и серьёзностью по умолчанию. Самое крупное — направление безопасности:</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="Чек-лист направления безопасности (SEC-01 – SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Чек-листы всех девяти направлений находятся на вкладке <strong>Full checklist</strong>.</p>

<p class="mt-4">Каждая проверка получает один из четырёх результатов с обоснованием и файлами и диапазонами строк, на которых оно основано:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed (пройдено):</strong> проверка выполнена.</li>
<li><strong>Warning (предупреждение):</strong> частичный пробел с указанием серьёзности.</li>
<li><strong>Failed (провалено):</strong> явный пробел с указанием серьёзности.</li>
<li><strong>Not applicable (неприменимо):</strong> проверка не относится к вашему стеку, например защита на уровне строк, когда нет базы данных, доступной клиенту.</li>
</ul>

<p class="mt-6"><strong>Оценка готовности к продакшену</strong> — это доля применимых проверок, которые пройдены, где предупреждения считаются за половину; оценка выставляется от A до E:</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">Серьёзность не влияет на оценку. Она определяет порядок, в котором нужно исправлять недочёты.</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="Шкала оценок готовности к продакшену (от A до E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>Пример из блога:</strong> приложение для обмена сообщениями на React, созданное в Lovable, — <strong>Natter</strong> (86 файлов) — было проверено меньше чем за шесть минут и получило <strong>57, класс D</strong>. Самой срочной находкой стало то, что идентификатор пользователя целиком передавался браузером, поэтому любой пользователь мог выдать себя за другого. Поскольку в приложении не было базы данных, проверка, сосредоточенная на защите на уровне строк, ничего бы не нашла.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Проверка Natter укреплением для продакшена" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">Пошагово</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">Шаг 1. Начните проект укрепления</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>На экране онбординга Think4Ever (<em>«What do you need to understand or change?»</em>) выберите <strong>Production hardening &rarr; Harden a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="Выбор Production hardening на экране онбординга" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>Загрузите кодовую базу одним из трёх способов:</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP:</strong> используйте локальный проект без подключения аккаунта системы контроля версий</li>
<li><strong>Public GitHub URL:</strong> вставьте ссылку на публичный репозиторий и выберите ветку</li>
<li><strong>Connect a repository:</strong> авторизуйте репозиторий GitHub, GitLab, Bitbucket, Git или SVN с помощью учётных данных</li>
</ul>
<p class="mt-2">Для приложения из Lovable или Emergent подключите репозиторий GitHub, с которым оно синхронизируется, или экспортируйте код в ZIP.</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="Загрузка кодовой базы для укрепления" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Шаг 2. Пусть Think4Ever составит карту системы</h3>

<p>Think4Ever определяет технологический стек и строит концепцию проекта: бизнес-потоки (с ролью, экраном и данными для каждого шага), роли и права и объекты данных. Проверки оцениваются по этой карте, поэтому проверяющие понимают, что должно делать приложение, а не только как выглядит код. Проверка ждёт, пока карта будет завершена.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="Построение концепции по вашей кодовой базе" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Шаг 3. Запустите проверку</h3>

<p>Один агент-проверяющий на каждое направление проходит по своим проверкам. Каждый агент читает сводку концепции, дерево файлов и ключевые файлы, такие как манифесты зависимостей, Dockerfile, конфигурация CI, README и точки входа, и может запросить дополнительные исходные файлы. Ход выполнения обновляется в реальном времени, а окно можно закрыть, пока проверка идёт.</p>

<p class="mt-4">Проверка — это <strong>статическое чтение исходного кода</strong>. Она не собирает, не запускает и не тестирует ваше приложение. Значения в файлах <code>.env</code> скрыты от проверяющих, они видят только названия переменных.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="Проверка кодовой базы на готовность к продакшену" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Шаг 4. Прочитайте отчёт</h3>

<p>В заголовке отчёта показаны оценка и класс, число проверок по каждому статусу, краткое описание самых срочных проблем простым языком, определённый стек, число просканированных файлов и использованная модель. С помощью <strong>Report Filters</strong> можно показать проваленные, предупреждающие, пройденные или неприменимые проверки. Каждый результат ссылается на файлы и строки, на которых он основан.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="Оценка готовности к продакшену и сводка находок" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Кнопка <strong>PDF</strong> экспортирует отчёт для вашей команды или аудиторов. Прошлые запуски остаются в истории проверок.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="Полный отчёт о проверке и кнопка Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Шаг 5. Исправьте находки</h3>

<p>Нажмите <strong>Fix findings</strong>, чтобы исправить каждую проваленную проверку, а также предупреждения критической и высокой серьёзности — не более 12 за раз, или <strong>Fix this check</strong> для одной находки. Затем выберите, кто выполнит работу:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Нажмите Fix findings" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="Выберите способ исправления находок" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Агент-разработчик Think4Ever</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Ваш собственный агент для кода</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Как</td>
<td class="p-3 border border-gray-200">Работает в режиме DEV внутри Think4Ever</td>
<td class="p-3 border border-gray-200">Скопируйте запрос на исправление в Claude Code, Cursor или Codex</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Контроль</td>
<td class="p-3 border border-gray-200">Показывает план со списком каждого файла, который он создаст, изменит или удалит, и указанием, какие проверки исправляет каждое изменение. Ничего не меняется, пока вы не нажмёте <strong>Confirm &amp; Apply</strong></td>
<td class="p-3 border border-gray-200">Ваш инструмент правит вашу локальную копию по собственным правилам подтверждения</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Стоимость</td>
<td class="p-3 border border-gray-200">Расходует кредиты Think4Ever</td>
<td class="p-3 border border-gray-200">Использует вашу подписку, кредиты Think4Ever не расходуются</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Сохранение результата</td>
<td class="p-3 border border-gray-200">Записывает в файлы рабочего пространства. Коммитьте и отправляйте из <strong>Version Control</strong></td>
<td class="p-3 border border-gray-200">Повторно импортируйте исправленный код в Think4Ever перед повторным запуском проверки</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="Просмотр запланированных изменений и Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Запрос на исправление для внешних инструментов включает находки, доказательства, рекомендации и вызовы Think MCP, которые получают полные результаты и правила оценки.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Шаг 6. Запускайте заново перед каждым релизом</h3>

<p>Нажимайте <strong>Run again</strong> после каждого раунда исправлений и перед каждым релизом. Новый запуск проверяет ваши исправления и выявляет регрессии, например секрет, который снова просочился в код, или удалённую проверку авторизации. Запуски можно также начинать через REST API (<code>POST /v1/projects/{id}/hardening/run</code>) или по MCP, например из конвейера CI.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Рекомендуемый путь в продакшен</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>Запустите собственную проверку безопасности вашего конструктора, например проверки Lovable перед публикацией.</li>
<li>Укрепите приложение с помощью Think4Ever по всем девяти направлениям.</li>
<li>Запускайте проверку Think4Ever заново перед каждым релизом.</li>
<li>Проводите тест на проникновение перед крупными релизами.</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Вопросы и ответы</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Заменяет ли это встроенную проверку моего конструктора?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Нет. Продолжайте ею пользоваться. Укрепление для продакшена охватывает все девять направлений, а не только безопасность, и работает с кодом из любого источника.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Является ли отчёт сертификацией SOC 2?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Нет. Это свидетельство того, что было проверено и найдено, которое помогает при проверках SOC 2 и GDPR, но не заключение независимого аудитора.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Заменяет ли оно тест на проникновение?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Нет. Оно читает исходный код, не запуская приложение. Проводите тест на проникновение перед крупными релизами.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Что происходит с моим кодом?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Проверка читает только копию, импортированную в ваше рабочее пространство Think4Ever. Она никогда не подключается к вашему компьютеру или исходному репозиторию. Проверяющие видят сводку, дерево файлов и ограниченный набор файлов, а значения в <code>.env</code> скрыты. Файлы размером больше 400 КБ не читаются никогда.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Обязательно ли исправлять всё внутри Think4Ever?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Нет. Вы можете отправить находки в Claude Code, Cursor или Codex и исправить их в своей среде, не тратя кредиты Think4Ever. Чтобы подключить свой инструмент, см. <a href="/ru/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Как проектировать в Think и писать код в Claude</a>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Вырастет ли оценка после исправлений?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Запустите проверку снова. Каждый запуск сохраняется со своей оценкой и вердиктами, так что вы можете отслеживать прогресс и замечать регрессии.</p>
</div>
</details>
</div>
</section>

</div>
