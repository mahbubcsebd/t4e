---
title: "Живий план у дії"
description: "Як використовувати артефакти проєктування, які створює Think4Ever, за етапами життєвого циклу розробки та ролями: вимоги, процеси, правила, дані, архітектура, дизайн інтерфейсу та звіти про готовність."
seoDescription: "Як використовувати артефакти дизайну Think4Ever за етапами та ролями: вимоги, процеси, правила, дані, архітектура, інтерфейс і звіти."
category: "Дизайн і розробка"
readTime: "8 хв читання"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Огляд</h2>
<p>Кожен проєкт у Think4Ever створює живий план: вимоги, процеси, правила, дані, архітектуру та екрани, усе пов'язане між собою й доступне для рецензування. <strong>Цей посібник про те, що робити з цими артефактами, коли вони в вас є</strong>: які з них важливі на кожному етапі розробки, хто що має відкривати і що це заощаджує команді.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Шлях розробки:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Бізнес-намір</span>
<span class="text-gray-400">або</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Наявний код</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Живий план</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Збірка будь-яким агентом</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Перевірка та зміцнення</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Безпечні зміни</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">ШІ здешевив код. План робить його правильним.</h2>

<p>Агенти програмування працюють із тим, що є в їхній сесії. Кожна людина бачить лише свій фрагмент системи. Артефакти проєктування Think4Ever — це спільний запис, з якого читають і люди, і агенти, тож рішення, ухвалене на рецензії вимог, — це те саме рішення, за яким агент будує застосунок через три тижні.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Ясність</h3>
<p class="text-sm text-gray-600">Усі бачать одну й ту саму систему в поданні, що відповідає їхній ролі: процес для аналітика, ERD для інженера, оцінку готовності для керівника.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Узгодженість</h3>
<p class="text-sm text-gray-600">Кожен агент і кожен розробник будують за тією самою перевіреною специфікацією, яку через MCP отримують Claude Code, Cursor, Codex або власні агенти Think4Ever.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Контроль</h3>
<p class="text-sm text-gray-600">Зміни спершу перевіряються на відповідність затвердженим правилам і процесам, тож конфлікт виявляється на рецензії, а не в продакшені.</p>
</div>
</div>

<p class="mt-4">Ті самі артефакти виходять незалежно від того, починаєте ви з одного речення бізнес-наміру (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) чи з репозиторію (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>). Саме тому вони корисні протягом усього життєвого циклу: нові розробки та успадковані системи в підсумку описані однаково.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Що є в плані і на яке запитання відповідає кожен артефакт</h2>

<p>Тринадцять артефактів у п'яти родинах. Кожна картка називає запитання, яке вона розв'язує, як її використовувати і кому вона дає найбільше.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Намір <span class="text-sm font-normal text-gray-500 ml-2">Що ми будуємо і для кого?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Вимоги</h4>
<span class="text-xs text-gray-500">tab &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Чи ми домовилися про мету, перш ніж хтось написав код?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Містить</strong> Цілі, ролі користувачів, епіки, функції та користувацькі історії, створені ThinkBrain за вашою метою та відповідями, а потім затверджені вами.</div>
<div><strong class="text-gray-900 block font-semibold">Для чого</strong> зняти позначки з небажаного обсягу, зафіксувати MVP і дати кожному наступному артефакту єдине джерело, з якого він походить.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Для кого:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Бізнес-менеджер</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Керівник</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Карта концепції</h4>
<span class="text-xs text-gray-500">tab &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Які тут великі частини і як вони пов'язані?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Містить</strong> Блоки концепції для кожного екрана та будівельного елемента, згруповані за модулями, кожен із простим описом, полями, діями, зв'язками та етапом дорожньої карти.</div>
<div><strong class="text-gray-900 block font-semibold">Для чого</strong> перевірити, чи дизайн функціонально повний, зіставити залежності та ввести людину в курс справи без читання коду.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Для кого:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Архітектор</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Розробник</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Бізнес-менеджер</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Функціональна архітектура</h4>
<span class="text-xs text-gray-500">tab &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Що цей застосунок насправді робить від початку до кінця?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Містить</strong> Усі екрани та процеси, зіставлені від початку до кінця як єдина концепція застосунку.</div>
<div><strong class="text-gray-900 block font-semibold">Для чого</strong> провести зацікавлених осіб по всьому продукту в одному поданні або зрозуміти успадкований застосунок, не відкриваючи код.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Для кого:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Бізнес-менеджер</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Архітектор</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Партнер</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Поведінка <span class="text-sm font-normal text-gray-500 ml-2">Як це має працювати і що має завжди бути істинним?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Бізнес-процеси</h4>
<span class="text-xs text-gray-500">tab &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Що відбувається крок за кроком, коли користувач це робить?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Містить</strong> Кожен процес від тригера до результату: учасники, пронумеровані кроки, рішення, шляхи успіху й невдачі та дані, яких це стосується.</div>
<div><strong class="text-gray-900 block font-semibold">Для чого</strong> знайти прогалини в UX до збірки та виводити тестові сценарії прямо зі шляхів успіху й невдачі.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Для кого:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Бізнес-менеджер</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Розробник</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Бізнес-правила</h4>
<span class="text-xs text-gray-500">tab &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Яка логіка керує бізнесом незалежно від коду?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Містить</strong> Опис простою мовою та короткий вираз, тип правила, серйозність, етап дорожньої карти, пов'язані об'єкти й процеси та поведінка у разі порушення.</div>
<div><strong class="text-gray-900 block font-semibold">Для чого</strong> переглянути з власником бізнесу, виявити логіку, яку ніхто не записав, і перевірити запропоновані зміни на відповідність затвердженому наміру.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Для кого:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Бізнес-менеджер</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Безпека</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Розробник</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Ролі та дозволи</h4>
<span class="text-xs text-gray-500">tab &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Хто що може бачити й робити?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Містить</strong> Типи користувачів і дозволені дії, що утворюють список контролю доступу для фронтенду та API.</div>
<div><strong class="text-gray-900 block font-semibold">Для чого</strong> узгодити доступ ще до появи коду, а потім тестувати й аудитувати за ним.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Для кого:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Безпека</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Архітектор</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Структура <span class="text-sm font-normal text-gray-500 ml-2">З чого це складається і куди рухаються дані?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Об'єкти даних</h4>
<span class="text-xs text-gray-500">tab &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Які іменники цієї системи?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Містить</strong> Сутності з полями, типами та ключами й зв'язки між ними (наприклад, тварина належить до категорії; замовлення на тварину).</div>
<div><strong class="text-gray-900 block font-semibold">Для чого</strong> дати кожному агентові справжню схему, щоб жоден не вигадував власної.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Для кого:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Розробник</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Архітектор</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Карти інтеграцій та API</h4>
<span class="text-xs text-gray-500">tab &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«З чим ми взаємодіємо поза системою?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Містить</strong> Зовнішні системи (платежі, моделі ШІ, ідентифікація), точки обміну даними, кінцеві точки API, події життєвого циклу та конфігурація.</div>
<div><strong class="text-gray-900 block font-semibold">Для чого</strong> завчасно помітити ризики сторонніх сервісів і зміни контрактів та спланувати середовища.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Для кого:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Архітектор</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Безпека</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Розробник</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Технічна архітектура та діаграми</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Як це побудовано і як рухаються дані?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Містить</strong> Компоненти за рівнями, пов'язані з вихідними файлами, плюс діаграми (ERD, DFD, безпека, інфраструктура, послідовності, стек).</div>
<div><strong class="text-gray-900 block font-semibold">Для чого</strong> переглядати проєктні рішення, інформувати аудиторів і постійно тримати діаграми в узгодженні з кодом.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Для кого:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Архітектор</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Безпека</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Керівник</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Досвід <span class="text-sm font-normal text-gray-500 ml-2">Що побачать люди?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Дизайн інтерфейсу</h4>
<span class="text-xs text-gray-500">tab &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Чи це той продукт, який ми затвердили, перш ніж платити за його збірку?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Містить</strong> Один екран на кожен блок концепції, інтерактивний перегляд усіх екранів, подання для комп'ютера, планшета й телефона, правки «вкажи й попроси».</div>
<div><strong class="text-gray-900 block font-semibold">Для чого</strong> отримати схвалення вигляду й послідовності дій на ранньому етапі; агенти програмування будують екран за екраном за запланованим інтерфейсом.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Для кого:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Бізнес-менеджер</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Розробник</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Керівник</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Постачання та гарантії <span class="text-sm font-normal text-gray-500 ml-2">Що ми випускаємо, в якому порядку і чи воно готове?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Документи з вимогами</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Що надіслати зацікавленій особі, яка не заходитиме в систему?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Містить</strong> Concept Summary, Functional Spec, Technical Spec і Database Design, що перегенеровуються з живого плану.</div>
<div><strong class="text-gray-900 block font-semibold">Для чого</strong> передавати спонсорам, клієнтам і аудиторам формальні специфікації, що відповідають тому, що справді збудовано.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Для кого:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Керівник</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Партнер</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Бізнес-менеджер</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Етапи дорожньої карти та план збірки</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Що ми будуємо спершу і хто це будує?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Містить</strong> Етапи, виведені з дизайну, і план для рецензування, де кожен крок називає сторінки, API, агента та цільовий екран.</div>
<div><strong class="text-gray-900 block font-semibold">Для чого</strong> випускати частинами, затверджувати план, перш ніж щось запуститься, і відстежувати прогрес крок за кроком.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Для кого:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Бізнес-менеджер</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Архітектор</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Керівник</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Звіт про готовність до продакшену</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Чи безпечно показувати це справжнім користувачам?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Містить</strong> 39 перевірок за 9 стовпами з висновками, оцінкою готовності та класом від A до E, з передачею Fix findings через MCP.</div>
<div><strong class="text-gray-900 block font-semibold">Для чого</strong> ставити бар'єр перед випуском, розставляти пріоритети виправлень за серйозністю та зберігати докази того, що було перевірено.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Для кого:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Безпека</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Керівник</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Архітектор</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Який артефакт на якому етапі приносить користь</h2>

<p>План — це не результат етапу проєктування, який кладуть на полицю. Більшість артефактів продовжують працювати під час збірки, тестування та змін.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Умовні позначки:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Основний:</strong> артефакт визначає рішення на цьому етапі
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Допоміжний:</strong> до нього звертаються або звіряються з ним
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Артефакт</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Пошук і визначення</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Проєктування</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Збірка</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Тестування та перевірка</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Випуск і зміцнення</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Експлуатація та зміни</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Вимоги</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Карта концепції</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Функціональна архітектура</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Бізнес-процеси</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Бізнес-правила</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Ролі та дозволи</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Об'єкти даних</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Карти інтеграцій та API</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Технічна архітектура та діаграми</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Дизайн інтерфейсу</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Документи з вимогами</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Дорожня карта та план збірки</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Звіт про готовність до продакшену</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Допоміжний"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основний"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Шість моментів, коли план окупається</h2>

<p>Для кожного етапу: момент, у якому ви перебуваєте, артефакти, які варто відкрити, що з ними робити і що отримує команда. Екрани взято зі справжніх проєктів Think4Ever; натисніть на будь-який, щоб збільшити.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Етап 1 &middot; Пошук і визначення</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Перетворіть бізнес-мету на обсяг, який підписують усі</h3>
<p class="text-sm italic text-gray-600 mb-4">У вас є ідея, бриф або беклог у Jira і кімната людей, кожна з яких уявляє щось своє.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Сформулюйте мету як результат.</strong> «Клієнти можуть запитувати повернення коштів, менеджери розглядають винятки, кожне рішення залишається видимим для клієнта». Додайте специфікації або імпортуйте з Jira, якщо вони є.</li>
<li><strong>Дайте відповіді на запитання ThinkBrain</strong> у Requirements Analysis. Використовуйте <em>Let AI decide</em>, де вагаєтеся, і переглянете його вибір пізніше.</li>
<li><strong>Разом перегляньте згенеровані вимоги:</strong> цілі, ролі, епіки, користувацькі історії. Зніміть позначки з того, що поза обсягом, а потім натисніть Approve &amp; Build.</li>
<li><strong>Прочитайте бізнес-правила вголос</strong> разом із власником бізнесу. Це рішення, які найчастіше залишаються неявними.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Що ви отримуєте</span>
Затверджене визначення продукту простою мовою, з якого виводиться кожен наступний артефакт і кожен агент. Розбіжності проявляються на рецензії, а не на демо спринту.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Екран Design an application із запитанням, чого має досягти застосунок, полем для бізнес-мети та готовими проєктами рішень" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Почніть з результату.</strong> Поле для мети плюс 299 готових проєктів рішень, від яких можна відштовхнутися.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Рецензія вимог зі згенерованими користувацькими історіями, прапорцями та кнопкою Approve and Build" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Затвердьте, перш ніж щось будувати.</strong> Ролі, епіки та користувацькі історії, кожну з яких можна позначити.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Етап 2 &middot; Проєктування</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Побачте всю систему, перш ніж платити за її збірку</h3>
<p class="text-sm italic text-gray-600 mb-4">Вимоги затверджено. Тепер питання в тому, чи дизайн повний, узгоджений і реалізовний.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Відкрийте підсумок Concept Ready.</strong> Він підраховує, що було створено: блоки концепції, об'єкти даних, процеси, правила, інтеграції та ролі.</li>
<li><strong>Пройдіть бізнес-процеси</strong> основних сценаріїв. Перевірте, що кожне рішення має і шлях успіху, і шлях невдачі та що кожен крок працює з правильними даними.</li>
<li><strong>Згенеруйте екрани інтерфейсу</strong>, по одному на блок концепції, і натисніть Preview Designs, щоб клікати по продукту як по макету.</li>
<li><strong>Перегляньте архітектуру та об'єкти даних</strong> разом із технічним лідом. Виправляйте все тут, через чат або безпосередньо, поки це ще дешево.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Що ви отримуєте</span>
Погляд на застосунок з усіх боків до початку розробки: бізнес-намір, технічна специфікація, вигляд і поведінка та операційні процеси, пов'язані так, що зміна в одному відображається в інших.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Діалог Concept Ready над картою концепції з кількістю блоків концепції, об'єктів даних, процесів, правил, інтеграцій та ролей" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> Для прикладу з плануванням пенсії — 75 елементів плану з одного абзацу наміру.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Полотно бізнес-процесів із кроками процесу та гілками" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Бізнес-процеси</strong> із рішеннями та даними на кожному кроці.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="Вкладка UI Designs із сіткою згенерованих екранів" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Дизайн інтерфейсу:</strong> один екран на блок концепції.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Етап 3 &middot; Збірка</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Дайте кожному агентові програмування ту саму перевірену специфікацію</h3>
<p class="text-sm italic text-gray-600 mb-4">Ось-ось почнуть писати код, можливо, кількома людьми й кількома агентами одночасно.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Оберіть, хто будує.</strong> Агенти Think4Ever на платформі або Claude Code, Cursor, Codex та інші інструменти MCP за вашою власною підпискою. У будь-якому разі план — це машиночитна специфікація.</li>
<li><strong>Підключіть свого агента один раз</strong> через MCP &amp; Tools. Тоді він читає концепції, процеси, правила, об'єкти даних та екрани, а не вгадує їх.</li>
<li><strong>Плануйте за етапами дорожньої карти.</strong> Позначте лише ті етапи, що будуються зараз, натисніть Draft plan і перегляньте сторінки, API, дані, агента та цільовий екран кожного кроку перед Confirm and run.</li>
<li><strong>Будуйте екран за екраном</strong> за запланованим інтерфейсом. Команди, що пропускають дизайн інтерфейсу, дозволяють інструменту програмування вигадувати екрани, і це помітно.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Що ви отримуєте</span>
Агенти реалізують задану систему, а не вигадують її. В одній сесії Claude Code агент отримав із Think4Ever ERD із 23 сутностей та іменовані правила й писав код відповідно до них, без повторних пояснень.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Діалог Review plan зі списком кроків збірки, сторінок, API та агентів" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Перегляньте план.</strong> Кожен крок називає, що він будує і який агент це робить. Нічого не запускається, доки ви не підтвердите.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Діалог How do you want to build it із Claude Code, Cursor, Codex та агентами Think4Ever" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Ваш агент, наш план.</strong> Зовнішні інструменти не витрачають кредитів Think4Ever.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Think MCP Server, що підключається до Claude Code, Codex, Cursor, VS Code, Gemini CLI та Devin" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> віддає план будь-якому клієнтові MCP.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Етап 4 &middot; Тестування та перевірка</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Тестуйте за тим, що затверджено, а не за тим, що закодовано</h3>
<p class="text-sm italic text-gray-600 mb-4">Застосунок працює. Працюючий застосунок — це результат збірки, а не доказ того, що виконано кожну вимогу.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Перетворіть процеси на тестові сценарії.</strong> Тригер, учасники, кроки та шляхи невдачі кожного процесу — це готовий план тесту.</li>
<li><strong>Тестуйте шлях порушення кожного правила.</strong> Правила точно визначають, що має статися, коли їх порушено (відхилити з кодом 400, повторно автентифікувати, переформатувати), тож очікуваний результат уже записано.</li>
<li><strong>Перевіряйте доступ за ролями та дозволами,</strong> по одній ролі за раз.</li>
<li><strong>Порівнюйте збудовані екрани з дизайном інтерфейсу</strong> і заводьте розбіжності як задачі з доданим контекстом плану.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Що ви отримуєте</span>
Простежуваний зв'язок від затвердженого правила до результату тесту. Власний приклад сайту Think4Ever: вікно повернення коштів, затверджене на 24 години, але реалізоване на 48, виявляється до випуску, а не після скарги клієнта.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Список бізнес-правил із типом правила, серйозністю, етапом, виразом, пов'язаними об'єктами й процесами та поведінкою у разі порушення" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Бізнес-правила, Petstore.</strong> «Ім'я користувача — унікальний бізнес-ключ»: вираз <code>!exists(user, user.username)</code>, пов'язаний із реєстрацією та профілем, у разі порушення відхиляється з кодом 400.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Панель деталей бізнес-процесу з тригером, учасниками та пронумерованими кроками" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Деталі процесу.</strong> Pet Search &amp; Discovery: перевірити статус, виконати запит, повернути список або 400. Це і є тестовий випадок.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Етап 5 &middot; Випуск і зміцнення</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Ухваліть рішення «випускати чи ні» на основі доказів</h3>
<p class="text-sm italic text-gray-600 mb-4">Хтось має поставити підпис. Сьогодні це часто рішення «на відчуття» щодо коду, який ніхто повністю не переглянув.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Запустіть Production Hardening.</strong> По одному агентові-рецензенту на стовп читає концепцію, дерево файлів і код, а потім оцінює 39 перевірок.</li>
<li><strong>Спершу прочитайте підсумок.</strong> Він простою мовою називає найтерміновіше виправлення ще до чек-листа.</li>
<li><strong>Натисніть Fix findings,</strong> щоб передати невдалі перевірки агентам Think4Ever або власному агентові через MCP, а потім запустіть знову.</li>
<li><strong>Перебудуйте документи з вимогами,</strong> щоб специфікації, які ви передаєте спонсору, клієнту чи аудитору, відповідали випуску.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Що ви отримуєте</span>
Оцінка готовності, клас і список висновків, які можна експортувати й зберегти, замість запевнень на нараді.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Звіт про готовність до продакшену для Natter: оцінка 57, клас D, 2 невдалі перевірки, 15 попереджень, 5 пройдених і чек-лист безпеки" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Звіт про готовність Natter.</strong> 86 файлів переглянуто менш як за шість хвилин: оцінка 57, клас D. Головний висновок, SEC-03, — відсутня авторизація на стороні сервера: будь-який підключений користувач міг видати себе за будь-кого.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Сторінка Requirements Documents із картками Concept Summary, Functional Specification, Technical Specification та Database Design" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Документи з вимогами</strong>, кожен з Open і Rebuild, перегенеровані з поточного плану.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Етап 6 &middot; Експлуатація та зміни</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Змінюйте наявну систему, не ламаючи її</h3>
<p class="text-sm italic text-gray-600 mb-4">Застосунок працює або успадкований, а люди, які його писали, можливо, вже пішли. Кожна зміна — це ризик.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Зіставте код.</strong> Оберіть Analyze existing code, вкажіть репозиторій і гілку. Вихідний репозиторій не змінюється.</li>
<li><strong>Вводьте в курс справи через описи.</strong> Нові учасники команди спершу читають описи екранів і бізнес-процеси, а потім архітектуру. Це набагато швидше, ніж читати код.</li>
<li><strong>Плануйте зміну в плані.</strong> Відредагуйте блок, його елементи, зв'язки чи етап, а потім перевірте, яких процесів, правил і об'єктів це стосується.</li>
<li><strong>Скануйте знову після зовнішніх змін.</strong> Якщо код змінився поза Think4Ever, нове сканування повертає план в узгодженість.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Що ви отримуєте</span>
Відновлена документація для систем, які її не мали, швидше введення в курс справи та перевірка впливу змін до того, як вони потраплять у код.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="Екрани та блокова архітектура OpenAPI Petstore, згруповані за модулями, із шляхом клієнта" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore, зіставлений із коду.</strong> Чотири модулі та шлях клієнта: авторизуватися, переглянути каталог, відкрити тварину, оформити замовлення та керувати ним.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Технічна архітектура застосунку з компонентами, згрупованими за рівнями" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Технічна архітектура</strong> за рівнями, кожен блок пов'язаний зі своїми файлами.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Діалог Edit Block з етапом, елементами та зв'язками" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Редагування блока:</strong> етап, елементи та зв'язки.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Той самий план, різний перший клік</h2>

<p>Персони відповідають чернетці проєкту «Цінність і відмінності». Кожна панель каже, про що людина насправді питає, які артефакти відкрити першими, коротку послідовність дій і що вона зможе заявити потім.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Бізнес-лідер &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">«Чи отримуємо ми контроль і віддачу від того, що витрачаємо на розробку із ШІ?»</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Відкрийте спершу:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Звіт про готовність до продакшену</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Документи з вимогами</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Етапи дорожньої карти</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Перевіряйте оцінку готовності та клас на кожному кандидаті на випуск.</li>
<li>Читайте Concept Summary для програм, які ви спонсоруєте.</li>
<li>Просіть етапи дорожньої карти до бюджету, а не після.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Результат:</strong> Єдиний керований запис для команд, постачальників і агентів; знання, що залишаються в компанії; докази напохваті, коли питають аудитори чи клієнти.</p>
<p class="text-xs italic text-gray-500 mt-2">«Масштабуйте розробку із ШІ, не втрачаючи контролю над тим, що будується.»</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Бізнес-менеджер &middot; власник продукту, бізнес-аналітик, менеджер постачання</div>
<p class="italic text-sm text-gray-600 mb-4">«Чи те, що буде випущено, відповідатиме затвердженому?»</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Відкрийте спершу:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Вимоги</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Бізнес-процеси</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Бізнес-правила</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Дизайн інтерфейсу</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Затверджуйте вимоги й знімайте позначки з того, що поза обсягом.</li>
<li>Проходьте основні процеси й клікайте по перегляду інтерфейсу разом із зацікавленими особами.</li>
<li>Переглядайте серйозність і поведінку у разі порушення для кожного правила, а потім затверджуйте план збірки за етапами.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Результат:</strong> Те, що випущено, відповідає затвердженому, з меншою кількістю пізніх сюрпризів і простежуваним зв'язком від правила до коду.</p>
<p class="text-xs italic text-gray-500 mt-2">«Затвердьте намір. Знайте, що його збудовано.»</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Архітектор &middot; технічний лід</div>
<p class="italic text-sm text-gray-600 mb-4">«Як зберегти цілісність дизайну, коли код пишуть десять агентів?»</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Відкрийте спершу:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Технічна архітектура</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Об'єкти даних</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Карти інтеграцій</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Карта концепції</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Переглядайте архітектуру за рівнями та ERD до початку збірки.</li>
<li>Підключіть агентів команди через MCP, щоб вони читали ті самі контракти.</li>
<li>Перевіряйте вплив у плані перед затвердженням зміни; запускайте зміцнення перед кожним випуском.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Результат:</strong> Архітектура, яку не просто задокументовано, а яку дотримано, та безпечний рефакторинг і модернізація застарілих систем.</p>
<p class="text-xs italic text-gray-500 mt-2">«Ваша архітектура, що дотримується в кожного агента.»</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Розробник</div>
<p class="italic text-sm text-gray-600 mb-4">«Чому я знову пояснюю цей продукт кожному агентові?»</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Відкрийте спершу:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Карта концепції та описи</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Об'єкти даних</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Бізнес-правила</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Дизайн інтерфейсу</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Один раз підключіть Claude Code, Cursor або Codex до проєкту.</li>
<li>Попросіть агента отримати концепцію, схему та правила, перш ніж писати код.</li>
<li>У успадкованому репозиторії спершу читайте описи блоків і процеси.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Результат:</strong> Менше повторних запитів і переробок, агенти, що перестають вигадувати схеми, і знайомство з незнайомим кодом без читання рядок за рядком.</p>
<p class="text-xs italic text-gray-500 mt-2">«Годі пояснювати свій продукт кожному агентові.»</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Безпека &middot; Ризики та відповідність</div>
<p class="italic text-sm text-gray-600 mb-4">«Що це мало робити і чи можу я довести, що воно це робить?»</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Відкрийте спершу:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Бізнес-процеси</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Бізнес-правила</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ролі та дозволи</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Звіт про готовність</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Виводьте тестові випадки зі шляхів невдачі процесів і порушень правил.</li>
<li>Тестуйте доступ по одній ролі за матрицею дозволів.</li>
<li>Використовуйте DFD, діаграми безпеки та звіт про зміцнення як докази для рецензії.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Результат:</strong> Документація, потоки даних і пов'язані правила для коду, який вони не писали, та висновки, ранжовані за серйозністю.</p>
<p class="text-xs italic text-gray-500 mt-2">«Перевіряйте систему, а не лише зміни.»</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Консалтинговий і партнер із постачання</div>
<p class="italic text-sm text-gray-600 mb-4">«Як постачити керований результат і чисто передати його?»</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Відкрийте спершу:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Функціональна архітектура</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Документи з вимогами</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">План збірки</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Зіставте наявну систему клієнта в перший тиждень.</li>
<li>Узгоджуйте обсяг та етапи на плані, а не в слайдах.</li>
<li>Передавайте план і перебудовані специфікації разом із кодом.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Результат:</strong> Повторюваний метод постачання, який можна продавати як результат, із чистою передачею знань клієнтові.</p>
<p class="text-xs italic text-gray-500 mt-2">«Зрозуміти, закодувати, побудувати, керувати.»</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Три проєкти від початку до кінця</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Із наміру</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">ШІ-планувальник пенсії</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Один абзац: персональний застосунок для планування пенсії, що радить як професійний інвестиційний банкір. Після повного дослідження та одного затвердження ThinkBrain створив наведений нижче план.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">блоки</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">об'єкти даних</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">процеси</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">правила</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">інтеграції</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ролі</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 екрани, від Login до Scenario Modeling і Admin Console, у трьох етапах дорожньої карти. Агенти виконали 22-кроковий план до запуску.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">З наявного коду</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Публічний API на Spring Boot для тварин, замовлень і користувачів, імпортований із GitHub (26 файлів). Ніхто не писав проєктного документа; Think4Ever відновив його.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">екрани</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">процеси</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">правила</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">об'єкти</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ролі</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">модулі</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Правила на кшталт «Ім'я користувача унікальне» та «Токен сесії спливає через 1 год» відновлено одразу простою мовою для підтвердження.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Production Hardening</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Месенджер Natter</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Фронтенд месенджера на React, створений у Lovable. Він виглядав завершеним. Рецензія готовності показала інше.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">готовність</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">клас</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">файли</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">невдалі</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">попередження</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">пройдені</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Особу повністю передавав клієнт, тож будь-хто міг видати себе за будь-кого. Передано агентові просто через Fix findings.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Project Structure Map, що заповнюється за доменами під час аналізу коду" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Карта структури</strong> заповнюється за доменами під час аналізу Petstore.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Опис екрана простою мовою: де він розташований і хто ним користується" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Опис блока:</strong> що тут можна робити, хто цим користується, що варто знати.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Об'єкти даних Pet, User, Order, Category і Tag зі зв'язками" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Об'єкти даних:</strong> Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Галерея Technical Diagrams із картками стека, безпеки, інфраструктури, ERD, DFD та інших діаграм" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Галерея <strong>технічних діаграм</strong> (режим Dev).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Що змінюється, коли артефакти проєктування працюють</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Момент</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Без живого плану</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>З артефактами Think4Ever</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Початок проєкту</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Вимоги в слайдах і тікетах, які кожна команда трактує по-різному</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Затверджені цілі, ролі, епіки та історії, з яких виводиться кожен наступний артефакт</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Рецензія дизайну</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Діаграма, намальована один раз і застаріла вже до наступного спринту</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Концепція, процеси, дані та екрани створюються разом і залишаються пов'язаними</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Сесія агента</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Перша частина кожної сесії йде на повторний опис моделі даних і правил</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Агент отримує схему, правила та екрани через MCP і будує за ними</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Тестування</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Тестові випадки відтворюють із написаного коду</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Тестові випадки беруть із затверджених процесів і шляхів порушення правил</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Випуск</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Рішення «випускати чи ні» на основі впевненості</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Оцінка готовності, клас і ранжовані висновки, а виправлення передаються агентам</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Зміни та введення в курс справи</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Читати код, питати тих, хто залишився</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Читати описи та процеси, перевіряти вплив у плані, скануючи знову, щоб залишатися в узгодженні</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Джерела та примітки</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Описи артефактів:</strong> документація think4ever.com (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Create a New Project</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Designer introduction</a>), Посібник користувача Think4Ever v1.1 та практичні посібники <a href="/uk/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Як створити застосунок із наміру в Think4Ever</a>, <a href="/uk/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Як перетворити наявний код на живий план</a> і <a href="/uk/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Як проєктувати в Think і кодувати в Claude</a>.</li>
<li><strong>Приклади та кількості:</strong> узято з цих посібників, білої книги Production Hardening (Natter) та білої книги <em>One Spec, Every Agent</em> (сесія Claude Code). Приклад повернення коштів 24 проти 48 годин узято зі сторінки «Як це працює» на think4ever.com.</li>
<li><strong>Персони, результати та меседжі:</strong> походять із чернетки проєкту «Цінність і відмінності». Послідовності дій для персон і карта етапів — це рекомендації, написані для цього посібника, а не автоматична поведінка продукту.</li>
<li><strong>Знімки екрана:</strong> знімки технічних діаграм і документів з вимогами взято з посібника користувача й показують попередній інтерфейс режиму Dev.</li>
</ul>
</section>

</div>
