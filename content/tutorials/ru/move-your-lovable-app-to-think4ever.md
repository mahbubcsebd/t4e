---
unlisted: true
title: 'Как перенести приложение Lovable в Think4Ever и получить отчёт Production Hardening'
seoTitle: "Перенос приложения Lovable в Think4Ever: укрепление"
date: '2026-12-04'
description: 'Перенесите приложение Lovable в Think4Ever. Опубликуйте его с HTTPS, с базой данных или без, с серверными функциями и ИИ, а затем продолжайте менять его здесь.'
author: 'Sunil'
category: 'Миграция'
readTime: '13 мин чтения'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Обзор</h2>

<p class="mt-4">Теперь проект, созданный в Lovable, можно перенести в Think4Ever, и Think4Ever разместит его у себя. <strong>Вы приносите код и нажимаете Publish. Think4Ever сам всё настраивает и запускает ваше приложение на нашей стороне</strong>, по собственному адресу с HTTPS. Дальше вы продолжаете работать над ним внутри Think4Ever: просите об изменениях своими словами, как в Lovable, а агенты меняют код и обновляют работающее приложение.</p>

<p class="mt-4">Приложение Lovable можно перенести двумя способами. Какой из них ваш, зависит от того, что делает приложение:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Путь A</span>
<p class="mt-3 text-lg font-bold text-gray-900">Приложение без базы данных</p>
<p class="mt-2 text-sm text-gray-600">Оно не хранит данные на сервере: калькулятор, инструмент, сайт, лендинг.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Что нужно:</strong> только код. Подключать аккаунт и что-либо вводить не нужно.</p>
<p class="mt-2 text-sm text-gray-800"><strong>В сети через:</strong> около минуты.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Путь B</span>
<p class="mt-3 text-lg font-bold text-gray-900">Приложение с базой данных, серверными функциями или ИИ</p>
<p class="mt-2 text-sm text-gray-600">Оно хранит данные, выполняет вход пользователей, запускает серверные функции или использует ИИ Lovable.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Что нужно:</strong> код и собственный проект Supabase, подключённый одним щелчком.</p>
<p class="mt-2 text-sm text-gray-800"><strong>В сети через:</strong> около минуты. Таблицы и функции настраиваются за вас.</p>
</div>
</div>

<p class="mt-6">Оба пути начинаются одинаково: вы забираете код из Lovable и приносите его в Think4Ever. Эта часть описана один раз. Затем идите по пути, который подходит вашему приложению. Оба заканчиваются одним и тем же: приложение в сети, которое можно менять, тестировать, останавливать и запускать из одного окна.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Что Think4Ever делает сам</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Распознаёт, что приложение создано в Lovable, какой это тип проекта Lovable и что ему нужно.</li>
<li>Устанавливает и собирает его так, как это делал Lovable.</li>
<li>Предлагает адрес и проверяет, свободен ли он.</li>
<li><strong>Только Путь B:</strong> подставляет адрес и ключ вашего проекта Supabase, создаёт там таблицы приложения и размещает его серверные функции. Находит, какие ключи читают функции, и спрашивает только их.</li>
<li><strong>Только Путь B:</strong> делает так, что запросы ваших функций к ИИ Lovable получают ответы от Claude.</li>
<li>Собирает приложение, присваивает ему адрес с HTTPS и выводит в сеть.</li>
</ul>

<p class="mt-4">Прежде чем начать, зарегистрируйтесь в Think4Ever на <a href="/ru/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Бесплатный тариф Think Free не включает платы за платформу и содержит 500 кредитов.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 1. Заберите код из Lovable</h2>

<p class="mt-4">Lovable передаёт весь проект через Git. Это делается один раз для обоих путей.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>В Lovable откройте свой проект. Откройте меню с названием проекта и выберите <strong>Settings</strong>.</li>
<li>Откройте <strong>Developer</strong>, затем <strong>Git</strong> и выберите <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Настройки Lovable: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Нажмите <strong>Add connection</strong> и разрешите Lovable использовать ваш аккаунт GitHub. Lovable создаёт репозиторий с кодом вашего проекта.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Add connection для подключения GitHub в Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Теперь репозиторий находится в вашем аккаунте GitHub. Его адрес понадобится на следующем шаге. Если вы предпочитаете файл, откройте репозиторий на GitHub и выберите <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 2. Принесите код в Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>В Think4Ever нажмите <strong>Create New Project</strong>. На первом экране выберите <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Выбор Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Выберите, откуда берётся код: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> для частного репозитория или <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Выбор источника кода" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Вставьте адрес репозитория или выберите ZIP и нажмите <strong>Import</strong>. Импорт занимает несколько секунд.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Загрузка проекта в виде ZIP и импорт" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Когда код загружен, окно <strong>Publish App</strong> открывается само. Что оно попросит дальше, зависит от вашего приложения: продолжайте с <strong>Путём A</strong>, если приложение не хранит данные, или с <strong>Путём B</strong>, если у него есть база данных, серверные функции или ИИ.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Путь A. Приложение Lovable без базы данных</h2>

<p class="mt-4">В этом примере переносится калькулятор питания.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Публикация</h3>

<p class="mt-4">В первой строке окна <strong>Publish App</strong> указано, что найдено: приложение на React, созданное в Lovable. Имя для адреса уже подставлено; измените его, если хотите. Строка под полем сразу сообщает, свободен ли адрес. Нажмите <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Окно Publish App с именем для адреса" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Окно показывает каждый шаг. Это занимает около минуты. Окно можно закрыть; публикация продолжится.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Ход публикации по шагам" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ваше приложение в сети</h3>

<p class="mt-4">В окне показан адрес. <strong>Open</strong> открывает приложение, <strong>Copy</strong> копирует адрес.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="Приложение в сети" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="Калькулятор питания по новому адресу" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Калькулятор питания, перенесённый из Lovable, по новому адресу.</figcaption>
</figure>

<p class="mt-4">Ваше приложение перенесено. Чтобы изменить его, протестировать или остановить и запустить, перейдите к разделу <strong>После переноса</strong> ниже.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Путь B. Приложение Lovable с базой данных, серверными функциями и ИИ</h2>

<p class="mt-4">В этом примере переносится сайт со списком событий для разработчиков. У него четыре таблицы, четыре серверные функции, вход пользователей, а три функции используют ИИ Lovable.</p>

<p class="mt-4"><strong>Что вам нужно:</strong> аккаунт Supabase с новым пустым проектом. Достаточно бесплатного. Вы входите в него один раз. Ничего копировать оттуда и запускать SQL не нужно.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Что переезжает, а что остаётся</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Часть приложения</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>После переноса</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Код приложения</td>
<td class="py-3 px-4 text-gray-800">В вашем проекте Think4Ever. Теперь вы меняете его здесь.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Таблицы, правила и вход пользователей</td>
<td class="py-3 px-4 text-gray-800">Создаются в вашем собственном проекте Supabase такими же, какими были.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Серверные функции</td>
<td class="py-3 px-4 text-gray-800">Работают в вашем собственном проекте Supabase.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ИИ Lovable</td>
<td class="py-3 px-4 text-gray-800">Он отвечает только внутри Lovable. Те же запросы получают ответы от Claude, с вашим собственным ключом Anthropic.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Строки и учётные записи пользователей в базе данных Lovable</td>
<td class="py-3 px-4 text-gray-800">Остаются там; новая база данных начинается пустой. Люди регистрируются заново в перенесённом приложении.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Подключите свой проект Supabase</h3>

<p class="mt-4">В первой строке окна <strong>Publish App</strong> указано, что найдено: приложение на React, созданное в Lovable, с Supabase. В окне также перечислены серверные функции приложения и ключи, которые они читают.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Выберите адрес.</strong> Имя уже подставлено; измените его, если хотите. Строка под полем сразу сообщает, свободен ли адрес.</li>
<li><strong>Нажмите Connect Supabase.</strong> Откроется окно Supabase. Войдите, если оно попросит, выберите свою организацию и нажмите <strong>Authorize</strong>. Окно закроется само.</li>
<li><strong>Выберите проект Supabase для этого приложения:</strong> новый, пустой. Окно перечисляет проекты этой организации.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Выбор проекта Supabase для приложения" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Выберите организацию, в которой находится ваш проект. Supabase предоставляет доступ к одной организации за раз. Если вы выбрали другую, нажмите <strong>Connect again</strong> и выберите нужную организацию. Supabase подключается один раз: следующее ваше приложение лишь спросит, какой проект Supabase оно использует.</p>

<p class="mt-4">Теперь окно показывает ваш проект Supabase. Его адрес и ключ подставлены за вас. Таблицы и серверные функции настраиваются при публикации.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Проект Supabase подключён, серверные функции перечислены" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Введите ключи своих функций</h3>

<p class="mt-4">Серверные функции часто читают ключи других сервисов. Think4Ever находит названия ключей, которые читают ваши функции, поэтому запрашивает только их. Нажмите <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Ключи ваших функций" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Введённый вами ключ попадает прямо в ваш проект Supabase.</strong> Think4Ever его не хранит.</li>
<li><strong>Ваш ключ Anthropic</strong> запрашивается, когда функция использует ИИ Lovable. ИИ Lovable отвечает только внутри Lovable; с вашим ключом те же запросы получают ответы от Claude. Ваши функции не переписываются.</li>
<li><strong>Остальные ключи</strong> — те, что у вашего приложения уже были в Lovable. В этом примере это ключ сервиса, который читает веб-страницы. Введите те, которые использует ваше приложение; функция, у которой не хватает ключа, не работает, пока вы его не введёте.</li>
</ul>

<p class="mt-4">Можно сначала опубликовать, а ключи ввести позже: окно хранит список и сообщает, какие ключи ещё не введены.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Публикация</h3>

<p class="mt-4">Нажмите <strong>Publish</strong>. Think4Ever создаёт таблицы в вашем проекте Supabase, размещает функции, собирает приложение и выводит его в сеть. В этом примере это заняло меньше минуты. Окно можно закрыть; публикация продолжится.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Публикация: таблицы и функции в вашем проекте Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ваше приложение в сети</h3>

<p class="mt-4">Окно показывает адрес, проект Supabase и то, что все функции размещены.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="Приложение в сети со своим проектом Supabase и функциями" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Люди входят в ваше приложение? Сообщите Supabase новый адрес.</strong> Окно показывает, что ввести, в разделе <strong>Left for you to do</strong>: в Supabase откройте <strong>Authentication → URL Configuration</strong> и задайте там два адреса. Без этого вход будет отправлять людей на старый адрес.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Сайт событий по новому адресу" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Сайт событий, перенесённый из Lovable, по новому адресу.</figcaption>
</figure>

<p class="mt-4">В вашем проекте Supabase видно, что было настроено. Таблицы приложения:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Таблицы приложения в Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">И его серверные функции:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Серверные функции приложения в Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">После переноса: меняйте, тестируйте и запускайте приложение</h2>

<p class="mt-4">С этого момента каждое приложение работает одинаково, каким бы путём оно ни пришло.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Измените приложение</h3>

<p class="mt-4">Нажмите кнопку <strong>Dev Mode</strong>. Справа — файлы вашего приложения, слева — чат с агентом-разработчиком, а в верхней части страницы показано, где приложение доступно в сети.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode с чатом агента-разработчика" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Просите об изменении своими словами, как в Lovable. Сформулируйте изменение и скажите, что хотите вывести его в сеть, одним сообщением. Для калькулятора питания из Пути A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Добавь короткую строку под заголовком в шапке: «Бесплатно для всех. Регистрация не нужна». Затем обнови работающее приложение.</p>
</blockquote>

<p class="mt-4">Агент сначала показывает, что собирается сделать. <strong>Ничего не меняется, пока вы не нажмёте Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="Агент-разработчик показывает изменение перед применением" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Затем он меняет код и обновляет работающее приложение. В этом примере это заняло около двух минут.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="Агент сообщает, что изменение в сети" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="Калькулятор с новой строкой под заголовком" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Приложение по своему адресу, с изменением.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Когда изменению нужна база данных</h3>

<p class="mt-4">Для приложения из Пути B всё работает так же. Для сайта событий:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Добавь к событиям необязательный текст «Организатор»: сохраняй его вместе с событием и показывай на карточке события, если он задан. Затем обнови работающее приложение.</p>
</blockquote>

<p class="mt-4">Этому изменению нужен новый столбец в базе данных, поэтому в плане есть файл для него. Ничего не меняется, пока вы не нажмёте <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="В план входит изменение базы данных" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Затем он меняет код и обновляет работающее приложение. В этом примере это заняло чуть больше минуты.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="Изменение завершено и опубликовано" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever добавил столбец в вашем проекте Supabase во время обновления: в таблице событий стало на один столбец больше. <strong>Вручную ничего запускать не нужно.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="В таблице событий на один столбец больше" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Когда изменение затрагивает серверную функцию, она заново размещается во время обновления. Остальные остаются как есть. Изменение, которое удалило бы данные, сначала показывается вам и выполняется только после вашего согласия.</p>

<p class="mt-4">Если вы просите об изменении, не попросив вывести его в сеть, агент меняет только код. Выведите его в сеть позже кнопкой <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Протестируйте приложение</h3>

<p class="mt-4">Спросите в том же чате и скажите, что проверить:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Протестируй работающее приложение: проверь, что под заголовком показана строка «Бесплатно для всех. Регистрация не нужна», затем введи возраст 35, рост 70 и вес 180 и проверь, что результаты рассчитываются.</p>
</blockquote>

<p class="mt-4">Агент-тестировщик открывает ваше опубликованное приложение в собственном браузере, пользуется им так, как это делает человек, и сообщает, что работает, а что нет. Найденная проблема сохраняется как задача, которую можно передать агенту-разработчику.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Отчёт агента-тестировщика" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Тестировщик работает с приложением, которое находится в сети, поэтому опубликуйте изменение, прежде чем просить его проверить. Для приложения с базой данных он может читать базу, но не менять её.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Запуск, остановка и обновление</h3>

<p class="mt-4">Всё находится в одном окне — <strong>Publish App</strong>. В Dev Mode оно в меню <strong>Run</strong>; в Design Mode — в разделе <strong>MCP &amp; Tools</strong>.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Вы хотите</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Сделайте так</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Запустить приложение (вывести в сеть)</td>
<td class="py-3 px-4 text-gray-800">Нажмите <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Вывести в сеть изменение кода</td>
<td class="py-3 px-4 text-gray-800">Нажмите <strong>Update the app</strong> или попросите агента: «обнови работающее приложение»</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Остановить приложение</td>
<td class="py-3 px-4 text-gray-800">Нажмите <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Запустить снова после остановки</td>
<td class="py-3 px-4 text-gray-800">Нажмите <strong>Publish</strong>. Адрес прежний, а для Пути B Supabase по-прежнему подключён; ничего вводить заново не нужно</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Вернуться к более раннему состоянию файлов</td>
<td class="py-3 px-4 text-gray-800">Нажмите <strong>Versions</strong> и выберите нужное</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Узнать, почему обновление не завершилось</td>
<td class="py-3 px-4 text-gray-800">Окно показывает причину. <strong>Show the build log</strong> открывает весь журнал</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Использовать собственный домен</td>
<td class="py-3 px-4 text-gray-800">Введите его в поле <strong>Your own domain</strong> и нажмите <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Сменить ключ другого сервиса</td>
<td class="py-3 px-4 text-gray-800">Ключи серверных функций: <strong>Enter the keys</strong>. Остальные ключи: <strong>Settings</strong>, затем <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> сначала запрашивает подтверждение. Адрес перестаёт отвечать примерно через полминуты. Ваш проект и код не затрагиваются, а для Пути B не затрагиваются и таблицы, функции и данные в Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Подтверждение Take offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Чтобы запустить приложение снова, нажмите <strong>Publish</strong>. Адрес запоминается, как и проект Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Повторная публикация по тому же адресу" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Поймите своё приложение</h3>

<p class="mt-4">Think4Ever может прочитать принесённый вами код и построить по нему <strong>живой план</strong> приложения: его экраны, бизнес-потоки, данные, роли и правила. Откройте проект и нажмите <strong>Analyze my codebase</strong>. Полное пошаговое руководство см. в статье <a href="/ru/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Как превратить существующий код в живой план</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Получите отчёт Production Hardening</h2>

<p class="mt-4">Ваше приложение Lovable теперь работает в Think4Ever, и вы можете менять и тестировать его из одного окна. Последний шаг перед приглашением настоящих пользователей — выяснить, готов ли код к продакшену. Для этого и нужен отчёт Production Hardening.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Что делает Production Hardening</h3>

<p class="mt-4">Он проверяет ваш код по списку требований к готовности к продакшену, охватывающему девять направлений: безопасность; конфигурация и окружение; надёжность и обработка ошибок; данные и база данных; наблюдаемость; производительность и масштабируемость; сборка, развёртывание и эксплуатация; тестирование и качество; конфиденциальность и соответствие требованиям. Он работает с кодом из любого источника: платформ вайб-кодинга вроде Lovable, агентов для написания кода или обычных команд. Вы получаете три вещи:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>оценку готовности к продакшену и итоговую категорию,</li>
<li>вердикт по каждой проверке с найденными в вашем коде доказательствами,</li>
<li>запросы на исправление, которые можно передать агенту-разработчику Think4Ever или собственному агенту для написания кода.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Отчёт Production Hardening: оценка готовности, найденные технологии и первые проверки направления «Безопасность»" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Подробнее об отчёте, его направлениях и проверках см. в <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">документации по Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Запустите проверку</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>На экране начала работы Think4Ever выберите <strong>Production Hardening</strong>.</li>
<li>Импортируйте тот же код, который вы переносили ранее: вставьте адрес публичного репозитория GitHub (можно выбрать ветку) или загрузите ZIP. Используйте репозиторий, созданный Lovable на Шаге 1. Если он частный, скачайте его с GitHub как ZIP (<strong>Code → Download ZIP</strong>) и загрузите его. Частные репозитории нужно импортировать в виде ZIP.</li>
<li>Think4Ever определяет технологический стек (например, приложение на React, а для приложения Пути B ещё и Supabase) и анализирует код, чтобы составить карту бизнес-потоков, ролей и разрешений и объектов данных. Проверка начинается, когда эта карта готова.</li>
<li>По одному агенту-ревьюеру на каждое направление проходят свои проверки, и вы можете следить за ходом по направлениям. Окно можно закрыть; проверка продолжится.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">На что смотрят ревьюеры</h3>

<p class="mt-4">Каждый ревьюер получает краткое описание концепции, профиль технологий, дерево файлов рабочей области и ключевые файлы: манифесты зависимостей, Dockerfile, конфигурацию CI, README и точки входа. Он может запросить дополнительные файлы — до трёх раундов по восемь. Значения в файлах <code>.env</code> заменяются только именами переменных, файлы больше 400 КБ не читаются никогда, а весь репозиторий в модель не отправляется.</p>

<p class="mt-4">Проверка работает только с копией кода в вашей рабочей области Think4Ever. Она никогда не подключается к вашему компьютеру или к исходному репозиторию. Сводка запуска и каждый вердикт с доказательствами и рекомендацией хранятся вместе с вашим проектом.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Ваши ключи в проверку не попадают.</strong> Ключи, которые вы ввели для серверных функций, попали прямо в ваш проект Supabase и не хранятся в Think4Ever, а любые значения в файлах <code>.env</code> сводятся к их именам, прежде чем что-либо отправляется в модель.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Прочитайте отчёт</h3>

<p class="mt-4">Каждая проверка завершается одним из четырёх статусов:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Статус</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Что он означает</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Ревьюер нашёл доказательства, что проверка выполнена.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Выполнена частично. Имеет уровень серьёзности, который подсказывает, как скоро этим заняться.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Не выполнена. Имеет уровень серьёзности (по умолчанию для проверки, который ревьюер может скорректировать для конкретной находки).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Проверка не применима к определённому стеку, поэтому пропускается до запуска любого ревьюера. Проверка, завершившаяся без вердикта, записывается как ошибка и тоже указывается здесь.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Каждый результат объясняет рассуждение и указывает точные файлы и диапазоны строк, на которых он основан, так что вы можете открыть код и увидеть проблему сами. Используйте фильтры над списком, чтобы показать только непройденные проверки, предупреждения, пройденные или неприменимые. Начните с <strong>Failed</strong>.</p>

<p class="mt-4">В заголовке отчёта подведены итоги запуска: оценка и категория, число проверок по статусам, простое описание самых срочных проблем, время начала и длительность запуска, определённый стек, число просмотренных файлов, а также использованная модель и число обращений к ней.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Как считается оценка</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Оценка = 100 × (Passed + 0,5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Результат округляется до целого числа. Неприменимые проверки и проверки без вердикта в расчёт не входят, поэтому небольшое приложение не наказывается за функции, которых у него нет. Серьёзность на оценку не влияет; она лишь определяет порядок, в котором вы исправляете проблемы. Например, 25 пройденных, 6 предупреждений и 4 непройденные дают 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Исправьте находки</h3>

<p class="mt-4">Можно исправить всё сразу или по одной находке:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> передаёт все непройденные проверки плюс предупреждения критической и высокой серьёзности, до 12 за раз.</li>
<li><strong>Fix this check</strong> рядом с любым результатом передаёт только эту находку.</li>
</ul>

<p class="mt-4">В любом случае затем вы выбираете, кто выполнит исправление.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Вариант 1. Агент-разработчик Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Агент читает файлы, указанные как доказательства.</li>
<li>Прежде чем что-либо менять, он показывает план: каждый файл, который он создаст, обновит или удалит, что делает каждое изменение и какие проверки оно затрагивает.</li>
<li>Нажмите <strong>Confirm &amp; Apply</strong>, чтобы продолжить, или <strong>Reject</strong>, чтобы отклонить план. Ничего не меняется, пока вы не подтвердите.</li>
</ol>

<p class="mt-4">Этот вариант расходует кредиты платформы. Агент пишет прямо в файлы вашей рабочей области Think4Ever и затем запускает существующие тесты или линтер проекта, если они есть. Он не открывает pull request и не делает коммит за вас; делайте коммит и push из окна Version Control (GitHub, GitLab или Bitbucket). Затем нажмите <strong>Update the app</strong> (или попросите агента вывести изменение в сеть), чтобы исправления попали на ваш работающий адрес. Для приложения Пути B любое изменение базы данных из плана применяется во время обновления, а всё, что удалило бы данные, сначала показывается вам.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Вариант 2. Ваш собственный агент для написания кода (MCP)</h3>

<p class="mt-4">Скопируйте запрос на исправление в Claude Code, Cursor или Codex. В нём находки, доказательства, рекомендуемые исправления и вызовы thinkMCP, с помощью которых ваш инструмент может получить полные результаты и правила оценки. Ваш инструмент правит вашу локальную копию кода по вашей собственной подписке, поэтому кредиты Think4Ever не расходуются.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Важно:</strong> проверка всегда оценивает копию кода в вашей рабочей области Think4Ever. Если вы исправляете код локально, заново импортируйте его или запишите обратно через API файлов, прежде чем запускать проверку снова. Иначе следующий запуск оценит старый код.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Проверьте и поддерживайте укрепление</h3>

<p class="mt-4">Отдельного шага проверки нет: следующая проверка и есть верификация. Нажимайте <strong>Run again</strong> после каждого раунда исправлений и перед каждым релизом. Так ловятся регрессии, например секрет, вернувшийся в код, или удалённая проверка авторизации. Прежние запуски остаются в истории проверок, так что можно сравнивать оценки во времени, а <strong>PDF</strong> экспортирует любой отчёт, чтобы поделиться им с командой или клиентом.</p>

<p class="mt-4">Production Hardening читает код, но не собирает, не запускает и не тестирует приложение. Дополняют его две вещи:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Агент-тестировщик (см. «Протестируйте приложение») проверяет работающее приложение после публикации исправлений.</li>
<li>Тест на проникновение перед крупным релизом, потому что такой тест атакует работающее приложение, чего статическая проверка сделать не может.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Чего ожидать для каждого пути</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Путь</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>На чём обычно сосредоточен отчёт</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Путь A</strong>: без базы данных</td>
<td class="py-3 px-4 text-gray-800">Проверки, которым нужны база данных или сервер, например Row Level Security, помечаются как Not applicable и в оценку не входят. Ожидайте акцента на конфигурации, сборке и развёртывании, производительности и безопасности фронтенда.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Путь B</strong>: Supabase, функции, ИИ</td>
<td class="py-3 px-4 text-gray-800">Действует весь список проверок. Ваше приложение обращается к Supabase из браузера, поэтому применимы проверки базы данных, доступной клиенту, такие как Row Level Security. Сначала читайте находки по безопасности и по данным и базе данных и внимательно смотрите, как вход защищает каждую таблицу и серверную функцию.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Совет:</strong> исправив находки, связанные со входом, убедитесь, что вы выполнили и ручной шаг из раздела <strong>Left for you to do</strong>: задали два адреса в Supabase <strong>Authentication → URL Configuration</strong>. Проверка читает ваш код, а не настройки Supabase.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Полезно знать</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Он не заменяет собственную проверку безопасности вашей платформы. Продолжайте ею пользоваться; Production Hardening добавляет остальные восемь направлений и работает с кодом из любого источника.</li>
<li>Отчёт не является сертификацией SOC 2. Это свидетельство того, что проверялось и что было найдено. SOC 2 — заключение независимого аудитора. Проверки SEC-03, SEC-09, PRIV-01 и PRIV-02 охватывают меры, которые рассматривают проверки SOC 2 и GDPR.</li>
<li>Автоматизируйте. Запустите проверку через <code>POST /v1/projects/{id}/hardening/run</code> с токеном доступа с областью <code>agents:submit</code> (для чтения результатов нужна <code>projects:read</code>). Токены можно ограничить отдельными проектами. <code>get_hardening_checklist</code> с <code>include_instructions</code> возвращает список проверок и правила оценки через API или MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Советы и вопросы</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Какой путь мой?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Решать заранее не нужно. После импорта окно Publish App сообщает, что нашло. Если в нём упоминается Supabase или перечислены серверные функции, идите по Пути B; иначе по Пути A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Переезжают ли данные из моего приложения Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Нет. Таблицы, правила и вход создаются заново в вашем собственном проекте Supabase, но строки и учётные записи пользователей в базе данных Lovable остаются там. Новая база данных начинается пустой, и люди регистрируются заново в перенесённом приложении.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Зачем мне ключ Anthropic?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Только если функции вашего приложения используют ИИ Lovable. Этот ИИ отвечает только внутри Lovable. С вашим собственным ключом Anthropic те же запросы получают ответы от Claude, а ваши функции не переписываются.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Хранит ли Think4Ever мои ключи?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Нет. Ключ, который вы вводите для своих функций, попадает прямо в ваш проект Supabase. Think4Ever его не хранит.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Говорите «обнови работающее приложение».</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Включите в одно сообщение и изменение, и просьбу его опубликовать, и агент сделает и то и другое. Публикуйте перед тем, как просить тест: агент-тестировщик всегда работает с приложением, которое находится в сети.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Можно ли импортировать частный репозиторий?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Да. Выберите <strong>Connect a repository</strong> или скачайте репозиторий как ZIP и выберите <strong>Upload a ZIP</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Какой адрес получит моё приложение?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Выбранное вами имя на thinkapp.ai с HTTPS, например <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Можно также подключить собственный домен в разделе <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Связана ли Think4Ever с Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Нет. Мы написали это руководство, чтобы помочь тем, кто создавал приложения в Lovable, перенести их в Think4Ever и продолжить работу над ними здесь.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Сколько это стоит?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Платы за платформу нет. Think Free стоит $0 и включает 500 кредитов, один проект, а ключ ИИ вы используете свой. Если вы переносите больше одного приложения, пакеты кредитов Think New начинаются с $25 за 500 кредитов, с неограниченным числом проектов, и вы платите только за то, что используете.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Можно ли продолжать работу с Claude Code или Cursor?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Да. Подключите их к проекту через Think MCP Server. Внешние инструменты работают по вашей собственной подписке и не расходуют кредиты Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Готовы перенести приложение?</strong> Начните бесплатно на <a href="/ru/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, выберите <strong>Analyze existing code</strong> и перенесите свой проект Lovable.</p>
</section>
