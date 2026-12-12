---
unlisted: true
title: 'Как да преместите Emergent приложение и направите Hardening'
seoTitle: "Преместване на Emergent приложение в Think4Ever: Hardening"
date: '2026-12-09'
description: "Пренесете Emergent приложение в Think4Ever. Свържете MongoDB, публикувайте с HTTPS и стартирайте Production Hardening преглед преди потребителите."
author: 'Sunil'
category: 'Миграция'
readTime: '11 мин четене'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Общ преглед</h2>

<p class="mt-4">Вече можете да пренесете приложение, създадено с Emergent, в Think4Ever. Това е уеб приложение със собствен сървър и база данни MongoDB. <strong>Прехвърляте кода, въвеждате адреса на собствена база данни и натискате Publish.</strong> Около минута по-късно приложението е онлайн на собствен адрес — страниците и сървърът му заедно — и оттам нататък го променяте тук.</p>

<p class="mt-4">Това ръководство следва един пример — табло за задачи на екип.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Какво Ви трябва:</strong> кодът на Вашето приложение в GitHub хранилище (Emergent го запазва там) и собствена база данни MongoDB. Безплатната в MongoDB Atlas е достатъчна.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Какво прави Think4Ever сам</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Разпознава, че приложението е създадено с Emergent, заедно с уеб частта и сървърната му част.</li>
<li>Открива кои пакети реално използва сървърната част и инсталира точно тях.</li>
<li>Стартира сървърната част на същия адрес като страниците, по начина, по който е работила в Emergent.</li>
<li>Избира името на базата данни и създава тайната, с която приложението подписва входа.</li>
<li>Проверява адреса на Вашата база данни, преди да започне каквото и да е изграждане.</li>
<li>Изгражда приложението, предоставя му адрес с HTTPS и го публикува онлайн.</li>
<li>Проверява публикуваното приложение дали сървърната му част е стартирала и дали базата данни отговаря, и Ви уведомява.</li>
</ul>

<p class="mt-4">Регистрирайте се в Think4Ever на <a href="/bg/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, преди да започнете.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Какво се прехвърля и какво остава</h2>

<p class="mt-4">Някои части на Вашето приложение се прехвърлят заедно с кода. Други остават в Emergent и ги заменяте с нещо Ваше.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Част от приложението</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>След преместването</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Кодът на приложението, уеб частта и сървърната част</td>
<td class="py-3 px-4 text-gray-800">Във Вашия проект в Think4Ever. Оттук нататък го променяте тук.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Базата данни</td>
<td class="py-3 px-4 text-gray-800">Ваша собствена база данни MongoDB. Приложението само настройва каквото му е нужно там.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Записите и качените файлове, които са в Emergent</td>
<td class="py-3 px-4 text-gray-800">Те остават там: Emergent не позволява достъп до базата си данни отвън. Новата база данни започва празна.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ИИ ключът на Emergent</td>
<td class="py-3 px-4 text-gray-800">Той работи само вътре в Emergent. Въвеждате собствен ключ от ИИ услугата, която приложението Ви използва; прозорецът посочва коя е тя.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Входът през собствената страница на Emergent</td>
<td class="py-3 px-4 text-gray-800">Тази страница принадлежи на Emergent и не се премества. Поискайте от агента тук да добави собствен вход.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 1: Извадете кода от Emergent</h2>

<p class="mt-4">Emergent предава целия проект чрез GitHub. Правите това веднъж.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>В Emergent отворете своя проект. Натиснете бутона <strong>+</strong> долу вляво на полето за съобщения и изберете <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Менюто + в Emergent със Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Разрешете на Emergent да използва Вашия GitHub акаунт, изберете или създайте хранилище и натиснете <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Хранилището вече е във Вашия GitHub акаунт. Адресът му ще Ви трябва в стъпка 3. Ако предпочитате файл, отворете хранилището в GitHub и изберете <strong>Code</strong>, след това <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> е част от платените планове на Emergent. При безплатния план Emergent показва файловете, но не ги предава.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 2: Вземете база данни</h2>

<p class="mt-4">В Emergent базата данни на приложението Ви се поддържа от Emergent. Тук приложението използва база данни MongoDB, която е Ваша. Ако вече имате такава, вземете нейния connection string и преминете към стъпка 3. Ако нямате, безплатната отнема няколко минути:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>На <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> създайте акаунт и клъстер и изберете <strong>Free</strong>. MongoDB Atlas създава потребител на базата данни вместо Вас и показва паролата му веднъж: запазете я.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Отворете <strong>Network Access</strong>, натиснете <strong>Add IP Address</strong>, въведете <code>0.0.0.0/0</code> и натиснете <strong>Confirm</strong>. Приложението Ви работи на хост без фиксирани адреси, затова базата данни трябва да приема връзки отвсякъде; потребителското име и паролата я защитават.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Добавяне на запис в IP Access List в MongoDB Atlas с 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Отворете своя клъстер, натиснете <strong>Connect</strong>, изберете <strong>Drivers</strong> и копирайте connection string. Поставете паролата на потребителя на базата данни на мястото на <code>&lt;db_password&gt;</code>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Свързване към клъстера с Drivers connection string" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 3: Пренесете кода в Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>В Think4Ever натиснете <strong>Create New Project</strong>. На първия екран изберете <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Изберете Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Изберете откъде идва кодът: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> за частно хранилище или <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Изберете откъде идва кодът" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Поставете адреса на хранилището или изберете ZIP файла и натиснете <strong>Import</strong>. Импортирането отнема няколко секунди.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Качване на проекта като ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 4: Публикувайте</h2>

<p class="mt-4">Когато кодът бъде импортиран, прозорецът <strong>Publish App</strong> се отваря сам. Първият ред показва какво е открито: React приложение с Python сървър, създадено с Emergent, с MongoDB. Под него прозорецът посочва какво не се прехвърля. Изисква само едно нещо.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Прозорецът Publish App преди въвеждане на connection string" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Изберете адреса. Вече е попълнено име; променете го, ако желаете. Редът под полето веднага показва дали адресът е свободен.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Поставете connection string от стъпка 2 в <strong>MongoDB connection string</strong>. Той отива директно там, където работи приложението Ви; Think4Ever не го съхранява.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Натиснете <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Прозорецът Publish App с въведен connection string" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Connection string се проверява, преди да се изгради каквото и да било. Ако заместващият текст за паролата все още е в него или е вътрешният адрес на Emergent в собствената му машина, прозорецът го съобщава веднага и нищо не се публикува.</p>

<p class="mt-4">Прозорецът показва всяка стъпка. Отнема около минута. Можете да затворите прозореца; публикуването продължава.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Напредък на публикуването: подготовка, четене, изпращане, изграждане, онлайн" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 5: Приложението Ви е онлайн</h2>

<p class="mt-4">Прозорецът показва адреса. Под него Think4Ever посочва какво е установил при проверката на публикуваното приложение: сървърната част отговаря, както и базата му данни.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="Приложението е онлайн, а сървърът и базата му данни отговарят" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ако базата данни не отговаря, същото място показва причината и какво да промените — най-често правилото от стъпка 2 в <strong>Network Access</strong> или паролата в connection string.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Таблото за задачи на новия му адрес" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Приложението на новия му адрес.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 6: Променете приложението</h2>

<p class="mt-4">Натиснете бутона <strong>Dev Mode</strong>. Файловете на Вашето приложение са вдясно, чатът с агента разработчик е вляво, а най-отгоре на страницата се вижда къде приложението е онлайн.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode с чата на агента разработчик и файловете на приложението" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Поискайте промяна със свои думи, както сте правили в Emergent. Посочете промяната и това, че я искате онлайн, в едно съобщение:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Добави приоритет към задачите: Low, Normal или High. Избирай го при добавяне на задача (Normal по подразбиране), запазвай го със задачата и го показвай до отговорника в списъка. След това обнови живото приложение.</p>
</blockquote>

<p class="mt-4">Агентът първо показва какво ще направи. <strong>Нищо не се променя, докато не натиснете Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Планът на агента с бутон Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">След това променя кода и обновява живото приложение. Тази промяна засегна и двете части на приложението: сървърната част вече пази приоритета към всяка задача, а уеб частта го изисква и го показва. В този пример отне около две минути.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="Агентът докладва промените в сървърната част и уеб частта" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Таблото за задачи с новото поле за приоритет" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Приложението на неговия адрес, вече с промяната.</figcaption>
</figure>

<p class="mt-4">Ако поискате промяна, без да поискате да бъде пусната онлайн, агентът променя само кода. Пуснете я онлайн по-късно с <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 7: Тествайте приложението</h2>

<p class="mt-4">Поискайте в същия чат:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Тествай живото приложение: добави задача със заглавие „Call the supplier“, отговорник „Anna“, произволен краен срок и приоритет High. Провери дали се появява в списъка с приоритета си, след това я маркирай като завършена и провери дали се отчита под Done.</p>
</blockquote>

<p class="mt-4">Агентът тестер отваря Вашето публикувано приложение в собствен браузър, преминава през него с кликвания точно като човек и докладва какво работи и какво не. Открит проблем се запазва като заявка (issue), която можете да предадете на агента разработчик.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="Агентът тестер кликва през живото приложение и докладва резултата" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Тестерът работи върху приложението, което е онлайн, затова публикувайте промяната, преди да поискате тест.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 8: Стартиране, спиране и обновяване</h2>

<p class="mt-4">Всичко е в един прозорец — <strong>Publish App</strong>. В Dev Mode се намира в менюто <strong>Run</strong>; в Design Mode е под <strong>MCP &amp; Tools</strong>.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Искате да</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Направете следното</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Стартирате приложението (да го пуснете онлайн)</td>
<td class="py-3 px-4 text-gray-800">Натиснете <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Пуснете промяна в кода онлайн</td>
<td class="py-3 px-4 text-gray-800">Натиснете <strong>Update the app</strong> или кажете на агента: „update the live app“</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Спрете приложението</td>
<td class="py-3 px-4 text-gray-800">Натиснете <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Стартирате отново след спиране</td>
<td class="py-3 px-4 text-gray-800">Поставете отново connection string и натиснете <strong>Publish</strong>. Адресът и името на базата данни се помнят, така че записите Ви са там</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Върнете се към по-ранно състояние на файловете</td>
<td class="py-3 px-4 text-gray-800">Натиснете <strong>Versions</strong> и изберете желаната версия</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Видите защо обновлението не е завършило</td>
<td class="py-3 px-4 text-gray-800">Прозорецът показва причината. <strong>Show the build log</strong> отваря целия лог</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Използвате собствен домейн</td>
<td class="py-3 px-4 text-gray-800">Въведете го под <strong>Your own domain</strong> и натиснете <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Промените базата данни или ключ към друга услуга</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, след това <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> първо иска потвърждение. Адресът спира да отговаря в рамките на около половин минута. Вашият проект, кодът Ви и записите във Вашата база данни не се докосват.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Потвърждението Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">За да стартирате приложението отново, поставете connection string и натиснете <strong>Publish</strong>. Think4Ever не съхранява connection string, затова го изисква още веднъж; адресът се запомня.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App след спиране на приложението" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 9: Какво работи различно тук</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Сървърната част на Вашето приложение работи, докато отговаря на заявка. Задача, изпълнявана по собствен таймер, или отворена жива връзка не работят тук; прозорецът Ви предупреждава за това преди публикуване, когато приложението Ви има такива.</li>
<li>Файловете, които приложението Ви запазва на диска на сървъра си, са временни тук. Качванията, които трябва да се съхраняват постоянно, се нуждаят от услуга за съхранение; агентът може да добави такава.</li>
<li>Ключ, който сървърната част чете при стартиране, се показва в прозореца като отделно поле. Въведете го преди публикуване: без него сървърната част може да не стартира, като тогава прозорецът посочва името на ключа.</li>
</ul>

<p class="mt-4">Сървърна част, която носи много тежки библиотеки (машинно обучение, браузър), може да е твърде голяма, за да работи тук. Прозорецът съобщава това заедно с размера.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 10: Укрепете приложението си за продукция</h2>

<p class="mt-4">Приложението Ви е онлайн и сте го тествали. Преди да дадете адреса на реални потребители, проверете дали кодът е готов за тях. Emergent Ви е дал работещо приложение бързо; Production Hardening Ви показва какво е нужно, за да работи безопасно и надеждно.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Какво прави Production Hardening</h3>

<p class="mt-4">То преглежда Вашия код спрямо контролен списък за готовност за продукция, обхващащ девет стълба: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; и Privacy &amp; Compliance. Получавате три неща обратно:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Production Readiness Score и клас (оценка от A до E),</li>
<li>статус за всяка проверка с доказателствата, открити в кода Ви,</li>
<li>заявки за поправка, които можете да предадете на агента разработчик на Think4Ever или на Вашия собствен агент за програмиране.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Отчетът Production Hardening: оценка за готовност, разпозната технология и първите проверки на стълба Security" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Прочетете повече за отчета, стълбовете и проверките му в <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">документацията на Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Стартиране на преглед</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>На началния екран на Think4Ever изберете <strong>Production Hardening</strong>.</li>
<li>Импортирайте същия код, който преместихте по-рано: поставете публичния GitHub URL (можете да изберете клон) или качете ZIP. Ако хранилището, което Emergent е създал за Вас, е частно, изтеглете го като ZIP от GitHub (<strong>Code → Download ZIP</strong>) и качете него. Частните хранилища трябва да се импортират като ZIP.</li>
<li>Think4Ever разпознава технологичния стек (за това приложение — React уеб част с Python сървър и MongoDB) и анализира кода, за да картографира бизнес процесите, ролите и правата, и обектите от данни. Прегледът започва, щом тази карта е готова.</li>
<li>По един агент за преглед на стълб преминава през своите проверки и можете да следите напредъка стълб по стълб. Можете да затворите прозореца; прегледът продължава да работи.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Какво разглеждат агентите за преглед</h3>

<p class="mt-4">Всеки агент за преглед получава резюмето на концепцията, технологичния профил, дървото на файловете в работното пространство и ключови файлове като манифести на зависимостите, Dockerfile, CI конфигурация, README и входни точки. Той може да поиска още файлове — до три кръга по осем. Стойностите във файловете <code>.env</code> се заменят само с имената на променливите, файлове над 400 KB никога не се четат, а цялото хранилище никога не се изпраща до модела.</p>

<p class="mt-4">Прегледът работи само върху копието на кода във Вашето Think4Ever работно пространство. Никога не се свързва с Вашия компютър или с оригиналното хранилище. Резюмето на изпълнението и всеки статус заедно с доказателствата и препоръките му се съхраняват с Вашия проект.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Вашите тайни остават извън прегледа.</strong> Вашият MongoDB connection string никога не се съхранява от Think4Ever, а всички ключове във файловете <code>.env</code> се свеждат до техните имена, преди каквото и да било да бъде изпратено към модела.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Прочетете отчета</h3>

<p class="mt-4">Всяка проверка завършва с един от четири статуса:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Статус</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Какво означава</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Агентът за преглед е открил доказателство, че проверката е изпълнена.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Частично изпълнена. Носи степен на сериозност, която показва колко скоро да се заемете с нея.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Неизпълнена. Носи степен на сериозност (по подразбиране за проверката, която агентът може да коригира за конкретната констатация).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Проверката не може да се приложи към разпознатия стек, така че се пропуска, преди да се стартира агент. Проверка, завършила без резултат, се записва като грешка и също се показва тук.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Всеки резултат обяснява обосновката и цитира точните файлове и диапазони от редове, на които се основава, за да можете да отворите кода и сами да видите проблема. Използвайте филтрите над контролния списък, за да покажете само неуспешни, предупредителни, преминали или неприложими проверки. Започнете с <strong>Failed</strong>.</p>

<p class="mt-4">Заглавната част на отчета обобщава изпълнението: оценка и клас, брой проверки по статус, обобщение на разбираем език на най-спешните проблеми, кога е започнало изпълнението и колко време е отнело, разпознатия стек, броя сканирани файлове и използвания модел и брой извиквания към него.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Как се изчислява оценката</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Оценка = 100 × (Passed + 0,5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Резултатът се закръглява до цяло число. Неприложимите проверки и проверките без резултат се изключват, така че малко приложение не се наказва за функционалности, които няма. Сериозността не променя оценката; тя само определя реда, в който да отстранявате проблемите. Например 25 преминали, 6 предупреждения и 4 неуспешни дават 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Отстранете констатациите</h3>

<p class="mt-4">Можете да поправите всичко наведнъж или по една констатация:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> предава всички неуспешни проверки плюс предупрежденията с критична и висока сериозност, до 12 наведнъж.</li>
<li><strong>Fix this check</strong> до всеки резултат предава само тази отделна констатация.</li>
</ul>

<p class="mt-4">И в двата случая след това избирате кой да извърши поправката.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Вариант 1: Агентът разработчик на Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Агентът чете файловете, цитирани като доказателство.</li>
<li>Преди да промени каквото и да било, показва план: всеки файл, който ще създаде, обнови или изтрие, какво прави всяка промяна и кои проверки адресира тя.</li>
<li>Натиснете <strong>Confirm &amp; Apply</strong>, за да продължите, или <strong>Reject</strong>, за да отхвърлите плана. Нищо не се променя, докато не потвърдите.</li>
</ol>

<p class="mt-4">Този вариант използва кредити на платформата. Агентът записва директно във файловете във Вашето Think4Ever работно пространство и след това изпълнява съществуващите тестове или lint проверки на проекта, ако има такива. Той не отваря pull request и не прави commit вместо Вас; направете commit и push от прозореца Version Control (GitHub, GitLab или Bitbucket). След това натиснете <strong>Update the app</strong> в прозореца <strong>Publish App</strong> (или помолете агента да качи промяната онлайн), за да стигнат поправките до Вашия жив адрес.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Вариант 2: Вашият собствен агент за програмиране (MCP)</h3>

<p class="mt-4">Копирайте заявката за поправка в Claude Code, Cursor или Codex. Тя съдържа констатациите, доказателствата, препоръчаните поправки и thinkMCP извикванията, които инструментът Ви може да използва, за да извлече пълните резултати и правилата за оценяване. Вашият инструмент редактира локалното Ви копие на кода под собствения си абонамент, така че не се използват кредити на Think4Ever.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Важно:</strong> прегледът винаги одитира копието на кода във Вашето Think4Ever работно пространство. Ако поправяте неща локално, импортирайте повторно кода или го запишете обратно през Files API, преди да стартирате прегледа отново. В противен случай следващото изпълнение ще оцени стария код.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Проверете и поддържайте приложението укрепено</h3>

<p class="mt-4">Няма отделна стъпка за проверка: следващият преглед е самата проверка. Натиснете <strong>Run again</strong> след всеки кръг от поправки и преди всяко издание. Това улавя регресии, като тайна, промъкнала се обратно в кода, или премахната проверка за оторизация. Предишните изпълнения остават в историята на прегледите, за да можете да сравнявате оценките във времето, а <strong>PDF</strong> експортира всеки отчет за споделяне с Вашия екип или клиент.</p>

<p class="mt-4">Production Hardening чете кода, но не изгражда, не стартира и не тества приложението. Две неща го допълват:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Агентът тестер (вижте Тествайте приложението) тества живото приложение, след като поправките бъдат публикувани.</li>
<li>Тест за проникване (penetration test) преди голямо издание, тъй като той атакува работещото приложение — нещо, което статичният преглед не може да направи.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">На какво да обърнете специално внимание при Emergent приложение</h3>

<p class="mt-4">Някои части на това преместване заслужават допълнително внимание, когато четете отчета:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Базата данни.</strong> Вашето мрежово правило за MongoDB е отворено към <code>0.0.0.0/0</code>, така че потребителското име и паролата на базата данни я защитават. Приемайте като спешна всяка констатация за начина, по който се обработват connection string или идентификационните данни.</li>
<li><strong>Входът.</strong> Страницата за вход на Emergent не се премести с приложението Ви. Ако сте помолили агента разработчик да добави Ваш собствен вход, констатациите по сигурността ще покажат дали маршрутите и данните действително са защитени от него.</li>
<li><strong>Качванията и фоновите задачи.</strong> Файловете, запазени на диска на сървъра, са временни, а задачите с таймер не се изпълняват (Стъпка 9). Констатациите за надеждност и данни в тези области обикновено означават добавяне на услуга за съхранение или преместване на задачата.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Добре е да знаете</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Не замества собственото сканиране за сигурност на Вашата платформа. Продължете да го използвате; Production Hardening добавя останалите осем стълба и работи върху код от всякакъв източник.</li>
<li>Отчетът не представлява SOC 2 сертификация. Той е доказателство какво е проверено и какво е открито. SOC 2 е удостоверение от независим одитор. Проверките SEC-03, SEC-09, PRIV-01 и PRIV-02 покриват контроли, които се разглеждат при SOC 2 и GDPR прегледи.</li>
<li>Автоматизирайте го. Стартирайте изпълнение с <code>POST /v1/projects/{id}/hardening/run</code>, използвайки токен за достъп с обхват <code>agents:submit</code> (четенето на преглед изисква <code>projects:read</code>). Токените могат да бъдат ограничени до конкретни проекти. <code>get_hardening_checklist</code> с <code>include_instructions</code> връща контролния списък и правилата за оценяване през API или MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Съвети и често задавани въпроси</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Мога ли да преместя моето Emergent приложение с безплатния план?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Функцията <strong>Save to GitHub</strong> на Emergent е част от платените му планове. В безплатния план Emergent показва файловете, но не ги предава, така че не можете да изнесете кода през GitHub.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ще се прехвърлят ли записите и качените от мен файлове?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Не. Emergent не позволява достъп до базата си данни отвън, така че записите и качените файлове остават там. Новата база данни MongoDB започва празна, а приложението само настройва каквото му е нужно в нея.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Защо базата данни приема връзки от 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Приложението Ви работи на хост без фиксирани адреси, затова базата данни трябва да приема връзки отвсякъде. Потребителското име и паролата на базата данни са това, което я защитава.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Съхранява ли Think4Ever моя connection string?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Не. Той отива директно там, където работи приложението Ви. Затова Think4Ever го изисква отново, когато стартирате приложението след спиране.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Входът ми идваше от Emergent. Какво да правя сега?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Страницата за вход на Emergent принадлежи на Emergent и не се премества. Помолете агента разработчик в Think4Ever да добави собствен вход.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Готови ли сте да пренесете приложението си?</strong> Започнете безплатно на <a href="/bg/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, изберете <strong>Analyze existing code</strong> и прехвърлете своя Emergent проект.</p>
</section>
