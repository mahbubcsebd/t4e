---
title: "Контекст — не намерение: живой план как система учёта для ПО, созданного ИИ"
seoTitle: "Контекст — не намерение: живой план для ПО, созданного ИИ"
description: "Как живой утверждённый план дополняет ИИ-агентов для кода и чем он отличается от поиска по коду и авто-вики репозиториев: живая документация для ПО, созданного ИИ."
seoDescription: "Как живой утверждённый план дополняет ИИ-агентов для кода и чем он отличается от поиска по коду и автоматических вики репозиториев."
date: "20 октября 2026 г."
readTime: "8 мин чтения"
category: "Архитектура"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Контекст — не намерение: живой план как система учёта для ПО, созданного ИИ</h2>
<p class="text-lg font-medium text-gray-700 mb-6">Как живой утверждённый план дополняет ИИ-агентов для кода и почему это другая категория, нежели поиск по коду и автоматически созданные вики репозиториев. Считайте его живой документацией для ПО, созданного ИИ</p>

<p>ИИ сделал код дешёвым. Но не сделал его правильным.</p>

<p class="mt-4">Сегодня разработчик может попросить Claude Code или Cursor добавить скидку на экран заказа и за одну сессию получить рабочую конечную точку, интерфейс и тесты. Сложность сместилась. Вопрос уже не в том, «можем ли мы это написать?», а в том, «это ли мы договорились построить, вписывается ли оно в остальную систему и можем ли мы доказать, что его безопасно выпускать?». Агенты для кода работают с тем, что есть в их сессии. Люди видят каждый свой кусочек системы. Ни у тех, ни у других нет общей утверждённой записи о том, какой система должна быть.</p>

<p class="mt-4">Эту запись Think4Ever называет <strong>живым планом</strong>. В этой статье мы расскажем, что в него входит, что с ним делает каждая роль в команде поставки, как он подключается к агентам для кода, которыми команды уже пользуются, и чем он отличается от инструментов интеллектуального анализа кода, таких как Sourcegraph и DeepWiki, хотя все три могут отвечать на вопросы о кодовой базе.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Что такое живой план</h2>
<p>Каждый проект Think4Ever создаёт один и тот же набор связанных артефактов, доступных для проверки, независимо от того, начинается ли он с одного предложения о бизнес-намерении (<strong>Проектирование от намерения</strong>) или с существующего репозитория (<strong>Анализ существующего кода</strong>). Всего тринадцать артефактов в пяти семействах:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Семейство</th>
<th class="px-6 py-3 border border-gray-200">Артефакты</th>
<th class="px-6 py-3 border border-gray-200">Какой вопрос решает</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Намерение</td>
<td class="px-6 py-4 border border-gray-200">Требования, карта концепции, функциональная архитектура</td>
<td class="px-6 py-4 border border-gray-200">Что мы строим и для кого?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Поведение</td>
<td class="px-6 py-4 border border-gray-200">Бизнес-потоки, бизнес-правила, роли и права</td>
<td class="px-6 py-4 border border-gray-200">Как это должно работать и что должно выполняться всегда?</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Структура</td>
<td class="px-6 py-4 border border-gray-200">Объекты данных, карты интеграций и API, техническая архитектура и диаграммы</td>
<td class="px-6 py-4 border border-gray-200">Из чего это состоит и куда идут данные?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Опыт</td>
<td class="px-6 py-4 border border-gray-200">Дизайн интерфейса</td>
<td class="px-6 py-4 border border-gray-200">Что увидят люди?</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Поставка и гарантии</td>
<td class="px-6 py-4 border border-gray-200">Документы требований, дорожная карта и план сборки, отчёт о готовности к продакшену</td>
<td class="px-6 py-4 border border-gray-200">Что мы выпускаем, в каком порядке и готово ли оно?</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Три свойства делают его чем-то большим, чем документация:</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>Он утверждён, а не просто сгенерирован.</strong> Требования создаёт ThinkBrain по вашей цели и вашим ответам, а затем люди проверяют, сокращают и утверждают их. Бизнес-правила формулируются простым языком и в виде короткого выражения, с типом, серьёзностью и поведением при нарушении. Правило вроде «Имя пользователя — уникальный бизнес-ключ» имеет выражение <code>!exists(user, user.username)</code>, связано с потоками регистрации и профиля и задаёт отказ с кодом 400 при нарушении. Такое правило владелец бизнеса может подписать, а тестировщик — выполнить.</li>
<li><strong>Он связан.</strong> Блоки концепции связаны с экранами, потоками, объектами данных и правилами. Измените блок — и ещё до написания кода увидите, каких потоков, правил и объектов это касается.</li>
<li><strong>Он живой в обоих направлениях.</strong> Начало с кода восстанавливает план для систем, у которых его никогда не было. Начало с намерения создаёт план до кода. В любом случае повторное сканирование после внешних изменений кода возвращает план в соответствие, а документы требований пересоздаются по текущему состоянию одним действием «Пересобрать».</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="Сводка Concept Ready: один абзац намерения породил 75 элементов плана для ИИ-планировщика пенсии" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Сводка Concept Ready: один абзац намерения породил 75 элементов плана для ИИ-планировщика пенсии.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Один план, шесть ролей</h2>
<p>Одни и те же артефакты служат очень разным людям. Различается лишь первое, что они открывают.</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Разработчики: «Хватит объяснять продукт заново каждому агенту».</h3>
<p>Боль разработчика — первые двадцать минут каждой сессии с агентом: заново описывать модель данных, правила и экраны, а потом ловить агента, когда он придумывает схему или ломает вызывающий код. Когда план подключён по MCP, агент получает концепцию, объекты данных, правила и запланированный интерфейс, а не гадает. В унаследованном репозитории разработчик читает сводки блоков и бизнес-потоки, прежде чем читать код.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Что открывают первым:</strong> карту концепции и сводки, объекты данных, бизнес-правила, дизайн интерфейса. <strong>Результат:</strong> меньше повторных промптов и переделок, агенты, которые перестают выдумывать схемы, и более быстрое вхождение в проект — в редакторе, которым вы уже пользуетесь.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Архитекторы и технические лидеры: «Ваша архитектура — обязательна для каждого агента».</h3>
<p>Когда десять агентов пишут код параллельно, архитектура дрейфует сессия за сессией, а однажды нарисованные диаграммы устаревают к следующему спринту. План делает ERD, контракты API, карту интеграций и именованные правила источником истины, который читает каждый агент. Влияние проверяется в плане до утверждения изменения, а укрепление для продакшена запускается перед каждым релизом.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Что открывают первым:</strong> техническую архитектуру, объекты данных, карты интеграций, карту концепции. <strong>Результат:</strong> архитектура, которая соблюдается, а не просто задокументирована, и более безопасные рефакторинг и модернизация унаследованных систем.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Продуктовые и бизнес-менеджеры: «Утвердите намерение. Знайте, что оно построено».</h3>
<p>Требования расходятся между слайдами, тикетами и кодом, и редко есть способ проверить, что выпущенное соответствует утверждённому. Менеджеры работают простым языком: цели, потоки с успешными и неуспешными путями, правила с уровнями серьёзности и кликабельный предпросмотр интерфейса. Они утверждают план сборки фаза за фазой, а каждое правило привязано к коду, которым оно управляет.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Что открывают первым:</strong> требования, бизнес-потоки, бизнес-правила, дизайн интерфейса. <strong>Результат:</strong> выпущенное соответствует утверждённому, а неприятных сюрпризов в конце меньше.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA, безопасность, риски и комплаенс: «Проверяйте систему, а не только дифф».</h3>
<p>От проверяющих всё чаще требуют подписать код, созданный ИИ, который никто не документировал. План даёт им бизнес-потоки, чьи пути отказа — готовые наброски тестов; правила, поведение при нарушении которых — ожидаемый результат; матрицу ролей и прав, чтобы тестировать по одной роли; диаграммы потоков данных и безопасности; и отчёт о готовности с находками, ранжированными по серьёзности.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Что открывают первым:</strong> бизнес-потоки, бизнес-правила, роли и права, отчёт о готовности. <strong>Результат:</strong> доказательства для проверки и аудита и прозрачность кода, который они не писали.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Руководители бизнеса: «Масштабируйте разработку с ИИ, не теряя контроля».</h3>
<p>CIO, CTO и CFO финансируют ИИ-инструменты и аутсорсинговую поставку, не имея ясного представления о том, согласован ли результат и безопасен ли он, а знания о системе заперты в людях, у подрядчиков и в историях чатов. План — единая управляемая запись для команд, подрядчиков и агентов. Руководители проверяют оценку и класс готовности каждого релиз-кандидата, читают Concept Summary и просят фазы дорожной карты до выделения бюджета, а не после.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Что открывают первым:</strong> отчёт о готовности к продакшену, документы требований, фазы дорожной карты. <strong>Результат:</strong> отдача от инвестиций в ИИ под контролем и знания, которые остаются в компании.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Консалтинговые и партнёры по поставке: «Понять, закодировать, построить, управлять».</h3>
<p>Партнёры повторяют изучение на каждом проекте и теряют контекст между консалтинговыми и поставочными командами. С планом они отображают существующую систему клиента за первую неделю, согласуют объём работ по плану, а не по слайдам, и передают план и пересобранные спецификации вместе с кодом.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Что открывают первым:</strong> функциональную архитектуру, документы требований, план сборки. <strong>Результат:</strong> воспроизводимый метод, который продаётся как результат, с передачей знаний клиенту.</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">Одно изменение — и все роли в цикле</h3>
<p class="text-sm leading-relaxed text-gray-700">Роли встречаются на одном изменении. Менеджер по операциям продаж утверждает правило: любой заказ со скидкой более 15% требует одобрения менеджера по продажам, а одобрение фиксируется в заказе. Спустя недели разработчик просит Claude Code добавить оптовые скидки для партнёрских заказов, размещаемых через API; агент читает правило через Think MCP. Его предложение автоматически применяет скидки до 25% на пути API, поэтому Think4Ever отмечает конфликт и показывает его влияние на API цен, экран заказа, уведомления об одобрении и тесты. Архитектор проверяет влияние, исправляет и утверждает. Руководители и служба безопасности видят решение в записи, а укрепление перезапускается перед релизом. Ничего не объясняется заново, и ничего не выходит без утверждения.</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Как план дополняет Claude Code и Cursor</h2>
<p>Think4Ever не пытается заменить агента для кода. Claude Code отвечает на вопрос «как написать этот код?». Think4Ever отвечает на вопрос «какой должна быть эта система?». Они соединяются через Model Context Protocol — открытый стандарт, который используют и <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>, и <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> для подключения к внешним инструментам и источникам данных [<a href="#source-1" aria-label="1 – Anthropic: Connect Claude Code to tools via MCP" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor): Model Context Protocol (MCP)" class="text-blue-600 hover:underline">2</a>].</p>

<p class="mt-4"><strong>Как это устроено.</strong> Вы один раз подключаете агента к проекту через <em>MCP и инструменты</em>. Затем Think MCP отдаёт план любому клиенту MCP: Claude Code, Cursor, Codex, Windsurf и другим. Агент читает концепции, потоки, правила, объекты данных и экраны как структурированные данные. Внешние агенты работают по вашей собственной подписке и не расходуют кредиты Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCP отдаёт план любому клиенту MCP" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCP отдаёт план любому клиенту MCP.</figcaption>
</figure>

<p><strong>Что меняется на практике.</strong> В одной задокументированной сессии Claude Code разработчик попросил агента собрать интерфейс локально. Агент ничего не проектировал: он получил 21 готовый экран как структурированные данные — с разметкой страниц, глобальной таблицей стилей и письменным контрактом дизайна — и получил навигируемое приложение на localhost. Затем его попросили написать серверные методы, и он получил ERD из 23 сущностей и именованные бизнес-правила и писал код по ним, ничего не объясняя заново. Сокращённая смоделированная версия этой сессии приведена в статье <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">Одна спецификация — любой агент: объединяем агентную экосистему разработчика через Think4Ever и MCP</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">В чём каждый инструмент сильнее</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Вопрос</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Живой план Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Написание, рефакторинг и тестирование кода</td>
<td class="px-6 py-4 border border-gray-200">Основная задача</td>
<td class="px-6 py-4 border border-gray-200">Поставляет спецификацию, по которой строить</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Память о продукте</td>
<td class="px-6 py-4 border border-gray-200">Чистый контекст в каждой сессии плюс файлы инструкций, которые пишет разработчик: <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a> для Claude Code, <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> для Cursor [<a href="#source-3" aria-label="3 – Anthropic: How Claude remembers your project (CLAUDE.md and auto memory)" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor): Rules" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">Постоянная, проверенная модель, общая для каждого агента и человека</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Кто может читать и менять</td>
<td class="px-6 py-4 border border-gray-200">Разработчики</td>
<td class="px-6 py-4 border border-gray-200">Разработчики, архитекторы, менеджеры, QA, безопасность, руководители, партнёры</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Бизнес-правила и критерии приёмки</td>
<td class="px-6 py-4 border border-gray-200">Всё, что есть в промпте или коде</td>
<td class="px-6 py-4 border border-gray-200">Именованные утверждённые правила с серьёзностью и поведением при нарушении</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Планирование работы</td>
<td class="px-6 py-4 border border-gray-200">Агент планирует под каждую задачу</td>
<td class="px-6 py-4 border border-gray-200">План сборки по фазам дорожной карты, где каждый шаг называет страницы, API, данные, агента и целевой экран; ничего не запускается без подтверждения</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Готовность к релизу</td>
<td class="px-6 py-4 border border-gray-200">Тесты, которые пишет агент</td>
<td class="px-6 py-4 border border-gray-200">39 проверок по 9 направлениям с оценкой от A до E; найденные проблемы передаются вашему агенту по MCP через «Исправить находки»</td>
</tr>
</tbody>
</table>
</div>

<p>Цикл работает в обоих направлениях. Находки укрепления отправляются в Claude Code или Cursor через <em>«Исправить находки»</em>. Код, изменённый вне Think4Ever, сканируется заново, чтобы план оставался актуальным. Команды сохраняют редактор, агента и модель, которые им нравятся; постоянным остаётся план, когда всё это меняется.</p>

<p class="mt-4"><strong>Практический совет из руководства:</strong> стройте экран за экраном по запланированному интерфейсу. Команды, пропускающие проектирование интерфейса, позволяют инструменту для кода придумывать экраны, и это заметно.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Чем он отличается от поиска по коду и вики репозиториев</h2>
<p>Sourcegraph и DeepWiki — хорошие продукты, и они отвечают на реальные вопросы. Стоит точно сказать, на какие именно.</p>

<p class="mt-4"><strong>Sourcegraph</strong> — корпоративная платформа поиска по коду и интеллектуального анализа кода. Её <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">тариф Enterprise</a> включает «поиск и навигацию по всей вашей кодовой базе», <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a> («агентный инструмент поиска по коду, понимающий вопросы на естественном языке о вашей кодовой базе»), <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a> для «крупномасштабных изменений кода во многих репозиториях и хостингах кода» и <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP-сервер</a>, который подключает агентов вроде <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>, Codex и <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> к поиску по коду этого экземпляра; развёртывание — одноарендное облако или самостоятельный хостинг, от 16 тыс. долларов в год [<a href="#source-5" aria-label="5 – Sourcegraph: Pricing (Enterprise plan)" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph: Sourcegraph MCP Server" class="text-blue-600 hover:underline">8</a>]. Если вопрос звучит как «где вызывается эта функция в 4000 репозиториев?» или «измени этот вызов API везде», Sourcegraph создан именно для этого.</p>

<p class="mt-4"><strong>DeepWiki</strong> от Cognition (команды, создавшей Devin) <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">был запущен в мае 2025 года</a>, чтобы «превратить любой публичный репозиторий GitHub в актуальную документацию, с которой можно общаться, бесплатно» [<a href="#source-9" aria-label="9 – Cognition: DeepWiki (announcement, May 2025)" class="text-blue-600 hover:underline">9</a>]. Согласно <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">документации Devin</a>, он «автоматически создаёт диаграммы архитектуры, документацию и ссылки на исходный код» [<a href="#source-10" aria-label="10 – Devin Docs: DeepWiki" class="text-blue-600 hover:underline">10</a>]. Его <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP-сервер</a> даёт агентам три инструмента (<code>read_wiki_structure</code>, <code>read_wiki_contents</code> и <code>ask_question</code>) и бесплатен для публичных репозиториев; приватные репозитории подключаются через аккаунт Devin [<a href="#source-11" aria-label="11 – Devin Docs: DeepWiki MCP" class="text-blue-600 hover:underline">11</a>]. Если вопрос звучит как «помоги быстро разобраться в этом репозитории», DeepWiki трудно превзойти.</p>

<p class="mt-6">Оба — <strong>движки контекста</strong>. Они читают существующий код, а затем извлекают или обобщают его. Живой план — <strong>система учёта намерения</strong>. Разница проявляется в пяти местах.</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>Описательный и нормативный.</strong> Движок контекста говорит, что делает код. План говорит и о том, что система должна делать, — в том виде, как это утвердили люди, отвечающие за неё. Когда код автоматически одобряет партнёрские скидки до 25%, а утверждённое правило ограничивает их 15% без подписи менеджера, движок контекста добросовестно сообщит о 25%. План отметит конфликт.</li>
<li><strong>Производный и принадлежащий.</strong> Вики, созданная из кода, пересоздаётся из кода; она не может хранить решение, которое код ещё не отражает. Артефакты плана проверяются, редактируются и утверждаются владельцами бизнеса, архитекторами и службой безопасности и сохраняются при изменении кода.</li>
<li><strong>Только существующие системы и оба направления.</strong> Анализу кода нужен код. План может начаться с одного абзаца намерения, до первой строки кода (в примере с планировщиком пенсии: 23 блока концепции, 20 объектов данных, 11 бизнес-потоков, 9 бизнес-правил, 8 интеграций и 4 роли), или с существующего репозитория. Оба пути приводят к одной модели.</li>
<li><strong>Аудитория разработчиков и все роли.</strong> Результаты поиска и вики, связанные с кодом, написаны для инженеров. План показывает ту же систему как поток для аналитика, правила для владельца бизнеса, матрицу прав для службы безопасности, ERD для инженера и оценку готовности для руководителя.</li>
<li><strong>Ответы и управление.</strong> Движки контекста помогают ответить на вопрос или внести изменение. План добавляет шаги вокруг изменения: влияние, показанное до выполнения, план сборки, утверждённый до запуска агентов, и барьер готовности к продакшену с экспортируемыми доказательствами перед релизом.</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">Столбцы Sourcegraph и DeepWiki обобщают страницы поставщиков, на которые даны ссылки выше [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>], проверено 19 октября 2026 года. «Нет» означает, что на этих страницах такая возможность не описана.</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Параметр</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Живой план Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Отправная точка</td>
<td class="px-6 py-4 border border-gray-200">Существующий код в масштабе предприятия</td>
<td class="px-6 py-4 border border-gray-200">Существующий репозиторий</td>
<td class="px-6 py-4 border border-gray-200">Бизнес-намерение или существующий код</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Основной результат</td>
<td class="px-6 py-4 border border-gray-200">Результаты поиска, граф кода, крупномасштабные правки</td>
<td class="px-6 py-4 border border-gray-200">Сгенерированная вики, диаграммы, вопросы и ответы со ссылками на источник</td>
<td class="px-6 py-4 border border-gray-200">13 связанных артефактов: требования, потоки, правила, роли, данные, архитектура, интерфейс, планы, готовность</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Источник истины</td>
<td class="px-6 py-4 border border-gray-200">Код</td>
<td class="px-6 py-4 border border-gray-200">Код</td>
<td class="px-6 py-4 border border-gray-200">Утверждённое намерение, синхронизированное с кодом</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Бизнес-правила</td>
<td class="px-6 py-4 border border-gray-200">Находятся в коде, если их искать</td>
<td class="px-6 py-4 border border-gray-200">Объясняются, если присутствуют в коде</td>
<td class="px-6 py-4 border border-gray-200">Полноправная сущность, утверждены, с серьёзностью и поведением при нарушении</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Основные пользователи</td>
<td class="px-6 py-4 border border-gray-200">Разработчики, платформенные команды</td>
<td class="px-6 py-4 border border-gray-200">Разработчики</td>
<td class="px-6 py-4 border border-gray-200">Все роли поставки</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Обслуживает агентов по MCP</td>
<td class="px-6 py-4 border border-gray-200">Да</td>
<td class="px-6 py-4 border border-gray-200">Да</td>
<td class="px-6 py-4 border border-gray-200">Да</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Утверждение и оценка влияния до изменения</td>
<td class="px-6 py-4 border border-gray-200">Нет</td>
<td class="px-6 py-4 border border-gray-200">Нет</td>
<td class="px-6 py-4 border border-gray-200">Да</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Барьер готовности к релизу</td>
<td class="px-6 py-4 border border-gray-200">Нет</td>
<td class="px-6 py-4 border border-gray-200">Нет</td>
<td class="px-6 py-4 border border-gray-200">39 проверок, 9 направлений, оценка от A до E</td>
</tr>
</tbody>
</table>
</div>

<p>Передача контекста агентам по MCP теперь стала обычным делом, и план не считает это своей уникальной чертой. Он добавляет другое: контекст, который получает агент, — это контекст, утверждённый бизнесом.</p>

<p class="mt-4">Эти инструменты также дополняют друг друга. Предприятие может использовать Sourcegraph для поиска по большому парку кода, DeepWiki — чтобы сориентироваться в зависимости с открытым исходным кодом, а живой план — как управляемую спецификацию продуктов, которые оно создаёт и изменяет. Поиск говорит, что есть. План говорит, что должно быть, и проверяет разницу до выпуска.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Как это выглядит на протяжении жизненного цикла</h2>
<p>План — не результат этапа проектирования, который убирают на полку. Большинство артефактов продолжают работать на протяжении сборки, тестирования и изменений.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Момент</th>
<th class="px-6 py-3 border border-gray-200">Без живого плана</th>
<th class="px-6 py-3 border border-gray-200">С артефактами Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Старт</td>
<td class="px-6 py-4 border border-gray-200">Требования в слайдах и тикетах, каждая команда трактует по-своему</td>
<td class="px-6 py-4 border border-gray-200">Утверждённые цели, роли, эпики и истории, из которых выводится каждый последующий артефакт</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ревью дизайна</td>
<td class="px-6 py-4 border border-gray-200">Диаграмма, нарисованная один раз, устаревает к следующему спринту</td>
<td class="px-6 py-4 border border-gray-200">Концепция, потоки, данные и экраны создаются вместе и остаются связанными</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Сессия с агентом</td>
<td class="px-6 py-4 border border-gray-200">Начало каждой сессии уходит на повторное описание модели данных и правил</td>
<td class="px-6 py-4 border border-gray-200">Агент получает схему, правила и экраны по MCP и строит по ним</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Тестирование</td>
<td class="px-6 py-4 border border-gray-200">Тест-кейсы восстанавливаются по написанному коду</td>
<td class="px-6 py-4 border border-gray-200">Тест-кейсы берутся из утверждённых потоков и путей нарушения правил</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Релиз</td>
<td class="px-6 py-4 border border-gray-200">Решение «выпускать / не выпускать» на уверенности</td>
<td class="px-6 py-4 border border-gray-200">Оценка готовности, класс и ранжированные находки; исправления передаются агентам</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Изменения и вхождение в проект</td>
<td class="px-6 py-4 border border-gray-200">Читать код и спрашивать тех, кто остался</td>
<td class="px-6 py-4 border border-gray-200">Читать сводки и потоки, проверять влияние в плане, сканировать заново, чтобы не отставать</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Два примера из руководства по артефактам дизайна делают это конкретным:</p>

<div class="space-y-4">
<p><strong>Восстановление плана из кода.</strong> Публичный OpenAPI Petstore — API на Spring Boot без проектной документации — был импортирован из GitHub (26 файлов). Think4Ever восстановил 10 экранов, 10 бизнес-потоков, 11 бизнес-правил, 6 объектов данных, 4 роли и 4 модуля. Правила вроде «Токен сессии истекает через час после выдачи» получились простым языком, готовые к тому, чтобы владелец бизнеса подтвердил или исправил их. Исходный репозиторий не изменялся.</p>

<p><strong>Барьер релиза на основе доказательств.</strong> Natter — приложение для обмена сообщениями на React, созданное в Lovable, — выглядело законченным. Проверка готовности прочитала 86 файлов меньше чем за шесть минут и поставила оценку 57, класс D. Главной находкой стала нехватка серверной авторизации: идентификатор передавался клиентом, поэтому любой пользователь мог выдать себя за кого угодно. Находка ушла к агенту через «Исправить находки», а не в продакшен.</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Отчёт о готовности к продакшену для Natter: 86 файлов, оценка 57, класс D" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Отчёт о готовности к продакшену для Natter: 86 файлов, оценка 57, класс D.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">С чего начать</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>Выберите точку входа.</strong> Для нового продукта начните с намерения, а для существующего укажите в <em>Анализе существующего кода</em> репозиторий и ветку.</li>
<li><strong>Проверьте и утвердите.</strong> Пройдите по требованиям, потокам и правилам вместе с теми, кто за них отвечает. Прочитайте правила вслух вместе с владельцем бизнеса: именно эти решения чаще всего остаются неявными.</li>
<li><strong>Подключите агента.</strong> Один раз добавьте Think MCP в Claude Code, Cursor или Codex и попросите агента получить концепцию, схему и правила перед написанием кода.</li>
<li><strong>Поставьте барьер перед релизом.</strong> Запустите укрепление для продакшена, верните проваленные проверки своему агенту и пересоберите документы требований, чтобы спецификации соответствовали выпускаемому.</li>
</ol>

<p class="mt-6">Полное пошаговое руководство со скриншотами для каждой фазы и роли — в <a href="/ru/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">руководстве по артефактам дизайна</a>.</p>

<p class="mt-4 font-semibold text-gray-800">ИИ-агенты пишут код. Живой план сохраняет его согласованным и управляемым.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Источники</h2>
<p class="text-xs text-gray-400 mb-4">Страницы поставщиков проверены 19 октября 2026 года.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Connect Claude Code to tools via MCP</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How Claude remembers your project (CLAUDE.md and auto memory)</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rules</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pricing (Enterprise plan)</a>&rdquo; &mdash; <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition, &ldquo;<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (announcement, May 2025)</a>&rdquo; &mdash; <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever, &ldquo;<a href="/ru/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">Putting the blueprint to work (design artifacts guide)</a>&rdquo; &mdash; <a href="/ru/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/ru/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>
