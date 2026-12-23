---
title: "Как мы создали панель метрик роста с Think4Ever и Cursor"
description: "Спроектируйте систему в Think4Ever, передайте бриф на сборку в Cursor и сверьте результат с дизайном. Так мы за два дня создали нашу внутреннюю панель метрик роста."
seoDescription: "Спроектируйте систему в Think4Ever, передайте бриф в Cursor и сверьте результат с дизайном. Так мы за два дня создали панель метрик роста."
date: "17 ноября 2026 г."
readTime: "8 мин чтения"
category: "Продукт"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Каждый внутренний инструмент в Think4Ever начинается как дизайн в Think4Ever и заканчивается кодом, написанным ИИ-агентом для кода. Мы проектируем систему в Think4Ever, а затем передаём бриф на сборку тому агенту, который подходит для задачи: Codex, Claude или, в этой статье, Cursor.</p>
<p class="mt-4">Вот один реальный пример: панель, по которой наше руководство видит, как растёт Think4Ever. Она следует тому же шаблону, что и наше руководство <a href="/ru/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">«Проектируйте в Think, пишите код в Codex»</a>, только код пишет Cursor.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Готовая панель: все источники данных в одном месте." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Готовая панель: все источники данных в одном месте.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Проблема: наши цифры жили в восьми местах</h2>
<p>Данные о росте были разбросаны по восьми инструментам, каждый из которых измерял свою часть воронки, с пересекающимися показателями и без простого способа их дедуплицировать. Руководство хотело единого представления о том, как идут привлечение и конверсия и где находится самое большое трение — от момента, когда человек видит рекламу, до момента, когда он создаёт проект.</p>
<p class="mt-4">Поэтому мы решили создать одну панель, которая:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Отслеживает новые аккаунты по месяцам и всю воронку — от показа рекламы до создания проекта</li>
<li>Показывает расходы на рекламу по платформам и посещения целевых страниц по каналам</li>
<li>Собирает данные из HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn и Google Ads</li>
<li>Пускает только нашу команду, через корпоративный единый вход</li>
</ul>
<p class="mt-4">Внутри у каждого человека одна из трёх ролей:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Роль</th><th class="py-3 px-4 font-bold border-b border-gray-200">Кто</th><th class="py-3 px-4 font-bold border-b border-gray-200">Что может делать</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">Команда, создающая панель</td><td class="py-3 px-4">Всё: подключать и синхронизировать источники данных, редактировать данные и готовить метрики для руководства</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">Руководство и все, кому нужны цифры</td><td class="py-3 px-4">Просматривать все метрики</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">Команда маркетинга</td><td class="py-3 px-4">Всё, что может читатель, плюс загрузчик рекламы: загрузите объявление один раз и опубликуйте его в Meta, LinkedIn и Google Ads</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Шаг 1: спроектируйте в Think4Ever</h2>
<p>Мы начали не в редакторе кода. Мы начали в Think4Ever, с проектирования от замысла.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Опишите цель.</strong> Мы записали, какие метрики хотим, как разбить их на разделы, кто будет пользоваться панелью и как выглядит «готово».</li>
<li><strong>Сначала примите крупные решения.</strong> Think4Ever сразу поднял открытые вопросы: как часто обновляются данные, какую базу данных использовать, как определять активного пользователя и как подключать каждый источник данных.</li>
<li><strong>Ответьте на вопросы о требованиях.</strong> За три раунда мы уточнили определения метрик, диапазоны дат и правила доступа. ИИ мы позволяли решать только там, где выбор не имел значения.</li>
<li><strong>Утвердите план.</strong> Мы проверили цели, роли, правила, рабочие процессы и технические решения, а затем нажали «Утвердить и создать».</li>
<li><strong>Проверьте экраны.</strong> Think4Ever создал все девять экранов — от входа до заметок временной шкалы. Мы просмотрели их в «Предпросмотре дизайна» и устранили пробелы, пока ещё не было кода.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Требования: цели, роли и функции, согласованные до написания кода." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Требования: цели, роли и функции, согласованные до написания кода.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="План в Think4Ever: каждый экран и блок панели." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">План в Think4Ever: каждый экран и блок панели.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="Девять созданных экранов, готовых к проверке." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Девять созданных экранов, готовых к проверке.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Экран «Источники данных», спроектированный в think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Экран «Источники данных», спроектированный в Think4Ever.</figcaption>
</figure>
<p class="mt-4">В результате появился единый источник истины: каждая метрика определена, каждый экран согласован. Именно это сделало следующий шаг быстрым.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Шаг 2: передайте дизайн Cursor</h2>
<p>Когда дизайн был утверждён, мы поручили Cursor написать код. Cursor читает дизайн прямо из Think4Ever через MCP, поэтому ничего не теряется при копировании спецификации. В нашей <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">документации Think MCP</a> объясняется, как подключить Claude, Codex и Cursor.</p>
<p class="mt-4"><strong>Подключите Cursor один раз.</strong> В проекте откройте «MCP и инструменты» и создайте токен доступа. Добавьте сервер Think4Ever в настройки MCP в Cursor, перезапустите Cursor и убедитесь, что инструменты Think4Ever загрузились. Шаги те же, что и в нашем руководстве <a href="/ru/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">«Проектируйте в Think, пишите код в Codex»</a>.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="Think4Ever даёт фрагмент настройки для Cursor. Ваш токен показывается только один раз." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever даёт фрагмент настройки для Cursor. Ваш токен показывается только один раз.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="Think4Ever подключён в Cursor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever подключён в Cursor.</figcaption>
</figure>
<p class="mt-4"><strong>Скопируйте бриф на сборку.</strong> В «Дизайне интерфейса» нажмите «Создать UI» и скопируйте бриф. Он велит агенту загрузить концепцию, технические требования и дизайн экранов до того, как писать код.</p>
<p class="mt-4"><strong>Начните в пустой папке.</strong> Мы открыли в Cursor новую папку, вставили бриф и позволили Cursor загрузить дизайн.</p>
<p class="mt-4">Дальше Cursor построил приложение на Node.js и Express с базой данных MySQL и фронтендом на чистом JavaScript. Он подключил источники данных и построил каждый экран по утверждённому дизайну. Сборка идёт в Cursor, поэтому кредиты Think4Ever не расходуются.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor строит панель по дизайну think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor строит панель по дизайну Think4Ever.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Возврат кода</h3>
<p>Чтобы дизайн и код оставались синхронными, мы подключили проект к GitHub через контроль версий Think4Ever. Один push из Cursor и один pull в Think4Ever — и Think4Ever прочитал код и отобразил то, что построил Cursor.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Код панели на GitHub." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Код панели на GitHub.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="Think4Ever читает код обратно и сопоставляет его с дизайном." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever читает код обратно и сопоставляет его с дизайном.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Как всё сочетается: каждый источник попадает в одну базу данных, прежде чем панель его читает." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Как всё сочетается: каждый источник попадает в одну базу данных, прежде чем панель его читает.</figcaption>
</figure>
<p class="mt-4">Think4Ever также проверил код на соответствие нашим правилам сборки. Он отметил, что все маршруты API находятся в одном файле сервера, а не в отдельных папках. Для внутреннего инструмента сейчас это нормально, а проверка Production Hardening подскажет, стоит ли разделить его до того, как он вырастет.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Шаг 3: сверьте с дизайном</h2>
<p>Поскольку дизайн живёт в Think4Ever, у вопроса «готово ли?» есть чёткий ответ. Мы попросили Cursor сверить свою работу с планом:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>У каждого экрана в дизайне есть страница</li>
<li>Определения метрик в коде совпадают с согласованными</li>
<li>Роли соблюдаются: читатели не могут редактировать данные или синхронизировать источники</li>
<li>У каждого графика есть состояния «пусто», «загрузка» и «ошибка»</li>
<li>Тесты и сборка проходят из чистого чекаута</li>
</ul>
<p class="mt-4">Когда код отклонялся, мы не спорили с агентом. Мы говорили ему перезагрузить нужные экраны и правила из Think4Ever и устранить расхождение. Когда нужно было что-то изменить, мы сначала вносили изменение в дизайн, а затем просили Cursor пересобрать по обновлённому брифу.</p>
<p class="mt-4">От первого промпта до панели, которой команда пользуется каждый день, прошло два дня, включая изменения, которые участники команды вносили параллельно.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Один дизайн — много агентов для кода</h2>
<p>Панель — не исключение. Каждый внутренний инструмент, который мы создаём, следует одному и тому же циклу: проектируем в Think4Ever, строим тем ИИ-агентом для кода, который подходит для задачи, и сверяем результат с дизайном.</p>
<p class="mt-4">Это позволяет выбирать агента под каждый проект, не меняя способ работы: Cursor, когда хочется остаться в редакторе, Codex для длинных автономных запусков и Claude, чтобы проверить инструмент и найти пробелы в его логике. Чтобы использовать Claude Code как строителя, см. наше руководство <a href="/ru/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">«Проектируйте в Think, пишите код в Claude»</a>. Дизайн, правила и чек-лист остаются теми же.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Один дизайн в Think4Ever питает каждого агента для кода." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Один дизайн в Think4Ever питает каждого агента для кода.</figcaption>
</figure>
<p class="mt-4">Среди других инструментов, созданных таким образом, — инструмент для нашей программы ранних участников и Research Hub, который отслеживает, что мы сделали и чего ещё не хватает.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Чему мы научились</h2>
<p><strong>Определяйте метрики до кода.</strong> Большинство ошибок панелей — ошибки определений. Договорившись на этапе требований, что считать активным пользователем, мы избежали переделок.</p>
<p class="mt-4"><strong>Меняйте дизайн, а не промпт.</strong> Когда что-то нужно изменить, обновите это в Think4Ever и пересоберите. Дизайн остаётся источником истины.</p>
<p class="mt-4"><strong>Держите бриф свежим.</strong> Копируйте его заново при каждом изменении дизайна или смене проекта, иначе агент работает по устаревшей версии.</p>
<p class="mt-4"><strong>Относитесь к токенам как к паролям.</strong> Не оставляйте их в коде и на скриншотах и отзывайте любые утёкшие.</p>
<p class="mt-4"><strong>Используйте каждый инструмент для того, что он делает лучше всего.</strong> ИИ-агентов сегодня больше, чем когда-либо. Задача — знать, какой подходит для каждой работы, и соединять их. Think4Ever делает это соединение простым и не даёт потеряться контексту.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Попробуйте сами</h2>
<p>Выберите один внутренний инструмент, который вы откладывали. Спроектируйте его в Think4Ever, подключите своего любимого агента для кода и позвольте ему строить по брифу. Вы можете <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">начать бесплатно</a> с 500 кредитами.</p>
<p class="mt-4">Нужна пошаговая настройка? См. наше руководство <a href="/ru/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">«Проектируйте в Think, пишите код в Codex»</a>. Те же шаги подходят и для Cursor.</p>
</section>
</div>
