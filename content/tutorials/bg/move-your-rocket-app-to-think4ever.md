---
title: 'Как да преместите Rocket.new приложение в Think4Ever'
seoTitle: 'Rocket.new затваря: Преместете приложението в Think4Ever'
date: '2026-12-03'
description: 'Rocket.new затваря на 31 декември 2026 г. Експортирайте кода, публикувайте в Think4Ever с HTTPS, запазете Supabase данните и развивайте.'
author: 'Sunil'
category: 'Миграция'
readTime: '10 мин четене'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Общ преглед</h2>

<p class="mt-4">Rocket.new затваря на 31 декември 2026 г. Компанията е помолила потребителите си да изтеглят своя код и данни преди тази дата и вече не продава нови планове (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Не разчитайте приложението Ви да остане онлайн в Rocket след 31 декември. Ако сте изградили приложение в Rocket, то има нужда от нов дом преди тази дата.</p>

<p class="mt-4">Think4Ever поема кода, с който вече разполагате, и го връща онлайн — обикновено за една до две минути. Нищо не се генерира наново от нулата: <strong>прехвърляте кода си, натискате Publish и приложението Ви работи на новия си адрес с HTTPS</strong>. Ако приложението съхранява данните си в Supabase, те остават във Вашия собствен Supabase проект и продължават да работят със същите данни.</p>

<p class="mt-4">След като приложението Ви е онлайн, продължавате да го развивате с заявки на обикновен език. Агентът разработчик променя кода и обновява живото приложение, агентът тестер го проверява така, както би го направил посетител, а Think4Ever може да превърне кода Ви в <strong>Жив план</strong> (Living Blueprint): карта на всеки екран, бизнес процес, правило и обект от данни в приложението Ви.</p>

<p class="mt-4">Това ръководство обхваща три пътя. Изберете този, който отговаря на Вашето приложение:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Път 1: Вашето Rocket приложение няма база данни.</strong> Сайт, витрина или целева страница. Прехвърляте кода и натискате Publish. Няма акаунт за свързване и нищо за въвеждане.</li>
<li><strong>Път 2: Вашето Rocket приложение използва база данни Supabase.</strong> Прехвърляте кода, свързвате своя Supabase акаунт с едно натискане и натискате Publish. Данните Ви не се местят.</li>
<li><strong>Път 3: Нямате код за прехвърляне или искате да започнете начисто.</strong> Опишете приложението със свои думи. Think4Ever го проектира, изгражда го на Next.js и Supabase и го пуска онлайн.</li>
</ul>

<p class="mt-4">И трите пътя завършват на едно и също място: приложение, което е онлайн и което можете да променяте, тествате, спирате и стартирате от един прозорец. Тази част е описана веднъж, след трите пътя.</p>

<p class="mt-4"><strong>Не чакайте последната седмица.</strong> Експортирайте кода си от Rocket още сега, дори да го преместите по-късно. Think4Ever не е свързан с Rocket; написахме това ръководство, за да помогнем на създателите в Rocket да запазят приложенията си работещи.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Преди да започнете: извадете кода от Rocket</h2>

<p class="mt-4">Think4Ever импортира кода на Вашето приложение в един от двата формата:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>ZIP файл,</strong> изтеглен от Вашия Rocket проект.</li>
<li><strong>GitHub хранилище,</strong> ако сте включили GitHub синхронизация в Rocket. Работят както публични, така и частни хранилища.</li>
</ul>

<p class="mt-4">Използвайте един от двата варианта преди 31 декември. Ако можете, използвайте GitHub синхронизация: ZIP от Rocket може да пропусне част от настройката на базата данни, а каченият файл трябва да е .zip. Ако нещо липсва, Think4Ever Ви казва какво и, когато може да се поправи, предлага как. В Rocket изтеглянето на код и GitHub синхронизацията са функции от платените планове. Ако сте били на безплатния план на Rocket и не можете да експортирате, следвайте <strong>Път 3</strong> и опишете приложението си вместо това.</p>

<p class="mt-4">Ако приложението Ви използва Supabase, не експортирате нищо от базата данни. Базата данни, потребителите Ви и файловете Ви вече са във Вашия собствен Supabase проект и приложението се свързва с него отново от Think4Ever.</p>

<p class="mt-4">След това се регистрирайте в Think4Ever на <a href="/bg/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Безплатният план, Think Free, няма такса за платформата и включва 500 кредита. Всеки проект, който запазвате, използва 90 кредита на месец. Think Free включва един проект без такса.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Път 1: Rocket приложение без база данни</h2>

<p class="mt-4">За приложение, което не съхранява данни на сървър: сайт, витрина, целева страница. Този пример премества сайт на сладкарница. От импортирането до пускането онлайн отнема няколко минути и няма акаунт за свързване.</p>

<p class="mt-4"><strong>Какво прави Think4Ever сам:</strong> разпознава експорта от Rocket, предлага адрес и проверява дали е свободен, изгражда приложението, предоставя му адрес с HTTPS и го публикува онлайн.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Стъпка 1: Внесете кода</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Изберете Analyze existing code.</strong> Натиснете <strong>Create New Project</strong>. На първия екран изберете <strong>Analyze existing code</strong>.</li>
<li><strong>Изберете откъде идва кодът:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> или <strong>Connect a repository</strong> за частно хранилище.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Изберете откъде идва кодът" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Поставете адреса на хранилището или изберете ZIP файла и натиснете Import.</strong> Импортирането отнема няколко секунди.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Импортирайте хранилището или ZIP файла" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Стъпка 2: Публикувайте</h3>

<p class="mt-4">Когато кодът бъде импортиран, прозорецът <strong>Publish App</strong> се отваря сам. Той вече знае какво е открил: Next.js приложение от Rocket. Вече е попълнено име за адреса; променете го, ако желаете. Редът под полето веднага показва дали адресът е свободен.</p>

<p class="mt-4"><strong>Other settings</strong> са за ключове на услуги, които приложението Ви може да използва, например анализи. Оставете полето празно, ако приложението Ви не го използва. Натиснете <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Прозорецът Publish App с име за адреса" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Прозорецът показва всяка стъпка. Отнема една до две минути. Можете да затворите прозореца; публикуването продължава.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Напредък на публикуването стъпка по стъпка" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Стъпка 3: Приложението Ви е онлайн</h3>

<p class="mt-4">Прозорецът показва адреса. <strong>Open</strong> отваря приложението, <strong>Copy</strong> копира адреса.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="Приложението е онлайн" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="Сладкарницата на новия й адрес" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Сладкарницата, преместена от Rocket, на новия ѝ адрес.</figcaption>
</figure>

<p class="mt-4">Приложението Ви е преместено. За да го променяте, тествате или спирате и стартирате, преминете към <strong>След преместването</strong> по-долу. Ако по-късно приложението трябва да запазва данни, например форма за контакт, поискайте го от агента разработчик: той ще предложи Supabase и оттам нататък приложението работи като в Път 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Път 2: Rocket приложение с база данни Supabase</h2>

<p class="mt-4">За приложение, създадено с Rocket, което съхранява данните си в Supabase. То продължава да работи със същите данни от нов адрес. Този пример премества мениджър на задачи.</p>

<p class="mt-4"><strong>Данните Ви не се местят.</strong> Вашата база данни, потребителите Ви и файловете Ви остават във Вашия собствен Supabase проект. Нищо в него не се променя при преместването.</p>

<p class="mt-4"><strong>Какво прави Think4Ever сам:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Разпознава експорта от Rocket и от какво се нуждае приложението.</li>
<li>Попълва адреса и ключа на Вашия Supabase проект. Няма нищо за копиране и никакъв SQL за изпълнение.</li>
<li>Оставя таблиците и данните, които вече са там, непокътнати.</li>
<li>Изгражда приложението, предоставя му адрес с HTTPS и го публикува онлайн.</li>
<li>По-късно, когато някоя промяна изисква нова таблица или колона, я добавя във Вашия Supabase проект по време на обновяването.</li>
</ul>

<p class="mt-4"><strong>Какво Ви трябва:</strong> кодът на Вашето приложение (ZIP от Rocket или неговото GitHub хранилище) и акаунтът в Supabase, който приложението Ви вече използва. Влизате в Supabase веднъж.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Стъпка 1: Внесете кода</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Натиснете <strong>Create New Project</strong>. На първия екран изберете <strong>Analyze existing code</strong>.</li>
<li>Изберете откъде идва кодът: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> или <strong>Connect a repository</strong> за частно хранилище.</li>
<li>Изберете файла и натиснете <strong>Import</strong>. Импортирането отнема няколко секунди.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Импортиране на кода на приложението" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Стъпка 2: Свържете Supabase и публикувайте</h3>

<p class="mt-4">Когато кодът бъде импортиран, прозорецът <strong>Publish App</strong> се отваря сам. Първият ред показва какво е открито: Next.js приложение от Rocket със Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Изберете адреса.</strong> Вече е попълнено име; променете го, ако желаете. Редът под полето веднага показва дали адресът е свободен.</li>
<li><strong>Натиснете Connect Supabase.</strong> Отваря се прозорец на Supabase. Влезте, ако го поиска, изберете своята организация и натиснете <strong>Authorize</strong>. Прозорецът се затваря сам.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Свързване на Supabase от прозореца Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Изберете организацията, в която е проектът на приложението Ви. Supabase предоставя достъп до една организация наведнъж. Ако сте избрали друга, прозорецът Ви уведомява и предлага <strong>Connect again</strong>.</p>

<p class="mt-4">Сега прозорецът показва Вашия Supabase проект. Адресът и ключът му са попълнени вместо Вас, а таблиците на приложението са открити на място. Ако организацията има няколко Supabase проекта, изберете този, който използва това приложение.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Свързан Supabase проект, открити таблици" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> са за ключове на други услуги, които приложението Ви може да използва. Оставете полето празно, ако приложението Ви не го използва.</li>
<li><strong>Натиснете Publish.</strong> Прозорецът показва всяка стъпка. Отнема една до две минути. Можете да затворите прозореца; публикуването продължава.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Публикуване на приложението със Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Стъпка 3: Приложението Ви е онлайн</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="Мениджърът на задачи е онлайн" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Мениджърът на задачи на новия си адрес" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Мениджърът на задачи на новия си адрес, със същите данни отпреди.</figcaption>
</figure>

<p class="mt-4">Свързвате Supabase веднъж. Следващото приложение, което пренесете, ще попита само кой Supabase проект използва.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Път 3: Започнете начисто от описание</h2>

<p class="mt-4">За създатели в Rocket, които нямат код за експортиране или предпочитат да изградят приложението си начисто. Описвате приложението; Think4Ever го проектира, написва го на Next.js и Supabase, настройва базата му данни и го пуска онлайн. Този пример е страница за записване за фирмен ден на работилници.</p>

<p class="mt-4"><strong>Какво Ви трябва:</strong> акаунт в Supabase с проект в него. Безплатният е достатъчен. Влизате в него веднъж; няма нищо за копиране от него и никакъв SQL за изпълнение.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Стъпка 1: Опишете приложението</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Натиснете <strong>Create New Project</strong>. На първия екран изберете <strong>Design from intent</strong>.</li>
<li>Напишете какво трябва да прави приложението със свои думи. Ако пресъздавате Вашето Rocket приложение, опишете какво прави то: страниците му, какво могат да правят посетителите и какво записва.</li>
<li>Под <strong>Where the app will run</strong> изберете <strong>Next.js + Supabase</strong> и натиснете <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Опишете приложението и изберете къде ще работи" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Описанието, използвано в този пример:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Приложение за записване за фирмен ден на работилници. Посетителят отваря страницата, вижда събитието (името, датата и мястото му) и се записва с формуляр: име, имейл, към коя сесия се присъединява (сутрешна, следобедна или и двете) и кратка бележка. Под формуляра всеки вижда списъка със записаните, най-новите първо. Втора страница, Обобщение (Summary), показва колко души участват във всяка сесия и общия брой записани. Никой не влиза с профил.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Стъпка 2: Отговорете на няколко въпроса</h3>

<p class="mt-4">Асистентът прочита описанието и пита за нещата, които остават отворени. Изберете отговор, добавете свой или отбележете <strong>Let AI decide</strong>. Натиснете <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Въпроси от асистента" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">След това показва изискванията, от които ще изгражда. Махнете отметката от всичко, което не искате, и натиснете <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Стъпка 3: Планът и дизайните на екраните</h3>

<p class="mt-4">Think4Ever изгражда плана на приложението: неговите екрани, бизнес процеси, данни, роли и правила. Можете да наблюдавате как се създава; в този пример това отне под три минути. Всеки екран представлява карта със своите текстове, полета и бутони.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="Планът на приложението" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Отворете раздела <strong>UI Designs</strong> и натиснете <strong>Build UI screens</strong>.</li>
<li>Изберете тема и натиснете <strong>Create Design</strong>. Екраните се появяват в раздела, докато се генерират.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Дизайни на екраните в раздела UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> ги отваря като едно приложение, през което можете да кликвате — на настолен компютър, таблет или телефон.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Стъпка 4: Изградете приложението</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Натиснете бутона <strong>Dev Mode</strong>.</li>
<li>В прозореца <strong>What's next?</strong> натиснете <strong>Develop the app</strong> и изберете <strong>Think4Ever Agents</strong>. Можете също да предадете дизайна към Claude Code, Cursor или Codex чрез Think MCP Server.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Изберете как да изградите приложението" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Натиснете <strong>Draft plan</strong>. Прегледайте плана и натиснете <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Агентите написват цялото приложение от плана и дизайните, стъпка по стъпка. В този пример това отне осем минути.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Стъпка 5: Публикувайте</h3>

<p class="mt-4">Когато приложението е изградено, прозорецът <strong>Publish App</strong> се отваря сам. Трябват му две неща от Вас: адресът на приложението и Вашият Supabase проект. Натиснете <strong>Connect Supabase</strong>, влезте, изберете организацията си и натиснете <strong>Authorize</strong>, както в Път 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Прозорецът Publish App със Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Натиснете <strong>Publish</strong>. Think4Ever създава таблиците на приложението във Вашия Supabase проект, изгражда приложението и го пуска онлайн. Отнема една до две минути.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="Приложението за записване на работилници на неговия адрес" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Приложението за записване на работилници на неговия адрес. Изпратеното от посетителите през формуляра се запазва във Вашия Supabase проект.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">След преместването: променяйте, тествайте и управлявайте приложението си</h2>

<p class="mt-4">Оттук нататък всяко приложение работи по един и същ начин, независимо по кой път е внесено.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Променете приложението</h3>

<p class="mt-4">Натиснете бутона <strong>Dev Mode</strong>. Файловете на Вашето приложение са вдясно, чатът с агента разработчик е вляво, а най-отгоре на страницата се вижда къде приложението е онлайн.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode с чата на агента разработчик" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Поискайте промяна със свои думи. Посочете промяната и това, че я искате онлайн, в едно съобщение:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Добави незадължителен краен срок към задачите: поле за дата с етикет „Due date“ във формуляра за нова задача, което се запазва със задачата и се показва до задачата в списъка. След това обнови живото приложение.</p>
</blockquote>

<p class="mt-4">Агентът първо показва какво ще направи. <strong>Нищо не се променя, докато не натиснете Confirm &amp; Apply.</strong> След това променя кода и обновява живото приложение. Малка промяна обикновено е онлайн за около две минути.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="Агентът разработчик показва промяната, преди да я приложи" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Когато промяна изисква нова колона в базата данни, Think4Ever я добавя във Вашия Supabase проект по време на обновяването. Не изпълнявате нищо на ръка. Таблиците и данните, които приложението Ви вече има, никога не се докосват при обновяване, а промяна, която би изтрила данни, Ви се показва първо и се изпълнява само след Вашето потвърждение.</p>

<p class="mt-4">Ако поискате промяна, без да поискате да бъде пусната онлайн, агентът променя само кода. Пуснете я онлайн по-късно с <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Тествайте приложението</h3>

<p class="mt-4">Поискайте в същия чат:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Тествай живото приложение: добави задача с краен срок, провери дали се показва в списъка със своя краен срок и провери в базата данни дали е била запазена.</p>
</blockquote>

<p class="mt-4">Агентът тестер отваря Вашето публикувано приложение в собствен браузър, използва го като човек, проверява базата данни и докладва какво работи и какво не. Открит проблем се запазва като заявка (issue), която можете да предадете на агента разработчик.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Отчет от агента тестер" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Тестерът работи върху приложението, което е онлайн, затова публикувайте промяната, преди да поискате тест. Той отваря само Вашето приложение и може да чете базата данни, но не и да я променя.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Стартиране, спиране и обновяване</h3>

<p class="mt-4">Всичко е в един прозорец — <strong>Publish App</strong>. В Dev Mode се намира в менюто <strong>Run</strong>; в Design Mode е под <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App в менюто Run" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">Натиснете <strong>Publish</strong>. Адресът е същият, а Supabase все още е свързан; няма нищо за повторно въвеждане</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Спрете текущо публикуване</td>
<td class="py-3 px-4 text-gray-800">Натиснете <strong>Stop</strong> в изгледа за напредъка</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Видите дали приложението е онлайн</td>
<td class="py-3 px-4 text-gray-800">Погледнете най-отгоре на Dev Mode или попитайте агента: „is my app online?“</td>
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
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, след това <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> първо иска потвърждение. Адресът спира да отговаря в рамките на около половин минута. Вашият проект, кодът Ви и данните Ви в Supabase не се докосват. За да стартирате приложението отново, натиснете <strong>Publish</strong>; адресът и Supabase проектът се запомнят.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Потвърждение за Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Разберете Вашето приложение</h3>

<p class="mt-4">Think4Ever може да прочете кода, който сте внесли, и да изгради <strong>Живия план</strong> (Living Blueprint) на приложението от него: неговите екрани, бизнес процеси, данни, роли и правила. Отворете проекта и натиснете <strong>Analyze my codebase</strong>. От плана можете да получите и дизайна на всеки екран: отворете <strong>UI Designs</strong> и натиснете <strong>Build UI screens</strong>. Вижте <a href="/bg/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Как да превърнете съществуващ код в жив план</a> за пълно описание.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Съвети и често задавани въпроси</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Експортирайте сега.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket е помолил потребителите си да изтеглят своя код и данни преди 31 декември. Извадете кода си сега, дори да го преместите по-късно.</p>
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
<p>Поставете промяната и искането за публикуване в едно съобщение и агентът ще направи и двете.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Публикувайте, преди да тествате.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Агентът тестер винаги работи върху приложението, което е онлайн.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Свързан ли е Think4Ever с Rocket?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Не. Rocket обяви, че ще затвори на 31 декември 2026 г., и написахме това ръководство, за да помогнем на създателите в него да преместят приложенията си.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Местят ли се данните ми?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Не. Ако приложението Ви използва Supabase, Вашата база данни, потребители и файлове остават във Вашия собствен Supabase проект. Think4Ever свързва приложението с него и оставя съществуващите таблици и данни такива, каквито са.</p>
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
<p>Да. Изберете <strong>Connect a repository</strong> или качете ZIP файла, който сте изтеглили от Rocket.</p>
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
<p>Име по Ваш избор в thinkapp.ai с HTTPS, например <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Можете също да свържете собствен домейн под <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ами ако моето Rocket приложение няма база данни и искам да добавя по-късно?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Поискайте от агента разработчик това, от което се нуждаете — например форма за контакт, която запазва съобщенията. Той ще предложи Supabase и оттам нататък приложението работи като в Път 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Бях на безплатния план на Rocket и не мога да експортирам кода си. Мога ли все пак да се преместя?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Да. Следвайте Път 3: опишете какво прави приложението Ви и Think4Ever ще го проектира и изгради отново на Next.js и Supabase.</p>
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
<p>Няма такса за платформата. Think Free е $0 и включва 500 кредита, един проект, като използвате собствен ИИ ключ. Ако премествате повече от едно приложение, пакетите с кредити Think New започват от $25 за 500 кредита, с до 10 проекта, и плащате само за това, което използвате. Всеки проект, който запазвате, използва 90 кредита на месец.</p>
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

<p class="mt-8 text-gray-600"><strong>Готови ли сте да преместите приложението си?</strong> Започнете безплатно на <a href="/bg/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, изберете <strong>Analyze existing code</strong> и прехвърлете своето Rocket приложение преди 31 декември.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Често задавани въпроси</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Кога затваря Rocket.new и какво все още мога да направя?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new затваря на 31 декември 2026 г. Компанията е помолила потребителите си да изтеглят своя код и данни преди тази дата и вече не продава нови планове. До 31 декември все още можете да експортирате кода си, но не разчитайте приложението Ви да остане онлайн в Rocket след тази дата.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Как да извадя кода си от Rocket.new?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Изтеглете ZIP от Вашия Rocket проект или използвайте GitHub синхронизация и импортирайте хранилището (публично или частно). GitHub синхронизацията е по-сигурният избор, защото ZIP от Rocket може да пропусне част от настройката на базата данни. В Rocket изтеглянето на код и GitHub синхронизацията са функции от платените планове; при безплатния план опишете приложението си вместо това (Път 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ще загубя ли своите Supabase данни при преместването?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Не. Базата данни, потребителите Ви и файловете Ви вече са във Вашия собствен Supabase проект. Приложението се свързва с него отново от Think4Ever, така че данните Ви не се местят и продължават да работят със същите данни.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Колко време отнема преместването и преизгражда ли се приложението ми?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Обикновено една до две минути. Нищо не се генерира наново от нулата: прехвърляте кода си, натискате Publish и приложението Ви работи на новия си адрес с HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Сравнете Think4Ever с други AI конструктори на приложения</a></p>
</section>
