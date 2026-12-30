---
title: 'Как перенести приложение Rocket.new в Think4Ever'
seoTitle: "Rocket.new закрывается: перенесите приложение в Think4Ever"
date: '2026-12-03'
description: 'Rocket.new закрывается 31 декабря 2026 года. Экспортируйте код из Rocket.new, опубликуйте его в Think4Ever с HTTPS, сохраните данные Supabase, затем меняйте, тестируйте и запускайте приложение.'
seoDescription: "Rocket.new закрывается 31 декабря 2026 года. Экспортируйте код, опубликуйте его в Think4Ever с HTTPS и сохраните данные Supabase."
author: 'Sunil'
category: 'Миграция'
readTime: '10 мин чтения'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Обзор</h2>

<p class="mt-4">Rocket.new закрывается 31 декабря 2026 года. Компания попросила пользователей скачать свой код и данные до этой даты и больше не продаёт новые тарифы (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Не рассчитывайте, что ваше приложение останется доступным в Rocket после 31 декабря. Если вы создали приложение в Rocket, ему нужен новый дом до этого срока.</p>

<p class="mt-4">Think4Ever берёт код, который у вас уже есть, и возвращает его в сеть, обычно за одну-две минуты. Ничего не создаётся заново с нуля: <strong>вы приносите код, нажимаете Publish, и приложение работает по новому адресу с HTTPS</strong>. Если ваше приложение хранит данные в Supabase, они остаются в вашем собственном проекте Supabase, и приложение продолжает работать с теми же данными.</p>

<p class="mt-4">Когда приложение в сети, вы продолжаете создавать его, просто формулируя просьбы обычными словами. Агент-разработчик меняет код и обновляет работающее приложение, агент-тестировщик проверяет его так, как это сделал бы посетитель, а Think4Ever может превратить ваш код в <strong>живой план</strong> — карту каждого экрана, бизнес-потока, правила и объекта данных вашего приложения.</p>

<p class="mt-4">Это руководство описывает три пути. Выберите тот, что подходит вашему приложению:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Путь 1. В вашем приложении Rocket нет базы данных.</strong> Сайт, магазин или лендинг. Вы приносите код и нажимаете Publish. Подключать аккаунт и что-либо вводить не нужно.</li>
<li><strong>Путь 2. Ваше приложение Rocket использует базу данных Supabase.</strong> Вы приносите код, одним щелчком подключаете аккаунт Supabase и нажимаете Publish. Ваши данные не переезжают.</li>
<li><strong>Путь 3. У вас нет кода или вы хотите начать с нуля.</strong> Опишите приложение своими словами. Think4Ever спроектирует его, соберёт на Next.js и Supabase и выведет в сеть.</li>
</ul>

<p class="mt-4">Все три пути приходят к одному и тому же результату: приложение в сети, которое можно менять, тестировать, останавливать и запускать из одного окна. Эта часть описана один раз, после трёх путей.</p>

<p class="mt-4"><strong>Не ждите последней недели.</strong> Экспортируйте код из Rocket сейчас, даже если перенесёте его позже. Think4Ever не связана с Rocket; мы написали это руководство, чтобы помочь тем, кто создавал приложения в Rocket, сохранить их работоспособность.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Прежде чем начать: заберите код из Rocket</h2>

<p class="mt-4">Think4Ever импортирует код вашего приложения в любом из двух видов:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>ZIP</strong>, скачанный из вашего проекта Rocket.</li>
<li><strong>Репозиторий GitHub</strong>, если вы включили синхронизацию с GitHub в Rocket. Подойдёт как публичный, так и частный репозиторий.</li>
</ul>

<p class="mt-4">Воспользуйтесь одним из них до 31 декабря. Если можете, используйте синхронизацию с GitHub: в ZIP из Rocket может не оказаться части настроек базы данных, а загружаемый файл должен быть в формате .zip. Если чего-то не хватает, Think4Ever сообщает, чего именно, и, если это можно исправить, подсказывает как. В Rocket скачивание кода и синхронизация с GitHub — функции платных тарифов. Если вы были на бесплатном тарифе Rocket и не можете экспортировать, воспользуйтесь <strong>Путём 3</strong> и опишите своё приложение.</p>

<p class="mt-4">Если ваше приложение использует Supabase, из базы данных ничего экспортировать не нужно. База данных, ваши пользователи и файлы уже находятся в вашем собственном проекте Supabase, и приложение снова подключается к нему из Think4Ever.</p>

<p class="mt-4">Затем зарегистрируйтесь в Think4Ever на <a href="/ru/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Бесплатный тариф Think Free не включает платы за платформу и содержит 500 кредитов. Каждый сохранённый проект использует 90 кредитов в месяц. Think Free включает один проект бесплатно.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Путь 1. Приложение Rocket без базы данных</h2>

<p class="mt-4">Для приложения, которое не хранит данные на сервере: сайт, магазин, лендинг. В этом примере переносится сайт кондитерской. От импорта до выхода в сеть проходит несколько минут, и подключать аккаунт не нужно.</p>

<p class="mt-4"><strong>Что Think4Ever делает сам:</strong> распознаёт экспорт из Rocket, предлагает адрес и проверяет, свободен ли он, собирает приложение, присваивает ему адрес с HTTPS и выводит в сеть.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Шаг 1. Загрузите код</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Выберите Analyze existing code.</strong> Нажмите <strong>Create New Project</strong>. На первом экране выберите <strong>Analyze existing code</strong>.</li>
<li><strong>Выберите, откуда берётся код:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> или <strong>Connect a repository</strong> для частного репозитория.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Выбор источника кода" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Вставьте адрес репозитория или выберите ZIP-файл и нажмите Import.</strong> Импорт занимает несколько секунд.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Импорт репозитория или ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Шаг 2. Опубликуйте</h3>

<p class="mt-4">Когда код загружен, окно <strong>Publish App</strong> открывается само. Оно уже знает, что нашло: приложение на Next.js из Rocket. Имя для адреса подставлено; измените его, если хотите. Строка под полем сразу сообщает, свободен ли адрес.</p>

<p class="mt-4"><strong>Other settings</strong> предназначены для ключей сервисов, которые может использовать ваше приложение, например аналитики. Оставьте поле пустым, если приложение этим не пользуется. Нажмите <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Окно Publish App с именем для адреса" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Окно показывает каждый шаг. Это занимает одну-две минуты. Окно можно закрыть; публикация продолжится.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Ход публикации по шагам" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Шаг 3. Ваше приложение в сети</h3>

<p class="mt-4">В окне показан адрес. <strong>Open</strong> открывает приложение, <strong>Copy</strong> копирует адрес.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="Приложение в сети" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="Кондитерская по новому адресу" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Кондитерская, перенесённая из Rocket, по новому адресу.</figcaption>
</figure>

<p class="mt-4">Ваше приложение перенесено. Чтобы изменить его, протестировать или остановить и запустить, перейдите к разделу <strong>После переноса</strong> ниже. Если приложению позже понадобится сохранять данные, например форму обратной связи, попросите об этом агента-разработчика: он предложит Supabase, и дальше приложение работает как в Пути 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Путь 2. Приложение Rocket с базой данных Supabase</h2>

<p class="mt-4">Для приложения, созданного в Rocket, которое хранит данные в Supabase. Оно продолжает работать с теми же данными по новому адресу. В этом примере переносится менеджер задач.</p>

<p class="mt-4"><strong>Ваши данные не переезжают.</strong> База данных, ваши пользователи и файлы остаются в вашем собственном проекте Supabase. Перенос ничего в нём не меняет.</p>

<p class="mt-4"><strong>Что Think4Ever делает сам:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Распознаёт экспорт из Rocket и то, что нужно приложению.</li>
<li>Подставляет адрес и ключ вашего проекта Supabase. Ничего копировать и запускать SQL не нужно.</li>
<li>Оставляет имеющиеся таблицы и данные как есть.</li>
<li>Собирает приложение, присваивает ему адрес с HTTPS и выводит в сеть.</li>
<li>Позже, когда изменению нужна новая таблица или столбец, добавляет их в вашем проекте Supabase во время обновления.</li>
</ul>

<p class="mt-4"><strong>Что вам нужно:</strong> код вашего приложения (ZIP из Rocket или его репозиторий GitHub) и аккаунт Supabase, которым ваше приложение уже пользуется. В Supabase вы входите один раз.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Шаг 1. Загрузите код</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Нажмите <strong>Create New Project</strong>. На первом экране выберите <strong>Analyze existing code</strong>.</li>
<li>Выберите, откуда берётся код: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> или <strong>Connect a repository</strong> для частного репозитория.</li>
<li>Выберите файл и нажмите <strong>Import</strong>. Импорт занимает несколько секунд.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Импорт кода приложения" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Шаг 2. Подключите Supabase и опубликуйте</h3>

<p class="mt-4">Когда код загружен, окно <strong>Publish App</strong> открывается само. В первой строке указано, что найдено: приложение на Next.js из Rocket с Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Выберите адрес.</strong> Имя уже подставлено; измените его, если хотите. Строка под полем сразу сообщает, свободен ли адрес.</li>
<li><strong>Нажмите Connect Supabase.</strong> Откроется окно Supabase. Войдите, если оно попросит, выберите свою организацию и нажмите <strong>Authorize</strong>. Окно закроется само.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Подключение Supabase из окна Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Выберите организацию, в которой находится проект вашего приложения. Supabase предоставляет доступ к одной организации за раз. Если вы выбрали другую, окно сообщит об этом и предложит <strong>Connect again</strong>.</p>

<p class="mt-4">Теперь окно показывает ваш проект Supabase. Его адрес и ключ подставлены за вас, а таблицы приложения найдены на месте. Если в организации несколько проектов Supabase, выберите тот, который использует это приложение.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Проект Supabase подключён, таблицы найдены" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> предназначены для ключей других сервисов, которые может использовать ваше приложение. Оставьте поле пустым, если приложение этим не пользуется.</li>
<li><strong>Нажмите Publish.</strong> Окно показывает каждый шаг. Это занимает одну-две минуты. Окно можно закрыть; публикация продолжится.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Публикация приложения с Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Шаг 3. Ваше приложение в сети</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="Менеджер задач в сети" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Менеджер задач по новому адресу" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Менеджер задач по новому адресу, с теми данными, что были раньше.</figcaption>
</figure>

<p class="mt-4">Supabase подключается один раз. Следующее приложение, которое вы принесёте, лишь спросит, какой проект Supabase оно использует.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Путь 3. Начните с нуля по описанию</h2>

<p class="mt-4">Для тех, кто создавал приложения в Rocket, но не имеет кода для экспорта или предпочитает заново собрать приложение начисто. Вы описываете приложение; Think4Ever проектирует его, пишет на Next.js и Supabase, настраивает базу данных и выводит в сеть. В этом примере — страница регистрации на корпоративный день семинаров.</p>

<p class="mt-4"><strong>Что вам нужно:</strong> аккаунт Supabase с проектом. Достаточно бесплатного. Вы входите в него один раз; ничего копировать оттуда и запускать SQL не нужно.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Шаг 1. Опишите приложение</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Нажмите <strong>Create New Project</strong>. На первом экране выберите <strong>Design from intent</strong>.</li>
<li>Напишите своими словами, что должно делать приложение. Если вы заново создаёте приложение из Rocket, опишите, что оно делает: его страницы, что могут делать посетители и что сохраняется.</li>
<li>В разделе <strong>Where the app will run</strong> выберите <strong>Next.js + Supabase</strong> и нажмите <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Описание приложения и выбор среды выполнения" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Описание, использованное в этом примере:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Приложение для регистрации на корпоративный день семинаров. Посетитель открывает страницу, видит мероприятие (название, дату и место) и регистрируется через форму: имя, email, на какую сессию приходит (утреннюю, дневную или обе) и короткая заметка. Под формой все видят список регистраций, сначала новые. Вторая страница, Summary, показывает, сколько человек приходит на каждую сессию, и общее число регистраций. Входить в систему не нужно.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Шаг 2. Ответьте на несколько вопросов</h3>

<p class="mt-4">Помощник читает описание и спрашивает о том, что оно оставляет открытым. Выберите ответ, добавьте свой или отметьте <strong>Let AI decide</strong>. Нажмите <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Вопросы помощника" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Затем он показывает требования, по которым будет строить. Снимите отметку с ненужного и нажмите <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Шаг 3. План и дизайн экранов</h3>

<p class="mt-4">Think4Ever строит план приложения: его экраны, бизнес-потоки, данные, роли и правила. Вы можете наблюдать, как он строится; в этом примере это заняло меньше трёх минут. Каждый экран — карточка с текстами, полями и кнопками.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="План приложения" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Откройте вкладку <strong>UI Designs</strong> и нажмите <strong>Build UI screens</strong>.</li>
<li>Выберите тему и нажмите <strong>Create Design</strong>. Экраны появляются на вкладке по мере готовности.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Дизайны экранов на вкладке UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> открывает их как единое приложение, по которому можно кликать, на компьютере, планшете или телефоне.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Шаг 4. Соберите приложение</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Нажмите кнопку <strong>Dev Mode</strong>.</li>
<li>В окне <strong>What's next?</strong> нажмите <strong>Develop the app</strong> и выберите <strong>Think4Ever Agents</strong>. Дизайн можно также передать Claude Code, Cursor или Codex через Think MCP Server.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Выбор способа сборки приложения" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Нажмите <strong>Draft plan</strong>. Просмотрите план и нажмите <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Агенты пишут всё приложение по плану и дизайнам шаг за шагом. В этом примере это заняло восемь минут.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Шаг 5. Опубликуйте</h3>

<p class="mt-4">Когда приложение собрано, окно <strong>Publish App</strong> открывается само. От вас нужны две вещи: адрес приложения и ваш проект Supabase. Нажмите <strong>Connect Supabase</strong>, войдите, выберите организацию и нажмите <strong>Authorize</strong>, как в Пути 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Окно Publish App с Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Нажмите <strong>Publish</strong>. Think4Ever создаёт таблицы приложения в вашем проекте Supabase, собирает приложение и выводит его в сеть. Это занимает одну-две минуты.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="Приложение для регистрации на семинар по своему адресу" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Приложение для регистрации на семинар по своему адресу. То, что посетители отправляют через форму, сохраняется в вашем проекте Supabase.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">После переноса: меняйте, тестируйте и запускайте приложение</h2>

<p class="mt-4">С этого момента каждое приложение работает одинаково, каким бы путём оно ни пришло.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Измените приложение</h3>

<p class="mt-4">Нажмите кнопку <strong>Dev Mode</strong>. Справа — файлы вашего приложения, слева — чат с агентом-разработчиком, а в верхней части страницы показано, где приложение доступно в сети.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode с чатом агента-разработчика" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Просите об изменении своими словами. Сформулируйте изменение и скажите, что хотите вывести его в сеть, одним сообщением:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Добавь необязательный срок выполнения к задачам: поле даты с подписью "Due date" в форме новой задачи, сохраняй его вместе с задачей и показывай рядом с задачей в списке. Затем обнови работающее приложение.</p>
</blockquote>

<p class="mt-4">Агент сначала показывает, что собирается сделать. <strong>Ничего не меняется, пока вы не нажмёте Confirm &amp; Apply.</strong> Затем он меняет код и обновляет работающее приложение. Небольшое изменение обычно выходит в сеть примерно за две минуты.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="Агент-разработчик показывает изменение перед применением" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Когда изменению нужен новый столбец в базе данных, Think4Ever добавляет его в вашем проекте Supabase во время обновления. Вручную ничего запускать не нужно. Таблицы и данные, которые уже были у вашего приложения, обновлением никогда не затрагиваются, а изменение, которое удалило бы данные, сначала показывается вам и выполняется только после вашего согласия.</p>

<p class="mt-4">Если вы просите об изменении, не попросив вывести его в сеть, агент меняет только код. Выведите его в сеть позже кнопкой <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Протестируйте приложение</h3>

<p class="mt-4">Спросите в том же чате:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Протестируй работающее приложение: добавь задачу со сроком выполнения, проверь, что она показывается в списке со своим сроком, и проверь в базе данных, что она сохранилась.</p>
</blockquote>

<p class="mt-4">Агент-тестировщик открывает ваше опубликованное приложение в собственном браузере, пользуется им так, как это делает человек, заглядывает в базу данных и сообщает, что работает, а что нет. Найденная проблема сохраняется как задача, которую можно передать агенту-разработчику.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Отчёт агента-тестировщика" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Тестировщик работает с приложением, которое находится в сети, поэтому опубликуйте изменение, прежде чем просить его проверить. Он открывает только ваше приложение и может читать базу данных, но не менять её.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Запуск, остановка и обновление</h3>

<p class="mt-4">Всё находится в одном окне — <strong>Publish App</strong>. В Dev Mode оно в меню <strong>Run</strong>; в Design Mode — в разделе <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App в меню Run" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">Нажмите <strong>Publish</strong>. Адрес прежний, Supabase по-прежнему подключён; ничего вводить заново не нужно</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Остановить идущую публикацию</td>
<td class="py-3 px-4 text-gray-800">Нажмите <strong>Stop</strong> в окне хода выполнения</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Узнать, в сети ли приложение</td>
<td class="py-3 px-4 text-gray-800">Посмотрите в верхнюю часть Dev Mode или спросите агента: «моё приложение в сети?»</td>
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
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, затем <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> сначала запрашивает подтверждение. Адрес перестаёт отвечать примерно через полминуты. Ваш проект, код и данные в Supabase не затрагиваются. Чтобы запустить приложение снова, нажмите <strong>Publish</strong>; адрес и проект Supabase запоминаются.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Подтверждение Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Поймите своё приложение</h3>

<p class="mt-4">Think4Ever может прочитать принесённый вами код и построить по нему <strong>живой план</strong> приложения: его экраны, бизнес-потоки, данные, роли и правила. Откройте проект и нажмите <strong>Analyze my codebase</strong>. Из плана можно также получить дизайн каждого экрана: откройте <strong>UI Designs</strong> и нажмите <strong>Build UI screens</strong>. Полное пошаговое руководство см. в статье <a href="/ru/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Как превратить существующий код в живой план</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Советы и вопросы</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Экспортируйте сейчас.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket попросил пользователей скачать свой код и данные до 31 декабря. Заберите код сейчас, даже если перенесёте его позже.</p>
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
<p>Включите в одно сообщение и изменение, и просьбу его опубликовать, и агент сделает и то и другое.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Публикуйте перед тестированием.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Агент-тестировщик всегда работает с приложением, которое находится в сети.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Связана ли Think4Ever с Rocket?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Нет. Rocket объявил о закрытии 31 декабря 2026 года, а мы написали это руководство, чтобы помочь тем, кто создавал в нём приложения, перенести их.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Переезжают ли мои данные?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Нет. Если ваше приложение использует Supabase, база данных, пользователи и файлы остаются в вашем собственном проекте Supabase. Think4Ever подключает к нему приложение и оставляет существующие таблицы и данные как есть.</p>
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
<p>Да. Выберите <strong>Connect a repository</strong> или загрузите ZIP, скачанный из Rocket.</p>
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
<p>Выбранное вами имя на thinkapp.ai с HTTPS, например <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Можно также подключить собственный домен в разделе <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Что, если в моём приложении Rocket не было базы данных, а я хочу добавить её позже?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Попросите агента-разработчика о том, что вам нужно, например о форме обратной связи, сохраняющей сообщения. Он предложит Supabase, и дальше приложение работает как в Пути 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Я был на бесплатном тарифе Rocket и не могу экспортировать код. Можно ли всё равно перенести приложение?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Да. Воспользуйтесь Путём 3: опишите, что делает ваше приложение, и Think4Ever заново спроектирует и соберёт его на Next.js и Supabase.</p>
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
<p>Платы за платформу нет. Think Free стоит $0 и включает 500 кредитов, один проект, а ключ ИИ вы используете свой. Если вы переносите больше одного приложения, пакеты кредитов Think New начинаются с $25 за 500 кредитов, с числом проектов до 10, и вы платите только за то, что используете. Каждый сохранённый проект использует 90 кредитов в месяц.</p>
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

<p class="mt-8 text-gray-600"><strong>Готовы перенести приложение?</strong> Начните бесплатно на <a href="/ru/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, выберите <strong>Analyze existing code</strong> и перенесите своё приложение Rocket до 31 декабря.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Частые вопросы</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Когда закрывается Rocket.new и что ещё можно сделать?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new закрывается 31 декабря 2026 года. Компания попросила пользователей скачать свой код и данные до этой даты и больше не продаёт новые тарифы. До 31 декабря код ещё можно экспортировать, но не рассчитывайте, что ваше приложение останется доступным в Rocket после этой даты.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Как забрать код из Rocket.new?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Скачайте ZIP из своего проекта Rocket или используйте синхронизацию с GitHub и импортируйте репозиторий, публичный или частный. Синхронизация с GitHub надёжнее, потому что в ZIP из Rocket может не оказаться части настроек базы данных. В Rocket скачивание кода и синхронизация с GitHub — функции платных тарифов; на бесплатном тарифе опишите своё приложение (Путь 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Потеряю ли я данные Supabase при переносе?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Нет. База данных, ваши пользователи и файлы уже находятся в вашем собственном проекте Supabase. Приложение снова подключается к нему из Think4Ever, так что ваши данные не переезжают, и приложение продолжает работать с теми же данными.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Сколько времени занимает перенос и пересоздаётся ли моё приложение?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Обычно одну-две минуты. Ничего не создаётся заново с нуля: вы приносите код, нажимаете Publish, и приложение работает по новому адресу с HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Сравните Think4Ever с другими AI-конструкторами приложений</a></p>
</section>
