---
title: 'Guide: Flytta din Rocket.new-app till Think4Ever'
seoTitle: 'Rocket.new stänger: Flytta din app till Think4Ever'
date: '2026-12-03'
description: 'Rocket.new stänger den 31 december 2026. Exportera din Rocket.new-kod, publicera på Think4Ever med HTTPS, behåll Supabase-data och fortsätt utveckla här.'
author: 'Sunil'
category: 'Migrering'
readTime: '10 min lästid'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Översikt</h2>

<p class="mt-4">Rocket.new stänger den 31 december 2026. Rocket har bett sina användare att ladda ner sin kod och sina data före det datumet och säljer inte längre nya planer (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Räkna inte med att din app fortfarande är online på Rocket efter den 31 december. Om du har byggt en app i Rocket behöver den ett nytt hem före dess.</p>

<p class="mt-4">Think4Ever tar koden du redan har och lägger den online igen, vanligtvis på en till två minuter. Ingenting genereras om från grunden: <strong>du tar med din kod, trycker på Publish, så körs din app på sin nya adress med HTTPS</strong>. Om appen sparar data i Supabase stannar den kvar i ditt eget Supabase-projekt och fortsätter att arbeta med samma data.</p>

<p class="mt-4">När appen väl är online fortsätter du bygga den genom att be om ändringar med vanliga ord. Utvecklaragenten ändrar koden och uppdaterar live-appen, testaragenten kontrollerar den på samma sätt som en besökare skulle göra, och Think4Ever kan förvandla din kod till en <strong>levande blueprint</strong>: en karta över varje vy, affärsflöde, regel och dataobjekt i appen.</p>

<p class="mt-4">Den här guiden täcker tre vägar. Välj den som passar din app:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Väg 1: Din Rocket-app har ingen databas.</strong> En webbplats, en butik eller en landningssida. Du tar med koden och trycker på Publish. Inget konto behöver kopplas och inget behöver fyllas i.</li>
<li><strong>Väg 2: Din Rocket-app använder en Supabase-databas.</strong> Du tar med koden, kopplar ditt Supabase-konto med ett klick och trycker på Publish. Din data flyttas inte.</li>
<li><strong>Väg 3: Du har ingen kod att ta med, eller vill börja om från början.</strong> Beskriv appen med egna ord. Think4Ever designar den, bygger den på Next.js och Supabase och lägger den online.</li>
</ul>

<p class="mt-4">Alla tre vägar leder till samma plats: en app som ligger online och som du kan ändra, testa, stoppa och starta från ett och samma fönster. Den delen beskrivs en gång, efter de tre vägarna.</p>

<p class="mt-4"><strong>Vänta inte till sista veckan.</strong> Exportera din kod från Rocket nu, även om du flyttar den senare. Think4Ever har ingen koppling till Rocket; vi skrev den här guiden för att hjälpa Rocket-byggare att hålla sina appar vid liv.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Innan du börjar: ta ut koden från Rocket</h2>

<p class="mt-4">Think4Ever importerar koden för din app i en av två former:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>En ZIP-fil</strong> nedladdad från ditt Rocket-projekt.</li>
<li><strong>Ett GitHub-repository</strong>, om du slog på GitHub-synk i Rocket. Både publika och privata kodarkiv fungerar.</li>
</ul>

<p class="mt-4">Använd något av dem före den 31 december. Om du kan, använd GitHub-synk: en ZIP från Rocket kan sakna delar av databaskonfigurationen, och filen du laddar upp måste vara en .zip. Om något saknas talar Think4Ever om vad det är och föreslår en lösning när det går att rätta. I Rocket kräver nedladdning av kod och GitHub-synk betald plan. Om du låg på Rockets gratisplan och inte kan exportera följer du <strong>väg 3</strong> och beskriver din app i stället.</p>

<p class="mt-4">Om din app använder Supabase exporterar du ingenting från databasen. Databasen, dina användare och dina filer finns redan i ditt eget Supabase-projekt, och appen kopplar upp mot det igen från Think4Ever.</p>

<p class="mt-4">Skapa sedan ett konto på Think4Ever på <a href="/sv/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Gratisplanen, Think Free, har ingen plattformsavgift och innehåller 500 krediter. Varje projekt du behåller använder 90 krediter i månaden. Think Free ingår ett projekt utan kostnad.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Väg 1: En Rocket-app utan databas</h2>

<p class="mt-4">För en app som inte lagrar någon data på en server: en webbplats, en butik eller en landningssida. Det här exemplet flyttar en webbsida för ett konditori. Från import till online tar det bara några minuter, och inget konto behöver kopplas.</p>

<p class="mt-4"><strong>Vad Think4Ever sköter automatiskt:</strong> känner igen exporten från Rocket, föreslår en adress och kontrollerar att den är ledig, bygger appen, ger den en adress med HTTPS och lägger den online.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Steg 1: Ta in koden</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Välj Analyze existing code.</strong> Tryck på <strong>Create New Project</strong>. På den första skärmen väljer du <strong>Analyze existing code</strong>.</li>
<li><strong>Välj var koden kommer från:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> eller <strong>Connect a repository</strong> för ett privat kodarkiv.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Välj var koden kommer från" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Klistra in adressen till kodarkivet, eller välj ZIP-filen, och tryck på Import.</strong> Importen tar några sekunder.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Importera kodarkivet eller ZIP-filen" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Steg 2: Publicera</h3>

<p class="mt-4">När koden är inne öppnas fönstret <strong>Publish App</strong> automatiskt. Det vet redan vad det hittade: en Next.js-app från Rocket. Ett namn för adressen är redan ifyllt; ändra det om du vill. Raden under fältet visar direkt om adressen är ledig.</p>

<p class="mt-4"><strong>Other settings</strong> är till för nycklar till tjänster som din app kan använda, till exempel analysverktyg. Lämna ett fält tomt om appen inte använder tjänsten. Tryck på <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Fönstret Publish App med ett namn för adressen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Fönstret visar varje steg. Det tar en till två minuter. Du kan stänga fönstret; publiceringen fortsätter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Publiceringsförlopp steg för steg" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Steg 3: Din app är online</h3>

<p class="mt-4">Fönstret visar adressen. <strong>Open</strong> öppnar appen och <strong>Copy</strong> kopierar adressen.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="Appen är online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="Konditoriet på sin nya adress" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Konditoriet, flyttat från Rocket, på sin nya adress.</figcaption>
</figure>

<p class="mt-4">Din app är flyttad. För att ändra den, testa den eller stoppa och starta den går du till <strong>Efter flytten</strong> nedan. Om appen behöver spara data senare, till exempel ett kontaktformulär, ber du utvecklaragenten om det: den kommer då att erbjuda Supabase och därefter fungerar appen som i väg 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Väg 2: En Rocket-app med en Supabase-databas</h2>

<p class="mt-4">För en app byggd i Rocket som lagrar sin data i Supabase. Den fortsätter fungera med samma data från en ny adress. Det här exemplet flyttar en uppgiftshanterare.</p>

<p class="mt-4"><strong>Din data flyttas inte.</strong> Din databas, dina användare och dina filer stannar kvar i ditt eget Supabase-projekt. Ingenting i projektet ändras av flytten.</p>

<p class="mt-4"><strong>Vad Think4Ever sköter automatiskt:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Känner igen exporten från Rocket och vad appen behöver.</li>
<li>Fyller i adressen och nyckeln till ditt Supabase-projekt. Du behöver varken kopiera något eller köra någon SQL.</li>
<li>Lämnar de tabeller och den data som redan finns där orörda.</li>
<li>Bygger appen, ger den en adress med HTTPS och lägger den online.</li>
<li>Lägger senare till nya tabeller eller kolumner i ditt Supabase-projekt under uppdateringen när en ändring kräver det.</li>
</ul>

<p class="mt-4"><strong>Vad du behöver:</strong> koden till din app (ZIP-filen från Rocket eller dess GitHub-repository) samt det Supabase-konto som appen redan använder. Du loggar in på Supabase en gång.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Steg 1: Ta in koden</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tryck på <strong>Create New Project</strong>. På den första skärmen väljer du <strong>Analyze existing code</strong>.</li>
<li>Välj var koden kommer från: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> eller <strong>Connect a repository</strong> för ett privat kodarkiv.</li>
<li>Välj filen och tryck på <strong>Import</strong>. Importen tar några sekunder.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Importera appens kod" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Steg 2: Koppla Supabase och publicera</h3>

<p class="mt-4">När koden är inne öppnas fönstret <strong>Publish App</strong> automatiskt. Den första raden anger vad den hittade: en Next.js-app från Rocket med Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Välj adress.</strong> Ett namn är redan ifyllt; ändra det om du vill. Raden under fältet visar direkt om adressen är ledig.</li>
<li><strong>Tryck på Connect Supabase.</strong> Ett Supabase-fönster öppnas. Logga in om du blir ombedd, välj din organisation och tryck på <strong>Authorize</strong>. Fönstret stängs av sig självt.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Koppla Supabase från fönstret Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Välj den organisation som innehåller projektet för din app. Supabase ger åtkomst till en organisation åt gången. Om du valde en annan talar fönstret om det och erbjuder <strong>Connect again</strong>.</p>

<p class="mt-4">Fönstret visar nu ditt Supabase-projekt. Dess adress och nyckel fylls i åt dig, och appens tabeller hittas på plats. Om organisationen har flera Supabase-projekt väljer du det projekt som den här appen använder.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Supabase-projekt kopplat, tabeller hittade" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> är till för nycklar till andra tjänster som appen kan använda. Lämna ett fält tomt om appen inte använder det.</li>
<li><strong>Tryck på Publish.</strong> Fönstret visar varje steg. Det tar en till två minuter. Du kan stänga fönstret; publiceringen fortsätter.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Publicerar appen med Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Steg 3: Din app är online</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="Uppgiftshanteraren är online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Uppgiftshanteraren på sin nya adress" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Uppgiftshanteraren på sin nya adress, med den data den hade tidigare.</figcaption>
</figure>

<p class="mt-4">Du kopplar Supabase en gång. Nästa app du tar in frågar bara vilket Supabase-projekt den använder.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Väg 3: Börja om utifrån en beskrivning</h2>

<p class="mt-4">För Rocket-byggare som inte har någon kod att exportera, eller som hellre bygger om sin app rent från grunden. Du beskriver appen; Think4Ever designar den, skriver den på Next.js och Supabase, sätter upp dess databas och lägger den online. Det här exemplet är en anmälningssida för en företagsworkshop.</p>

<p class="mt-4"><strong>Vad du behöver:</strong> ett Supabase-konto med ett projekt i. Ett gratisprojekt räcker. Du loggar in på det en gång; det finns inget att kopiera därifrån och ingen SQL att köra.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Steg 1: Beskriv appen</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tryck på <strong>Create New Project</strong>. På den första skärmen väljer du <strong>Design from intent</strong>.</li>
<li>Skriv vad appen ska göra, med egna ord. Om du bygger om din Rocket-app beskriver du vad den gör: dess sidor, vad besökare kan göra och vad den sparar.</li>
<li>Under <strong>Where the app will run</strong> väljer du <strong>Next.js + Supabase</strong> och trycker på <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Beskriv appen och välj var den ska köras" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Beskrivningen som användes i det här exemplet:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>A sign-up app for a company workshop day. A visitor opens the page, sees the event (its name, date and place) and signs up with a form: name, email, which session they join (morning, afternoon or both) and a short note. Under the form everybody sees the list of sign-ups, newest first. A second page, Summary, shows how many people join each session and the total number of sign-ups. Nobody signs in.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Steg 2: Svara på några frågor</h3>

<p class="mt-4">Assistenten läser beskrivningen och frågar om det som lämnats öppet. Välj ett svar, lägg till ditt eget eller kryssa i <strong>Let AI decide</strong>. Tryck på <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Frågor från assistenten" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sedan visas kraven den kommer att bygga utifrån. Avmarkera det du inte vill ha och tryck på <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Steg 3: Blueprinten och vydesignen</h3>

<p class="mt-4">Think4Ever bygger appens blueprint: dess vyer, affärsflöden, data, roller och regler. Du kan se när den byggs; i det här exemplet tog det under tre minuter. Varje vy är ett kort med sina texter, fält och knappar.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="Appens blueprint" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Öppna fliken <strong>UI Designs</strong> och tryck på <strong>Build UI screens</strong>.</li>
<li>Välj ett tema och tryck på <strong>Create Design</strong>. Vyerna dyker upp i fliken när de blir färdiga.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Vydesigner under fliken UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> öppnar dem som en sammanhängande app som du kan klicka dig igenom på dator, surfplatta eller telefon.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Steg 4: Bygg appen</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tryck på knappen <strong>Dev Mode</strong>.</li>
<li>I fönstret <strong>What's next?</strong> trycker du på <strong>Develop the app</strong> och väljer <strong>Think4Ever Agents</strong>. Du kan också lämna över designen till Claude Code, Cursor eller Codex via Think MCP-servern.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Välj hur appen ska byggas" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Tryck på <strong>Draft plan</strong>. Gå igenom planen och tryck på <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Agenterna skriver hela appen utifrån blueprinten och designerna, steg för steg. I det här exemplet tog det åtta minuter.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Steg 5: Publicera</h3>

<p class="mt-4">När appen är byggd öppnas fönstret <strong>Publish App</strong> automatiskt. Det behöver två saker från dig: adressen till din app och ditt Supabase-projekt. Tryck på <strong>Connect Supabase</strong>, logga in, välj din organisation och tryck på <strong>Authorize</strong>, precis som i väg 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Fönstret Publish App med Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tryck på <strong>Publish</strong>. Think4Ever skapar appens tabeller i ditt Supabase-projekt, bygger appen och lägger den online. Det tar en till två minuter.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="Anmälningsappen för workshopen på sin adress" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Anmälningsappen för workshopen på sin adress. Det besökare skickar in via formuläret sparas i ditt Supabase-projekt.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Efter flytten: ändra, testa och kör din app</h2>

<p class="mt-4">Härifrån fungerar varje app på samma sätt, oavsett vilken väg som tog in den.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ändra appen</h3>

<p class="mt-4">Tryck på knappen <strong>Dev Mode</strong>. Appens filer visas till höger, chatten med utvecklaragenten till vänster, och överst på sidan syns var appen ligger online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode med utvecklaragentens chatt" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Be om en ändring med egna ord. Beskriv ändringen och säg att du vill ha den online i samma meddelande:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add an optional due date to tasks: a date field labelled "Due date" in the form for a new task, saved with the task, and shown next to the task in the list. Then update the live app.</p>
</blockquote>

<p class="mt-4">Agenten visar först vad den tänker göra. <strong>Inget ändras förrän du trycker på Confirm &amp; Apply.</strong> Sedan ändrar den koden och uppdaterar live-appen. En mindre ändring brukar vara online på cirka två minuter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="Utvecklaragenten visar ändringen innan den tillämpas" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">När en ändring kräver en ny kolumn i databasen lägger Think4Ever till den i ditt Supabase-projekt under uppdateringen. Du kör ingenting för hand. De tabeller och den data din app redan hade rörs aldrig vid en uppdatering, och en ändring som skulle ta bort data visas för dig först och körs bara om du säger ja.</p>

<p class="mt-4">Om du ber om en ändring utan att be att den läggs online ändrar agenten bara koden. Lägg upp den online senare med <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Testa appen</h3>

<p class="mt-4">Fråga i samma chatt:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: add a task with a due date, check that it shows in the list with its due date, and check in the database that it was saved.</p>
</blockquote>

<p class="mt-4">Testaragenten öppnar din publicerade app i en egen webbläsare, använder den som en människa skulle göra, tittar in i databasen och rapporterar vad som fungerar och vad som inte gör det. Problem som den hittar sparas som ärenden som du kan lämna över till utvecklaragenten.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Rapport från testaragenten" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Testaren arbetar mot den app som ligger online, så publicera en ändring innan du ber om att testa den. Den öppnar bara din app, och den kan läsa databasen men inte ändra den.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Starta, stoppa och uppdatera</h3>

<p class="mt-4">Allt finns i ett och samma fönster, <strong>Publish App</strong>. I Dev Mode hittar du det i menyn <strong>Run</strong>; i Design Mode ligger det under <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App i menyn Run" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Du vill</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Gör så här</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Starta appen (lägga den online)</td>
<td class="py-3 px-4 text-gray-800">Tryck på <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lägga ut en kodändring online</td>
<td class="py-3 px-4 text-gray-800">Tryck på <strong>Update the app</strong>, eller be agenten: "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Stoppa appen</td>
<td class="py-3 px-4 text-gray-800">Tryck på <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Starta den igen efter ett stopp</td>
<td class="py-3 px-4 text-gray-800">Tryck på <strong>Publish</strong>. Adressen är densamma och Supabase är fortfarande kopplat; inget behöver anges på nytt</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Stoppa en publicering som pågår</td>
<td class="py-3 px-4 text-gray-800">Tryck på <strong>Stop</strong> i förloppsvyn</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Se om appen är online</td>
<td class="py-3 px-4 text-gray-800">Titta överst i Dev Mode, eller fråga agenten: "is my app online?"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Se varför en uppdatering inte blev klar</td>
<td class="py-3 px-4 text-gray-800">Fönstret visar orsaken. <strong>Show the build log</strong> öppnar hela loggen</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Använda en egen domän</td>
<td class="py-3 px-4 text-gray-800">Skriv in den under <strong>Your own domain</strong> och tryck på <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ändra en nyckel till en annan tjänst</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, och sedan <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> frågar först. Adressen slutar svara inom ungefär en halv minut. Ditt projekt, din kod och din data i Supabase rörs inte. För att starta appen igen trycker du på <strong>Publish</strong>; adressen och Supabase-projektet är sparade.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Bekräftelse för Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Förstå din app</h3>

<p class="mt-4">Think4Ever kan läsa koden du tog in och bygga appens <strong>levande blueprint</strong> utifrån den: dess vyer, affärsflöden, data, roller och regler. Öppna projektet och tryck på <strong>Analyze my codebase</strong>. Från blueprinten kan du också få designen av varje vy: öppna <strong>UI Designs</strong> och tryck på <strong>Build UI screens</strong>. Se <a href="/sv/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Guide: Omvandla befintlig kod till en levande blueprint</a> för en fullständig genomgång.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tips och vanliga frågor</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Exportera nu.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket har bett sina användare att ladda ner sin kod och sina data före den 31 december. Ta ut koden nu, även om du flyttar den senare.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Säg "update the live app".</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Skriv ändringen och begäran om att publicera den i ett och samma meddelande så gör agenten båda delarna.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Publicera innan du testar.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Testaragenten arbetar alltid mot den app som ligger online.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Har Think4Ever någon koppling till Rocket?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Rocket meddelade att plattformen stänger den 31 december 2026, och vi skrev den här guiden för att hjälpa deras användare att flytta sina appar.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Flyttas min data?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Om appen använder Supabase stannar din databas, dina användare och dina filer kvar i ditt eget Supabase-projekt. Think4Ever kopplar appen till det och lämnar befintliga tabeller och data orörda.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kan jag importera ett privat kodarkiv?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Välj <strong>Connect a repository</strong>, eller ladda upp den ZIP-fil som du laddade ner från Rocket.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Vilken adress får min app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ett valfritt namn på thinkapp.ai med HTTPS, till exempel <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Du kan också koppla din egen domän under <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Vad gör jag om min Rocket-app inte hade någon databas och jag vill lägga till en senare?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Be utvecklaragenten om det du behöver, till exempel ett kontaktformulär som sparar meddelandena. Den erbjuder då Supabase, och därefter fungerar appen som i väg 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Jag hade Rockets gratisplan och kan inte exportera min kod. Kan jag ändå flytta?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Följ väg 3: beskriv vad din app gör så designar och bygger Think4Ever upp den på nytt med Next.js och Supabase.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Vad kostar det?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Det finns ingen plattformsavgift. Think Free kostar $0 och inkluderar 500 krediter, ett projekt och att du tar med din egen AI-nyckel. Om du flyttar fler än en app börjar Think New-kreditpaket på $25 för 500 krediter, med upp till 10 projekt, och du betalar bara för det du använder. Varje projekt du behåller använder 90 krediter i månaden.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kan jag fortsätta bygga med Claude Code eller Cursor?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Koppla dem till ditt projekt via Think MCP-servern. Externa verktyg körs på din egen prenumeration och förbrukar inga Think4Ever-krediter.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Redo att flytta din app?</strong> Börja gratis på <a href="/sv/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, välj <strong>Analyze existing code</strong> och ta över din Rocket-app före den 31 december.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vanliga frågor</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>När stänger Rocket.new, och vad kan jag fortfarande göra?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new stänger den 31 december 2026. Rocket har bett sina användare att ladda ner sin kod och sina data före det datumet och säljer inte längre nya planer. Fram till den 31 december kan du fortfarande exportera din kod, men räkna inte med att din app är online på Rocket efter det.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hur får jag ut min kod ur Rocket.new?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ladda ner en ZIP från ditt Rocket-projekt eller använd GitHub-synk och importera det publika eller privata kodarkivet. GitHub-synk är det säkrare valet, eftersom en ZIP från Rocket kan sakna delar av databaskonfigurationen. I Rocket kräver nedladdning av kod och GitHub-synk betald plan; på gratisplanen beskriver du appen i stället (väg 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Förlorar jag min Supabase-data när jag flyttar?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Databasen, dina användare och dina filer finns redan i ditt eget Supabase-projekt. Appen kopplar upp mot det igen från Think4Ever så att din data inte flyttas och fortsätter fungera med samma data.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hur lång tid tar flytten, och byggs appen om?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Vanligtvis en till två minuter. Ingenting genereras om från grunden: du tar med din kod, trycker på Publish, så körs din app på sin nya adress med HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Jämför Think4Ever med andra AI-appbyggare</a></p>
</section>