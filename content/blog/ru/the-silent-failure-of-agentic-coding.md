---
title: "Дрейф спецификации: тихий провал агентного программирования"
description: "Контекст — не соответствие: почему агентам для кода нужен дизайн как рамка управления и как анализ пробелов возвращает код к задуманному."
date: "23 ноября 2026 г."
readTime: "6 мин чтения"
category: "Продукт"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Если дать агенту для кода подробный контекст, даже полный дизайн, это не значит, что он построит то приложение, которое вы задумали. Он построит что-то, что работает, но незаметно отклонится от спецификации. Мы называем это дрейфом спецификации, и сам агент вам о нём не расскажет.</p>
<p class="mt-4">Чтобы его ловить, мы создали анализ пробелов think4ever — нашу новейшую функцию. Вот что она обнаружила в реальном проекте.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Что мы обнаружили</h2>
<p>Мы подключили реальный проект клиента к Claude Code через сервер Think MCP. Весь дизайн был доступен агенту для чтения: более 100 экранов, 34 бизнес-потока, 92 бизнес-правила, 26 ролей и 126 объектов данных. Claude Code прочитал его и построил приложение этап за этапом.</p>
<p class="mt-4">Затем мы сопоставили код с дизайном. Первый анализ одного этапа нашёл в коде 72% дизайна. Первый анализ следующего этапа — 8%.</p>
<p class="mt-4">Это не было слабым промптом или отсутствующей спецификацией. У агента было всё. Пробелы относятся к тем, что выглядят завершёнными, но не являются таковыми:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Отсутствующие экраны и поля при том, что основные экраны работали.</li>
<li>Потоки, остановившиеся на «счастливом пути»: исключения, согласования и последующие шаги так и не были созданы.</li>
<li>Не обеспеченные бизнес-правила, хотя они были в дизайне, который агент прочитал.</li>
<li>Функции с правильными именами и пустыми телами, которые выглядят готовыми в кратком описании.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Почему так происходит</h2>
<p>Это не недостаток одного инструмента. Так работают сегодняшние агенты для кода:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Они оптимизируют «оно запускается».</strong> Компиляторы, тесты и браузер говорят агенту, что код работает. Ничто не говорит ему, что код полон.</li>
<li><strong>Контекст дрейфует, поэтому код дрейфует от спецификации.</strong> Реальный дизайн велик. За долгую сессию его части выпадают из рабочей памяти агента, а правдоподобные допущения заполняют пробелы. Причина — дрейф контекста; результат — дрейф спецификации.</li>
<li><strong>«Готово» сообщает сам агент.</strong> Агент решает, когда остановиться, и сам оценивает свою работу.</li>
</ul>
<p class="mt-4">Скорость и контекст — это не соответствие. Дрейф спецификации тих: без независимой проверки на соответствие дизайну разрыв между «оно запускается» и «это то, что мы задумали» остаётся невидимым, пока его не обнаружат пользователи.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Дизайн — это рамка управления</h2>
<p>Это самый сильный аргумент в пользу того, чтобы сначала проектировать. Без дизайна агентное программирование превращается в импровизацию: агент придумывает экраны, данные и потоки по ходу дела, и никто не может сказать, чего не хватает, потому что ничто не определяет, что должно быть.</p>
<p class="mt-4">С дизайном в think4ever у «готово» есть определение. Но передача дизайна агенту даёт ему лишь контекст. Рамке управления нужен ещё и контур обратной связи, который измеряет код относительно дизайна и возвращает пробелы. Именно это добавляет анализ пробелов.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Знакомьтесь: анализ пробелов think4ever</h2>
<p>Анализ пробелов — наша новейшая функция think4ever. Она показывает, что построено и чего ещё не хватает: сравнивает ваш дизайн think4ever с кодом проекта и присваивает процент каждой его части.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Оценивается каждая часть дизайна:</strong> экраны вплоть до каждого поля и кнопки, бизнес-потоки шаг за шагом, объекты данных, бизнес-правила, конечные точки API, роли и многое другое. Красный — в основном отсутствует, оранжевый — частично построено, зелёный — построено.</li>
<li><strong>У каждой оценки есть причина:</strong> что найдено, чего не хватает и сам код с отмеченным пробелом.</li>
<li><strong>Находки становятся задачами:</strong> «Создать задачи по находкам» помещает каждый пробел на доску задач, с подзадачей для каждого недостающего пункта.</li>
<li><strong>Это работает из вашего агента для кода:</strong> Claude Code, Cursor или Codex могут запустить анализ, прочитать пробелы и исправить их через MCP, например: «Закрой пробелы этой задачи и проверь снова».</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Замкнутый контур</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">Дизайн &rarr; Сборка &rarr; Возврат кода &rarr; Анализ пробелов &rarr; Задачи &rarr; Исправление &rarr; Повторная проверка</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>Проектирование в think4ever:</strong> концепция, потоки, данные, правила и экраны интерфейса.</li>
<li><strong>Сборка</strong> в Claude Code через MCP либо в Cursor, Codex или агентами think4ever.</li>
<li><strong>Верните код</strong> в think4ever и запустите анализ пробелов относительно дизайна.</li>
<li><strong>Создайте список задач</strong> по находкам.</li>
<li><strong>Передайте задачи Claude Code</strong> на исправление, затем верните исправленный код.</li>
<li><strong>Проверьте снова</strong> и повторяйте, пока важные части не станут зелёными.</li>
</ol>
<p class="mt-4">Работу выполняет агент для кода. Когда она закончена, решает дизайн.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">На практике: реальный проект проходит цикл</h2>
<p>Приведённые ниже экраны взяты из реального проекта клиента — ERP для производства, спроектированной в think4ever и написанной Claude Code через MCP, — проходящего этот цикл. Идентифицирующие детали размыты.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Этап</th><th class="py-3 px-4 font-bold border-b border-gray-200">Первый анализ</th><th class="py-3 px-4 font-bold border-b border-gray-200">После закрытия пробелов</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Этап 2</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">94% через день</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Этап 3</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%, затем 95% через два дня</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Анализ пробелов в think4ever: каждый анализ сохраняется по дате и этапу, с оценкой для каждой части дизайна." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Каждый анализ сохраняется по дате и этапу: этап 3 вырос с 8% до 87% и 95%, а этап 2 — с 72% до 94%.</figcaption>
</figure>
<p class="mt-4">При 95% был построен каждый из 90 пунктов этапа. И всё же анализ нашёл самое важное: бизнес-правила. Подтверждение плана раскроя не блокировало его, как было задумано, а у правила «без смешивания цветов в одном настиле» в коде не было ветки отклонения. Это те пробелы, которые проходят демонстрацию и не выдерживают продакшена, а собственное ощущение «готово» у агента их не отметило.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="Результат анализа пробелов на уровне 95%: проверено 90 пунктов, оставшиеся пробелы в правилах указаны в сводке." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Анализ на уровне 95%: проверено 90 пунктов по более чем 1 100 файлам, оставшиеся пробелы в правилах указаны в сводке.</figcaption>
</figure>
<p class="mt-4">Оставшиеся 65 открытых пунктов превратились в 65 задач с 53 подзадачами — без запуска агента и без затрат кредитов. Задачи передаются Claude Code на исправление, код возвращается, и анализ пробелов проверяет его снова.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="Диалог «Создать задачи по находкам», превращающий 65 открытых пунктов в 65 задач с 53 подзадачами." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Создание задач по находкам: каждый пробел становится задачей для команды или агента для кода.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Главный вывод</h2>
<p>Не просите агента для кода судить, построил ли он то, что вы задумали. Дайте ему дизайн, а затем каждый раз измеряйте код относительно этого дизайна.</p>
<p class="mt-4">Агенты для кода быстры и способны, а дизайн через MCP делает их намного лучше. Но даже при полном контексте они ненадёжно создают задуманное приложение. Дизайн определяет, что значит «готово». Анализ пробелов измеряет это, превращает пробелы в задачи и замыкает контур, пока код не будет соответствовать дизайну.</p>
<p class="mt-4">Попробуйте анализ пробелов think4ever на собственном проекте: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Узнать больше</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Документация по анализу пробелов</a>: как запустить анализ, прочитать результаты и закрыть пробелы</li>
<li><a href="/ru/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Руководство: проектируйте в Think, пишите код в Claude</a>: подключите Claude Code к дизайну think4ever через MCP</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP с Claude Code</a>: настройка и инструменты</li>
<li><a href="/ru/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">White paper: Think Design, новое определение среды управления ИИ-кодированием</a>: почему дизайн — это рамка управления</li>
<li><a href="/ru/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Агентная разработка с приоритетом архитектуры в think4ever</a></li>
<li><a href="/ru/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">Запустите план в работу</a>: использование артефактов проектирования think4ever на всех этапах SDLC</li>
</ul>
</section>
</div>
