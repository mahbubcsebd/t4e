---
title: "АНБ радить негайно перейти на постквантову криптографію для захисту систем національної безпеки"
seoTitle: "Міграція на постквантову безпеку за рекомендацією АНБ"
date: '2026-12-07'
description: "Знайдіть у своєму коді криптографію, яку ламає квантовий комп'ютер, дізнайтеся, що потрібно змінити й до якого строку, і отримайте змінений код поруч із оригіналом."
seoDescription: "Знайдіть у коді криптографію, яку ламає квантовий комп'ютер, дізнайтеся, що й до якого строку змінити, і отримайте змінений код поруч з оригіналом."
author: 'Sunil'
category: "Безпека"
readTime: "8 хв читання"
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Джерело: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">прес-реліз АНБ: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>ФОРТ-МІД, штат Меріленд. АНБ радить власникам, операторам і постачальникам систем національної безпеки (NSS) негайно прискорити перехід на постквантову криптографію (PQC). Зволікання з модернізацією наражає чутливу інформацію на ризик, збільшує витрати та порушує роботу критично важливих місійних систем.</p>
<p class="mt-4">Компанії Frontier SI співпрацювали з урядом США, щоб відповідально розкрити нещодавні відкриття, які впливають на безпеку деяких криптографічних систем, що використовуються нині. Ця загроза разом із наявними побоюваннями щодо квантових обчислень становить значну небезпеку для криптографічних систем, які захищають чутливу інформацію. NSS, критична інфраструктура та майже кожна інша сфера сучасних технологій залежать від криптографії для безпечного зв'язку та довірених систем. Супротивники вже збирають зашифровану інформацію, щоб розшифрувати її, коли з'являться відповідні можливості.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">Наведений вище текст процитовано з прес-релізу АНБ. Think4Ever не пов'язаний з АНБ і не схвалений ним.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Міграція на постквантову безпеку в Think4Ever</h2>

<p class="mt-4">Знайдіть у своєму коді криптографію, яку ламає квантовий комп'ютер, дізнайтеся, що потрібно змінити й до якого строку, і отримайте змінений код поруч із оригіналом, із причиною кожної зміни.</p>

<p class="mt-4">RSA, Діффі — Геллман і кожен алгоритм на еліптичних кривих може зламати великий квантовий комп'ютер за будь-якого розміру ключа. Трафік і файли, записані сьогодні, можна буде розшифрувати пізніше, а підписи — підробити пізніше. Стандарти, що їх замінюють, опубліковано (ML-KEM для обміну ключами, ML-DSA і SLH-DSA для підписів), а NIST визначив дати: класичні алгоритми застаріють після 2030 року й будуть заборонені після 2035 року.</p>

<p class="mt-4">Міграція читає кодову базу та її налаштування й відповідає на чотири запитання:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Де використовується криптографія, із зазначенням файлу та рядка?</li>
<li>Яку її частину ламає квантовий комп'ютер, а яка слабка вже сьогодні?</li>
<li>Що замінює кожне використання в мові та бібліотеці, які у вас є?</li>
<li>Як виглядає код після зміни?</li>
</ul>

<p class="mt-4">Вона працює в три кроки. Сканування перелічує кожне згадування; той самий код завжди дає той самий список. Потім агенти-рецензенти читають код навколо знахідок і записують те, чого список показати не може: що захищає кожен ключ, хто знаходиться по інший бік, що більше не вміститься. Нарешті, на ваш запит, агенти конвертації змінюють код. <strong>Ваш робочий простір не чіпають, доки ви цього не скажете.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 1: увімкніть її</h2>

<p class="mt-4">Міграція — це необов'язкова можливість, і вона вимкнена, доки ви її не ввімкнете. Відкрийте список проєктів, перейдіть до <strong>API Keys &amp; Usage</strong> і знайдіть картку <strong>Additional capabilities</strong>. Увімкніть <strong>Post-Quantum Security Migration</strong>. Налаштування зберігається одразу й належить вашому обліковому запису.</p>

<p class="mt-4">Відтепер міграція з'являється у двох місцях: як шлях під час створення проєкту та всередині кожного проєкту в <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Картка Additional capabilities з увімкненою Post-Quantum Security Migration" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 2: почніть із нового проєкту</h2>

<p class="mt-4">Створіть проєкт. Стартовий екран запитує, що ви хочете зробити; оберіть <strong>Migration assessment</strong>. Картка називає міграції, які ви ввімкнули.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Стартовий екран нового проєкту зі шляхом Migration assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Далі вкажіть, звідки береться код: репозиторій GitHub, ZIP-файл або ваша власна система контролю версій. Для GitHub вставте адресу та гілку й натисніть кнопку.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Крок джерела коду з адресою GitHub і гілкою" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Від вас більше нічого не потрібно. Код імпортується, проєкт читає його та будує свій план, а потім оцінювання міграції запускається саме з типовими параметрами. Вікно відкривається, коли сканування завершено, і заповнюється, поки працюють рецензенти.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Оцінювання міграції, що запустилося саме після імпорту" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 3: або почніть у наявному проєкті</h2>

<p class="mt-4">У проєкті, де вже є код, відкрийте <strong>MCP &amp; Tools</strong> і оберіть <strong>Migration Assessment</strong> у групі <strong>Quality</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment у групі Quality меню MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Перед першим запуском вікно запитує дві речі. <strong>Policy</strong> — це набір правил, за яким перевіряється код. Органи влади не збігаються між собою, тож ви обираєте один:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (типово): ML-KEM-768 і ML-DSA-65, гібридний обмін ключами, AES-128 і SHA-256 залишаються прийнятними.</li>
<li><strong>CNSA 2.0</strong>, для систем національної безпеки США: лише ML-KEM-1024 і ML-DSA-87, AES-256, SHA-384.</li>
<li><strong>Європейський профіль</strong>: постквантовий алгоритм завжди використовується разом із класичним.</li>
</ul>

<p class="mt-4">Друге — <strong>як довго дані мають залишатися таємними</strong>, чого неможливо прочитати з коду. Якщо дані залишаться чутливими й через десять років, головний ризик — трафік, записаний сьогодні, і першим іде обмін ключами. Якщо ви не знаєте, залиште типове значення.</p>

<p class="mt-4">Натисніть <strong>Start the assessment</strong>. Це займає кілька хвилин і нічого не змінює у вашому коді.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Вікно перед першим запуском із двома виборами та кнопкою запуску" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 4: прочитайте результат</h2>

<p class="mt-4">Ліва частина — це вердикт. Число — готовність від 0 до 100, а літера — клас; поруч — орієнтовний обсяг роботи та параметри, з якими виконано запуск. Кольорові плитки сортують усе знайдене за тим, наскільки воно рухається, від легкого до важкого:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> стандартні постквантові або гібридні алгоритми та середовища виконання, які вже їх мають.</li>
<li><strong>Not affected:</strong> симетричні шифри та геші. Вони наведені, щоб інвентаризація була повною, і не враховуються в готовності.</li>
<li><strong>Tests &amp; docs:</strong> тести, приклади та документація. Відокремлені від коду продукту.</li>
<li><strong>Waits:</strong> публічні вебсертифікати, протоколи без завершеного стандарту, апаратне забезпечення, сторонній код. Знайдено й перелічено, але не змінено.</li>
<li><strong>Settings:</strong> фіксований перелік кривих, обмеження версії TLS. Один рядок змінюється або зникає.</li>
<li><strong>Upgrade:</strong> новіший випуск середовища виконання чи бібліотеки вже має підтримку постквантової криптографії.</li>
<li><strong>Replace:</strong> підписи та узгодження ключів зі стандартним аналогом.</li>
<li><strong>Weak today:</strong> старі версії протоколів, зламані геші, короткі ключі, ключі, що зберігаються разом із кодом. Вони йдуть першими, незалежно від того, що станеться з квантовими комп'ютерами.</li>
<li><strong>Redesign:</strong> шифрування з відкритим ключем і обгортання ключів. Прямої заміни немає; змінюється дизайн.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Завершене оцінювання з вердиктом ліворуч і модулями праворуч" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 5: три погляди на ті самі знахідки</h2>

<p class="mt-4"><strong>Quantum status</strong> показує, яку частку знайденого ламає квантовий комп'ютер, яка слабка вже сьогодні та яка вже безпечна.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Картка Quantum status" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> сортує ті самі знахідки за призначенням: з'єднання, збережені дані, підписи, токени, ключі та сертифікати, бібліотеки.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="Картка What it protects" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> розміщує їх у календарі вибраної політики. Обмін ключами та шифрування йдуть першими, бо те, що записано сьогодні, можна розшифрувати пізніше; підписи йдуть далі; те, для чого ще немає стандарту, — наприкінці. Натисніть будь-який рядок у цих картках, і список праворуч покаже лише відповідні знахідки.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: знахідки щодо дат вибраної політики" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 6: бібліотеки, план і розміри</h2>

<p class="mt-4"><strong>Libraries and tools</strong> називає кожну криптографічну бібліотеку, середовище виконання та сервер, які було знайдено, і вказує, що дає їй підтримку постквантової криптографії: часто це номер версії.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Бібліотеки та інструменти з тим, чим кожен стає" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> розставляє роботу по порядку: вилучити те, що слабке вже сьогодні, оновити й звільнити налаштування, замінити обмін ключами та підписи, перепроєктувати шифрування з відкритим ключем, підтягнути тести та документацію. Останній крок — сертифікати, апаратне забезпечення та постачальники — вирішується поза кодом.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="Картки What it protects і What comes when" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Постквантові ключі та підписи значно більші за ті, які вони замінюють. Таблиця <strong>How much larger keys and signatures become</strong> наводить числа, щоб за ними можна було перевірити стовпці баз даних, токени та буфери.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="Картка What comes when з датами політики" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 7: модулі та знахідки</h2>

<p class="mt-4">Права частина перелічує модулі кодової бази, найважчі першими. Відкрийте один, щоб прочитати нотатки рецензента: що модуль робить із криптографією, ризики, знайдені в коді, із файлом і рядком, та порядок робіт.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="Відкритий модуль: ризики з файлом і рядком та що робити" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Вкладка <strong>What was found</strong> — це повна інвентаризація. Кожен запис показує, що це, чим воно стає, як часто трапляється і де. Шукайте за назвою, фільтруйте за групою чи модулем або потрапляйте сюди з одного з трьох поглядів.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, відфільтровано до одного рядка календаря" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 8: змініть код</h2>

<p class="mt-4">Під вердиктом є кнопка <strong>Convert the code</strong>. Конвертація спершу визначає те, від чого залежить більше ніж один файл, наприклад новий формат ключа та який файл його визначає. Потім по одному агентові на файл вносить зміни, а останній прохід перевіряє, що змінені файли й надалі узгоджуються між собою.</p>

<p class="mt-4">Вкладка <strong>Converted code</strong> показує результат. Угорі — рішення, ухвалені для всього проєкту. Ліворуч — файли; праворуч — оригінал і змінена версія поруч.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: рішення для всього проєкту, файли та порівняння" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Оригінальний і конвертований код поруч" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Над порівнянням кожну зміну перелічено з її причиною, а нотатки рецензії кажуть, що залишили людині й чому.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Кожна зміна з її причиною та нотатки рецензії" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ваш робочий простір досі не змінено. Завантажте будь-яку з версій як ZIP або натисніть <strong>Use the converted code</strong>, щоб помістити змінені файли в робочий простір. <strong>Put the original back</strong> скасовує це.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Крок 9: заберіть результат із собою</h2>

<p class="mt-4">Кнопка <strong>PDF</strong> у заголовку видає все оцінювання як звіт. Під планом <strong>Take the inventory with you</strong> пропонує два файли: специфікацію матеріалів криптографії (cryptography bill of materials) у форматі CycloneDX із файлом і рядком для кожного запису та ту саму інвентаризацію як електронну таблицю.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Таблиця бібліотек і інструментів, рядки токенів і середовища виконання" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Щоб перевірити код за іншою політикою, оберіть її в розділі <strong>Assess again with other choices</strong> і натисніть <strong>Run again</strong>. Попередні оцінювання залишаються у списку внизу.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Таблиця бібліотек і інструментів, перші рядки" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Що воно охоплює і що залишає вам</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Воно читає вихідний код і налаштування у проєкті. Воно не бачить усередині закритих сторонніх продуктів, апаратних модулів чи живого мережевого трафіку.</li>
<li>Публічні вебсертифікати поки залишаються класичними: жоден публічний центр сертифікації не видає постквантових сертифікатів для вебсерверів. Сертифікати вашого власного центру можуть перейти.</li>
<li>Для SAML, WebAuthn, DNSSEC і Kerberos немає завершеного постквантового стандарту. Їх знайдено й перелічено, але не змінено.</li>
<li>Якщо в мові чи бібліотеці немає випущеної підтримки постквантової криптографії, результатом є нотатка, а не зміна.</li>
<li>Коли другий бік обміну не входить до проєкту (партнер, інша команда, пристрій), код залишається, а нотатка вказує, хто має перейти першим.</li>
<li>Перегляньте змінений код так, як переглядали б будь-яку зміну перед випуском, починаючи з нотаток рецензії.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Що перевіряється</h2>

<p class="mt-4">Шістдесят чотири перевірки в десяти групах:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Алгоритми з відкритим ключем у коді:</strong> RSA, Діффі — Геллман, еліптичні криві; крива й розмір ключа; для чого кожне використання.</li>
<li><strong>Симетричні шифри, геші, випадковість:</strong> слабкі шифри та геші, режими, джерело випадковості для ключів.</li>
<li><strong>Постквантовий код, що вже є:</strong> дострандартні Kyber і Dilithium, набори параметрів, як побудовано гібриди.</li>
<li><strong>Протоколи й токени:</strong> версії та групи TLS, SSH, VPN, JWT, SAML, шифрування пошти та файлів.</li>
<li><strong>Налаштування, інфраструктура, залежності:</strong> вебсервери, бази даних, поштові сервери, хмарні ключі, контейнери, версії бібліотек.</li>
<li><strong>Ключі та сертифікати в репозиторії:</strong> файли ключів, команди ключів, ключі, записані в код, обгортання ключів.</li>
<li><strong>Експозиція та пріоритет:</strong> записано зараз — розшифровано пізніше, підроблено пізніше, дати вибраної політики.</li>
<li><strong>Що зламає зміна:</strong> розміри полів і буферів, токени в cookie, збережені дані, інші сторони, апаратне забезпечення.</li>
<li><strong>Здатність змінитися знову:</strong> назви алгоритмів в одному місці, маркер алгоритму, що зберігається разом із даними.</li>
<li><strong>Старі вразливості, які трапилися дорогою:</strong> короткі ключі, старий TLS, SHA-1, токени без підпису.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Готові перевірити свій код?</strong> Почніть безкоштовно на <a href="/uk/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, увімкніть <strong>Post-Quantum Security Migration</strong> і запустіть своє перше оцінювання.</p>
</section>
