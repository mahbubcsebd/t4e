---
unlisted: true
title: 'Как перенести приложение Emergent в Think4Ever и создать отчёт об укреплении для продакшена'
seoTitle: "Перенос приложения Emergent в Think4Ever: укрепление"
date: '2026-12-09'
description: "Перенесите приложение, созданное в Emergent, в Think4Ever. Подключите собственную базу MongoDB, опубликуйте с HTTPS, затем проведите проверку укрепления для продакшена, прежде чем придут реальные пользователи."
author: 'Sunil'
category: 'Миграция'
readTime: '11 мин чтения'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Обзор</h2>

<p class="mt-4">Теперь приложение, созданное в Emergent, можно перенести в Think4Ever. Это веб-приложение с собственным сервером и базой данных MongoDB. <strong>Вы приносите код, указываете адрес собственной базы данных и нажимаете Publish.</strong> Примерно через минуту приложение работает по собственному адресу — страницы и сервер вместе, — и дальше вы меняете его здесь.</p>

<p class="mt-4">В руководстве разобран один пример — доска задач для команды.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Что вам нужно:</strong> код вашего приложения в репозитории GitHub (Emergent сохраняет его туда) и собственная база данных MongoDB. Достаточно бесплатной базы в MongoDB Atlas.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Что Think4Ever делает сам</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Распознаёт, что приложение создано в Emergent, с его веб-частью и серверной частью.</li>
<li>Определяет, какие пакеты серверная часть действительно использует, и устанавливает их.</li>
<li>Запускает серверную часть по тому же адресу, что и страницы, как она работала в Emergent.</li>
<li>Выбирает имя базы данных и создаёт секрет, которым приложение подписывает вход.</li>
<li>Проверяет адрес вашей базы данных до начала сборки.</li>
<li>Собирает приложение, присваивает ему адрес с HTTPS и выводит в сеть.</li>
<li>Опрашивает опубликованное приложение, запустилась ли серверная часть и отвечает ли база данных, и сообщает вам.</li>
</ul>

<p class="mt-4">Перед началом зарегистрируйтесь в Think4Ever на <a href="/ru/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Что переносится, а что остаётся</h2>

<p class="mt-4">Некоторые части вашего приложения переезжают вместе с кодом. Другие остаются в Emergent, и вы заменяете их чем-то своим.</p>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Код приложения, веб-часть и серверная часть</td>
<td class="py-3 px-4 text-gray-800">В вашем проекте Think4Ever. Отныне вы меняете его здесь.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">База данных</td>
<td class="py-3 px-4 text-gray-800">Ваша собственная база данных MongoDB. Приложение само подготавливает в ней всё необходимое.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Записи и загруженные файлы, находящиеся в Emergent</td>
<td class="py-3 px-4 text-gray-800">Они остаются там: Emergent не позволяет обращаться к своей базе данных извне. Новая база данных начинается пустой.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ключ ИИ Emergent</td>
<td class="py-3 px-4 text-gray-800">Он работает только внутри Emergent. Вы вводите собственный ключ сервиса ИИ, которым пользуется приложение; окно сообщает, какого именно.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Вход через собственную страницу Emergent</td>
<td class="py-3 px-4 text-gray-800">Эта страница принадлежит Emergent и не переносится. Попросите агента здесь добавить собственный вход.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 1. Заберите код из Emergent</h2>

<p class="mt-4">Emergent передаёт весь проект через GitHub. Это делается один раз.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>В Emergent откройте свой проект. Нажмите кнопку <strong>+</strong> в левом нижнем углу поля сообщения и выберите <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Меню + в Emergent с пунктом Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Разрешите Emergent использовать ваш аккаунт GitHub, выберите или создайте репозиторий и нажмите <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Теперь репозиторий находится в вашем аккаунте GitHub. Его адрес понадобится на шаге 3. Если вы предпочитаете файл, откройте репозиторий на GitHub и выберите <strong>Code</strong>, затем <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> входит в платные тарифы Emergent. На бесплатном тарифе Emergent показывает файлы, но не отдаёт их.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 2. Получите базу данных</h2>

<p class="mt-4">В Emergent базу данных вашего приложения хранил Emergent. Здесь приложение использует вашу собственную базу данных MongoDB. Если она у вас уже есть, возьмите её строку подключения и переходите к шагу 3. Если нет, бесплатную можно создать за несколько минут:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>На <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> создайте аккаунт и кластер и выберите <strong>Free</strong>. MongoDB Atlas создаст для вас пользователя базы данных и один раз покажет его пароль: сохраните его.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Откройте <strong>Network Access</strong>, нажмите <strong>Add IP Address</strong>, введите <code>0.0.0.0/0</code> и нажмите <strong>Confirm</strong>. Ваше приложение работает на хосте без фиксированных адресов, поэтому база данных должна принимать подключения откуда угодно; её защищают имя пользователя и пароль.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Add IP Access List Entry в MongoDB Atlas с 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Откройте свой кластер, нажмите <strong>Connect</strong>, выберите <strong>Drivers</strong> и скопируйте строку подключения. Вместо <code>&lt;db_password&gt;</code> подставьте пароль пользователя базы данных.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Подключение к кластеру со строкой подключения Drivers" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 3. Загрузите код в Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>В Think4Ever нажмите <strong>Create New Project</strong>. На первом экране выберите <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Выбор Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Выберите, откуда берётся код: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> для частного репозитория или <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Выбор источника кода" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Вставьте адрес репозитория или выберите ZIP-файл и нажмите <strong>Import</strong>. Импорт занимает несколько секунд.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Загрузка проекта в виде ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 4. Опубликуйте</h2>

<p class="mt-4">Когда код загружен, окно <strong>Publish App</strong> открывается само. В первой строке указано, что найдено: приложение на React с сервером на Python, созданное в Emergent, с MongoDB. Ниже окно сообщает, что не переносится. Оно просит об одном.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Окно Publish App до ввода строки подключения" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Выберите адрес. Имя уже подставлено; измените его, если хотите. Строка под полем сразу сообщает, свободен ли адрес.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Вставьте строку подключения из шага 2 в поле <strong>MongoDB connection string</strong>. Она попадает прямо туда, где работает ваше приложение; Think4Ever её не хранит.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Нажмите <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Окно Publish App с введённой строкой подключения" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Строка подключения проверяется до начала сборки. Если в ней всё ещё стоит шаблон пароля или это адрес, который Emergent использовал внутри собственной машины, окно сразу сообщит об этом, и ничего не будет опубликовано.</p>

<p class="mt-4">Окно показывает каждый шаг. Это занимает около минуты. Окно можно закрыть; публикация продолжится.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Ход публикации: подготовка, чтение, отправка, сборка, в сети" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 5. Ваше приложение в сети</h2>

<p class="mt-4">В окне показан адрес. Под ним Think4Ever сообщает, что обнаружил, опросив опубликованное приложение: серверная часть отвечает, и её база данных тоже.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="Приложение в сети, его сервер и база данных отвечают" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Если база данных не отвечает, на этом же месте сказано почему и что изменить; чаще всего это правило из шага 2 в разделе <strong>Network Access</strong> или пароль в строке подключения.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Доска задач по новому адресу" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Приложение по новому адресу.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 6. Измените приложение</h2>

<p class="mt-4">Нажмите кнопку <strong>Dev Mode</strong>. Справа — файлы вашего приложения, слева — чат с агентом-разработчиком, а в верхней части страницы показано, где приложение доступно в сети.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode с чатом агента-разработчика и файлами приложения" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Просите об изменении своими словами, как вы делали в Emergent. Сформулируйте изменение и скажите, что хотите вывести его в сеть, одним сообщением:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Добавь приоритет к задачам: Low, Normal или High. Выбирай его при добавлении задачи (по умолчанию Normal), сохраняй вместе с задачей и показывай рядом с исполнителем в списке. Затем обнови работающее приложение.</p>
</blockquote>

<p class="mt-4">Агент сначала показывает, что собирается сделать. <strong>Ничего не меняется, пока вы не нажмёте Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="План агента с Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Затем он меняет код и обновляет работающее приложение. Это изменение затронуло обе части приложения: серверная часть теперь хранит приоритет вместе с каждой задачей, а веб-часть запрашивает и показывает его. В этом примере это заняло около двух минут.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="Агент сообщает об изменениях в серверной и веб-части" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Доска задач с новым полем приоритета" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Приложение по своему адресу, с изменением.</figcaption>
</figure>

<p class="mt-4">Если вы просите об изменении, не попросив вывести его в сеть, агент меняет только код. Выведите его в сеть позже кнопкой <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 7. Протестируйте приложение</h2>

<p class="mt-4">Спросите в том же чате:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Протестируй работающее приложение: добавь задачу с названием "Call the supplier", исполнителем "Anna", любым сроком и приоритетом High. Проверь, что она появляется в списке со своим приоритетом, затем отметь её выполненной и проверь, что она учитывается в Done.</p>
</blockquote>

<p class="mt-4">Агент-тестировщик открывает ваше опубликованное приложение в собственном браузере, проходит по нему так же, как человек, и сообщает, что работает, а что нет. Найденная проблема сохраняется как задача, которую можно передать агенту-разработчику.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="Агент-тестировщик проходит по работающему приложению и сообщает результат" class="w-full h-auto" />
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
<td class="py-3 px-4 text-gray-800">Снова вставьте строку подключения и нажмите <strong>Publish</strong>. Адрес и имя базы данных запоминаются, поэтому ваши записи на месте</td>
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
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Подтверждение Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Чтобы запустить приложение снова, вставьте строку подключения и нажмите <strong>Publish</strong>. Think4Ever не хранит строку подключения, поэтому запрашивает её ещё раз; адрес запоминается.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App после того, как приложение было выведено из сети" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 9. Что работает здесь иначе</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Серверная часть вашего приложения работает, пока отвечает на запрос. Задание, которое она запускала по собственному таймеру, или постоянное соединение, которое она держала открытым, здесь не работают; если в вашем приложении они есть, окно сообщит об этом до публикации.</li>
<li>Файлы, которые ваше приложение сохраняет на диске своего сервера, здесь временные. Для загрузок, которые должны сохраняться, нужен сервис хранения; агент может его добавить.</li>
<li>Ключ, который серверная часть читает при запуске, показан в окне отдельным полем. Введите его до публикации: без него серверная часть может не запуститься, и окно назовёт этот ключ.</li>
</ul>

<p class="mt-4">Серверная часть с очень тяжёлыми библиотеками (машинное обучение, браузер) может оказаться слишком большой для запуска здесь. Окно сообщит об этом с указанием размера.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 10. Укрепите приложение для продакшена</h2>

<p class="mt-4">Ваше приложение в сети, и вы его протестировали. Прежде чем давать адрес реальным пользователям, проверьте, готов ли код к ним. Emergent быстро дал вам работающее приложение; укрепление для продакшена подскажет, что нужно, чтобы запускать его безопасно и надёжно.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Что делает укрепление для продакшена</h3>

<p class="mt-4">Оно проверяет ваш код по чек-листу готовности к продакшену, охватывающему девять направлений: безопасность; конфигурация и окружение; надёжность и обработка ошибок; данные и база данных; наблюдаемость; производительность и масштабируемость; сборка, развёртывание и эксплуатация; тестирование и качество; приватность и комплаенс. Вы получаете три вещи:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>оценку и класс готовности к продакшену,</li>
<li>вердикт по каждой проверке с доказательствами, найденными в вашем коде,</li>
<li>запросы на исправление, которые можно передать агенту-разработчику Think4Ever или вашему собственному агенту для кода.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Отчёт об укреплении для продакшена: оценка готовности, определённая технология и первые проверки направления безопасности" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Подробнее об отчёте, его направлениях и проверках читайте в <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">документации по укреплению для продакшена</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Запустите проверку</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>На экране онбординга Think4Ever выберите <strong>Production Hardening</strong>.</li>
<li>Импортируйте тот же код, что вы переносили ранее: вставьте публичный URL GitHub (можно выбрать ветку) или загрузите ZIP. Если репозиторий, который Emergent создал для вас, частный, скачайте его с GitHub в виде ZIP (<strong>Code → Download ZIP</strong>) и загрузите его. Частные репозитории нужно импортировать как ZIP.</li>
<li>Think4Ever определяет технологический стек (для этого приложения — веб-часть на React с сервером на Python и MongoDB) и анализирует код, чтобы составить карту бизнес-потоков, ролей и прав и объектов данных. Проверка начинается, когда эта карта готова.</li>
<li>Один агент-проверяющий на каждое направление проходит по своим проверкам, а за ходом выполнения можно следить по направлениям. Окно можно закрыть; проверка продолжает работать.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">На что смотрят проверяющие</h3>

<p class="mt-4">Каждый проверяющий получает сводку концепции, профиль технологий, дерево файлов рабочего пространства и ключевые файлы, такие как манифесты зависимостей, Dockerfile, конфигурация CI, README и точки входа. Он может запросить дополнительные файлы — до трёх раундов по восемь. Значения в файлах <code>.env</code> заменяются только названиями переменных, файлы размером больше 400 КБ не читаются никогда, а весь репозиторий в модель не отправляется.</p>

<p class="mt-4">Проверка работает только с копией кода в вашем рабочем пространстве Think4Ever. Она никогда не подключается к вашему компьютеру или исходному репозиторию. Сводка запуска и каждый вердикт с доказательствами и рекомендацией хранятся вместе с вашим проектом.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Ваши секреты остаются вне проверки.</strong> Think4Ever никогда не хранит вашу строку подключения MongoDB, а любые ключи в файлах <code>.env</code> сводятся к их названиям, прежде чем что-либо будет отправлено в модель.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Прочитайте отчёт</h3>

<p class="mt-4">Каждая проверка заканчивается одним из четырёх статусов:</p>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong> (пройдено)</td>
<td class="py-3 px-4 text-gray-800">Проверяющий нашёл доказательства того, что проверка выполнена.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong> (предупреждение)</td>
<td class="py-3 px-4 text-gray-800">Выполнена частично. Имеет серьёзность, которая подсказывает, как скоро этим нужно заняться.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong> (провалено)</td>
<td class="py-3 px-4 text-gray-800">Не выполнена. Имеет серьёзность (значение по умолчанию для проверки, которое проверяющий может скорректировать для конкретной находки).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong> (неприменимо)</td>
<td class="py-3 px-4 text-gray-800">Проверка не может относиться к определённому стеку, поэтому пропускается до запуска любого проверяющего. Проверка, завершившаяся без вердикта, записывается как ошибка и тоже указывается здесь.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Каждый результат объясняет рассуждение и ссылается на точные файлы и диапазоны строк, на которых оно основано, так что вы можете открыть код и увидеть проблему сами. С помощью фильтров над чек-листом можно показать только проваленные, предупреждающие, пройденные или неприменимые проверки. Начните с <strong>Failed</strong>.</p>

<p class="mt-4">В заголовке отчёта сведены итоги запуска: оценка и класс, число проверок по статусам, краткое описание самых срочных проблем простым языком, время начала запуска и его продолжительность, определённый стек, число просканированных файлов, а также модель и число обращений к модели.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Как рассчитывается оценка</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Оценка = 100 × (Passed + 0,5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Результат округляется до целого числа. Неприменимые проверки и проверки без вердикта не учитываются, поэтому небольшое приложение не наказывается за функции, которых у него нет. Серьёзность не влияет на оценку; она лишь определяет порядок, в котором вы исправляете недочёты. Например, 25 пройденных, 6 предупреждений и 4 проваленные дают 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Исправьте находки</h3>

<p class="mt-4">Можно исправить всё сразу или по одной находке:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> передаёт все проваленные проверки плюс предупреждения критической и высокой серьёзности — до 12 за раз.</li>
<li><strong>Fix this check</strong> рядом с любым результатом передаёт только эту одну находку.</li>
</ul>

<p class="mt-4">В любом случае затем вы выбираете, кто внесёт исправление.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Вариант 1. Агент-разработчик Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Агент читает файлы, указанные как доказательства.</li>
<li>Прежде чем что-либо менять, он показывает план: каждый файл, который он создаст, обновит или удалит, что делает каждое изменение и какие проверки оно затрагивает.</li>
<li>Нажмите <strong>Confirm &amp; Apply</strong>, чтобы продолжить, или <strong>Reject</strong>, чтобы отклонить план. Ничего не меняется, пока вы не подтвердите.</li>
</ol>

<p class="mt-4">Этот вариант расходует кредиты платформы. Агент записывает изменения прямо в файлы вашего рабочего пространства Think4Ever и затем запускает существующие тесты или линтер проекта, если они есть. Он не открывает pull request и не делает коммит за вас; коммитьте и отправляйте из окна Version Control (GitHub, GitLab или Bitbucket). Затем нажмите <strong>Update the app</strong> в окне <strong>Publish App</strong> (или попросите агента вывести изменение в сеть), чтобы исправления дошли до вашего рабочего адреса.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Вариант 2. Ваш собственный агент для кода (MCP)</h3>

<p class="mt-4">Скопируйте запрос на исправление в Claude Code, Cursor или Codex. В нём содержатся находки, доказательства, рекомендуемые исправления и вызовы thinkMCP, которыми ваш инструмент может получить полные результаты и правила оценки. Ваш инструмент правит вашу локальную копию кода по вашей собственной подписке, поэтому кредиты Think4Ever не расходуются.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Важно:</strong> проверка всегда оценивает копию кода в вашем рабочем пространстве Think4Ever. Если вы исправляете что-то локально, повторно импортируйте код или запишите его обратно через files API, прежде чем снова запускать проверку. Иначе следующий запуск оценит старый код.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Проверьте и поддерживайте укрепление</h3>

<p class="mt-4">Отдельного шага проверки нет: проверкой становится следующий запуск. Нажимайте <strong>Run again</strong> после каждого раунда исправлений и перед каждым релизом. Это выявляет регрессии, такие как секрет, который снова просочился в код, или удалённая проверка авторизации. Прежние запуски остаются в истории проверок, так что вы можете сравнивать оценки во времени, а кнопка <strong>PDF</strong> экспортирует любой отчёт, чтобы поделиться им с командой или клиентом.</p>

<p class="mt-4">Укрепление для продакшена читает код, но не собирает, не запускает и не тестирует приложение. Это дополняют две вещи:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Агент-тестировщик (см. «Протестируйте приложение») проверяет работающее приложение после публикации исправлений.</li>
<li>Тест на проникновение перед крупным релизом, потому что такой тест атакует работающее приложение, чего статическая проверка сделать не может.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">На что обратить особое внимание в приложении Emergent</h3>

<p class="mt-4">Некоторые части этого переноса заслуживают дополнительного внимания при чтении отчёта:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>База данных.</strong> Сетевое правило вашей MongoDB открыто для <code>0.0.0.0/0</code>, поэтому её защищают имя пользователя и пароль базы данных. Считайте срочной любую находку о том, как обрабатываются строка подключения или учётные данные.</li>
<li><strong>Вход.</strong> Страница входа Emergent не переехала вместе с вашим приложением. Если вы попросили агента-разработчика добавить собственную, находки по безопасности покажут, действительно ли ею защищены маршруты и данные.</li>
<li><strong>Загрузки и фоновая работа.</strong> Файлы, сохранённые на диск сервера, временные, а задания по таймеру не выполняются (шаг 9). Находки по надёжности и данным в этих областях обычно означают, что нужно добавить сервис хранения или перенести работу.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Полезно знать</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Это не заменяет собственную проверку безопасности вашей платформы. Продолжайте ею пользоваться; укрепление для продакшена добавляет остальные восемь направлений и работает с кодом из любого источника.</li>
<li>Отчёт не является сертификацией SOC 2. Это свидетельство того, что было проверено и что найдено. SOC 2 — заключение независимого аудитора. Проверки SEC-03, SEC-09, PRIV-01 и PRIV-02 охватывают меры контроля, которые изучают проверки SOC 2 и GDPR.</li>
<li>Автоматизируйте. Запускайте проверку через <code>POST /v1/projects/{id}/hardening/run</code> с токеном доступа с областью <code>agents:submit</code> (для чтения проверки нужна <code>projects:read</code>). Токены можно ограничить конкретными проектами. <code>get_hardening_checklist</code> с <code>include_instructions</code> возвращает чек-лист и правила оценки через API или MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Советы и вопросы</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Можно ли перенести приложение Emergent на бесплатном тарифе?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p><strong>Save to GitHub</strong> в Emergent входит в платные тарифы. На бесплатном тарифе Emergent показывает файлы, но не отдаёт их, поэтому забрать код через GitHub нельзя.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Переносятся ли мои записи и загруженные файлы?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Нет. Emergent не позволяет обращаться к своей базе данных извне, поэтому записи и загруженные файлы остаются там. Новая база данных MongoDB начинается пустой, а приложение само подготавливает в ней всё необходимое.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Почему база данных принимает подключения с 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ваше приложение работает на хосте без фиксированных адресов, поэтому база данных должна принимать подключения откуда угодно. Её защищают имя пользователя и пароль базы данных.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Хранит ли Think4Ever мою строку подключения?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Нет. Она попадает прямо туда, где работает ваше приложение. Поэтому Think4Ever запрашивает её снова, когда вы запускаете приложение после остановки.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Мой вход был из Emergent. Что теперь?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Страница входа Emergent принадлежит Emergent и не переносится. Попросите агента-разработчика в Think4Ever добавить собственный вход.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Готовы перенести своё приложение?</strong> Начните бесплатно на <a href="/ru/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, выберите <strong>Analyze existing code</strong> и перенесите свой проект из Emergent.</p>
</section>
