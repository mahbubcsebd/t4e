---
title: 'Перенесите приложение Emergent в Think4Ever и получите отчет Production Hardening'
seoTitle: 'Из Emergent в Think4Ever: Production Hardening'
date: '2026-12-17'
description: 'Экспортируйте код приложения Emergent, импортируйте его в Think4Ever и получите отчет Production Hardening с оценкой, обоснованными замечаниями и исправлениями.'
author: 'Sunil'
category: 'Миграция'
readTime: '6 мин чтения'
hideThumbnail: true
---

<section>
<p class="mt-4">Экспортируйте код один раз, импортируйте один раз и поручите проверку девяти агентам-рецензентам. Вы получите оценку готовности, вердикт по каждой проверке и файлы, на которых основано каждое замечание.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="Сводка готовности к продакшену из примера отчета: 33 балла, оценка E, 14 не пройдено, 20 предупреждений, 2 пройдено и 3 неприменимо" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Перед началом</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Проект Emergent на платном тарифе. На бесплатном тарифе Emergent показывает файлы, но не передает их.</li>
<li>Учетная запись GitHub</li>
<li>Учетная запись Think4Ever. <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Зарегистрируйтесь на think4ever.com</a>. Бесплатный тариф Think Free не имеет платы за платформу и включает 500 кредитов и один проект с вашим собственным ключом ИИ.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Что переносится</h2>

<p class="mt-4">Только ваш код: веб-часть на React и сервер на Python. Для получения отчета не нужно настраивать базу MongoDB.</p>
<p class="mt-4">Записи, загруженные файлы, ключ ИИ и страница входа Emergent остаются в Emergent.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 1: заберите код из Emergent</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>В Emergent откройте проект.</li>
<li>Нажмите <strong>+</strong> слева внизу поля сообщения и выберите <strong>Save to GitHub</strong>.</li>
<li>Разрешите Emergent использовать вашу учетную запись GitHub, выберите или создайте репозиторий и нажмите <strong>Save</strong>. Запомните ветку, если ее попросят указать.</li>
<li>Откройте репозиторий на GitHub. Если он <strong>публичный</strong>, скопируйте адрес. Если <strong>приватный</strong>, выберите <strong>Code → Download ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Меню «плюс» в поле сообщения Emergent с выделенным пунктом Save to GitHub" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub находится в меню + поля сообщения.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 2: перенесите код в Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>В Think4Ever создайте новый проект. На первом экране найдите <strong>Production hardening</strong> и выберите <strong>Harden a project</strong>.</li>
<li>Выберите источник кода:
<ul class="list-disc pl-6 mt-2 space-y-2">
<li><strong>Public GitHub URL</strong> для публичного репозитория. Вставьте адрес и выберите ветку, в которую сохраняли.</li>
<li><strong>Upload a ZIP</strong> для приватного репозитория. Выберите ZIP из шага 1.</li>
</ul>
</li>
<li>Нажмите <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Первый экран Think4Ever с выделенной карточкой Production hardening" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Выберите Production hardening, а не Analyze existing code.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="Выбор кодовой базы для укрепления с выделенными Upload a ZIP и Public GitHub URL" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Выберите ZIP или публичный адрес GitHub.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="Загрузка проекта в виде ZIP: файл выбран, кнопка Import выделена" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">С ZIP: выберите файл, затем Import.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 3: дождитесь проверки</h2>

<p class="mt-4">Проверка начинается сама после импорта. Сначала Think4Ever составляет карту приложения: технологии (React, Python и MongoDB), бизнес-процессы, роли, права и объекты данных.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="Сообщение: концепция строится по вашей кодовой базе, сразу после этого начнется проверка Production Hardening" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Затем девять агентов-рецензентов проходят чек-лист, по одному на каждую область: безопасность, конфигурация и окружение, надежность и обработка ошибок, данные и база данных, наблюдаемость, производительность и масштабируемость, сборка, развертывание и эксплуатация, тестирование и качество, конфиденциальность и соответствие требованиям.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="Проверка на 44 процентах: завершенные области отмечены, результаты появляются в чек-листе" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Проверки появляются по мере завершения каждой области. Окно можно закрыть — проверка продолжится.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Значения из .env не попадают в проверку.</strong> Рецензенты видят только имена переменных. Репозиторий целиком никогда не отправляется модели.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 4: прочитайте отчет</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Начните со сводки вверху. В ней — балл и оценка, число проверок по статусам и самые срочные проблемы.</li>
<li>Используйте фильтры над чек-листом. Сначала откройте <strong>Failed</strong>, затем <strong>Warnings</strong>.</li>
<li>Откройте проверку, чтобы увидеть замечание, связанные файлы и строки и рекомендуемое исправление.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="Чек-лист отчета с фильтрами «не пройдено», «предупреждения», «пройдено» и «неприменимо», показаны проверки безопасности" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Чек-лист из примера отчета по другому приложению, фильтры вверху.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Что означает каждый статус</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed (пройдено)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Код показывает, что проверка выполнена.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning (предупреждение)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Выполнено частично, с указанием серьезности.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed (не пройдено)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Не выполнено, с указанием серьезности.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable (неприменимо)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Не относится к вашему приложению. Не учитывается в балле.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Что означает каждая оценка</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">Оценка</th><th class="py-3 px-4 font-semibold text-gray-900">Балл</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90 и выше</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75–89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60–74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40–59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">Ниже 40</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Как рассчитывается балл</h3>

<p class="mt-4">Пройденная проверка считается за единицу, предупреждение — за половину, непройденная — за ноль. Балл — это сумма в процентах от всех оцененных проверок.</p>

<p class="mt-4">В примере отчета 2 пройдено, 20 предупреждений и 14 не пройдено: (2 + 10) ÷ 36 = <strong>33</strong>. Серьезность не меняет балл. Используйте ее, чтобы решить, что исправлять первым.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">На что обратить особое внимание в приложении Emergent</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Доступ к базе данных:</strong> считайте срочными замечания о том, как код обращается со строкой подключения или паролем MongoDB.</li>
<li><strong>Вход:</strong> если приложение использует страницу входа Emergent, запланируйте собственную. Замечания по безопасности показывают, защищены ли страницы и данные.</li>
<li><strong>Загрузки и задачи по расписанию:</strong> замечания о надежности и данных здесь обычно означают, что нужно добавить хранилище файлов или перенести работу в другое место.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 5: исправьте замечания</h2>

<p class="mt-4">Исправьте одно замечание кнопкой <strong>Fix this check</strong> внутри открытой проверки. Или нажмите <strong>Fix findings</strong> внизу отчета, чтобы отправить все непройденные проверки, а также критичные и высокие предупреждения — до 12 за раз.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="Открытая проверка с замечанием, доказательством, рекомендацией и выделенной кнопкой Fix this check" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Открытая проверка: замечание, доказательство, рекомендация и Fix this check.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="Панель внизу отчета с числом готовых к исправлению замечаний и выделенной кнопкой Fix findings" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings отправляет самые важные сразу вместе.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Выберите, кто исправит</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Агенты Think4Ever (режим DEV)</th><th class="py-3 px-4 font-semibold text-gray-900">Ваш инструмент для кода через MCP</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Что делаете вы</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Прочитайте запланированные изменения и нажмите <strong>Confirm &amp; Apply</strong> или <strong>Reject</strong>.</td>
<td class="py-3 px-4 text-gray-800 align-top">Скопируйте запрос на исправление в Claude Code, Cursor, Codex или другой MCP-инструмент.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Где меняется код</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">В рабочей области Think4Ever</td>
<td class="py-3 px-4 text-gray-800 align-top">В вашей локальной копии</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Стоимость</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Кредиты Think4Ever</td>
<td class="py-3 px-4 text-gray-800 align-top">Ваша подписка, без кредитов</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Перед следующей проверкой</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Ничего не нужно</td>
<td class="py-3 px-4 text-gray-800 align-top">Импортируйте измененный код снова, иначе проверка оценит старый.</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="Как вы хотите исправить: Claude Code, Cursor, Codex или агенты Think4Ever в режиме DEV" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Выберите свой инструмент или агентов Think4Ever.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="Запланированные изменения по файлам с кнопками Reject и Confirm and Apply" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">План перечисляет каждый файл. Без вашего подтверждения ничего не меняется.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Исправления не появляются в Emergent сами.</strong> Агенты не делают коммит за вас. Чтобы сохранить их, сделайте коммит и push из окна <strong>Version Control</strong>. Если вы продолжаете разработку в Emergent, сначала получите там последнюю версию из GitHub, прежде чем снова использовать Save to GitHub, чтобы копии не конфликтовали.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 6: запустите снова и экспортируйте отчет</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Нажмите <strong>Run again</strong>. Новая проверка покажет, сработали ли исправления.</li>
<li>Сравните новый балл с прошлыми запусками в истории.</li>
<li>Повторяйте шаги 5 и 6, пока результат вас не устроит.</li>
<li>Нажмите <strong>PDF</strong>, чтобы экспортировать отчет и поделиться им.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="Верх отчета со стрелкой на Run again и выделенной кнопкой PDF" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again и PDF находятся в правом верхнем углу отчета.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Шаг 7: Опубликуйте приложение</h2>

<p class="mt-4">Ваше приложение ещё не в сети. Откройте <strong>Publish App</strong> (в Dev Mode он в меню <strong>Run</strong>; в Design Mode — в разделе <strong>MCP &amp; Tools</strong>), выберите адрес и нажмите <strong>Publish</strong>. Это занимает одну-две минуты, и приложение работает по HTTPS. Если приложение использует Supabase, подключите его в том же окне. Каждый сохранённый проект использует 90 кредитов в месяц; Think Free включает один проект бесплатно.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Полезно знать</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Проверка читает только код.</strong> Она не собирает, не запускает и не тестирует приложение и не видит настройки базы данных. Файлы больше 400 KB не читаются.</li>
<li><strong>Это не сертификация SOC 2.</strong> Это свидетельство того, что было проверено. SEC-03, SEC-09, PRIV-01 и PRIV-02 охватывают меры контроля, которые изучают при проверках SOC 2 и GDPR.</li>
<li><strong>Она не заменяет сканирование безопасности и тест на проникновение.</strong> Используйте их вместе с отчетом.</li>
<li><strong>Это можно автоматизировать.</strong> Вызовите <code>POST /v1/projects/{id}/hardening/run</code> с токеном, у которого есть право <code>agents:submit</code>. Для чтения результатов нужно <code>projects:read</code>.</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Вопросы</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Сколько длится проверка?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Зависит от кода. Пример отчета занял 3 минуты 45 секунд на 86 файлов.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Как часто ее запускать?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>После каждого раунда исправлений и перед каждым релизом.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Можно ли это сделать на бесплатном тарифе Emergent?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Нет. Для Save to GitHub нужен платный тариф Emergent.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Переносятся ли мои записи и загрузки?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Нет. Импортируется только код.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Связана ли Think4Ever с Emergent?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Нет.</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Читать дальше</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Документация Production Hardening</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">Как добавить соразработчиков и участников в проект</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Как создать приложение из намерения в Think4Ever</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Сравните Think4Ever с другими AI-конструкторами приложений</a></li>
</ul>

</section>
