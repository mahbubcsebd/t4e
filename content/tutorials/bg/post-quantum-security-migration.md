---
title: 'NSA препоръчва бърз преход към постквантова криптография'
seoTitle: 'Постквантова миграция: Действайте по препоръката на NSA'
date: '2026-12-07'
description: 'Намерете криптографията, уязвима за квантов компютър, вижте какво трябва да се промени и кога и получете обновения код редом до оригинала.'
author: 'Sunil'
category: 'Сигурност'
readTime: '8 мин четене'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Източник: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Прессъобщение на NSA: NSA съветва незабавен преход към постквантова криптография</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>ФОРТ МИЙД, Мериленд — NSA съветва собствениците, операторите и доставчиците на системи за национална сигурност (NSS) незабавно да ускорят прехода към постквантова криптография (PQC). Отлагането на модернизацията излага на риск чувствителна информация, увеличава разходите и нарушава критични системи за мисии.</p>
<p class="mt-4">Компании на челния фронт на научните изследвания се обърнаха към правителството на САЩ, за да разкрият отговорно скорошни открития, които засягат сигурността на някои криптографски системи, използвани в момента. Тази заплаха, заедно със съществуващите опасения относно квантовите изчисления, представлява съществена заплаха за криптографските системи, защитаващи чувствителна информация. NSS, критичната инфраструктура и почти всеки друг аспект на съвременните технологии зависят от криптографията за сигурни комуникации и надеждни системи. Противниците вече събират криптирана информация, за да я декриптират веднага щом тези възможности станат налични.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">Текстът по-горе е цитиран от прессъобщението на NSA. Think4Ever не е свързан с NSA и не е одобрен от нея.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Постквантова миграция на сигурността в Think4Ever</h2>

<p class="mt-4">Намерете криптографията в кода си, която голям квантов компютър може да разбие, вижте какво трябва да се промени и докога, и получете променения код редом до оригинала, с причината за всяка промяна.</p>

<p class="mt-4">RSA, Diffie-Hellman и всеки алгоритъм с елиптични криви могат да бъдат разбити от голям квантов компютър при всякакъв размер на ключа. Трафик и файлове, записани днес, могат да бъдат декриптирани по-късно, а подписите могат да бъдат подправени по-късно. Стандартите, които ги заменят, вече са публикувани (ML-KEM за обмен на ключове, ML-DSA и SLH-DSA за подписи), а NIST определи сроковете: класическите алгоритми остаряват (deprecated) след 2030 г. и няма да бъдат разрешени след 2035 г.</p>

<p class="mt-4">Миграцията прочита кодовата база и настройките ѝ и отговаря на четири въпроса:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Къде се използва криптография, с точен файл и ред?</li>
<li>Коя част от нея може да бъде разбита от квантов компютър и коя е слаба още днес?</li>
<li>Какво заменя всяка употреба в езика и библиотеката, които използвате?</li>
<li>Как изглежда кодът след промяната?</li>
</ul>

<p class="mt-4">Работи в три стъпки. Сканирането изброява всяка препратка; един и същ код винаги дава един и същ списък. След това агенти за преглед четат кода около констатациите и записват това, което един списък не може да покаже: какво защитава всеки ключ, кой е от другата страна и какво вече няма да е съвместимо. Накрая, по Ваша заявка, агенти за преобразуване променят кода. <strong>Работното Ви пространство не се докосва, докато не кажете.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 1: Включете функцията</h2>

<p class="mt-4">Миграцията е допълнителна възможност и е изключена, докато не я включите. Отворете списъка с проекти, отидете на <strong>API Keys &amp; Usage</strong> и намерете картата <strong>Additional capabilities</strong>. Включете <strong>Post-Quantum Security Migration</strong>. Настройката се запазва веднага и принадлежи към Вашия акаунт.</p>

<p class="mt-4">От този момент миграцията се появява на две места: като път при създаване на проект и вътре във всеки проект под <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Картата Additional capabilities с включен Post-Quantum Security Migration" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 2: Започнете с нов проект</h2>

<p class="mt-4">Създайте проект. Началният екран Ви пита какво искате да направите; изберете <strong>Migration assessment</strong>. Картата изброява миграциите, които сте включили.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Начален екран на нов проект с пътя Migration assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">След това посочете откъде идва кодът: GitHub хранилище, ZIP файл или собствен контрол на версиите. За GitHub поставете адреса и клона и натиснете бутона.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Стъпка за източник на код с GitHub адрес и клон" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Не се изисква нищо повече от Вас. Кодът се импортира, проектът го прочита и изгражда плана си, а след това оценката за миграция стартира сама с изборите по подразбиране. Прозорецът се отваря, когато сканирането приключи, и се попълва, докато агентите за преглед работят.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Оценка за миграция, стартирала автоматично след импортирането" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 3: Или започнете в проект, който вече имате</h2>

<p class="mt-4">В проект, който вече има код, отворете <strong>MCP &amp; Tools</strong> и изберете <strong>Migration Assessment</strong> в групата <strong>Quality</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment в групата Quality на MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Преди първото изпълнение прозорецът пита две неща. <strong>Policy</strong> е наборът от правила, спрямо които се проверява кодът. Регулаторите не са напълно единодушни, затова избирате една политика:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (по подразбиране): ML-KEM-768 и ML-DSA-65, хибриден обмен на ключове, AES-128 и SHA-256 остават приемливи.</li>
<li><strong>CNSA 2.0</strong>, за системи за национална сигурност на САЩ: само ML-KEM-1024 и ML-DSA-87, AES-256, SHA-384.</li>
<li><strong>European profile</strong>: постквантов алгоритъм винаги се използва заедно с класически.</li>
</ul>

<p class="mt-4">Второто е <strong>колко дълго данните трябва да останат тайна</strong>, което не може да се прочете от кода. Ако данните все още ще са чувствителни след десет години, записаният днес трафик е основният риск и обменът на ключове е с приоритет. Ако не знаете, оставете стойността по подразбиране.</p>

<p class="mt-4">Натиснете <strong>Start the assessment</strong>. Отнема няколко минути и не променя нищо в кода Ви.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Прозорецът преди първото изпълнение с двата избора и бутона за старт" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 4: Прочетете резултата</h2>

<p class="mt-4">Лявата страна показва оценката. Числото е готовността от 0 до 100, а буквата е класът; до тях са прогнозното усилие и изборите, с които е направено изпълнението. Цветните плочки сортират всичко открито по това как се мигрира — от леко към тежко:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> стандартни постквантови или хибридни алгоритми и runtime среди, които вече ги поддържат.</li>
<li><strong>Not affected:</strong> симетрични шифри и хешове. Изброени са, за да е пълен инвентарът, и не участват в оценката за готовност.</li>
<li><strong>Tests &amp; docs:</strong> тестове, примери и документация. Държат се отделно от продуктовия код.</li>
<li><strong>Waits:</strong> публични уеб сертификати, протоколи без завършен стандарт, хардуер, код на трети страни. Открити и изброени, но не се променят.</li>
<li><strong>Settings:</strong> фиксиран списък от криви, ограничение на версията на TLS. Променя се или се премахва един ред.</li>
<li><strong>Upgrade:</strong> по-нова версия на runtime средата или библиотеката вече има постквантова поддръжка.</li>
<li><strong>Replace:</strong> подписи и договаряне на ключове със стандартен еквивалент.</li>
<li><strong>Weak today:</strong> стари версии на протоколи, разбити хешове, къси ключове, ключове, пазени в кода. Те са с най-висок приоритет, независимо какво става с квантовите компютри.</li>
<li><strong>Redesign:</strong> криптиране с публичен ключ и обвиване на ключове (key wrapping). Няма директна замяна; дизайнът се променя.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Завършена оценка със заключението вляво и модулите вдясно" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 5: Три изгледа на същите констатации</h2>

<p class="mt-4"><strong>Quantum status</strong> показва каква част от откритото може да бъде разбита от квантов компютър, каква част е слаба днес и каква част вече е сигурна.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Карта Quantum status" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> сортира същите констатации по предназначение: връзки, съхранени данни, подписи, токени, ключове и сертификати, библиотеки.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="Карта What it protects" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> ги подрежда в календара на избраната политика. Обменът на ключове и криптирането са първи, защото записаното днес може да се декриптира по-късно; подписите следват; това, за което все още няма стандарт, е накрая. Натиснете произволен ред в тези карти и списъкът вдясно показва само съответните констатации.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: констатациите спрямо датите на избраната политика" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 6: Библиотеки, план и размери</h2>

<p class="mt-4"><strong>Libraries and tools</strong> назовава всяка криптографска библиотека, runtime среда и сървър, които са открити, и казва какво им осигурява постквантова поддръжка — често номер на версия.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Libraries and tools, всяко с това, в което преминава" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> подрежда работата по ред: премахнете това, което е слабо днес, обновете и освободете настройките, заменете обмена на ключове и подписите, препроектирайте криптирането с публичен ключ, приведете тестовете и документацията в съответствие. Последната стъпка — сертификати, хардуер и доставчици — се решава извън кода.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="Картите What it protects и What comes when" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Постквантовите ключове и подписи са значително по-големи от тези, които заменят. Таблицата <strong>How much larger keys and signatures become</strong> дава точните числа, за да могат колоните в базата данни, токените и буферите да бъдат проверени спрямо тях.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="Картата What comes when с датите на политиката" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 7: Модули и констатации</h2>

<p class="mt-4">Дясната страна изброява модулите на кодовата база, като най-трудните са първи. Отворете някой модул, за да прочетете бележките на агента за преглед: какво прави модулът с криптографията, рисковете, открити в кода с файл и ред, и реда на работа.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="Отворен модул: рискове с файл и ред и какво да се направи" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Разделът <strong>What was found</strong> представлява пълният инвентар. Всеки запис показва какво е, в какво се превръща, колко често се среща и къде. Търсете по име, филтрирайте по група или модул или влезте тук от някой от трите изгледа.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, филтриран до един ред от календара" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 8: Променете кода</h2>

<p class="mt-4">Под заключението се намира бутонът <strong>Convert the code</strong>. Преобразуването първо уточнява това, от което зависи повече от един файл — например новия формат на ключа и кой файл го дефинира. След това по един агент на файл прави промените, а последно преминаване проверява дали променените файлове все още пасват заедно.</p>

<p class="mt-4">Разделът <strong>Converted code</strong> показва резултата. Най-отгоре са решенията, взети за целия проект. Вляво са файловете; вдясно — оригиналът и променената версия един до друг.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: решения за целия проект, файловете и сравнението" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Оригинален и преобразуван код един до друг" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Над сравнението всяка промяна е изброена с причината за нея, а бележките от прегледа казват какво е оставено за човек и защо.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Всяка промяна с причината за нея и бележките от прегледа" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Работното Ви пространство все още не е променено. Изтеглете която и да е версия като ZIP или натиснете <strong>Use the converted code</strong>, за да поставите променените файлове в работното пространство. <strong>Put the original back</strong> отменя това.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Стъпка 9: Вземете го със себе си</h2>

<p class="mt-4">Бутонът <strong>PDF</strong> в заглавната лента дава цялата оценка като отчет. Под плана <strong>Take the inventory with you</strong> предлага два файла: криптографска спецификация на материалите (CBOM) във формат CycloneDX с файл и ред за всеки запис, и същия инвентар като електронна таблица.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Таблица Libraries and tools, редове за токени и runtime" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">За да проверите кода спрямо друга политика, изберете я под <strong>Assess again with other choices</strong> и натиснете <strong>Run again</strong>. Предишните оценки остават в списъка най-отдолу.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Таблица Libraries and tools, първи редове" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Какво покрива и какво оставя на Вас</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Чете изходния код и настройките в проекта. Не вижда вътре в затворени продукти на трети страни, хардуерни модули или жив мрежов трафик.</li>
<li>Публичните уеб сертификати засега остават класически: нито един публичен сертифициращ орган не издава постквантови сертификати за уеб сървъри. Сертификатите от Ваш собствен сертифициращ орган могат да мигрират.</li>
<li>SAML, WebAuthn, DNSSEC и Kerberos нямат завършен постквантов стандарт. Те биват откривани и изброени, но не се променят.</li>
<li>Където даден език или библиотека все още няма пусната постквантова поддръжка, резултатът е бележка, а не промяна.</li>
<li>Когато другата страна на обмена не е в проекта (партньор, друг екип, устройство), кодът остава и бележка казва кой трябва да мигрира първи.</li>
<li>Прегледайте променения код така, както бихте прегледали всяка промяна, преди да влезе в продукция, започвайки от бележките на прегледа.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Какво се проверява</h2>

<p class="mt-4">Шестдесет и четири проверки в десет групи:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Алгоритми с публичен ключ в кода:</strong> RSA, Diffie-Hellman, елиптични криви; крива и размер на ключа; за какво служи всяка употреба.</li>
<li><strong>Симетрични шифри, хешове, случайност:</strong> слаби шифри и хешове, режими, източникът на случайност за ключовете.</li>
<li><strong>Наличен постквантов код:</strong> предварителен Kyber и Dilithium, набори от параметри, как са изградени хибридите.</li>
<li><strong>Протоколи и токени:</strong> TLS версии и групи, SSH, VPN, JWT, SAML, криптиране на имейл и файлове.</li>
<li><strong>Настройки, инфраструктура, зависимости:</strong> уеб сървъри, бази данни, пощенски сървъри, облачни ключове, контейнери, версии на библиотеки.</li>
<li><strong>Ключове и сертификати в хранилището:</strong> файлове с ключове, команди за ключове, ключове, записани в кода, обвиване на ключове (key wrapping).</li>
<li><strong>Излагане и приоритет:</strong> записано-сега-декриптирано-по-късно, подправено-по-късно, датите на избраната политика.</li>
<li><strong>Какво ще прекъсне промяната:</strong> размери на полета и буфери, токени в бисквитки, съхранени данни, други страни, хардуер.</li>
<li><strong>Способност за повторна смяна:</strong> имена на алгоритми на едно място, маркер за алгоритъм, съхраняван заедно с данните.</li>
<li><strong>Стари слабости, срещнати по пътя:</strong> къси ключове, стар TLS, SHA-1, токени без подпис.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Готови ли сте да проверите кода си?</strong> Започнете безплатно на <a href="/bg/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, включете <strong>Post-Quantum Security Migration</strong> и стартирайте първата си оценка.</p>
</section>
