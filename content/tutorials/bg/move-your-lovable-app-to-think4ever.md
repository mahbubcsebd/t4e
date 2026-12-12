---
unlisted: true
title: 'Как да преместите Lovable приложение и направите Hardening'
seoTitle: "Преместване на Lovable приложение в Think4Ever: Hardening"
date: '2026-12-04'
description: 'Пренесете Вашето Lovable приложение в Think4Ever. Публикувайте с HTTPS, със или без база данни, сървърни функции и ИИ, и го развивайте тук.'
author: 'Sunil'
category: 'Миграция'
readTime: '13 мин четене'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Общ преглед</h2>

<p class="mt-4">Вече можете да пренесете проект, създаден с Lovable, в Think4Ever и Think4Ever да го хоства. <strong>Прехвърляте кода и натискате Publish. Think4Ever настройва всичко и стартира приложението Ви на наша страна</strong> на собствен адрес с HTTPS. Оттам нататък продължавате да работите по него вътре в Think4Ever: искате промени със свои думи, както в Lovable, а агентите променят кода и обновяват живото приложение.</p>

<p class="mt-4">Има два начина за преместване на Lovable приложение. Кой е Вашият зависи от това какво прави приложението:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Път A</span>
<p class="mt-3 text-lg font-bold text-gray-900">Приложение без база данни</p>
<p class="mt-2 text-sm text-gray-600">Не съхранява данни на сървър: калкулатор, инструмент, сайт, целева страница.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Трябва Ви:</strong> само кодът. Няма акаунт за свързване и нищо за въвеждане.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Онлайн за:</strong> около минута.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Път B</span>
<p class="mt-3 text-lg font-bold text-gray-900">Приложение с база данни, сървърни функции или ИИ</p>
<p class="mt-2 text-sm text-gray-600">Съхранява данни, осигурява вход за потребители, изпълнява сървърни функции или използва ИИ на Lovable.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Трябва Ви:</strong> кодът и Ваш собствен Supabase проект, свързан с едно натискане.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Онлайн за:</strong> около минута. Таблиците и функциите се настройват вместо Вас.</p>
</div>
</div>

<p class="mt-6">И двата пътя започват по един и същ начин: изваждате кода от Lovable и го пренасяте в Think4Ever. Тази част е описана веднъж. След това следвайте пътя, който отговаря на Вашето приложение. И двата завършват на едно и също място — приложение, което е онлайн и което можете да променяте, тествате, спирате и стартирате от един прозорец.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Какво прави Think4Ever сам</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Разпознава, че приложението е създадено с Lovable, какъв вид Lovable проект е и от какво се нуждае.</li>
<li>Инсталира го и го изгражда по начина, по който го е правил Lovable.</li>
<li>Предлага адрес и проверява дали е свободен.</li>
<li><strong>Само за Път B:</strong> попълва адреса и ключа на Вашия Supabase проект, създава таблиците на приложението там и разполага сървърните му функции. Открива кои ключове четат функциите и изисква от Вас само тях.</li>
<li><strong>Само за Път B:</strong> насочва заявките, които функциите Ви изпращат към ИИ на Lovable, да се обслужват от Claude.</li>
<li>Изгражда приложението, предоставя му адрес с HTTPS и го публикува онлайн.</li>
</ul>

<p class="mt-4">Регистрирайте се в Think4Ever на <a href="/bg/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, преди да започнете. Безплатният план, Think Free, няма такса за платформата и включва 500 кредита.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 1: Извадете кода от Lovable</h2>

<p class="mt-4">Lovable предава целия проект чрез Git. Правите това веднъж и за двата пътя.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>В Lovable отворете своя проект. Отворете менюто с името на проекта и изберете <strong>Settings</strong>.</li>
<li>Отворете <strong>Developer</strong>, след това <strong>Git</strong> и изберете <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Настройки в Lovable: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Натиснете <strong>Add connection</strong> и разрешете на Lovable да използва Вашия GitHub акаунт. Lovable създава хранилище с кода на проекта Ви.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Добавяне на връзка към GitHub в Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Хранилището вече е във Вашия GitHub акаунт. Адресът му ще Ви трябва в следващата стъпка. Ако предпочитате файл, отворете хранилището в GitHub и изберете <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 2: Пренесете кода в Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>В Think4Ever натиснете <strong>Create New Project</strong>. На първия екран изберете <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Изберете Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Изберете откъде идва кодът: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> за частно хранилище или <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Изберете откъде идва кодът" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Поставете адреса на хранилището или изберете ZIP файла и натиснете <strong>Import</strong>. Импортирането отнема няколко секунди.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Качване на проекта като ZIP и импортиране" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Когато кодът бъде импортиран, прозорецът <strong>Publish App</strong> се отваря сам. Какво ще поиска след това зависи от приложението Ви: продължете с <strong>Път A</strong>, ако приложението не пази данни, или с <strong>Път B</strong>, ако има база данни, сървърни функции или ИИ.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Път A: Lovable приложение без база данни</h2>

<p class="mt-4">Този пример премества хранителен калкулатор.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Публикуване</h3>

<p class="mt-4">Първият ред на прозореца <strong>Publish App</strong> показва какво е открито: React приложение, създадено с Lovable. Вече е попълнено име за адреса; променете го, ако желаете. Редът под полето веднага показва дали адресът е свободен. Натиснете <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Прозорецът Publish App с име за адреса" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Прозорецът показва всяка стъпка. Отнема около минута. Можете да затворите прозореца; публикуването продължава.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Напредък на публикуването стъпка по стъпка" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Приложението Ви е онлайн</h3>

<p class="mt-4">Прозорецът показва адреса. <strong>Open</strong> отваря приложението, <strong>Copy</strong> копира адреса.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="Приложението е онлайн" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="Хранителният калкулатор на новия му адрес" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Хранителният калкулатор, преместен от Lovable, на новия му адрес.</figcaption>
</figure>

<p class="mt-4">Приложението Ви е преместено. За да го променяте, тествате или спирате и стартирате, преминете към <strong>След преместването</strong> по-долу.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Път B: Lovable приложение с база данни, сървърни функции и ИИ</h2>

<p class="mt-4">Този пример премества сайт, който изброява събития за разработчици. Има четири таблици, четири сървърни функции, вход за потребители, а три от функциите му използват ИИ на Lovable.</p>

<p class="mt-4"><strong>Какво Ви трябва:</strong> акаунт в Supabase с нов, празен проект в него. Безплатният е достатъчен. Влизате в него веднъж. Няма нищо за копиране от него и никакъв SQL за изпълнение.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Какво се прехвърля и какво остава</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Кодът на приложението</td>
<td class="py-3 px-4 text-gray-800">Във Вашия проект в Think4Ever. Оттук нататък го променяте тук.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Таблици, правила и вход</td>
<td class="py-3 px-4 text-gray-800">Създадени във Вашия собствен Supabase проект, същите както преди.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Сървърни функции</td>
<td class="py-3 px-4 text-gray-800">Работят във Вашия собствен Supabase проект.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ИИ на Lovable</td>
<td class="py-3 px-4 text-gray-800">Отговаря само вътре в Lovable. Същите заявки се обслужват от Claude с Вашия собствен Anthropic ключ.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Редове и потребителски акаунти в базата данни на Lovable</td>
<td class="py-3 px-4 text-gray-800">Те остават там; новата база данни започва празна. Хората се регистрират отново в преместеното приложение.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Свържете своя Supabase проект</h3>

<p class="mt-4">Първият ред на прозореца <strong>Publish App</strong> показва какво е открито: React приложение, създадено с Lovable, със Supabase. Прозорецът също така изброява сървърните функции на приложението и ключовете, които четат.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Изберете адреса.</strong> Вече е попълнено име; променете го, ако желаете. Редът под полето веднага показва дали адресът е свободен.</li>
<li><strong>Натиснете Connect Supabase.</strong> Отваря се прозорец на Supabase. Влезте, ако го поиска, изберете своята организация и натиснете <strong>Authorize</strong>. Прозорецът се затваря сам.</li>
<li><strong>Изберете Supabase проекта за това приложение:</strong> новия, празен проект. Прозорецът показва проектите на тази организация.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Изберете Supabase проекта за приложението" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Изберете организацията, в която е Вашият проект. Supabase предоставя достъп до една организация наведнъж. Ако сте избрали друга, натиснете <strong>Connect again</strong> и изберете правилната организация там. Свързвате Supabase веднъж: следващото Ви приложение ще попита само кой Supabase проект използва.</p>

<p class="mt-4">Сега прозорецът показва Вашия Supabase проект. Адресът и ключът му са попълнени вместо Вас. Таблиците и сървърните функции се настройват при публикуването.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Свързан Supabase проект и изброени сървърни функции" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Въведете ключовете на функциите си</h3>

<p class="mt-4">Сървърните функции често четат ключове на други услуги. Think4Ever намира имената на ключовете, които функциите Ви четат, така че от Вас се искат само те. Натиснете <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Ключове на Вашите функции" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Въведеният от Вас ключ отива директно във Вашия Supabase проект.</strong> Think4Ever не го съхранява.</li>
<li><strong>Вашият Anthropic ключ</strong> се изисква, когато някоя функция използва ИИ на Lovable. Този ИИ отговаря само вътре в Lovable; с Вашия ключ същите заявки се обслужват от Claude. Функциите Ви не се пренаписват.</li>
<li><strong>Другите ключове</strong> са тези, които приложението Ви вече е имало в Lovable. В този пример това е ключ за услуга, която чете уеб страници. Въведете тези, които приложението Ви използва; функция с липсващ ключ няма да работи, докато не го въведете.</li>
</ul>

<p class="mt-4">Можете първо да публикувате и да въведете ключовете по-късно: прозорецът пази списъка и показва кои ключове все още не са въведени.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Публикуване</h3>

<p class="mt-4">Натиснете <strong>Publish</strong>. Think4Ever създава таблиците във Вашия Supabase проект, разполага функциите, изгражда приложението и го пуска онлайн. В този пример това отне под минута. Можете да затворите прозореца; публикуването продължава.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Публикуване: таблици и функции във Вашия Supabase проект" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Приложението Ви е онлайн</h3>

<p class="mt-4">Прозорецът показва адреса, Supabase проекта и че всички функции са разположени.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="Приложението е онлайн със своя Supabase проект и функции" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Потребителите се логват в приложението Ви? Посочете новия адрес на Supabase.</strong> Прозорецът показва какво да въведете под <strong>Left for you to do</strong>: в Supabase отворете <strong>Authentication → URL Configuration</strong> и задайте двата адреса там. Без това входът пренасочва хората към стария адрес.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Сайтът за събития на новия му адрес" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Сайтът за събития, преместен от Lovable, на новия му адрес.</figcaption>
</figure>

<p class="mt-4">Във Вашия Supabase проект можете да видите какво е било настроено. Таблиците на приложението:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Таблиците на приложението в Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">И сървърните му функции:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Сървърните функции на приложението в Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">След преместването: променяйте, тествайте и управлявайте приложението си</h2>

<p class="mt-4">Оттук нататък всяко приложение работи по един и същ начин, независимо по кой път е внесено.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Променете приложението</h3>

<p class="mt-4">Натиснете бутона <strong>Dev Mode</strong>. Файловете на Вашето приложение са вдясно, чатът с агента разработчик е вляво, а най-отгоре на страницата се вижда къде приложението е онлайн.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode с чата на агента разработчик" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Поискайте промяна със свои думи, както сте правили в Lovable. Посочете промяната и това, че я искате онлайн, в едно съобщение. За хранителния калкулатор от Път A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Добави кратък ред под заглавието в хедъра: „Free for everyone. No sign-up needed.“ След това обнови живото приложение.</p>
</blockquote>

<p class="mt-4">Агентът първо показва какво ще направи. <strong>Нищо не се променя, докато не натиснете Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="Агентът разработчик показва промяната, преди да я приложи" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">След това променя кода и обновява живото приложение. В този пример отне около две минути.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="Агентът докладва, че промяната е онлайн" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="Калкулаторът с новия ред под заглавието" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Приложението на неговия адрес, вече с промяната.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Когато промяната засяга базата данни</h3>

<p class="mt-4">За приложение от Път B работи по същия начин. За сайта за събития:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Добави незадължителен текст „Organizer“ към събитията: запазвай го със събитието и го показвай на картата на събитието, когато е попълнен. След това обнови живото приложение.</p>
</blockquote>

<p class="mt-4">Тази промяна изисква нова колона в базата данни, така че планът съдържа файл за нея. Нищо не се променя, докато не натиснете <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="Планът включва промяна в базата данни" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">След това променя кода и обновява живото приложение. В този пример отне малко повече от минута.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="Промяната е завършена и публикувана" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever добави колоната във Вашия Supabase проект по време на обновяването: таблицата със събития има с една колона повече. <strong>Не изпълнявате нищо на ръка.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="Таблицата events има с една колона повече" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Когато промяна засяга сървърна функция, тази функция се разполага отново по време на обновяването. Останалите остават недокоснати. Промяна, която би изтрила данни, Ви се показва първо и се изпълнява само след Вашето потвърждение.</p>

<p class="mt-4">Ако поискате промяна, без да поискате да бъде пусната онлайн, агентът променя само кода. Пуснете я онлайн по-късно с <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Тествайте приложението</h3>

<p class="mt-4">Поискайте в същия чат и посочете какво да се провери:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Тествай живото приложение: провери дали редът „Free for everyone. No sign-up needed.“ се показва под заглавието, след това въведи възраст 35, височина 70 и тегло 180 и провери дали резултатите се изчисляват.</p>
</blockquote>

<p class="mt-4">Агентът тестер отваря Вашето публикувано приложение в собствен браузър, преминава през него с кликвания точно като човек и докладва какво работи и какво не. Открит проблем се запазва като заявка (issue), която можете да предадете на агента разработчик.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Отчет от агента тестер" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Тестерът работи върху приложението, което е онлайн, затова публикувайте промяната, преди да поискате тест. За приложение с база данни той може да чете Вашата база данни, но не и да я променя.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Стартиране, спиране и обновяване</h3>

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
<td class="py-3 px-4 text-gray-800">Натиснете <strong>Publish</strong>. Адресът е същият, а за Път B Supabase все още е свързан; няма нищо за повторно въвеждане</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Промените ключ на друга услуга</td>
<td class="py-3 px-4 text-gray-800">Ключове на сървърните Ви функции: <strong>Enter the keys</strong>. Други ключове: <strong>Settings</strong>, след това <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> първо иска потвърждение. Адресът спира да отговаря в рамките на около половин минута. Вашият проект и кодът Ви не се докосват, а при Път B не се докосват и таблиците, функциите и данните в Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Потвърждение за Take offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">За да стартирате приложението отново, натиснете <strong>Publish</strong>. Адресът се помни, както и Supabase проектът.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Повторно публикуване на същия адрес" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Разберете Вашето приложение</h3>

<p class="mt-4">Think4Ever може да прочете кода, който сте внесли, и да изгради <strong>Живия план</strong> (Living Blueprint) на приложението от него: неговите екрани, бизнес процеси, данни, роли и правила. Отворете проекта и натиснете <strong>Analyze my codebase</strong>. Вижте <a href="/bg/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Как да превърнете съществуващ код в жив план</a> за пълно описание.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Генерирайте отчет Production Hardening</h2>

<p class="mt-4">Вашето Lovable приложение вече е на живо в Think4Ever и можете да го променяте и тествате от един прозорец. Последната стъпка, преди да поканите реални потребители, е да разберете дали кодът е готов за продукция. Именно за това служи отчетът Production Hardening.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Какво прави Production Hardening</h3>

<p class="mt-4">То преглежда Вашия код спрямо контролен списък за готовност за продукция, обхващащ девет стълба: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; и Privacy &amp; Compliance. Работи върху код от всякакъв източник: платформи за vibe coding като Lovable, агенти за програмиране или традиционни екипи. Получавате три неща обратно:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Стартиране на преглед</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>На началния екран на Think4Ever изберете <strong>Production Hardening</strong>.</li>
<li>Импортирайте същия код, който преместихте по-рано: поставете публичния GitHub URL (можете да изберете клон) или качете ZIP. Използвайте хранилището, което Lovable създаде в Стъпка 1. Ако е частно, изтеглете го от GitHub като ZIP (<strong>Code → Download ZIP</strong>) и качете него. Частните хранилища трябва да се импортират като ZIP.</li>
<li>Think4Ever разпознава технологичния стек (например React приложение, плюс Supabase за приложение от Път B) и анализира кода, за да картографира бизнес процесите, ролите и правата, и обектите от данни. Прегледът започва, щом тази карта е готова.</li>
<li>По един агент за преглед на стълб преминава през своите проверки и можете да следите напредъка стълб по стълб. Можете да затворите прозореца; прегледът продължава да работи.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Какво разглеждат агентите за преглед</h3>

<p class="mt-4">Всеки агент за преглед получава резюмето на концепцията, технологичния профил, дървото на файловете в работното пространство и ключови файлове като манифести на зависимостите, Dockerfile, CI конфигурация, README и входни точки. Той може да поиска още файлове — до три кръга по осем. Стойностите във файловете <code>.env</code> се заменят само с имената на променливите, файлове над 400 KB никога не се четат, а цялото хранилище никога не се изпраща до модела.</p>

<p class="mt-4">Прегледът работи само върху копието на кода във Вашето Think4Ever работно пространство. Никога не се свързва с Вашия компютър или с оригиналното хранилище. Резюмето на изпълнението и всеки статус заедно с доказателствата и препоръките му се съхраняват с Вашия проект.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Вашите ключове остават извън прегледа.</strong> Ключовете, които въведохте за сървърните си функции, отидоха директно във Вашия Supabase проект и не се съхраняват от Think4Ever, а всички стойности във файловете <code>.env</code> се свеждат до техните имена, преди каквото и да било да бъде изпратено към модела.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Прочетете отчета</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Отстранете констатациите</h3>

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

<p class="mt-4">Този вариант използва кредити на платформата. Агентът записва директно във файловете във Вашето Think4Ever работно пространство и след това изпълнява съществуващите тестове или lint проверки на проекта, ако има такива. Той не отваря pull request и не прави commit вместо Вас; направете commit и push от прозореца Version Control (GitHub, GitLab или Bitbucket). След това натиснете <strong>Update the app</strong> (или помолете агента да качи промяната онлайн), за да стигнат поправките до Вашия жив адрес. За приложение от Път B всяка промяна в базата данни от плана се прилага по време на обновяването, а всичко, което би изтрило данни, Ви се показва първо.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Вариант 2: Вашият собствен агент за програмиране (MCP)</h3>

<p class="mt-4">Копирайте заявката за поправка в Claude Code, Cursor или Codex. Тя съдържа констатациите, доказателствата, препоръчаните поправки и thinkMCP извикванията, които инструментът Ви може да използва, за да извлече пълните резултати и правилата за оценяване. Вашият инструмент редактира локалното Ви копие на кода под собствения си абонамент, така че не се използват кредити на Think4Ever.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Важно:</strong> прегледът винаги одитира копието на кода във Вашето Think4Ever работно пространство. Ако поправяте неща локално, импортирайте повторно кода или го запишете обратно през Files API, преди да стартирате прегледа отново. В противен случай следващото изпълнение ще оцени стария код.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Проверете и поддържайте приложението укрепено</h3>

<p class="mt-4">Няма отделна стъпка за проверка: следващият преглед е самата проверка. Натиснете <strong>Run again</strong> след всеки кръг от поправки и преди всяко издание. Това улавя регресии, като тайна, промъкнала се обратно в кода, или премахната проверка за оторизация. Предишните изпълнения остават в историята на прегледите, за да можете да сравнявате оценките във времето, а <strong>PDF</strong> експортира всеки отчет за споделяне с Вашия екип или клиент.</p>

<p class="mt-4">Production Hardening чете кода, но не изгражда, не стартира и не тества приложението. Две неща го допълват:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Агентът тестер (вижте Тествайте приложението) тества живото приложение, след като поправките бъдат публикувани.</li>
<li>Тест за проникване (penetration test) преди голямо издание, тъй като той атакува работещото приложение — нещо, което статичният преглед не може да направи.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Какво да очаквате за всеки път</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Път</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Върху какво обикновено се фокусира отчетът</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Път A</strong>: без база данни</td>
<td class="py-3 px-4 text-gray-800">Проверките, които изискват база данни или сървър, като Row Level Security, се маркират като Not applicable и се изключват от оценката. Очаквайте фокусът да бъде върху конфигурация, изграждане и внедряване, производителност и фронтенд сигурност.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Път B</strong>: Supabase, функции, ИИ</td>
<td class="py-3 px-4 text-gray-800">Целият контролен списък е в действие. Приложението Ви комуникира със Supabase от браузъра, затова проверките за изложена към клиента база данни, като Row Level Security, са приложими. Прочетете първо констатациите за Security и Data &amp; Database и разгледайте внимателно как входът защитава всяка таблица и сървърна функция.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Съвет:</strong> след като отстраните констатациите, свързани с входа, потвърдете, че сте изпълнили и ръчната стъпка под <strong>Left for you to do</strong>: задаването на двата адреса в Supabase <strong>Authentication → URL Configuration</strong>. Прегледът чете кода Ви, а не настройките Ви в Supabase.</p>
</blockquote>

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
<span>Кой път е моят?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Не е нужно да решавате предварително. След импортирането прозорецът Publish App показва какво е открито. Ако споменава Supabase или изброява сървърни функции, следвайте Път B; в противен случай Път A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Прехвърлят ли се и данните в моето Lovable приложение?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Не. Таблиците, правилата и входът се създават отново във Вашия собствен Supabase проект, но редовете и потребителските акаунти в базата данни на Lovable остават там. Новата база данни започва празна и хората се регистрират отново в преместеното приложение.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Защо ми е нужен Anthropic ключ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Само ако функциите на приложението Ви използват ИИ на Lovable. Този ИИ отговаря само вътре в Lovable. С Вашия собствен Anthropic ключ същите заявки се обслужват от Claude, а функциите Ви не се пренаписват.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Съхранява ли Think4Ever моите ключове?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Не. Ключът, който въвеждате за Вашите функции, отива директно във Вашия Supabase проект. Think4Ever не го съхранява.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Кажете „update the live app“.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Поставете промяната и искането за публикуване в едно съобщение и агентът ще направи и двете. Публикувайте, преди да поискате тест: агентът тестер винаги работи върху приложението, което е онлайн.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Мога ли да импортирам частно хранилище?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Да. Изберете <strong>Connect a repository</strong> или изтеглете хранилището като ZIP и изберете <strong>Upload a ZIP</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Какъв адрес получава приложението ми?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Име по Ваш избор в thinkapp.ai с HTTPS, например <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Можете също да свържете собствен домейн под <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Свързан ли е Think4Ever с Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Не. Написахме това ръководство, за да помогнем на създателите в Lovable да пренесат приложенията си в Think4Ever и да продължат да работят по тях тук.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Колко струва?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Няма такса за платформата. Think Free е $0 и включва 500 кредита, един проект, като използвате собствен ИИ ключ. Ако премествате повече от едно приложение, пакетите с кредити Think New започват от $25 за 500 кредита, с неограничен брой проекти, и плащате само за това, което използвате.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Мога ли да продължа да разработвам с Claude Code или Cursor?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Да. Свържете ги към Вашия проект чрез Think MCP Server. Външните инструменти работят със собствения Ви абонамент и не изразходват кредити на Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Готови ли сте да преместите приложението си?</strong> Започнете безплатно на <a href="/bg/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, изберете <strong>Analyze existing code</strong> и прехвърлете своя Lovable проект.</p>
</section>
