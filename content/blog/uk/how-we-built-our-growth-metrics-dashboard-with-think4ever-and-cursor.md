---
title: "Як ми створили панель метрик зростання з Think4Ever і Cursor"
description: "Спроєктуйте систему в Think4Ever, передайте бриф на збирання в Cursor і звірте результат із дизайном. Ось як ми за два дні створили внутрішню панель метрик зростання."
seoDescription: "Спроєктуйте систему в Think4Ever, передайте бриф у Cursor і звірте результат із дизайном. Так ми за два дні створили панель метрик зростання."
date: "17 листопада 2026 р."
readTime: "8 хв читання"
category: "Продукт"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Кожен внутрішній інструмент у Think4Ever починається як дизайн у Think4Ever, а закінчується кодом, який пише агент програмування на основі ШІ. Ми проєктуємо систему в Think4Ever, а потім передаємо бриф на збирання тому агентові, що найкраще підходить до завдання: Codex, Claude або, у цьому дописі, Cursor.</p>
<p class="mt-4">Ось один реальний приклад: панель, якою наше керівництво користується, щоб бачити, як зростає Think4Ever. Вона слідує тому самому шаблону, що й наш посібник <a href="/uk/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Проєктуйте в Think, програмуйте в Codex</a>, тільки код пише Cursor.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Готова панель: усі джерела даних в одному місці." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Готова панель: усі джерела даних в одному місці.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Проблема: наші цифри жили у вісьмох місцях</h2>
<p>Дані про зростання були розкидані між вісьмома інструментами, кожен вимірював свою частину воронки, цифри перетиналися, а легкого способу прибрати дублі не було. Керівництво хотіло єдиного погляду на те, як ідуть залучення та конверсія і де найбільше тертя: від моменту, коли людина бачить рекламу, до моменту, коли вона створює проєкт.</p>
<p class="mt-4">Тож ми взялися створити єдину панель, яка:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Відстежує нові облікові записи за місяць і всю воронку, від показу реклами до створення проєкту</li>
<li>Показує витрати на рекламу за платформами та відвідування цільових сторінок за каналами</li>
<li>Збирає дані з HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn і Google Ads</li>
<li>Дозволяє входити лише нашій команді через корпоративний єдиний вхід</li>
</ul>
<p class="mt-4">Усередині кожен має одну з трьох ролей:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Роль</th><th class="py-3 px-4 font-bold border-b border-gray-200">Хто</th><th class="py-3 px-4 font-bold border-b border-gray-200">Що може робити</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Адміністратор</td><td class="py-3 px-4">Команда, яка створює панель</td><td class="py-3 px-4">Усе: підключати та синхронізувати джерела даних, редагувати дані й готувати метрики для керівництва</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Читач</td><td class="py-3 px-4">Керівництво та всі, кому потрібні цифри</td><td class="py-3 px-4">Переглядати всі метрики</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Реклама</td><td class="py-3 px-4">Команда маркетингу</td><td class="py-3 px-4">Усе, що може читач, плюс завантажувач реклами: завантажте оголошення один раз і опублікуйте його в Meta, LinkedIn та Google Ads</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Крок 1: спроєктуйте це в Think4Ever</h2>
<p>Ми почали не в редакторі коду. Ми почали в Think4Ever, з «Дизайну з наміру».</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Опишіть мету.</strong> Ми записали метрики, які хотіли, як розбити їх на розділи, хто користуватиметься панеллю і як виглядає «готово».</li>
<li><strong>Спершу вирішіть великі питання.</strong> Think4Ever одразу підняв відкриті запитання: як часто оновлюються дані, яку базу даних використати, як визначити активного користувача і як підключити кожне джерело даних.</li>
<li><strong>Дайте відповіді на запитання щодо вимог.</strong> За три раунди ми уточнили визначення метрик, діапазони дат і правила доступу. Ми дозволяли ШІ вирішувати лише там, де вибір не мав значення.</li>
<li><strong>Затвердіть план.</strong> Ми переглянули цілі, ролі, правила, робочі процеси й технічні рішення, а тоді натиснули «Затвердити й створити».</li>
<li><strong>Перегляньте екрани.</strong> Think4Ever згенерував усі дев'ять екранів, від входу до приміток на часовій осі. Ми перевірили їх у «Перегляді дизайнів» і виправили прогалини ще до появи будь-якого коду.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Вимоги: цілі, ролі й функції, узгоджені до будь-якого коду." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Вимоги: цілі, ролі й функції, узгоджені до будь-якого коду.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="План у Think4Ever: кожен екран і блок панелі." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">План у Think4Ever: кожен екран і блок панелі.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="Дев'ять згенерованих екранів, готових до перегляду." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Дев'ять згенерованих екранів, готових до перегляду.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Екран «Джерела даних», як його спроєктовано в think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Екран «Джерела даних», як його спроєктовано в Think4Ever.</figcaption>
</figure>
<p class="mt-4">Результатом стало єдине джерело істини: кожну метрику визначено, кожен екран узгоджено. Саме це зробило наступний крок швидким.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Крок 2: передайте дизайн у Cursor</h2>
<p>Коли дизайн було затверджено, ми доручили Cursor писати код. Cursor читає дизайн прямо з Think4Ever через MCP, тож нічого не губиться в специфікації, скопійованій і вставленій вручну. Наша <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">документація Think MCP</a> пояснює, як підключити Claude, Codex і Cursor.</p>
<p class="mt-4"><strong>Підключіть Cursor один раз.</strong> У проєкті відкрийте «MCP та інструменти» й створіть токен доступу. Додайте сервер Think4Ever до налаштувань MCP у Cursor, перезапустіть Cursor і перевірте, що інструменти Think4Ever завантажилися. Кроки ті самі, що й у нашому посібнику <a href="/uk/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Проєктуйте в Think, програмуйте в Codex</a>.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="Think4Ever дає фрагмент для налаштування Cursor. Ваш токен показується лише один раз." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever дає фрагмент для налаштування Cursor. Ваш токен показується лише один раз.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="Think4Ever, підключений у Cursor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever, підключений у Cursor.</figcaption>
</figure>
<p class="mt-4"><strong>Скопіюйте бриф на збирання.</strong> У розділі «Дизайни інтерфейсу» натисніть «Створити інтерфейс» і скопіюйте бриф. Він наказує агентові завантажити концепцію, технічні вимоги та дизайни екранів, перш ніж писати будь-який код.</p>
<p class="mt-4"><strong>Почніть із порожньої теки.</strong> Ми відкрили у Cursor нову теку, вставили бриф і дозволили Cursor підтягнути дизайн.</p>
<p class="mt-4">Далі Cursor створив застосунок на Node.js і Express із базою даних MySQL та фронтендом на чистому JavaScript. Він підключив джерела даних і побудував кожен екран за затвердженими дизайнами. Збирання відбувається в Cursor, тож не витрачає кредитів Think4Ever.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor створює панель за дизайном із think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor створює панель за дизайном із Think4Ever.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Повернення коду</h3>
<p>Щоб дизайн і код залишалися синхронними, ми підключили проєкт до GitHub через контроль версій Think4Ever. Один push із Cursor і один pull у Think4Ever — і Think4Ever прочитав код та зіставив те, що збудував Cursor.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Код панелі на GitHub." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Код панелі на GitHub.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="Think4Ever зчитує код назад і зіставляє його з дизайном." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever зчитує код назад і зіставляє його з дизайном.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Як усе поєднується: кожне джерело потрапляє в одну базу даних, перш ніж панель її прочитає." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Як усе поєднується: кожне джерело потрапляє в одну базу даних, перш ніж панель її прочитає.</figcaption>
</figure>
<p class="mt-4">Think4Ever також перевірив код за нашими власними правилами збирання. Він зауважив, що всі маршрути API лежать в одному серверному файлі замість окремих тек. Для внутрішнього інструмента це наразі нормально, а наш огляд зміцнення перед продакшеном підкаже, чи розділяти його, поки він не розрісся.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Крок 3: звірте з дизайном</h2>
<p>Оскільки дизайн живе в Think4Ever, на запитання «чи готово?» є чітка відповідь. Ми попросили Cursor звірити свою роботу з планом:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Для кожного екрана в дизайнах є сторінка</li>
<li>Визначення метрик у коді збігаються з тими, що ми погодили</li>
<li>Ролі дотримуються: читачі не можуть редагувати дані чи синхронізувати джерела</li>
<li>Кожна діаграма має стани порожнього екрана, завантаження та помилки</li>
<li>Тести та збирання проходять із чистої копії</li>
</ul>
<p class="mt-4">Коли код відхилявся, ми не сперечалися з агентом. Ми казали йому заново завантажити відповідні екрани й правила з Think4Ever і виправити розбіжність. Коли хотіли змін, спершу вносили їх у дизайн, а потім доручали Cursor перезібрати за оновленим брифом.</p>
<p class="mt-4">Від першого запиту до панелі, якою команда користується щодня, минуло два дні, враховуючи зміни, які учасники команди вносили паралельно.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Один дизайн, багато агентів програмування</h2>
<p>Панель — не одноразовий випадок. Кожен внутрішній інструмент, який ми створюємо, слідує тому самому циклу: проєктувати в Think4Ever, збирати тим агентом програмування на основі ШІ, що підходить до завдання, і звіряти результат із дизайном.</p>
<p class="mt-4">Це дає змогу обирати агента для кожного проєкту, не змінюючи того, як ми працюємо: Cursor, коли хочемо залишитися в редакторі, Codex для довгих автономних запусків і Claude, щоб переглянути інструмент і знайти прогалини в його логіці. Щоб натомість використати Claude Code як виконавця, дивіться наш посібник <a href="/uk/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Проєктуйте в Think, програмуйте в Claude</a>. Дизайн, правила та контрольний список залишаються тими самими.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Один дизайн у Think4Ever живить кожного агента програмування." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Один дизайн у Think4Ever живить кожного агента програмування.</figcaption>
</figure>
<p class="mt-4">Серед інших інструментів, створених так, — інструмент для нашої програми ранніх розробників і Research Hub, що відстежує, що ми зробили і чого ще бракує.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Що ми винесли</h2>
<p><strong>Визначайте метрики до коду.</strong> Більшість помилок панелей — це помилки визначень. Домовленість про те, що вважати активним користувачем, під час збору вимог заощадила нам переробки.</p>
<p class="mt-4"><strong>Змінюйте дизайн, а не запит.</strong> Коли щось треба змінити, оновіть це в Think4Ever і перезберіть. Дизайн лишається джерелом істини.</p>
<p class="mt-4"><strong>Тримайте бриф актуальним.</strong> Копіюйте його знову щоразу, коли змінюєте дизайн або перемикаєте проєкт, інакше агент працюватиме зі старою версією.</p>
<p class="mt-4"><strong>Ставтеся до токенів як до паролів.</strong> Тримайте їх подалі від коду та знімків екрана й відкликайте будь-який, що витік.</p>
<p class="mt-4"><strong>Використовуйте кожен інструмент за призначенням.</strong> Агентів на основі ШІ більше, ніж будь-коли. Уся робота — знати, який підходить для якого завдання, і з'єднати їх. Think4Ever полегшує це з'єднання та не дає контексту загубитися.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Спробуйте самі</h2>
<p>Оберіть один внутрішній інструмент, який ви відкладали. Спроєктуйте його в Think4Ever, підключіть улюбленого агента програмування й дозвольте йому збирати за брифом. Ви можете <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">почати безкоштовно</a>, з 500 кредитами.</p>
<p class="mt-4">Хочете покрокове налаштування? Дивіться наш посібник <a href="/uk/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Проєктуйте в Think, програмуйте в Codex</a>. Ті самі кроки працюють і для Cursor.</p>
</section>
</div>
