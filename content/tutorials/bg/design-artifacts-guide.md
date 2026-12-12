---
title: "Въвеждане на плана в действие"
description: "Как да използвате дизайнерските артефакти, генерирани от Think4Ever, по фази на SDLC и роли: изисквания, процеси, правила, данни и архитектура."
category: "Дизайн и разработка"
readTime: "8 мин четене"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Общ преглед</h2>
<p>Всеки проект в Think4Ever създава Жив план: изисквания, процеси, правила, данни, архитектура и екрани — всички свързани помежду си и достъпни за преглед. <strong>Това ръководство разглежда какво правите с тези артефакти, след като вече ги имате</strong>: кои от тях са важни във всяка фаза на доставката, кой трябва да отвори всеки от тях и какво спестява това на екипа.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Път на доставка:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Бизнес намерение</span>
<span class="text-gray-400">или</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Съществуващ код</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Жив план</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Изграждане с всеки агент</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Проверка и укрепване</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Безопасни промени</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">ИИ направи кода евтин. Планът го поддържа правилен.</h2>

<p>Агентите за програмиране работят с това, което е в сесията им. Всеки човек вижда собствения си дял от системата. Дизайнерските артефакти на Think4Ever са споделеният запис, от който четат и двете страни, така че решението, взето на преглед на изискванията, е същото, спрямо което агентът изгражда три седмици по-късно.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Яснота</h3>
<p class="text-sm text-gray-600">Всеки вижда една и съща система в изгледа, който отговаря на ролята му: процес за анализатора, ERD за инженера, оценка за готовност за ръководителя.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Съгласуваност</h3>
<p class="text-sm text-gray-600">Всеки агент и всеки разработчик изгражда по една и съща прегледана спецификация, извлечена през MCP в Claude Code, Cursor, Codex или собствените агенти на Think4Ever.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Контрол</h3>
<p class="text-sm text-gray-600">Промените се проверяват първо спрямо одобрените правила и процеси, така че конфликтът се появява при прегледа вместо в продукция.</p>
</div>
</div>

<p class="mt-4">Същите артефакти се получават независимо дали започвате от едно изречение за бизнес намерение (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) или от хранилище (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>). Именно това ги прави полезни през целия жизнен цикъл: новите разработки и наследените системи накрая са описани по един и същ начин.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Какво съдържа планът и на кой въпрос отговаря всеки артефакт</h2>

<p>Тринадесет артефакта в пет семейства. Всяка карта назовава въпроса, който решава, как да се използва и кой има най-голяма полза от нея.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Намерение <span class="text-sm font-normal text-gray-500 ml-2">Какво изграждаме и за кого?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Изисквания</h4>
<span class="text-xs text-gray-500">раздел &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Съгласихме ли се за целта, преди някой да напише код?&ldquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Съдържа</strong> Цели, потребителски роли, епики, функционалности и потребителски истории, генерирани от ThinkBrain от Вашата цел и отговори и одобрени от Вас.</div>
<div><strong class="text-gray-900 block font-semibold">Използвайте за</strong> Премахване на обхвата, който не искате, фиксиране на MVP и осигуряване на единен източник за всеки следващ артефакт.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Аудитория:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Бизнес мениджър</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ръководител</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Концептуална карта</h4>
<span class="text-xs text-gray-500">раздел &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Кои са големите части и как са свързани?&ldquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Съдържа</strong> Концептуални блокове за всеки екран и градивен блок, групирани по модул, всеки с резюме на разбираем език, полета, действия, връзки и фаза от пътната карта.</div>
<div><strong class="text-gray-900 block font-semibold">Използвайте за</strong> Проверка дали дизайнът е функционално завършен, картографиране на зависимости и въвеждане на нови хора без четене на код.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Аудитория:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Архитект</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Разработчик</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Бизнес мениджър</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Функционална архитектура</h4>
<span class="text-xs text-gray-500">раздел &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Какво всъщност прави това приложение от край до край?&ldquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Съдържа</strong> Всички екрани и процеси, картографирани от край до край като една единна концепция на приложението.</div>
<div><strong class="text-gray-900 block font-semibold">Използвайте за</strong> Преглед на целия продукт със заинтересованите страни в един изглед или разбиране на наследено приложение без отваряне на кода.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Аудитория:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Бизнес мениджър</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Архитект</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Партньор</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Поведение <span class="text-sm font-normal text-gray-500 ml-2">Как трябва да работи и какво винаги трябва да е вярно?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Бизнес процеси</h4>
<span class="text-xs text-gray-500">раздел &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Какво се случва стъпка по стъпка, когато потребител направи това?&ldquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Съдържа</strong> Всеки процес от задействането до резултата: участници, номерирани стъпки, решения, успешни и неуспешни пътища и засегнати данни.</div>
<div><strong class="text-gray-900 block font-semibold">Използвайте за</strong> Откриване на UX пропуски преди изграждането и извличане на тестови сценарии директно от успешните и неуспешните пътища.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Аудитория:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Бизнес мениджър</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Разработчик</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Бизнес правила</h4>
<span class="text-xs text-gray-500">раздел &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Каква логика управлява бизнеса, независимо от кода?&ldquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Съдържа</strong> Описание на разбираем език и кратък израз, тип правило, сериозност, фаза от пътната карта, свързани обекти/процеси и поведение при нарушение.</div>
<div><strong class="text-gray-900 block font-semibold">Използвайте за</strong> Преглед със собственика на бизнеса, улавяне на логика, която никой не е записал, и проверка на предложените промени спрямо одобреното намерение.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Аудитория:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Бизнес мениджър</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Сигурност</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Разработчик</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Роли и права</h4>
<span class="text-xs text-gray-500">раздел &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Кой какво може да вижда и прави?&ldquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Съдържа</strong> Видове потребители и разрешени действия, формиращи списъка за контрол на достъпа за фронтенда и API-тата.</div>
<div><strong class="text-gray-900 block font-semibold">Използвайте за</strong> Уточняване на достъпа преди съществуването на кода, а след това тестване и одит спрямо него.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Аудитория:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Сигурност</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Архитект</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Структура <span class="text-sm font-normal text-gray-500 ml-2">От какво е изградено и къде отиват данните?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Обекти от данни</h4>
<span class="text-xs text-gray-500">раздел &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Кои са съществителните в тази система?&ldquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Съдържа</strong> Същности с полета, типове и ключове, както и връзки между тях (напр. домашен любимец принадлежи към категория; поръчки на домашен любимец).</div>
<div><strong class="text-gray-900 block font-semibold">Използвайте за</strong> Предоставяне на реалната схема на всеки агент, за да не си измисля собствена.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Аудитория:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Разработчик</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Архитект</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Карти на интеграциите и API</h4>
<span class="text-xs text-gray-500">раздел &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;С какво комуникираме извън системата?&ldquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Съдържа</strong> Външни системи (плащания, ИИ модели, идентичност), точки за обмен на данни, API крайни точки, събития от жизнения цикъл и конфигурация.</div>
<div><strong class="text-gray-900 block font-semibold">Използвайте за</strong> Ранно откриване на рискове от трети страни и промени в договорите и планиране на средите.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Аудитория:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Архитект</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Сигурност</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Разработчик</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Техническа архитектура и диаграми</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Как е изградена и как се движат данните?&ldquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Съдържа</strong> Компоненти по слоеве, свързани с изходните файлове, плюс диаграми (ERD, DFD, сигурност, инфраструктура, последователност, стек).</div>
<div><strong class="text-gray-900 block font-semibold">Използвайте за</strong> Преглед на архитектурни решения, информиране на одитори и поддържане на диаграмите постоянно в крак с кода.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Аудитория:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Архитект</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Сигурност</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ръководител</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Изживяване <span class="text-sm font-normal text-gray-500 ml-2">Какво ще виждат хората?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">UI дизайни</h4>
<span class="text-xs text-gray-500">раздел &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Това ли е продуктът, който одобрихме, преди да платим за изграждането му?&ldquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Съдържа</strong> По един екран на концептуален блок, интерактивен преглед на всички екрани, изгледи за десктоп/таблет/мобилен телефон, редакции с посочване и заявка.</div>
<div><strong class="text-gray-900 block font-semibold">Използвайте за</strong> Ранно одобрение на визията и потока; агентите за програмиране изграждат екран по екран спрямо планирания UI.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Аудитория:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Бизнес мениджър</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Разработчик</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ръководител</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Доставка и гарантиране на качеството <span class="text-sm font-normal text-gray-500 ml-2">Какво пускаме, в какъв ред и готово ли е?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Документи с изисквания</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Какво да изпратя на заинтересованата страна, която няма да влезе в платформата?&ldquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Съдържа</strong> Concept Summary, Functional Spec, Technical Spec и Database Design, регенерирани от живия план.</div>
<div><strong class="text-gray-900 block font-semibold">Използвайте за</strong> Предоставяне на официални спецификации на спонсори, клиенти и одитори, които съответстват на действително изграденото.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Аудитория:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Ръководител</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Партньор</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Бизнес мениджър</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Фази на пътната карта и план за изграждане</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Какво изграждаме първо и кой го изгражда?&ldquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Съдържа</strong> Фази, извлечени от дизайна, и подлежащ на преглед план, в който всяка стъпка посочва страници, API-та, агент и целеви екран.</div>
<div><strong class="text-gray-900 block font-semibold">Използвайте за</strong> Издания на етапи, одобряване на плана преди каквото и да е изпълнение и проследяване на напредъка стъпка по стъпка.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Аудитория:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Бизнес мениджър</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Архитект</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ръководител</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Отчет за готовност за продукция</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Безопасно ли е да пуснем това пред реални потребители?&ldquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Съдържа</strong> 39 проверки в 9 стълба с констатации, оценка за готовност и клас A&ndash;E, както и предаване на Fix findings през MCP.</div>
<div><strong class="text-gray-900 block font-semibold">Използвайте за</strong> Контрол преди пускане на издание, приоритизиране на поправките по сериозност и съхранение на доказателства какво е одитирано.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Аудитория:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Сигурност</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ръководител</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Архитект</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Кой артефакт носи стойност в коя фаза</h2>

<p>Планът не е документ само за фазата на проектиране, който после да бъде забравен. Повечето артефакти продължават да работят при изграждането, тестването и промените.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Легенда:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Основен:</strong> артефактът води решенията тук
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Спомагателен:</strong> прави се справка или проверка спрямо него
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Артефакт</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Проучване и дефиниране</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Дизайн</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Изграждане</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Тестване и проверка</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Пускане и укрепване</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Експлоатация и промени</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Изисквания</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Концептуална карта</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Функционална архитектура</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Бизнес процеси</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Бизнес правила</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Роли и права</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Обекти от данни</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Карти на интеграциите и API</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Техническа архитектура и диаграми</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">UI дизайни</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Документи с изисквания</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Пътна карта и план за изграждане</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Отчет за готовност за продукция</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Спомагателен"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Основен"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Шест момента, в които планът се отплаща</h2>

<p>За всяка фаза: моментът, в който се намирате, артефактите, които да отворите, какво да направите с тях и какво получава екипът обратно. Екраните са от реални проекти в Think4Ever; натиснете който и да е, за да го увеличите.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Фаза 1 &middot; Проучване и дефиниране</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Превърнете бизнес цел в обхват, под който всеки се подписва</h3>
<p class="text-sm italic text-gray-600 mb-4">Имате идея, задание или Jira backlog и стая с хора, всеки от които си представя нещо различно.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Запишете целта като резултат.</strong> &bdquo;Клиентите могат да заявяват възстановяване на суми, мениджърите преглеждат изключенията, всяко решение остава видимо за клиента.&ldquo; Прикачете спецификации или импортирайте от Jira, ако имате такива.</li>
<li><strong>Отговорете на въпросите на ThinkBrain</strong> в Requirements Analysis. Използвайте <em>Let AI decide</em> там, където не сте сигурни, и прегледайте избора му по-късно.</li>
<li><strong>Прегледайте генерираните Requirements</strong> заедно: цели, роли, епики, потребителски истории. Махнете отметката от всичко извън обхвата и натиснете Approve &amp; Build.</li>
<li><strong>Прочетете бизнес правилата на глас</strong> със собственика на бизнеса. Те са решенията, които най-често остават недоизказани.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Какво получавате</span>
Одобрена дефиниция на продукта на разбираем език, от която произтича всеки следващ артефакт и всеки агент. Разногласията излизат на преглед, а не на спринт демо.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Екран за проектиране на приложение, който пита какво трябва да постигне приложението, с поле за бизнес цел и готови дизайни на решения" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Започнете от резултата.</strong> Полето за цел, плюс 299 готови дизайна на решения за отправна точка.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Преглед на изискванията, изброяващ генерираните потребителски истории с отметки и бутон Approve and Build" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Одобрете, преди да се изгради каквото и да било.</strong> Роли, епики и потребителски истории, всяка с възможност за избор.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Фаза 2 &middot; Дизайн</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Вижте цялата система, преди да платите за изграждането ѝ</h3>
<p class="text-sm italic text-gray-600 mb-4">Изискванията са одобрени. Сега въпросът е дали дизайнът е завършен, последователен и готов за изграждане.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Отворете резюмето Concept Ready.</strong> То преброява какво е създадено: концептуални блокове, обекти от данни, процеси, правила, интеграции и роли.</li>
<li><strong>Проследете бизнес процесите</strong> за основните потребителски пътища. Проверете дали всяко решение има както успешен, така и неуспешен път и дали всяка стъпка засяга правилните данни.</li>
<li><strong>Генерирайте UI екрани</strong> — по един за концептуален блок — и натиснете Preview Designs, за да преминете с кликвания през продукта като прототип.</li>
<li><strong>Прегледайте архитектурата и обектите от данни</strong> с техническия ръководител. Поправете всичко тук, чрез чат или директна редакция, докато все още е евтино.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Какво получавате</span>
360-градусов изглед на приложението преди разработката: бизнес намерение, техническа спецификация, визия и оперативни процеси, свързани така, че промяната в едно се отразява в останалите.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Диалог Concept Ready върху концептуалната карта с брой концептуални блокове, обекти от данни, процеси, правила, интеграции и роли" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> За примера за пенсионно планиране — 75 елемента на плана от един абзац намерение.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Платно за бизнес процеси, показващо стъпки и разклонения" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Бизнес процеси</strong> с решения и данни на всяка стъпка.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="Раздел UI Designs с мрежа от генерирани екрани" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>UI дизайни,</strong> по един екран за концептуален блок.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Фаза 3 &middot; Изграждане</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Дайте на всеки агент за програмиране една и съща прегледана спецификация</h3>
<p class="text-sm italic text-gray-600 mb-4">Предстои писане на код — вероятно от няколко души и няколко агента едновременно.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Изберете кой изгражда.</strong> Агентите на Think4Ever в платформата или Claude Code, Cursor, Codex и други MCP инструменти на Ваш собствен абонамент. Планът е машинночетима спецификация и в двата случая.</li>
<li><strong>Свържете агента си веднъж</strong> чрез MCP &amp; Tools. След това той чете концепции, процеси, правила, обекти от данни и екрани, вместо да ги отгатва.</li>
<li><strong>Планирайте по фази от пътната карта.</strong> Отбележете само фазите за изграждане сега, натиснете Draft plan и прегледайте страниците, API-тата, данните, агента и целевия екран на всяка стъпка преди Confirm and run.</li>
<li><strong>Изграждайте екран по екран</strong> спрямо планирания UI. Екипите, които пропускат UI дизайна, оставят инструмента за програмиране да измисля екраните, и това си личи.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Какво получавате</span>
Агентите реализират специфицирана система, вместо да генерират произволна. В една сесия на Claude Code агентът изтегли 23-обектна ERD диаграма и именувани правила от Think4Ever и програмира спрямо тях без повторно обясняване.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Диалог за преглед на плана с изброени стъпки, страници, API-та и агенти" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Прегледайте плана.</strong> Всяка стъпка посочва какво изгражда и кой агент го прави. Нищо не тръгва, докато не потвърдите.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Диалог Как искате да го изградите с Claude Code, Cursor, Codex и Think4Ever Agents" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Вашият агент, нашият план.</strong> Външните инструменти не използват кредити на Think4Ever.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Think MCP Server, свързан с Claude Code, Codex, Cursor, VS Code, Gemini CLI и Devin" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> предоставя плана на всеки MCP клиент.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Фаза 4 &middot; Тестване и проверка</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Тествайте спрямо одобреното, а не спрямо написаното в кода</h3>
<p class="text-sm italic text-gray-600 mb-4">Приложението работи. Работещото приложение е резултат от изграждането, а не доказателство, че всяко изискване е изпълнено.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Превърнете процесите в тестови сценарии.</strong> Задействането, участниците, стъпките и неуспешните пътища на всеки процес са готова схема за тестове.</li>
<li><strong>Тествайте пътя при нарушение на всяко правило.</strong> Правилата посочват точно какво трябва да се случи при нарушение (отхвърляне с 400, повторно удостоверяване, преформатиране), така че очакваният резултат вече е написан.</li>
<li><strong>Проверете достъпа спрямо Роли и права,</strong> роля по роля.</li>
<li><strong>Сравнете изградените екрани с UI дизайните</strong> и регистрирайте несъответствията като задачи с прикачения контекст от плана.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Какво получавате</span>
Проследима връзка от одобреното правило до резултата от теста. Собственият пример на сайта Think4Ever: прозорец за възстановяване на суми, одобрен на 24 часа, но реализиран на 48, се улавя преди пускането, а не след оплакване от клиент.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Списък с бизнес правила, показващ тип правило, сериозност, фаза, израз, свързани обекти и процеси и поведение при нарушение" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Бизнес правила, Petstore.</strong> &bdquo;Username is the unique business key&ldquo;: израз <code>!exists(user, user.username)</code>, свързан с регистрацията и профила, отхвърлян с 400 при нарушение.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Панел с детайли за бизнес процес със задействане, участници и номерирани стъпки" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Детайли на процеса.</strong> Pet Search &amp; Discovery: валидиране на статуса, заявка, връщане на списъка или 400. Това е готов тестов случай.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Фаза 5 &middot; Пускане и укрепване</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Вземете решение за пускане въз основа на доказателства</h3>
<p class="text-sm italic text-gray-600 mb-4">Някой трябва да даде финално одобрение. Днес това често е решение по интуиция върху код, който никой не е прегледал изцяло.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Изпълнете Production Hardening.</strong> По един агент за преглед на стълб чете концепцията, дървото на файловете и кода, след което оценява 39 проверки.</li>
<li><strong>Прочетете първо обобщението.</strong> То посочва най-спешната поправка на разбираем език преди самия контролен списък.</li>
<li><strong>Натиснете Fix findings,</strong> за да предадете неуспешните проверки на агентите на Think4Ever или на собствен агент през MCP, след което стартирайте отново.</li>
<li><strong>Преизградете документите с изисквания,</strong> така че спецификациите, които предавате на спонсора, клиента или одитора, да съответстват на изданието.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Какво получавате</span>
Оценка за готовност, клас и списък с констатации, които можете да експортирате и съхранявате, вместо устно уверение на среща.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Отчет за готовност за продукция за Natter с оценка 57, клас D, 2 неуспешни, 15 предупреждения, 5 преминали и контролен списък за сигурност" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Отчет за готовност на Natter.</strong> 86 файла, прегледани за под шест минути: оценка 57, клас D. Водещата констатация, SEC-03, е липсваща сървърна оторизация: всеки свързан потребител можеше да се представя за всеки друг.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Страница Requirements Documents с карти за Concept Summary, Functional Specification, Technical Specification и Database Design" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Документи с изисквания,</strong> всеки с Open и Rebuild, регенерирани от текущия план.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Фаза 6 &middot; Експлоатация и промени</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Променяйте съществуваща система, без да я чупите</h3>
<p class="text-sm italic text-gray-600 mb-4">Приложението е на живо или е наследено, а хората, които са го писали, може би вече ги няма. Всяка промяна носи риск.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Картографирайте кода.</strong> Изберете Analyze existing code, посочете хранилището и клона. Изходното хранилище не се променя.</li>
<li><strong>Въвеждайте нови членове с резюметата.</strong> Новите участници в екипа прочитат първо резюметата на екраните и бизнес процесите, а след това архитектурата. Това е много по-бързо от четенето на код.</li>
<li><strong>Планирайте промяната в плана.</strong> Редактирайте блока, елементите, връзките или фазата му, след което проверете кои процеси, правила и обекти засяга.</li>
<li><strong>Сканирайте отново след външни промени.</strong> Ако кодът се е променил извън Think4Ever, новото сканиране връща плана в синхрон.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Какво получавате</span>
Възстановена документация за системи, които не са имали такава, по-бързо въвеждане на нови хора и промени с проверено въздействие, преди да влязат в кода.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="Архитектура на екраните и блоковете на OpenAPI Petstore, групирана в модули с потребителския път" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore, картографиран от кода.</strong> Четири модула и потребителският път: оторизация, разглеждане, преглед на домашен любимец, направа и управление на поръчка.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Техническа архитектура на приложението с компоненти, групирани по слоеве" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Техническа архитектура</strong> по слоеве, като всеки блок е свързан със своите файлове.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Диалог Edit Block с фаза, елементи и връзки" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Редактиране на блок</strong>: фаза, елементи и връзки.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Един и същ план, различно първо кликване</h2>

<p>Персоните следват черновата за стойност и диференциация на проекта. Всеки панел показва какво всъщност пита човекът, кои артефакти да отвори първо, кратка рутина и какъв резултат може да отчете след това.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Бизнес ръководител &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Получаваме ли контрол и възвръщаемост от това, което харчим за ИИ разработка?&ldquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Отворете първо:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Отчет за готовност за продукция</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Документи с изисквания</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Фази на пътната карта</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Проверявайте оценката и класа за готовност на всеки кандидат за издание.</li>
<li>Четете Concept Summary за програмите, които спонсорирате.</li>
<li>Изисквайте фазите на пътната карта преди бюджета, а не след него.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Резултат:</strong> Единен управляван запис между екипи, доставчици и агенти; знание, което остава в компанията; доказателства, готови при запитване от одитори или клиенти.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Мащабирайте ИИ разработката, без да губите контрол над това, което се изгражда.&ldquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Бизнес мениджър &middot; Product owner, BA, delivery manager</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Ще съответства ли пуснатото на това, което одобрихме?&ldquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Отворете първо:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Изисквания</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Бизнес процеси</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Бизнес правила</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI дизайни</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Одобрете изискванията и премахнете отметката от всичко извън обхвата.</li>
<li>Проследете основните процеси и преминете през прегледа на UI със заинтересованите страни.</li>
<li>Прегледайте сериозността и поведението при нарушение на всяко правило, след което одобрете плана за изграждане по фази.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Резултат:</strong> Пуснатото съответства на одобреното, с по-малко късни изненади и проследима линия от правилото до кода.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Одобрете намерението. Бъдете сигурни, че е изградено.&ldquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Архитект &middot; Технически ръководител</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Как да запазя дизайна непокътнат, когато десет агента пишат код?&ldquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Отворете първо:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Техническа архитектура</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Обекти от данни</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Карти на интеграциите</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Концептуална карта</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Прегледайте архитектурата по слоеве и ERD диаграмата преди началото на изграждането.</li>
<li>Свържете агентите на екипа през MCP, така че да четат едни и същи договори.</li>
<li>Проверявайте въздействието в плана, преди да одобрите промяна; стартирайте укрепване (hardening) преди всяко издание.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Резултат:</strong> Архитектура, която се спазва, а не просто се документира, плюс безопасно рефакториране и модернизация на наследени системи.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Вашата архитектура, спазвана от всеки агент.&ldquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Разработчик</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Защо обяснявам този продукт наново на всеки агент?&ldquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Отворете първо:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Концептуална карта и резюмета</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Обекти от данни</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Бизнес правила</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI дизайни</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Свържете Claude Code, Cursor или Codex към проекта веднъж.</li>
<li>Помолете агента да извлече концепцията, схемата и правилата, преди да пише код.</li>
<li>При наследено хранилище първо прочетете резюметата на блоковете и процесите.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Резултат:</strong> По-малко повторни заявки и преработки, агенти, които спират да измислят схеми, и навлизане в непознат код без четене ред по ред.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Спрете да обяснявате продукта си наново на всеки агент.&ldquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Сигурност &middot; Риск и съответствие</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Какво трябваше да прави това и мога ли да докажа, че го прави?&ldquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Отворете първо:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Бизнес процеси</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Бизнес правила</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Роли и права</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Отчет за готовност</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Изведете тестови случаи от неуспешните пътища на процесите и нарушенията на правила.</li>
<li>Тествайте достъпа роля по роля спрямо матрицата с права.</li>
<li>Използвайте DFD диаграми, диаграми за сигурност и отчета за укрепване (hardening) като доказателство за прегледа.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Резултат:</strong> Документация, потоци от данни и свързани правила за код, който не са писали те, и констатации, подредени по сериозност.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Преглеждайте системата, не само разликата в кода (diff).&ldquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Консултант и партньор по доставката</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Как да доставя управляван резултат и да го предам чисто?&ldquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Отворете първо:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Функционална архитектура</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Документи с изисквания</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">План за изграждане</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Картографирайте съществуващата система на клиента през първата седмица.</li>
<li>Съгласувайте обхвата и фазите върху плана, а не в слайдове.</li>
<li>Предайте плана и преизградените спецификации заедно с кода.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Резултат:</strong> Повторяем метод на доставка, който могат да продават като резултат, с чисто предаване на знанието към клиента.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Разберете, кодирайте, изградете, управлявайте.&ldquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Три проекта — от началото до края</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">От намерение</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">ИИ планер за пенсиониране</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Един абзац: лично приложение за пенсионно планиране, което съветва като професионален инвестиционен банкер. След пълно проучване и едно одобрение ThinkBrain създаде плана по-долу.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">блока</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">обекта данни</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">процеса</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">правила</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">интеграции</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">роли</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 екрана — от Вход до Моделиране на сценарии и Админ конзола в три фази на пътната карта. Агентите завършиха план от 22 стъпки до пускане.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">От съществуващ код</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Публично Spring Boot API за домашни любимци, поръчки и потребители, импортирано от GitHub (26 файла). Никой не беше написал документ за дизайн; Think4Ever го възстанови.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">екрана</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">процеса</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">правила</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">обекта</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">роли</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">модула</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Правила като &bdquo;Потребителското име е уникално&ldquo; и &bdquo;Токенът на сесията изтича след 1 ч.&ldquo; са възстановени направо на разбираем език за потвърждение.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Укрепване за продукция</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Приложение за съобщения Natter</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">React фронтенд за съобщения, изграден с Lovable. Изглеждаше завършен. Прегледът за готовност показа друго.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">готовност</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">клас</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">файла</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">неуспешни</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">предупреждения</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">преминали</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Идентичността се подаваше изцяло от клиента, така че всеки можеше да се представя за всеки. Предадено директно на агент чрез Fix findings.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Карта на структурата на проекта, попълваща се по домейни по време на анализа на кода" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Карта на структурата,</strong> попълваща се по домейни, докато Petstore се анализира.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Резюме на екран на разбираем език: къде се вписва и кой го използва" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Резюме на блока</strong>: какво можете да правите тук, кой го използва, неща, които да знаете.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Обекти от данни Pet, User, Order, Category и Tag с техните връзки" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Обекти от данни</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Галерия Technical Diagrams с карти за диаграми на стек, сигурност, инфраструктура, ERD, DFD и други" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Галерия <strong>Technical diagrams</strong> (Dev режим).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Какво се променя, когато дизайнерските артефакти са живи</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Момент</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Без жив план</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>С артефактите на Think4Ever</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Начало на проекта</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Изисквания в слайдове и задачи (tickets), тълкувани различно от всеки екип</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Одобрени цели, роли, епики и истории, от които произтича всеки следващ артефакт</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Преглед на дизайна</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Диаграма, начертана веднъж, остаряла още на следващия спринт</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Концепция, процеси, данни и екрани, генерирани заедно и поддържани свързани</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Сесия с агент</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Първата част от всяка сесия преминава в повторно описване на модела на данни и правилата</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Агентът извлича схемата, правилата и екраните през MCP и изгражда спрямо тях</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Тестване</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Тестови случаи, изведени обратно от вече написания код</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Тестови случаи, взети от одобрените процеси и пътищата при нарушение на правила</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Пускане (Release)</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Решение на доверие без твърди доказателства</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Оценка за готовност, клас и подредени констатации, с поправки, предадени на агенти</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Промяна и въвеждане</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Четете кода, питайте когото е останал</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Четете резюметата и процесите, проверявате въздействието в плана, сканирате отново за синхрон</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Източници и бележки</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Описания на артефактите:</strong> документация на think4ever.com (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Създаване на нов проект</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Въведение за дизайнери</a>), Think4Ever User Manual v1.1 и ръководствата <a href="/bg/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Изграждане на приложение от намерение</a>, <a href="/bg/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Превръщане на съществуващ код в жив план</a> и <a href="/bg/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Планирайте в Think, програмирайте в Claude</a>.</li>
<li><strong>Примери и бройки:</strong> Взети от тези ръководства, доклада Production Hardening (Natter) и доклада <em>Една спецификация, всеки агент</em> (сесията с Claude Code). Примерът с 24-часовия срещу 48-часовия прозорец за възстановяване на суми е от страницата Как работи на think4ever.com.</li>
<li><strong>Персони, резултати и послания:</strong> Произлизат от черновата за стойност и диференциация на проекта. Рутините за персоните и картата по фази са препоръки, написани за това ръководство, а не автоматизирано поведение на продукта.</li>
<li><strong>Екранни снимки:</strong> Снимките на техническите диаграми и документите с изисквания произхождат от ръководството за потребителя и показват по-ранния интерфейс на Dev режима.</li>
</ul>
</section>

</div>
