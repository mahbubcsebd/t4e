---
title: 'Как перенести приложение Anything в Think4Ever'
seoTitle: 'Anything закрывается: как перенести приложение в Think4Ever'
date: '2026-12-10'
description: 'Anything (бывший Create) закрывается. Перенесите приложение Anything в Think4Ever: экспортируйте его, подключите собственную базу Neon Postgres, опубликуйте с HTTPS и продолжайте менять и тестировать здесь.'
seoDescription: "Anything (бывший Create) закрывается. Экспортируйте приложение, подключите свою базу Neon Postgres, опубликуйте с HTTPS и продолжайте работу."
author: 'Sunil'
category: 'Миграция'
readTime: '10 мин чтения'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Обзор</h2>

<p class="mt-4">Теперь приложение, созданное в Anything (anything.com), можно перенести в Think4Ever. Это веб-приложение со страницами, собственными функциями и базой данных Postgres. <strong>Вы приносите экспорт своего приложения, указываете адрес собственной базы данных и нажимаете Publish.</strong> Примерно через минуту приложение работает по собственному адресу — со страницами, функциями и записями, — и дальше вы меняете его здесь.</p>
<p class="mt-4">В руководстве разобран один пример — сайт общественного фонда с проектами, пожертвованиями и волонтёрами.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Что вам нужно:</strong> экспорт вашего приложения из Anything (один ZIP-файл) и собственная база Postgres в Neon. Достаточно бесплатной. Anything отключает хостинг 4 января 2027 года и удаляет неэкспортированные данные 4 марта 2027 года.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Что Think4Ever делает сам</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Распознаёт, что приложение создано в Anything, независимо от того, куда экспорт положил файлы.</li>
<li>Собирает страницы и функции приложения и запускает их вместе по одному адресу, как они работали в Anything.</li>
<li>Проверяет адрес вашей базы данных до начала сборки.</li>
<li>Помещает записи вашего приложения в вашу базу данных из экспорта базы данных Anything.</li>
<li>Создаёт таблицы входа, если у приложения есть аккаунты, и секрет, которым подписывается вход.</li>
<li>Присваивает приложению адрес с HTTPS и выводит его в сеть.</li>
<li>Опрашивает опубликованное приложение, запустилось ли оно и отвечает ли его база данных, и сообщает вам.</li>
<li>Выполняет изменения базы данных, которые позже напишет агент, при каждом обновлении приложения.</li>
</ul>
<p class="mt-4">Перед началом зарегистрируйтесь в Think4Ever на <a href="/ru/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Что переносится, а что остаётся</h2>

<p class="mt-4">Некоторые части вашего приложения переезжают вместе с кодом. Другие остаются в Anything, и вы заменяете их чем-то своим.</p>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Код приложения, страницы и функции</td>
<td class="py-3 px-4 text-gray-800">В вашем проекте Think4Ever. Отныне вы меняете его здесь.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">База данных</td>
<td class="py-3 px-4 text-gray-800">Ваша собственная база Postgres в Neon. Anything использовал такой же тип, поэтому приложение работает с ней без изменений.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Записи</td>
<td class="py-3 px-4 text-gray-800">Переносятся: файл <code>production.sql</code> из экспорта загружается в вашу базу данных при первой публикации.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Аккаунты ваших пользователей</td>
<td class="py-3 px-4 text-gray-800">Это тоже записи, и они переносятся. Люди входят с прежним email и паролем.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Встроенные сервисы Anything (его ИИ и другие интеграции)</td>
<td class="py-3 px-4 text-gray-800">Их обслуживают собственные серверы Anything, и они прекращают работу, когда Anything их отключит. В окне названы те, что использует ваше приложение; агент здесь может заменить их вашим собственным сервисом.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Файлы, загруженные вашими пользователями</td>
<td class="py-3 px-4 text-gray-800">Ранее загруженные файлы остаются там, куда ведут их ссылки. Для новых загрузок нужно собственное хранилище; агент может его добавить.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Платежи</td>
<td class="py-3 px-4 text-gray-800">Введите в настройках секретный ключ вашего собственного аккаунта Stripe. Освобождайте аккаунт Stripe в Anything только после того, как приложение заработает здесь.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Мобильное приложение</td>
<td class="py-3 px-4 text-gray-800">Publish App выводит в сеть веб-приложение. Мобильное приложение им не собирается.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 1. Заберите приложение из Anything</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Войдите на <strong>anything.com/migrate</strong>, выберите <strong>Export</strong> и нажмите <strong>Continue to export</strong>.</li>
<li>Выберите свой проект и нажмите <strong>Export selected</strong>. Anything пришлёт вам по email ссылку на один ZIP-файл с кодом, базой данных, ресурсами и секретами приложения.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Если у вас есть только код приложения</strong> (<strong>Code → Download Project</strong>), заберите записи отдельно: откройте просмотр базы данных в Anything и нажмите <strong>Export database</strong>. В полученном ZIP будет два файла; <code>production.sql</code> — тот, где записи вашего работающего приложения. Шаг 4 показывает, куда его добавить.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 2. Получите базу данных</h2>

<p class="mt-4">В Anything базу данных вашего приложения хранил Anything. Здесь приложение использует вашу собственную базу Postgres. Если у вас уже есть база в Neon, возьмите её строку подключения и переходите к шагу 3. Если нет, бесплатную можно создать за две минуты:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>На <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a> создайте аккаунт и проект. Подойдёт любой регион; лучше ближайший к вашим пользователям.</li>
<li>На странице проекта нажмите <strong>Connect</strong>, нажмите <strong>Show password</strong> и скопируйте строку подключения. Она выглядит как <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Используйте новую пустую базу данных.</strong> Записи из экспорта загружаются в базу, в которой ещё нет таблиц приложения.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 3. Загрузите экспорт</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>В Think4Ever нажмите <strong>Create New Project</strong>. На первом экране выберите <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Стартовый экран Think4Ever с пунктом Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Выберите <strong>Upload a ZIP</strong>. Если вы храните код в репозитории GitHub, выберите вместо этого <strong>Public GitHub URL</strong> или <strong>Connect a repository</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Выбор Upload a ZIP, Public GitHub URL или Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Выберите ZIP-файл экспорта и нажмите <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Загрузка проекта в виде ZIP с выбранным файлом экспорта" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 4. Опубликуйте</h2>

<p class="mt-4">Когда экспорт загружен, окно <strong>Publish App</strong> открывается само. В первой строке указано, что найдено: приложение на React с собственными функциями, созданное в Anything, с базой данных PostgreSQL. Ниже окно сообщает, что переносится, а что нет. Оно просит об одном.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="Окно Publish App до ввода строки подключения" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Выберите адрес. Имя уже подставлено; измените его, если хотите. Строка под полем сразу сообщает, свободен ли адрес.</li>
<li>Вставьте строку подключения из шага 2 в поле <strong>Database connection string</strong>. Она попадает прямо туда, где работает ваше приложение; Think4Ever её не хранит.</li>
<li>Нажмите <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="Окно Publish App с заполненными адресом и строкой подключения" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Строка подключения проверяется до начала сборки. Если пароль неверен, в ней остался шаблон или база данных находится не в Neon, окно сразу сообщит об этом, и ничего не будет опубликовано.</p>
<p class="mt-4">Окно показывает каждый шаг. Это занимает около минуты. Окно можно закрыть; публикация продолжится.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="Окно Publish App показывает каждый шаг публикации" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Если в вашем ZIP только код</h3>

<p class="mt-4">Тогда окно сообщит, что записи вместе с проектом не поступили. Нажмите <strong>Add the database export (.sql)</strong> и выберите файл <code>production.sql</code> из шага 1. Он загрузится в вашу базу данных при публикации.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="Окно Publish App с запросом экспорта базы данных, когда в ZIP только код" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 5. Ваше приложение в сети</h2>

<p class="mt-4">В окне показан адрес. Под ним Think4Ever сообщает, что обнаружил, опросив опубликованное приложение: приложение отвечает, и его база данных тоже. В следующей строке указано, сколько таблиц и записей перенесено.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="Приложение в сети, его база данных отвечает" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Если база данных не отвечает, на этом же месте сказано почему и что изменить.</p>
<p class="mt-4">Приложение по новому адресу, с его записями:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="Опубликованный сайт общественного фонда по новому адресу, с его записями" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 6. Измените приложение</h2>

<p class="mt-4">Нажмите кнопку <strong>Dev Mode</strong>. Справа — файлы вашего приложения, слева — чат с агентом-разработчиком, а в верхней части страницы показано, где приложение доступно в сети.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode с чатом агента-разработчика и файлами приложения" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Просите об изменении своими словами, как вы делали в Anything. Сформулируйте изменение и скажите, что хотите вывести его в сеть, одним сообщением:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Добавь расположение к проектам: новый текстовый столбец "location" в базе данных со значением по умолчанию "Riverside district". Возвращай его из функций, которые читают проекты, и показывай на каждой карточке проекта на главной странице, под заголовком, как "Location: ...". Затем обнови работающее приложение.</p>
</blockquote>

<p class="mt-4">Агент сначала показывает, что собирается сделать. <strong>Ничего не меняется, пока вы не нажмёте Confirm &amp; Apply.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="Список запланированных изменений с Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Затем он меняет код и обновляет работающее приложение. Для этого изменения нужен был новый столбец в базе данных: агент записал его как небольшой SQL-файл в проекте, а Think4Ever выполнил этот файл в вашей базе данных до выхода новой версии в сеть. Ничего не нужно вводить или вставлять. В этом примере это заняло чуть больше двух минут.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="Агент-разработчик сообщает, что изменение выполнено и работает" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Приложение по своему адресу, с изменением:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="Работающее приложение с расположением на каждой карточке проекта" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Если вы просите об изменении, не попросив вывести его в сеть, агент меняет только код. Выведите его в сеть позже кнопкой <strong>Update the app</strong>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 7. Протестируйте приложение</h2>

<p class="mt-4">Спросите в том же чате:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Протестируй работающее приложение: открой главную страницу и проверь, что каждая из трёх карточек проектов показывает "Location: Riverside district". Затем открой страницу /admin и проверь, что панель показывает общую собранную сумму и последние пожертвования.</p>
</blockquote>

<p class="mt-4">Агент-тестировщик открывает ваше опубликованное приложение в собственном браузере, проходит по нему так же, как человек, и сообщает, что работает, а что нет. Найденная проблема сохраняется как задача, которую можно передать агенту-разработчику.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="Агент-тестировщик проходит по работающему приложению и сообщает результат" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Тестировщик работает с приложением, которое находится в сети, поэтому опубликуйте изменение, прежде чем просить его проверить.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 8. Запуск, остановка и обновление</h2>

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
<td class="py-3 px-4 text-gray-800">Снова вставьте строку подключения и нажмите <strong>Publish</strong>. Адрес запоминается, а ваши записи лежат в вашей базе данных</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Вернуться к более раннему состоянию файлов</td>
<td class="py-3 px-4 text-gray-800">Нажмите <strong>Versions</strong> и выберите нужную</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Сменить базу данных или ключ другого сервиса</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, затем <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> сначала запрашивает подтверждение. Адрес перестаёт отвечать примерно через полминуты. Ваш проект, код и записи в вашей базе данных не затрагиваются.</p>
<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-15.jpg" alt="Диалог Take the app offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Чтобы запустить приложение снова, вставьте строку подключения и нажмите <strong>Publish</strong>. Think4Ever не хранит строку подключения, поэтому запрашивает её ещё раз; адрес запоминается.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="Окно Publish App с кнопкой Versions, готовое к повторной публикации" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Укрепление для продакшена</h2>

<p class="mt-4">О том, как оно работает, читайте в <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">документации по укреплению для продакшена</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Частые вопросы</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Когда Anything закрывается?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (бывший Create) отключает хостинг 4 января 2027 года и удаляет неэкспортированные данные 4 марта 2027 года. Экспортируйте приложение до этого срока.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Что нужно, чтобы перенести приложение Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Экспорт вашего приложения из Anything (один ZIP-файл), собственная база Postgres в Neon (достаточно бесплатной) и аккаунт Think4Ever.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Переносятся ли мои записи вместе с приложением?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Да. Think4Ever помещает записи вашего приложения в вашу собственную базу данных из экспорта базы данных Anything. Если у приложения есть аккаунты, он также создаёт таблицы входа.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Сколько времени занимает публикация приложения Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Около минуты после нажатия Publish. Think4Ever сначала проверяет адрес вашей базы данных, собирает страницы и функции, присваивает приложению адрес с HTTPS и опрашивает опубликованное приложение, запустилось ли оно и отвечает ли его база данных.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Сравните Think4Ever с другими AI-конструкторами приложений</a></p>
</section>
