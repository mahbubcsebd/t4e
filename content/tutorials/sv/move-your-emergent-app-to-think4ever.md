---
title: 'Flytta din Emergent-app till Think4Ever och få en Production Hardening-rapport'
seoTitle: 'Från Emergent till Think4Ever: Production Hardening'
date: '2026-12-17'
description: 'Exportera din Emergent-kod, importera den i Think4Ever och få en Production Hardening-rapport med poäng, belagda fynd och åtgärder.'
author: 'Sunil'
category: 'Migrering'
readTime: '6 min lästid'
hideThumbnail: true
---

<section>
<p class="mt-4">Exportera koden en gång, importera den en gång och låt nio granskningsagenter kontrollera den. Du får en beredskapspoäng, ett utslag för varje kontroll och filerna bakom varje fynd.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="Sammanfattning av produktionsberedskap från en exempelrapport: poäng 33, betyg E, med 14 underkända, 20 varningar, 2 godkända och 3 ej tillämpliga" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Innan du börjar</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ett Emergent-projekt med en betald plan. På gratisplanen visar Emergent filerna men lämnar inte ut dem.</li>
<li>Ett GitHub-konto</li>
<li>Ett Think4Ever-konto. <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Registrera dig på think4ever.com</a>. Gratisplanen, Think Free, har ingen plattformsavgift och innehåller 500 krediter och ett projekt, använt med din egen AI-nyckel.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vad som flyttas</h2>

<p class="mt-4">Bara din kod: React-webbdelen och Python-servern. Du behöver inte sätta upp en MongoDB-databas för att få rapporten.</p>
<p class="mt-4">Poster, uppladdade filer, Emergents AI-nyckel och Emergents inloggningssida stannar i Emergent.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 1: Få ut koden ur Emergent</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Öppna ditt projekt i Emergent.</li>
<li>Tryck på <strong>+</strong> längst ned till vänster i meddelanderutan och välj <strong>Save to GitHub</strong>.</li>
<li>Låt Emergent använda ditt GitHub-konto, välj eller skapa ett repository och tryck på <strong>Save</strong>. Notera branchen om du ombeds ange en.</li>
<li>Öppna repositoryt på GitHub. Är det <strong>offentligt</strong>, kopiera adressen. Är det <strong>privat</strong>, välj <strong>Code → Download ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Plusmenyn i Emergents meddelanderuta med Save to GitHub markerat" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub finns i +-menyn i meddelanderutan.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 2: Hämta in koden i Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Skapa ett nytt projekt i Think4Ever. Leta upp <strong>Production hardening</strong> på första skärmen och välj <strong>Harden a project</strong>.</li>
<li>Välj varifrån koden kommer:
<ul class="list-disc pl-6 mt-2 space-y-2">
<li><strong>Public GitHub URL</strong> för ett offentligt repository. Klistra in adressen och välj den branch du sparade till.</li>
<li><strong>Upload a ZIP</strong> för ett privat repository. Välj ZIP-filen från steg 1.</li>
</ul>
</li>
<li>Tryck på <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Think4Evers första skärm med kortet Production hardening markerat" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Välj Production hardening, inte Analyze existing code.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="Val av kodbasen som ska härdas, med Upload a ZIP och Public GitHub URL markerade" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Välj ZIP-filen eller den offentliga GitHub-adressen.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="Uppladdning av projektet som ZIP med en vald fil och knappen Import markerad" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Med ZIP: välj filen och sedan Import.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 3: Låt granskningen köra</h2>

<p class="mt-4">Granskningen startar av sig själv efter importen. Think4Ever kartlägger först din app: tekniken (React, Python och MongoDB), affärsflöden, roller, behörigheter och dataobjekt.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="Meddelande: konceptet byggs utifrån din kodbas, och Production Hardening-granskningen startar direkt efter" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Därefter går nio granskningsagenter igenom checklistan, en per område: säkerhet, konfiguration och miljö, tillförlitlighet och felhantering, data och databas, observerbarhet, prestanda och skalbarhet, bygge, driftsättning och drift, testning och kvalitet samt integritet och regelefterlevnad.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="Granskning pågår vid 44 procent, klara områden avbockade och resultat visas i checklistan" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Kontrollerna visas allt eftersom varje område blir klart. Du kan stänga fönstret och granskningen fortsätter.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Dina .env-värden hålls utanför granskningen.</strong> Granskarna ser bara variabelnamnen. Hela repositoryt skickas aldrig till modellen.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 4: Läs rapporten</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Börja med sammanfattningen överst. Den visar poäng och betyg, antalet kontroller per status och de mest brådskande problemen.</li>
<li>Använd filtren ovanför checklistan. Öppna först <strong>Failed</strong>, sedan <strong>Warnings</strong>.</li>
<li>Öppna en kontroll för att se fyndet, berörda filer och rader och den rekommenderade åtgärden.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="Rapportens checklista med filter för underkända, varningar, godkända och ej tillämpliga, med säkerhetskontrollerna" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Checklistan i en exempelrapport från en annan app, med filtren överst.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vad varje status betyder</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed (godkänd)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Koden visar att kontrollen är uppfylld.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning (varning)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Delvis uppfylld, med en allvarlighetsgrad.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed (underkänd)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Inte uppfylld, med en allvarlighetsgrad.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable (ej tillämplig)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Passar inte din app. Räknas inte i poängen.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vad varje betyg betyder</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">Betyg</th><th class="py-3 px-4 font-semibold text-gray-900">Poäng</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90 och högre</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75 till 89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60 till 74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40 till 59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">Under 40</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Så beräknas poängen</h3>

<p class="mt-4">En godkänd kontroll räknas som ett, en varning som ett halvt och en underkänd som noll. Poängen är summan i procent av alla bedömda kontroller.</p>

<p class="mt-4">Exempelrapporten har 2 godkända, 20 varningar och 14 underkända: (2 + 10) ÷ 36 = <strong>33</strong>. Allvarlighetsgraden ändrar inte poängen. Använd den för att avgöra vad som ska åtgärdas först.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Det här bör du granska noga i en Emergent-app</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Databasåtkomst:</strong> behandla fynd om hur koden hanterar MongoDB-anslutningssträngen eller lösenordet som brådskande.</li>
<li><strong>Inloggning:</strong> använder appen Emergents inloggningssida, planera en egen. Säkerhetsfynden visar om sidor och data är skyddade.</li>
<li><strong>Uppladdningar och schemalagda jobb:</strong> fynd om tillförlitlighet och data innebär här oftast att lägga till fillagring eller flytta arbetet någon annanstans.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 5: Åtgärda fynden</h2>

<p class="mt-4">Åtgärda ett fynd med <strong>Fix this check</strong> i den öppna kontrollen. Eller tryck på <strong>Fix findings</strong> längst ned i rapporten för att skicka alla underkända kontroller samt kritiska och höga varningar, upp till 12 åt gången.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="En öppen kontroll med fynd, belägg, rekommendation och knappen Fix this check markerad" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">En öppen kontroll: fynd, belägg, rekommendation och Fix this check.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="List längst ned i rapporten med antalet fynd redo att åtgärdas och knappen Fix findings markerad" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings skickar de viktigaste tillsammans.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Välj vem som åtgärdar</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Think4Ever-agenter (DEV-läge)</th><th class="py-3 px-4 font-semibold text-gray-900">Ditt eget kodverktyg via MCP</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Vad du gör</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Läs de planerade ändringarna och tryck på <strong>Confirm &amp; Apply</strong> eller <strong>Reject</strong>.</td>
<td class="py-3 px-4 text-gray-800 align-top">Kopiera åtgärdsbegäran till Claude Code, Cursor, Codex eller ett annat MCP-verktyg.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Var koden ändras</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">I din Think4Ever-arbetsyta</td>
<td class="py-3 px-4 text-gray-800 align-top">I din lokala kopia</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Kostnad</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Think4Ever-krediter</td>
<td class="py-3 px-4 text-gray-800 align-top">Din egen prenumeration, inga krediter</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Före nästa granskning</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Inget att göra</td>
<td class="py-3 px-4 text-gray-800 align-top">Importera den ändrade koden igen, annars bedömer granskningen den gamla koden.</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="Hur vill du åtgärda det: Claude Code, Cursor, Codex eller Think4Ever-agenter i DEV-läge" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Välj ditt eget verktyg eller Think4Ever-agenterna.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="Planerade ändringar fil för fil, med knapparna Reject och Confirm and Apply" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Planen visar varje fil. Inget ändras förrän du bekräftar.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Åtgärderna dyker inte upp i Emergent av sig själva.</strong> Agenterna gör inga commits åt dig. Spara dem genom att göra commit och push från fönstret <strong>Version Control</strong>. Bygger du även vidare i Emergent, hämta först den senaste versionen från GitHub där innan du använder Save to GitHub igen, så att kopiorna inte krockar.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 6: Kör igen och exportera rapporten</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Tryck på <strong>Run again</strong>. Den nya granskningen visar om åtgärderna fungerade.</li>
<li>Jämför den nya poängen med tidigare körningar i historiken.</li>
<li>Upprepa steg 5 och 6 tills du är nöjd med resultatet.</li>
<li>Tryck på <strong>PDF</strong> för att exportera rapporten och dela den.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="Rapportens överkant med en pil till Run again och PDF-knappen markerad" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again och PDF finns längst upp till höger i rapporten.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 7: Publicera appen</h2>

<p class="mt-4">Din app är inte online än. Öppna <strong>Publish App</strong> (i Dev Mode finns den i menyn <strong>Run</strong>; i Design Mode under <strong>MCP &amp; Tools</strong>), välj en adress och tryck på <strong>Publish</strong>. Det tar en till två minuter och appen körs med HTTPS. Använder din app Supabase, koppla det i samma fönster. Varje projekt du behåller använder 90 krediter i månaden; Think Free ingår ett projekt utan kostnad.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bra att veta</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Granskningen läser bara kod.</strong> Den bygger, kör eller testar inte din app och kan inte se dina databasinställningar. Filer över 400 KB läses inte.</li>
<li><strong>Det är ingen SOC 2-certifiering.</strong> Det är ett underlag som visar vad som kontrollerats. SEC-03, SEC-09, PRIV-01 och PRIV-02 täcker kontroller som SOC 2- och GDPR-granskningar går igenom.</li>
<li><strong>Den ersätter varken en säkerhetsskanning eller ett penetrationstest.</strong> Använd dem tillsammans med rapporten.</li>
<li><strong>Du kan automatisera det.</strong> Anropa <code>POST /v1/projects/{id}/hardening/run</code> med en token som har scopet <code>agents:submit</code>. För att läsa resultaten krävs <code>projects:read</code>.</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Frågor</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hur lång tid tar en granskning?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Det beror på din kod. Exempelrapporten tog 3 minuter och 45 sekunder för 86 filer.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hur ofta bör jag köra den?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Efter varje omgång åtgärder och före varje release.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Går det med Emergents gratisplan?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Save to GitHub kräver en betald Emergent-plan.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Flyttas mina poster och uppladdningar?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Bara koden importeras.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Är Think4Ever knutet till Emergent?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej.</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Läs vidare</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Dokumentation om Production Hardening</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">Så lägger du till medutvecklare och samarbetspartner i ditt projekt</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Så bygger du en applikation utifrån en avsikt i Think4Ever</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Jämför Think4Ever med andra AI-appbyggare</a></li>
</ul>

</section>
