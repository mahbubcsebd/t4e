---
title: "Табло за метрики с think4ever и Cursor"
description: "Проектирайте системата в think4ever, предайте задание на Cursor и проверете резултата спрямо дизайна. Как създадохме вътрешното си табло за метрики за два дни."
date: "17 ноември 2026 г."
readTime: "8 мин четене"
category: "Продукт"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Всеки вътрешен инструмент в think4ever започва като дизайн в think4ever и завършва като код, написан от ИИ агент за програмиране. Проектираме системата в think4ever, след което предаваме задание на агента, който най-добре пасва на задачата: Codex, Claude или, в тази статия, Cursor.</p>
<p class="mt-4">Ето един реален пример: таблото, което нашият ръководен екип използва, за да следи растежа на think4ever. То следва същия модел като ръководството <a href="/bg/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Проектирайте в Think, кодирайте в Codex</a>, но кодът се пише от Cursor.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Готовото табло: всеки източник на данни на едно място." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Готовото табло: всеки източник на данни на едно място.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Проблемът: числата ни живееха на осем места</h2>
<p>Данните ни за растежа бяха разпръснати из осем инструмента, всеки от които измерваше различна част от фунията — с припокриващи се стойности и без лесен начин за премахване на дублиранията. Ръководството искаше един изглед за привличането и конверсиите и за местата с най-голямо триене — от момента, в който някой види реклама, до момента, в който създаде проект.</p>
<p class="mt-4">Затова си поставихме за цел да изградим единно табло, което:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Следи новите акаунти всеки месец и пълната фуния — от рекламно показване до създаване на проект</li>
<li>Показва разходите за реклама по платформи и посещенията на целеви страници по канали</li>
<li>Извлича данни от HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn и Google Ads</li>
<li>Позволява вход само на нашия екип чрез фирмено единно влизане (SSO)</li>
</ul>
<p class="mt-4">Вътре всеки човек има една от три роли:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Роля</th><th class="py-3 px-4 font-bold border-b border-gray-200">Кой</th><th class="py-3 px-4 font-bold border-b border-gray-200">Какво може да прави</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">Екипът, който изгражда таблото</td><td class="py-3 px-4">Всичко: свързва и синхронизира източници на данни, редактира данни и подготвя метриките за ръководството</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">Ръководството и всеки, на когото трябват числата</td><td class="py-3 px-4">Преглежда всяка метрика</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">Маркетинг екипът</td><td class="py-3 px-4">Всичко, което може читателят, плюс зареждане на реклами: качете реклама веднъж и я публикувайте в Meta, LinkedIn и Google Ads</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Стъпка 1: Проектиране в think4ever</h2>
<p>Не започнахме в редактор на код. Започнахме в think4ever с Design from intent.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Опишете целта.</strong> Записахме желаните метрики, как да се разделят в секции, кой ще използва таблото и как изглежда „готово“.</li>
<li><strong>Уточнете големите решения първо.</strong> think4ever постави отворените въпроси още в началото: колко често да се обновяват данните, коя база данни да се използва, как да се дефинира активен потребител и как да се свързва всеки източник.</li>
<li><strong>Отговорете на въпросите за изискванията.</strong> В три кръга фиксирахме дефинициите на метриките, периодите от дати и правилата за достъп. Оставихме ИИ да решава само там, където изборът нямаше значение.</li>
<li><strong>Одобрете плана.</strong> Прегледахме целите, ролите, правилата, работните процеси и техническите решения, след което натиснахме Approve &amp; Build.</li>
<li><strong>Прегледайте екраните.</strong> think4ever генерира всички девет екрана — от входа до бележките по хронологията. Проверихме ги в Preview Designs и поправихме пропуските преди да съществува какъвто и да е код.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Изисквания: цели, роли и функции, договорени преди писането на код." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Изисквания: цели, роли и функции, договорени преди писането на код.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Планът в think4ever: всеки екран и блок на таблото." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Планът в think4ever: всеки екран и блок на таблото.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="Деветте генерирани екрана, готови за преглед." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Деветте генерирани екрана, готови за преглед.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Екранът Data Sources, проектиран в think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Екранът Data Sources, проектиран в think4ever.</figcaption>
</figure>
<p class="mt-4">Резултатът беше единствен източник на истина: всяка метрика дефинирана и всеки екран одобрен. Именно това направи следващата стъпка бърза.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Стъпка 2: Предаване на дизайна към Cursor</h2>
<p>С одобрен дизайн оставихме Cursor да напише кода. Cursor чете дизайна директно от think4ever през MCP, така че нищо не се губи при копиране на спецификации. Нашата <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP документация</a> обяснява как да свържете Claude, Codex и Cursor.</p>
<p class="mt-4"><strong>Свържете Cursor веднъж.</strong> В проекта отворете MCP &amp; Tools и създайте токен за достъп. Добавете сървъра на think4ever в MCP настройките на Cursor, рестартирайте Cursor и проверете дали инструментите на think4ever се зареждат. Стъпките са същите като в ръководството <a href="/bg/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Проектирайте в Think, кодирайте в Codex</a>.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="think4ever Ви дава фрагмента за настройка на Cursor. Токенът Ви се показва само веднъж." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever Ви дава фрагмента за настройка на Cursor. Токенът Ви се показва само веднъж.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="think4ever свързан в Cursor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever свързан в Cursor.</figcaption>
</figure>
<p class="mt-4"><strong>Копирайте заданието за изграждане.</strong> В UI Designs кликнете Build UI и копирайте заданието. То инструктира агента да зареди концепцията, техническите изисквания и дизайните на екраните, преди да пише код.</p>
<p class="mt-4"><strong>Започнете в празна папка.</strong> Отворихме нова папка в Cursor, поставихме заданието и оставихме Cursor да изтегли дизайна.</p>
<p class="mt-4">Оттам нататък Cursor изгради Node.js и Express приложение с MySQL база данни и чист JavaScript фронтенд. Свърза източниците на данни и изгради всеки екран по одобрените дизайни. Изграждането се изпълнява в Cursor, така че не изразходва кредити в think4ever.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor изгражда таблото по дизайна от think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor изгражда таблото по дизайна от think4ever.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Връщане на кода обратно</h3>
<p>За да поддържаме дизайна и кода в синхрон, свързахме проекта с GitHub чрез контрола на версиите в think4ever. Едно качване (push) от Cursor и едно изтегляне (pull) в think4ever — и think4ever прочете кода и картографира изграденото от Cursor.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Кодът на таблото в GitHub." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Кодът на таблото в GitHub.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="think4ever прочита кода обратно и го картографира към дизайна." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever прочита кода обратно и го картографира към дизайна.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Как се свързват частите: всеки източник попада в една база данни, преди таблото да ги прочете." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Как се свързват частите: всеки източник попада в една база данни, преди таблото да ги прочете.</figcaption>
</figure>
<p class="mt-4">think4ever провери кода и спрямо собствените ни правила за изграждане. Отбеляза, че API маршрутите стоят в един сървърен файл вместо в отделни папки. Това засега е приемливо за вътрешен инструмент, а прегледът ни за укрепване (hardening) за продукция ще покаже кога да го разделим, преди да нарасне.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Стъпка 3: Проверка спрямо дизайна</h2>
<p>Тъй като дизайнът живее в think4ever, „готово ли е?“ има ясен отговор. Поискахме от Cursor да провери работата си спрямо плана:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Всеки екран в дизайните има своя страница</li>
<li>Дефинициите на метриките в кода съответстват на договорените</li>
<li>Ролите се спазват: читателите не могат да редактират данни или да синхронизират източници</li>
<li>Всяка графика има състояние за празни данни, зареждане и грешка</li>
<li>Тестовете и билдът минават чисто от ново изтегляне</li>
</ul>
<p class="mt-4">Когато кодът се отклонеше, не спорехме с агента. Казвахме му да презареди съответните екрани и правила от think4ever и да поправи пропуска. Когато искахме промяна, първо я правехме в дизайна, после Cursor я изграждаше от обновеното задание.</p>
<p class="mt-4">От първата подкана до табло, което екипът ползва всеки ден, отне два дни — включително промените, правени паралелно от членовете на екипа.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Един дизайн, много агенти за програмиране</h2>
<p>Таблото не е единичен случай. Всеки вътрешен инструмент, който изграждаме, следва същия цикъл: проектиране в think4ever, изграждане с подходящия агент за програмиране и проверка на резултата спрямо дизайна.</p>
<p class="mt-4">Това ни позволява да избираме агента за всеки проект, без да сменяме начина си на работа: Cursor, когато искаме да останем в редактора, Codex за дълги автономни задачи и Claude за преглед на инструмент и намиране на пропуски в логиката. За да ползвате Claude Code като изпълнител, вижте ръководството <a href="/bg/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Проектирайте в Think, кодирайте в Claude</a>. Дизайнът, правилата и контролният списък остават същите.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Един дизайн в think4ever захранва всеки агент за програмиране." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Един дизайн в think4ever захранва всеки агент за програмиране.</figcaption>
</figure>
<p class="mt-4">Други инструменти, изградени по този начин, включват инструмент за програмата ни за ранни строители и Research Hub, който следи какво сме свършили и какво още липсва.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Какво научихме</h2>
<p><strong>Дефинирайте метриките преди кода.</strong> Повечето грешки в таблата са грешки в дефинициите. Изясняването какво се брои за активен потребител по време на изискванията ни спести преработки.</p>
<p class="mt-4"><strong>Променяйте дизайна, не подканата.</strong> Когато нещо трябва да се промени, обновете го в think4ever и изградете наново. Дизайнът остава източникът на истина.</p>
<p class="mt-4"><strong>Дръжте заданието актуално.</strong> Копирайте го отново при всяка промяна в дизайна или смяна на проект, иначе агентът ще работи по стара версия.</p>
<p class="mt-4"><strong>Пазете токените като пароли.</strong> Дръжте ги извън кода и екранните снимки и отменяйте всеки изтекъл токен.</p>
<p class="mt-4"><strong>Използвайте всеки инструмент за това, в което е най-силен.</strong> ИИ агентите са повече от всякога. Работата е да знаете кой пасва за задачата и да ги свържете. think4ever прави тази връзка лесна и пази контекста от загуба.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Пробвайте сами</h2>
<p>Изберете един вътрешен инструмент, който отлагате. Проектирайте го в think4ever, свържете любимия си агент за програмиране и го оставете да строи по заданието. Можете да <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">започнете безплатно</a> с 500 кредита.</p>
<p class="mt-4">Искате настройка стъпка по стъпка? Вижте нашето ръководство <a href="/bg/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Проектирайте в Think, кодирайте в Codex</a>. Същите стъпки работят и за Cursor.</p>
</section>
</div>