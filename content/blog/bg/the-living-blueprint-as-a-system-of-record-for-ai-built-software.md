---
title: "Контекстът не е цел: Живият план като система за записи"
seoTitle: "Живият план като източник на истина за ИИ софтуер"
description: "Как одобреният жив план допълва агентите за програмиране и защо се различава от търсачки на код и автоматични уикита: жива документация за софтуер от ИИ."
date: "20 октомври 2026 г."
readTime: "8 мин четене"
category: "Архитектура"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Контекстът не е цел: Живият план като източник на истина за софтуер, изграден с ИИ</h2>
<p class="text-lg font-medium text-gray-700 mb-6">Как одобреният жив план допълва ИИ агентите за програмиране и защо представлява различна категория от търсенето в код и автоматично генерираните уикита на хранилища. Мислете за него като за жива документация за ИИ софтуер</p>

<p>ИИ направи кода евтин. Но не направи кода верен.</p>

<p class="mt-4">Днес разработчик може да поиска от Claude Code или Cursor функция за отстъпка на екрана за поръчка и да получи работеща крайна точка, UI и тестове в една сесия. Трудната част се премести. Въпросът вече не е „можем ли да го напишем?“, а „това ли се разбрахме да изградим, пасва ли на останалата част от системата и можем ли да докажем, че е безопасно за пускане?“ Агентите за програмиране работят от това, което имат в сесията си. Хората виждат всеки своя срез от системата. Нито едните, нито другите имат споделен, одобрен запис какво трябва да представлява системата.</p>

<p class="mt-4">Този запис Think4Ever нарича <strong>Жив план</strong> (Living Blueprint). Тази статия обяснява какво съдържа той, какво прави всяка роля в екипа с него, как се свързва с агентите за програмиране, които екипите вече ползват, и защо е различна категория от инструменти като Sourcegraph и DeepWiki, въпреки че и трите отговарят на въпроси за кодова база.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Какво е Живият план</h2>
<p>Всеки Think4Ever проект произвежда същия набор от свързани, проверими артефакти — независимо дали започва от изречение с бизнес цел (<strong>Design from intent</strong>) или от съществуващо хранилище (<strong>Analyze existing code</strong>). Те са тринадесет артефакта в пет семейства:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Семейство</th>
<th class="px-6 py-3 border border-gray-200">Артефакти</th>
<th class="px-6 py-3 border border-gray-200">Въпросът, който решава</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Цел</td>
<td class="px-6 py-4 border border-gray-200">Изисквания, Концептуална карта, Функционална архитектура</td>
<td class="px-6 py-4 border border-gray-200">Какво изграждаме и за кого?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Поведение</td>
<td class="px-6 py-4 border border-gray-200">Бизнес потоци, Бизнес правила, Роли и разрешения</td>
<td class="px-6 py-4 border border-gray-200">Как трябва да работи и какво винаги трябва да е вярно?</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Структура</td>
<td class="px-6 py-4 border border-gray-200">Обекти на данни, Интеграционни карти и API, Техническа архитектура и диаграми</td>
<td class="px-6 py-4 border border-gray-200">От какво е изградено и къде отиват данните?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Изживяване</td>
<td class="px-6 py-4 border border-gray-200">UI дизайни</td>
<td class="px-6 py-4 border border-gray-200">Какво ще виждат хората?</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Доставка и увереност</td>
<td class="px-6 py-4 border border-gray-200">Документи с изисквания, Пътна карта и план за изграждане, Отчет за готовност за продукция</td>
<td class="px-6 py-4 border border-gray-200">Какво пускаме, в какъв ред и готово ли е?</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Три свойства го правят повече от документация:</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>Одобрен е, не просто генериран.</strong> Изискванията се създават от ThinkBrain от целта и отговорите Ви, след което се преглеждат, пресяват и одобряват от хора. Бизнес правилата са записани на разбираем език и като кратък израз, с тип, тежест и поведение при нарушение. Правило като „Потребителското име е уникалният бизнес ключ“ носи израза <code>!exists(user, user.username)</code>, свързано е с потоците за регистрация и профил и посочва отхвърляне с код 400 при нарушение. Това е нещо, което бизнес собственикът може да подпише, а тестерът да изпълни.</li>
<li><strong>Свързан е.</strong> Концептуалните блокове се свързват с екрани, потоци, обекти на данни и правила. Променете блок и веднага виждате кои потоци, правила и обекти засяга, преди да се пише код.</li>
<li><strong>Жив е и в двете посоки.</strong> Тръгването от код възстановява плана за системи, които никога не са имали такъв. Тръгването от цел създава плана преди кода. И в двата случая повторното сканиране след външни промени по кода връща плана в синхрон, а документите с изисквания се прегенерират с едно Rebuild.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="Резюме Concept Ready: един абзац цел създаде 75 елемента на плана за ИИ планер за пенсиониране" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Резюме Concept Ready: един абзац цел създаде 75 елемента на плана за ИИ планер за пенсиониране.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Един план, шест роли</h2>
<p>Същите артефакти служат на съвсем различни хора. Разликата е в първия клик.</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Разработчици: „Спрете да обяснявате продукта си отново на всеки агент.“</h3>
<p>Болката на разработчика са първите двадесет минути от всяка сесия: преразказване на модела на данни, правилата и екраните, после хващане на агента, когато измисли схема или счупи извикващо място. Когато планът е свързан през MCP, агентът изтегля концепцията, обектите на данни, правилата и планирания UI вместо да гадае. При наследено хранилище разработчикът чете резюметата на блоковете и бизнес потоците преди кода.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Отваря първо:</strong> Концептуална карта и резюмета, Обекти на данни, Бизнес правила, UI дизайни. <strong>Резултат:</strong> по-малко повторни подкани и преработки, агенти, които спират да измислят схеми, и по-бързо навлизане в редактора, който вече ползват.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Архитекти и технически ръководители: „Вашата архитектура, спазвана от всеки агент.“</h3>
<p>Когато десет агента пишат код паралелно, архитектурата се отклонява сесия по сесия, а диаграмите, начертани веднъж, остаряват до следващия спринт. Планът прави ERD, API договорите, интеграционната карта и именуваните правила източника на истина за всеки агент. Въздействието се проверява в плана преди одобряване на промяна, а укрепването (hardening) за продукция се пуска преди всяко издание.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Отваря първо:</strong> Техническа архитектура, Обекти на данни, Интеграционни карти, Концептуална карта. <strong>Резултат:</strong> архитектура, която се налага на практика, не само на документи, и по-безопасно рефакториране и модернизация на наследени системи.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Продуктови и бизнес мениджъри: „Одобрете целта. Бъдете сигурни, че е изградена.“</h3>
<p>Изискванията се изкривяват между презентации, тикети и код и рядко има начин да се провери дали пуснатото отговаря на одобреното. Мениджърите работят на ясен език: цели, потоци с успешни и неуспешни пътища, правила с тежести и кликаем UI преглед. Те одобряват плана за изграждане фаза по фаза, а всяко правило е проследено до кода.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Отваря първо:</strong> Изисквания, Бизнес потоци, Бизнес правила, UI дизайни. <strong>Резултат:</strong> пуснатото отговаря на одобреното с по-малко късни изненади.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA, сигурност, риск и съответствие: „Преглеждайте системата, а не само промените.“</h3>
<p>От проверяващите все по-често се иска да одобряват код, изграден от ИИ без документация. Планът им дава бизнес потоци с готови тестови сценарии от пътищата при грешка, правила с очаквания резултат при нарушение, матрица с роли и разрешения за тест роля по роля, DFD и диаграми за сигурност и отчет за готовност с подредени по тежест находки.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Отваря първо:</strong> Бизнес потоци, Бизнес правила, Роли и разрешения, Отчет за готовност. <strong>Резултат:</strong> доказателства за преглед и одит и видимост в код, който не са писали.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Бизнес лидери: „Мащабирайте разработката с ИИ, без да губите контрол.“</h3>
<p>CIO, CTO и CFO финансират ИИ инструменти и външна доставка без ясна представа дали резултатът е съгласуван или безопасен, докато знанието остава заключено в хора, доставчици и чат истории. Планът е един управляем запис между екипи, доставчици и агенти. Лидерите проверяват оценката за готовност на всяко издание, четат Концептуалното резюме и изискват фазите на пътната карта преди бюджета.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Отваря първо:</strong> Отчет за готовност за продукция, Документи с изисквания, Фази на пътната карта. <strong>Резултат:</strong> възвръщаемост от ИИ инвестицията с контрол и знание, което остава в компанията.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Консултантски и доставни партньори: „Разбирайте, кодирайте целта, изграждайте, управлявайте.“</h3>
<p>Партньорите повтарят проучването на всеки проект и губят контекст при предаването между екипите. С плана картографират съществуващата система на клиента през първата седмица, договарят обхвата върху него вместо в слайдове и предават плана и преизградените спецификации заедно с кода.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Отваря първо:</strong> Функционална архитектура, Документи с изисквания, План за изграждане. <strong>Резултат:</strong> повторяем метод, продаван като резултат, със знание, предадено на клиента.</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">Една промяна, всяка роля в цикъла</h3>
<p class="text-sm leading-relaxed text-gray-700">Ролите се срещат при една промяна. Мениджър по продажби одобрява правило: всяка поръчка с отстъпка над 15% изисква одобрение от търговски мениджър и запис към поръчката. Седмици по-късно разработчик иска от Claude Code да добави групови отстъпки за партньорски поръчки през API; агентът чете правилото през Think MCP. Предложението му прилага автоматично отстъпки до 25% в API пътя, затова Think4Ever отбелязва конфликта и показва ефекта върху ценовия API, екрана за поръчки, известията и тестовете. Архитектът преглежда ефекта, коригира го и одобрява. Лидерите и сигурността виждат решението в записа, а укрепването (hardening) се изпълнява отново преди пускане. Нищо не се обяснява наново и нищо не излиза неодобрено.</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Как планът допълва Claude Code и Cursor</h2>
<p>Think4Ever не се опитва да замени агента за програмиране. Claude Code отговаря на „как да напиша този код?“ Think4Ever отговаря на „какво трябва да бъде тази система?“ Двете се свързват чрез Model Context Protocol — отворения стандарт, който <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a> и <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> използват за връзка с външни инструменти и данни [<a href="#source-1" aria-label="1 – Anthropic: Свързване на Claude Code с инструменти чрез MCP" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor): Model Context Protocol (MCP)" class="text-blue-600 hover:underline">2</a>].</p>

<p class="mt-4"><strong>Механизмът.</strong> Свързвате агента си с проект веднъж през <em>MCP &amp; Tools</em>. След това Think MCP подава плана на всеки MCP клиент: Claude Code, Cursor, Codex, Windsurf и други. Агентът чете концепции, потоци, правила, обекти на данни и екрани като структурирани данни. Външните агенти работят по Вашия собствен абонамент и не харчат кредити на Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCP предоставя плана на всеки MCP клиент" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCP предоставя плана на всеки MCP клиент.</figcaption>
</figure>

<p><strong>Какво се променя на практика.</strong> В една документирана сесия с Claude Code разработчикът поиска от агента да изгради UI локално. Агентът не проектира нищо сам: изтегли 21 готови екрана като структурирани данни с маркап, глобален стилов лист и писмен договор за дизайн и пусна навигируемо приложение на localhost. Когато след това поиска сървърните методи, агентът изтегли ERD с 23 обекта и именуваните бизнес правила и кодира спрямо тях без преразказване. Съкратена, симулирана версия на тази сесия има в <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">Една спецификация, всеки агент: Обединяване чрез Think4Ever и MCP</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">Къде е най-силен всеки инструмент</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Аспект</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Жив план на Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Писане, рефакториране и тестване на код</td>
<td class="px-6 py-4 border border-gray-200">Основен</td>
<td class="px-6 py-4 border border-gray-200">Осигурява спецификацията за изграждане</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Памет за продукта</td>
<td class="px-6 py-4 border border-gray-200">Нов контекст всяка сесия плюс файлове с инструкции от разработчика: <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a> за Claude Code, <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> за Cursor [<a href="#source-3" aria-label="3 – Anthropic: Как Claude запомня проекта Ви (CLAUDE.md и auto memory)" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor): Правила (Rules)" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">Траен, проверен модел, споделен между всеки агент и човек</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Кой може да чете и променя</td>
<td class="px-6 py-4 border border-gray-200">Разработчици</td>
<td class="px-6 py-4 border border-gray-200">Разработчици, архитекти, мениджъри, QA, сигурност, лидери, партньори</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Бизнес правила и критерии за приемане</td>
<td class="px-6 py-4 border border-gray-200">Това, което е в подканата или кода</td>
<td class="px-6 py-4 border border-gray-200">Именувани, одобрени правила с тежест и поведение при нарушение</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Планиране на работата</td>
<td class="px-6 py-4 border border-gray-200">Агентът планира за задача</td>
<td class="px-6 py-4 border border-gray-200">План за изграждане по фази с посочени страници, API, данни, агент и целеви екран; нищо не тръгва без потвърждение</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Готовност за издание</td>
<td class="px-6 py-4 border border-gray-200">Тестовете, написани от агента</td>
<td class="px-6 py-4 border border-gray-200">39 проверки по 9 стълба, оценка A–E, с предаване на Fix findings през MCP</td>
</tr>
</tbody>
</table>
</div>

<p>Цикълът работи и в двете посоки. Находките от укрепването (hardening) отиват към Claude Code или Cursor чрез <em>Fix findings</em>. Код, променен извън Think4Ever, се пресканира, за да остава планът актуален. Екипите запазват редактора, агента и модела, които предпочитат; планът остава постоянен, когато те се сменят.</p>

<p class="mt-4"><strong>Практичен съвет от ръководството:</strong> изграждайте екран по екран спрямо планирания UI. Екипите, които пропускат UI дизайна, оставят инструмента за код да измисля екраните сам и това личи.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Как се различава от търсенето в код и уикита на хранилища</h2>
<p>Sourcegraph и DeepWiki са добри продукти и отговарят на реални въпроси. Струва си да бъдем точни на кои точно въпроси.</p>

<p class="mt-4"><strong>Sourcegraph</strong> е корпоративна платформа за търсене и интелигентност върху кода. Нейният <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">план Enterprise</a> обхваща „търсене и навигация в цялата кодова база“, <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a> („агентен инструмент за търсене, разбиращ въпроси на естествен език“), <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a> за „мащабни промени в множество хранилища“ и <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP сървър</a>, свързващ агенти като <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>, Codex и <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a>, от $16K годишно [<a href="#source-5" aria-label="5 – Sourcegraph: Цени (план Enterprise)" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph: Sourcegraph MCP Server" class="text-blue-600 hover:underline">8</a>]. Ако въпросът е „къде се вика тази функция в 4 000 хранилища?“, Sourcegraph е създаден за това.</p>

<p class="mt-4"><strong>DeepWiki</strong> от Cognition (екипът зад Devin) <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">стартира през май 2025 г.</a>, за да „превърне всяко публично GitHub хранилище в актуална документация за разговор, безплатно“ [<a href="#source-9" aria-label="9 – Cognition: DeepWiki (обявление, май 2025 г.)" class="text-blue-600 hover:underline">9</a>]. Според <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">документацията на Devin</a> той „автоматично генерира архитектурни диаграми, документация и препратки към кода“ [<a href="#source-10" aria-label="10 – Документация на Devin: DeepWiki" class="text-blue-600 hover:underline">10</a>]. Неговият <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP сървър</a> дава на агентите три инструмента (<code>read_wiki_structure</code>, <code>read_wiki_contents</code> и <code>ask_question</code>) [<a href="#source-11" aria-label="11 – Документация на Devin: DeepWiki MCP" class="text-blue-600 hover:underline">11</a>]. Ако въпросът е „помогни ми бързо да разбера това хранилище“, DeepWiki трудно може да бъде надминат.</p>

<p class="mt-6">И двете са <strong>контекстни машини</strong>. Те четат съществуващия код и го извличат или резюмират. Живият план е <strong>система за записи на целта</strong>. Разликата се вижда на пет места.</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>Описателен срещу нормативен.</strong> Контекстната машина казва какво прави кодът. Планът казва и какво трябва да прави системата, одобрено от отговорните хора. Когато кодът одобрява автоматично партньорски отстъпки до 25%, а одобреното правило ги ограничава до 15% без подпис на мениджър, контекстната машина коректно докладва 25%. Планът сигнализира за конфликта.</li>
<li><strong>Извлечен срещу притежаван.</strong> Уикито от код се прегенерира от кода; то не може да пази решение, което кодът още не отразява. Артефактите на плана се преглеждат, редактират и одобряват от бизнес собственици, архитекти и сигурност и остават в сила при промяна на кода.</li>
<li><strong>Само за съществуващ код срещу двупосочен.</strong> Интелигентността върху код изисква код. Планът може да започне от абзац с бизнес цел преди да има и ред код (в примера за планер за пенсиониране: 23 блока, 20 обекта на данни, 11 бизнес потока, 9 правила, 8 интеграции и 4 роли) или от съществуващо хранилище.</li>
<li><strong>Само за разработчици срещу всяка роля.</strong> Резултатите от търсене и уикитата са написани за инженери. Планът показва същата система като поток за анализатора, правила за бизнеса, матрица за сигурността, ERD за инженера и оценка за готовност за лидера.</li>
<li><strong>Отговори срещу управление.</strong> Контекстните машини помагат да отговорите на въпрос или да направите промяна. Планът добавя стъпките около промяната: видимост на въздействието преди изпълнение, одобрен план за изграждане и портал за готовност с износими доказателства.</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">Колоните за Sourcegraph и DeepWiki обобщават страниците на доставчиците, цитирани по-горе [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>], проверени на 19 октомври 2026 г. „Не“ означава, че тези страници не описват подобна функционалност.</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Измерение</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Жив план на Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Отправна точка</td>
<td class="px-6 py-4 border border-gray-200">Съществуващ код в корпоративен мащаб</td>
<td class="px-6 py-4 border border-gray-200">Съществуващо хранилище</td>
<td class="px-6 py-4 border border-gray-200">Бизнес цел или съществуващ код</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Основен резултат</td>
<td class="px-6 py-4 border border-gray-200">Резултати от търсене, графа на кода, масови редакции</td>
<td class="px-6 py-4 border border-gray-200">Генерирано уики, диаграми, въпроси и отговори към кода</td>
<td class="px-6 py-4 border border-gray-200">13 свързани артефакта: изисквания, потоци, правила, роли, данни, архитектура, UI, планове, готовност</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Източник на истина</td>
<td class="px-6 py-4 border border-gray-200">Кодът</td>
<td class="px-6 py-4 border border-gray-200">Кодът</td>
<td class="px-6 py-4 border border-gray-200">Одобрената цел, поддържана в синхрон с кода</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Бизнес правила</td>
<td class="px-6 py-4 border border-gray-200">Откриват се в кода, ако ги търсите</td>
<td class="px-6 py-4 border border-gray-200">Обясняват се, ако присъстват в кода</td>
<td class="px-6 py-4 border border-gray-200">Първокласни, одобрени, с тежест и поведение при нарушение</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Основни потребители</td>
<td class="px-6 py-4 border border-gray-200">Разработчици, платформени екипи</td>
<td class="px-6 py-4 border border-gray-200">Разработчици</td>
<td class="px-6 py-4 border border-gray-200">Всяка роля в доставката</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Обслужва агенти през MCP</td>
<td class="px-6 py-4 border border-gray-200">Да</td>
<td class="px-6 py-4 border border-gray-200">Да</td>
<td class="px-6 py-4 border border-gray-200">Да</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Одобрение и ефект преди промяна</td>
<td class="px-6 py-4 border border-gray-200">Не</td>
<td class="px-6 py-4 border border-gray-200">Не</td>
<td class="px-6 py-4 border border-gray-200">Да</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Портал за готовност за издание</td>
<td class="px-6 py-4 border border-gray-200">Не</td>
<td class="px-6 py-4 border border-gray-200">Не</td>
<td class="px-6 py-4 border border-gray-200">39 проверки, 9 стълба, оценка A–E</td>
</tr>
</tbody>
</table>
</div>

<p>Предаването на контекст към агентите през MCP вече е обичайно и планът не твърди, че е уникален с това. Той добавя гаранцията, че контекстът, който агентът получава, е контекстът, одобрен от бизнеса.</p>

<p class="mt-4">Тези инструменти работят и заедно. Предприятието може да ползва Sourcegraph за търсене в голяма кодова база, DeepWiki за бързо ориентиране в отворена библиотека и Живия план като управлявана спецификация за продуктите, които изгражда и променя. Търсенето казва какво има там. Планът казва какво трябва да има там — и проверява разликата преди пускане.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Как изглежда през жизнения цикъл</h2>
<p>Планът не е документ от фазата на дизайна, който се прибира в чекмеджето. Повечето артефакти продължават да работят през изграждането, тестването и промените.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Момент</th>
<th class="px-6 py-3 border border-gray-200">Без жив план</th>
<th class="px-6 py-3 border border-gray-200">С артефактите на Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Старт</td>
<td class="px-6 py-4 border border-gray-200">Изисквания в слайдове и тикети, тълкувани различно от всеки екип</td>
<td class="px-6 py-4 border border-gray-200">Одобрени цели, роли, епики и истории, от които произтича всеки следващ артефакт</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Преглед на дизайна</td>
<td class="px-6 py-4 border border-gray-200">Веднъж начертана диаграма, остаряла до следващия спринт</td>
<td class="px-6 py-4 border border-gray-200">Концепция, потоци, данни и екрани, генерирани заедно и поддържани свързани</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Сесия с агент</td>
<td class="px-6 py-4 border border-gray-200">Началото на всяка сесия минава в преразказване на модела на данни и правилата</td>
<td class="px-6 py-4 border border-gray-200">Агентът изтегля схемата, правилата и екраните през MCP и изгражда спрямо тях</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Тестване</td>
<td class="px-6 py-4 border border-gray-200">Тестови сценарии, изведени обратно от вече написания код</td>
<td class="px-6 py-4 border border-gray-200">Тестови сценарии, взети от одобрените потоци и пътища при нарушение на правила</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Издание</td>
<td class="px-6 py-4 border border-gray-200">Решение за пускане на доверие</td>
<td class="px-6 py-4 border border-gray-200">Оценка за готовност, степен и подредени находки с поправки, предадени на агенти</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Промяна и въвеждане</td>
<td class="px-6 py-4 border border-gray-200">Четене на кода, питане на когото е останал</td>
<td class="px-6 py-4 border border-gray-200">Четене на резюмета и потоци, проверка на ефекта в плана, повторно сканиране за синхрон</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Два примера от ръководството за дизайнерски артефакти правят това конкретно:</p>

<div class="space-y-4">
<p><strong>Възстановяване на план от код.</strong> Публичният OpenAPI Petstore, Spring Boot API без документ за дизайн, беше импортиран от GitHub (26 файла). Think4Ever възстанови 10 екрана, 10 бизнес потока, 11 бизнес правила, 6 обекта на данни, 4 роли и 4 модула. Правила като „Токенът на сесията изтича един час след издаване“ излязоха на разбираем език, готови бизнес собственикът да ги потвърди или коригира. Изходното хранилище не беше променяно.</p>

<p><strong>Оценка за пускане по доказателства.</strong> Natter, React приложение за съобщения, изградено с Lovable, изглеждаше завършено. Прегледът за готовност прочете 86 файла за под шест минути и му постави оценка 57, степен D. Основната находка беше липсваща сървърна оторизация: самоличността се подаваше от клиента, така че всеки можеше да се представи за друг. Находката отиде към агент чрез Fix findings вместо към продукция.</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Отчет за готовност за продукция на Natter: 86 файла, оценка 57, степен D" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Отчет за готовност за продукция на Natter: 86 файла, оценка 57, степен D.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Как да започнете</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>Изберете входна точка.</strong> Започнете от цел за нов продукт или насочете <em>Analyze existing code</em> към хранилище и клон за съществуващ.</li>
<li><strong>Прегледайте и одобрете.</strong> Преминете през изискванията, потоците и правилата с отговорните за тях хора. Прочетете правилата на глас с бизнес собственика; те са решенията, които най-често остават неизказани.</li>
<li><strong>Свържете агента си.</strong> Добавете Think MCP към Claude Code, Cursor или Codex веднъж и поискайте от агента да изтегли концепцията, схемата и правилата, преди да пише код.</li>
<li><strong>Поставете контрол преди изданието.</strong> Пуснете Production Hardening, върнете неуспешните проверки към агента си и прегенерирайте документите с изисквания, за да съответстват на пуснатото.</li>
</ol>

<p class="mt-6">Пълното ръководство с екранни снимки за всяка фаза и роля се намира в <a href="/bg/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">ръководството за дизайнерски артефакти</a>.</p>

<p class="mt-4 font-semibold text-gray-800">ИИ агентите пишат кода. Живият план го поддържа съгласуван и управляван.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Източници</h2>
<p class="text-xs text-gray-400 mb-4">Страниците на доставчиците са проверени на 19 октомври 2026 г.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Свързване на Claude Code с инструменти чрез MCP</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Как Claude запомня проекта Ви (CLAUDE.md и auto memory)</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Правила (Rules)</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Цени (план Enterprise)</a>&rdquo; &mdash; <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition, &ldquo;<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (обявление, май 2025 г.)</a>&rdquo; &mdash; <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Документация на Devin, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Документация на Devin, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever, &ldquo;<a href="/bg/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">Приложете плана в действие (ръководство за дизайнерски артефакти)</a>&rdquo; &mdash; <a href="/bg/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>