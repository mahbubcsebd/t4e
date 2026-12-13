---
title: 'АНБ рекомендует немедленно переходить на постквантовую криптографию для защиты систем национальной безопасности'
seoTitle: 'Миграция на постквантовую защиту: рекомендация АНБ'
date: '2026-12-07'
description: 'Найдите в коде криптографию, которую взламывает квантовый компьютер, узнайте, что и к какому сроку нужно изменить, и получите изменённый код рядом с оригиналом.'
author: 'Sunil'
category: 'Безопасность'
readTime: '8 мин чтения'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Источник: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Пресс-релиз АНБ: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>ФОРТ-МИД, штат Мэриленд. АНБ рекомендует владельцам, операторам и поставщикам систем национальной безопасности (NSS) немедленно ускорить переход на постквантовую криптографию (PQC). Задержка модернизации подвергает риску конфиденциальную информацию, увеличивает затраты и нарушает работу критически важных систем.</p>
<p class="mt-4">Компании Frontier SI взаимодействовали с правительством США, чтобы ответственно раскрыть недавние открытия, влияющие на безопасность некоторых используемых сегодня криптографических систем. Эта угроза вместе с уже существующими опасениями по поводу квантовых вычислений представляет серьёзную опасность для криптографических систем, защищающих конфиденциальную информацию. NSS, критическая инфраструктура и почти все остальные области современных технологий зависят от криптографии для защищённой связи и доверенных систем. Противники уже собирают зашифрованную информацию, чтобы расшифровать её, когда появятся соответствующие возможности.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">Приведённый выше текст — цитата из пресс-релиза АНБ (в переводе). Think4Ever не связана с АНБ и не одобрена им.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Миграция на постквантовую безопасность в Think4Ever</h2>

<p class="mt-4">Найдите в коде криптографию, которую взламывает квантовый компьютер, узнайте, что и к какому сроку нужно изменить, и получите изменённый код рядом с оригиналом, с причиной каждого изменения.</p>

<p class="mt-4">RSA, Диффи — Хеллман и все алгоритмы на эллиптических кривых может взломать большой квантовый компьютер при любом размере ключа. Трафик и файлы, записанные сегодня, можно будет расшифровать позже, а подписи — подделать позже. Стандарты, которые их заменяют, уже опубликованы (ML-KEM для обмена ключами, ML-DSA и SLH-DSA для подписей), а NIST назначил сроки: классические алгоритмы объявляются устаревшими после 2030 года и запрещаются после 2035 года.</p>

<p class="mt-4">Миграция читает кодовую базу и её настройки и отвечает на четыре вопроса:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Где используется криптография — с указанием файла и строки?</li>
<li>Какую её часть взламывает квантовый компьютер, а что уязвимо уже сегодня?</li>
<li>Чем заменить каждое использование в вашем языке и библиотеке?</li>
<li>Как выглядит код после изменения?</li>
</ul>

<p class="mt-4">Она работает в три этапа. Сканирование перечисляет все упоминания; один и тот же код всегда даёт один и тот же список. Затем агенты-проверяющие читают код вокруг находок и записывают то, чего список показать не может: что защищает каждый ключ, кто находится на другой стороне, что перестанет подходить. Наконец, по вашему запросу агенты-конвертеры изменяют код. <strong>Ваше рабочее пространство не затрагивается, пока вы не скажете.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 1. Включите функцию</h2>

<p class="mt-4">Миграция — дополнительная возможность, и она выключена, пока вы её не включите. Откройте список проектов, перейдите в <strong>API Keys &amp; Usage</strong> и найдите карточку <strong>Additional capabilities</strong>. Включите <strong>Post-Quantum Security Migration</strong>. Настройка сохраняется сразу и относится к вашему аккаунту.</p>

<p class="mt-4">С этого момента миграция появляется в двух местах: как путь при создании проекта и внутри каждого проекта в разделе <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Карточка Additional capabilities с включённой Post-Quantum Security Migration" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 2. Начните с нового проекта</h2>

<p class="mt-4">Создайте проект. Стартовый экран спрашивает, что вы хотите сделать; выберите <strong>Migration assessment</strong>. На карточке названы миграции, которые вы включили.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Стартовый экран нового проекта с путём Migration assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Затем укажите, откуда берётся код: репозиторий GitHub, ZIP-файл или ваша собственная система контроля версий. Для GitHub вставьте адрес и ветку и нажмите кнопку.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Шаг выбора источника кода с адресом GitHub и веткой" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">От вас больше ничего не требуется. Код импортируется, проект читает его и строит свой план, после чего оценка миграции запускается сама с выбором по умолчанию. Окно открывается, когда сканирование завершено, и заполняется по мере работы проверяющих.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Оценка миграции, запустившаяся сама после импорта" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 3. Или начните в уже существующем проекте</h2>

<p class="mt-4">В проекте, в котором уже есть код, откройте <strong>MCP &amp; Tools</strong> и выберите <strong>Migration Assessment</strong> в группе <strong>Quality</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment в группе Quality раздела MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Перед первым запуском окно задаёт два вопроса. <strong>Policy</strong> — это набор правил, по которому проверяется код. Органы власти не согласуют свои требования друг с другом, поэтому выбираете вы:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (по умолчанию): ML-KEM-768 и ML-DSA-65, гибридный обмен ключами; AES-128 и SHA-256 остаются допустимыми.</li>
<li><strong>CNSA 2.0</strong> для систем национальной безопасности США: только ML-KEM-1024 и ML-DSA-87, AES-256, SHA-384.</li>
<li><strong>Европейский профиль</strong>: постквантовый алгоритм всегда используется вместе с классическим.</li>
</ul>

<p class="mt-4">Второй вопрос — <strong>как долго данные должны оставаться секретными</strong>; это нельзя определить по коду. Если данные останутся чувствительными и через десять лет, главный риск — трафик, записанный сегодня, и первым делом нужно заняться обменом ключами. Если вы не знаете, оставьте значение по умолчанию.</p>

<p class="mt-4">Нажмите <strong>Start the assessment</strong>. Это занимает несколько минут и ничего не меняет в вашем коде.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Окно перед первым запуском с двумя вариантами выбора и кнопкой запуска" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 4. Прочитайте результат</h2>

<p class="mt-4">Слева — вердикт. Число — готовность от 0 до 100, а буква — класс; рядом указаны оценка трудозатрат и варианты, с которыми выполнялся запуск. Цветные плитки сортируют всё найденное по тому, насколько тяжело это менять, от лёгкого к тяжёлому:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> стандартные постквантовые или гибридные алгоритмы и среды выполнения, где они уже есть.</li>
<li><strong>Not affected:</strong> симметричные шифры и хеши. Они перечислены, чтобы инвентаризация была полной, и не учитываются в готовности.</li>
<li><strong>Tests &amp; docs:</strong> тесты, примеры и документация. Отделены от кода продукта.</li>
<li><strong>Waits:</strong> публичные веб-сертификаты, протоколы без готового стандарта, оборудование, чужой код. Найдены и перечислены, но не изменяются.</li>
<li><strong>Settings:</strong> фиксированный список кривых, ограничение версии TLS. Одна строка меняется или исчезает.</li>
<li><strong>Upgrade:</strong> в более новом выпуске среды выполнения или библиотеки уже есть постквантовая поддержка.</li>
<li><strong>Replace:</strong> подписи и согласование ключей, для которых есть стандартная замена.</li>
<li><strong>Weak today:</strong> старые версии протоколов, сломанные хеши, короткие ключи, ключи, хранящиеся вместе с кодом. Их нужно исправлять первыми, что бы ни происходило с квантовыми компьютерами.</li>
<li><strong>Redesign:</strong> шифрование с открытым ключом и обёртывание ключей. Готовой замены нет; меняется сама конструкция.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Завершённая оценка: вердикт слева и модули справа" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 5. Три представления одних и тех же находок</h2>

<p class="mt-4"><strong>Quantum status</strong> показывает, какую часть найденного взламывает квантовый компьютер, какая часть уязвима уже сегодня и какая часть уже безопасна.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Карточка Quantum status" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> сортирует те же находки по назначению: соединения, хранимые данные, подписи, токены, ключи и сертификаты, библиотеки.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="Карточка What it protects" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> размещает их в календаре выбранной политики. Обмен ключами и шифрование идут первыми, потому что записанное сегодня можно расшифровать позже; затем подписи; то, для чего ещё нет стандарта, — в конце. Нажмите на любую строку в этих карточках, и список справа покажет только соответствующие находки.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: находки на фоне сроков выбранной политики" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 6. Библиотеки, план и размеры</h2>

<p class="mt-4"><strong>Libraries and tools</strong> называет каждую найденную криптографическую библиотеку, среду выполнения и сервер и сообщает, что даёт им постквантовую поддержку: часто это номер версии.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Библиотеки и инструменты, у каждого — во что он превращается" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> выстраивает работу по порядку: убрать то, что уязвимо уже сегодня, обновить и освободить настройки, заменить обмен ключами и подписи, перепроектировать шифрование с открытым ключом, подтянуть тесты и документацию. Последний шаг — сертификаты, оборудование и поставщики — решается вне кода.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="Карточки What it protects и What comes when" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Постквантовые ключи и подписи намного больше тех, что они заменяют. Таблица <strong>How much larger keys and signatures become</strong> даёт числа, чтобы по ним можно было проверить столбцы баз данных, токены и буферы.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="Карточка What comes when со сроками политики" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 7. Модули и находки</h2>

<p class="mt-4">Справа перечислены модули кодовой базы, самые сложные — первыми. Откройте любой, чтобы прочитать заметки проверяющего: что модуль делает с криптографией, найденные в коде риски с указанием файла и строки и порядок работ.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="Открытый модуль: риски с файлом и строкой и что делать" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Вкладка <strong>What was found</strong> — это полная инвентаризация. Для каждой записи показано, что это, во что она превращается, как часто встречается и где. Ищите по названию, фильтруйте по группе или модулю либо попадайте сюда из одного из трёх представлений.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, отфильтрованные по одной строке календаря" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 8. Измените код</h2>

<p class="mt-4">Под вердиктом находится кнопка <strong>Convert the code</strong>. Сначала преобразование определяет то, от чего зависит больше одного файла, например новый формат ключа и какой файл его определяет. Затем по одному агенту на файл вносят изменения, а последний проход проверяет, что изменённые файлы по-прежнему согласуются друг с другом.</p>

<p class="mt-4">Вкладка <strong>Converted code</strong> показывает результат. Вверху — решения, принятые для всего проекта. Слева — файлы; справа — оригинал и изменённая версия рядом.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: решения для всего проекта, файлы и сравнение" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Оригинальный и преобразованный код рядом" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Над сравнением перечислено каждое изменение с причиной, а заметки проверки сообщают, что оставлено человеку и почему.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Каждое изменение с причиной и заметки проверки" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ваше рабочее пространство пока не изменилось. Скачайте любую версию в виде ZIP или нажмите <strong>Use the converted code</strong>, чтобы поместить изменённые файлы в рабочее пространство. <strong>Put the original back</strong> отменяет это действие.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 9. Заберите результат с собой</h2>

<p class="mt-4">Кнопка <strong>PDF</strong> в заголовке выдаёт всю оценку в виде отчёта. Под планом <strong>Take the inventory with you</strong> предлагает два файла: криптографический перечень компонентов (bill of materials) в формате CycloneDX с указанием файла и строки для каждой записи и ту же инвентаризацию в виде таблицы.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Таблица библиотек и инструментов, строки токенов и сред выполнения" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Чтобы проверить код по другой политике, выберите её в разделе <strong>Assess again with other choices</strong> и нажмите <strong>Run again</strong>. Прежние оценки остаются в списке внизу.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Таблица библиотек и инструментов, первые строки" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Что охватывается и что остаётся вам</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Читаются исходный код и настройки в проекте. Закрытые сторонние продукты, аппаратные модули и живой сетевой трафик остаются невидимыми.</li>
<li>Публичные веб-сертификаты пока остаются классическими: ни один публичный удостоверяющий центр не выпускает постквантовые сертификаты для веб-серверов. Сертификаты вашего собственного центра перейти могут.</li>
<li>Для SAML, WebAuthn, DNSSEC и Kerberos нет готового постквантового стандарта. Они найдены и перечислены, но не изменяются.</li>
<li>Если в языке или библиотеке нет выпущенной постквантовой поддержки, результатом будет заметка, а не изменение.</li>
<li>Если другая сторона обмена не входит в проект (партнёр, другая команда, устройство), код остаётся, а заметка сообщает, кто должен перейти первым.</li>
<li>Проверяйте изменённый код так же, как любое изменение перед запуском в работу, начиная с заметок проверки.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Что проверяется</h2>

<p class="mt-4">Шестьдесят четыре проверки в десяти группах:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Алгоритмы с открытым ключом в коде:</strong> RSA, Диффи — Хеллман, эллиптические кривые; кривая и размер ключа; для чего используется каждый вариант.</li>
<li><strong>Симметричные шифры, хеши, случайность:</strong> слабые шифры и хеши, режимы, источник случайности для ключей.</li>
<li><strong>Уже имеющийся постквантовый код:</strong> дострандартные Kyber и Dilithium, наборы параметров, устройство гибридов.</li>
<li><strong>Протоколы и токены:</strong> версии и группы TLS, SSH, VPN, JWT, SAML, шифрование почты и файлов.</li>
<li><strong>Настройки, инфраструктура, зависимости:</strong> веб-серверы, базы данных, почтовые серверы, облачные ключи, контейнеры, версии библиотек.</li>
<li><strong>Ключи и сертификаты в репозитории:</strong> файлы ключей, команды для ключей, ключи, записанные в коде, обёртывание ключей.</li>
<li><strong>Уязвимость и приоритет:</strong> записано сейчас — расшифровано позже, подделано позже, сроки выбранной политики.</li>
<li><strong>Что сломает изменение:</strong> размеры полей и буферов, токены в cookie, хранимые данные, другие стороны, оборудование.</li>
<li><strong>Возможность снова изменить:</strong> названия алгоритмов в одном месте, маркер алгоритма, хранящийся вместе с данными.</li>
<li><strong>Старые слабости, встретившиеся по пути:</strong> короткие ключи, старый TLS, SHA-1, токены без подписи.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Готовы проверить свой код?</strong> Начните бесплатно на <a href="/ru/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, включите <strong>Post-Quantum Security Migration</strong> и запустите первую оценку.</p>
</section>
