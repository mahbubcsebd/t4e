---
unlisted: true
title: 'Guide: Flytta din Emergent-app och skapa härdningsrapport'
seoTitle: "Flytta Emergent-app till Think4Ever: Produktionshärdning"
date: '2026-12-09'
description: "Ta in en app byggd med Emergent i Think4Ever. Koppla din egen MongoDB-databas, publicera med HTTPS och kör Produktionshärdning innan riktiga användare kommer."
author: 'Sunil'
category: 'Migrering'
readTime: '11 min lästid'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Översikt</h2>

<p class="mt-4">Du kan nu ta in en app du byggt med Emergent till Think4Ever. Det är en webbapp med en egen serverdel och en MongoDB-databas. <strong>Du tar med koden, anger adressen till en egen databas och trycker på Publish.</strong> Ungefär en minut senare ligger appen online på en egen adress med sina sidor och sin server tillsammans, och därifrån ändrar du den här.</p>

<p class="mt-4">Den här guiden följer ett exempel, en uppgiftstavla för ett team.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Vad du behöver:</strong> koden till din app i ett GitHub-repository (Emergent sparar den där) samt en egen MongoDB-databas. En gratisdatabas hos MongoDB Atlas räcker.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vad Think4Ever sköter automatiskt</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Känner igen att appen är byggd i Emergent, med både webbdel och serverdel.</li>
<li>Tar reda på vilka paket serverdelen faktiskt använder och installerar dem.</li>
<li>Kör serverdelen på samma adress som sidorna, precis som den kördes i Emergent.</li>
<li>Väljer databasens namn och skapar hemligheten som appen signerar sin inloggning med.</li>
<li>Kontrollerar adressen till din databas innan något byggs.</li>
<li>Bygger appen, ger den en adress med HTTPS och lägger den online.</li>
<li>Frågar den publicerade appen om dess serverdel startade och om databasen svarar, och talar om det för dig.</li>
</ul>

<p class="mt-4">Skapa ett konto på Think4Ever på <a href="/sv/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> innan du börjar.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vad som flyttas och vad som stannar kvar</h2>

<p class="mt-4">Vissa delar av appen flyttas med koden. Andra stannar i Emergent och ersätts med något eget.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Del av din app</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Efter flytten</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Appens kod, webbdel och serverdel</td>
<td class="py-3 px-4 text-gray-800">I ditt Think4Ever-projekt. Du ändrar den här framöver.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Databasen</td>
<td class="py-3 px-4 text-gray-800">En egen MongoDB-databas. Appen skapar själv det den behöver där.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Poster och uppladdade filer som finns i Emergent</td>
<td class="py-3 px-4 text-gray-800">De stannar där: Emergent tillåter inte åtkomst till sin databas utifrån. Den nya databasen börjar tom.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergents AI-nyckel</td>
<td class="py-3 px-4 text-gray-800">Den fungerar bara inne i Emergent. Du anger en egen nyckel från den AI-tjänst din app använder; fönstret anger vilken.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Inloggning via Emergents egen sida</td>
<td class="py-3 px-4 text-gray-800">Den sidan tillhör Emergent och flyttas inte. Be agenten här att lägga till en egen inloggning.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 1: Ta ut koden från Emergent</h2>

<p class="mt-4">Emergent lämnar över hela projektet via GitHub. Du gör detta en gång.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Öppna ditt projekt i Emergent. Tryck på knappen <strong>+</strong> nere till vänster i meddelanderutan och välj <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="+ menyn i Emergent med Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Ge Emergent tillåtelse att använda ditt GitHub-konto, välj eller skapa ett repository och tryck på <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Kodarkivet finns nu på ditt GitHub-konto. Du behöver dess adress i steg 3. Om du föredrar en fil öppnar du kodarkivet på GitHub och väljer <strong>Code</strong> och sedan <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> ingår i Emergents betalda planer. På gratisplanen visar Emergent filerna men lämnar inte ut dem.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 2: Skaffa en databas</h2>

<p class="mt-4">Inne i Emergent hålls appens databas av Emergent. Här använder appen en MongoDB-databas som är din egen. Om du redan har en tar du dess anslutningssträng och går vidare till steg 3. Annars tar en gratisdatabas några minuter:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Skapa ett konto och ett kluster på <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a>, och välj <strong>Free</strong>. MongoDB Atlas skapar en databasanvändare åt dig och visar lösenordet en gång: spara det.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Öppna <strong>Network Access</strong>, tryck på <strong>Add IP Address</strong>, ange <code>0.0.0.0/0</code> och tryck på <strong>Confirm</strong>. Din app körs på en värd utan fasta IP-adresser, så databasen måste acceptera anslutningar från var som helst; användarnamnet och lösenordet är det som skyddar den.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Add IP Access List Entry i MongoDB Atlas med 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Öppna ditt kluster, tryck på <strong>Connect</strong>, välj <strong>Drivers</strong> och kopiera anslutningssträngen. Ersätt <code>&lt;db_password&gt;</code> med databasanvändarens lösenord.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Ansluta till klustret med anslutningssträngen under Drivers" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 3: Ta in koden i Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Klicka på <strong>Create New Project</strong> i Think4Ever. På den första skärmen väljer du <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Välj Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Välj var koden kommer från: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> för ett privat eller <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Välj var koden kommer från" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Klistra in adressen till kodarkivet, eller välj ZIP-filen, och tryck på <strong>Import</strong>. Importen tar några sekunder.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Ladda upp projektet som ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 4: Publicera</h2>

<p class="mt-4">När koden är inne öppnas fönstret <strong>Publish App</strong> automatiskt. Den första raden anger vad den hittade: en React-app med en Python-server, byggd i Emergent, med MongoDB. Under det visar fönstret vad som inte följer med. Det ber om en sak.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Fönstret Publish App innan anslutningssträngen har fyllts i" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Välj adress. Ett namn är redan ifyllt; ändra det om du vill. Raden under fältet visar direkt om adressen är ledig.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Klistra in anslutningssträngen från steg 2 i <strong>MongoDB connection string</strong>. Den går direkt till platsen där appen körs; Think4Ever sparar den inte.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Tryck på <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Fönstret Publish App med anslutningssträngen ifylld" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Anslutningssträngen kontrolleras innan något byggs. Om lösenordsplatshållaren fortfarande finns kvar, eller om det är den adress Emergent använde internt på sin egen maskin, säger fönstret ifrån direkt och ingenting publiceras.</p>

<p class="mt-4">Fönstret visar varje steg. Det tar ungefär en minut. Du kan stänga fönstret; publiceringen fortsätter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Publiceringsförlopp: förbereder, läser, skickar, bygger, online" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 5: Din app är online</h2>

<p class="mt-4">Fönstret visar adressen. Under den berättar Think4Ever vad den fann när den kontrollerade den publicerade appen: serverdelen svarar, och det gör även databasen.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="Appen är online och dess server samt databas svarar" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Om databasen inte svarar anges på samma ställe varför och vad du behöver ändra, oftast regeln i steg 2 under <strong>Network Access</strong> eller lösenordet i anslutningssträngen.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Uppgiftstavlan på sin nya adress" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Appen på sin nya adress.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 6: Ändra appen</h2>

<p class="mt-4">Tryck på knappen <strong>Dev Mode</strong>. Appens filer visas till höger, chatten med utvecklaragenten till vänster, och överst på sidan syns var appen ligger online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode med utvecklaragentens chatt och appens filer" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Be om en ändring med egna ord, precis som du gjorde i Emergent. Beskriv ändringen och säg att du vill ha den online i samma meddelande:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a priority to tasks: Low, Normal or High. Choose it when adding a task (Normal by default), save it with the task and show it next to the owner in the list. Then update the live app.</p>
</blockquote>

<p class="mt-4">Agenten visar först vad den tänker göra. <strong>Inget ändras förrän du trycker på Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Agentens plan med Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sedan ändrar den koden och uppdaterar live-appen. Den här ändringen berörde båda delarna av appen: serverdelen sparar nu prioriteten med varje uppgift, och webbdelen frågar efter och visar den. I det här exemplet tog det ungefär två minuter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="Agenten rapporterar ändringarna i serverdelen och webbdelen" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Uppgiftstavlan med det nya prioritetsfältet" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Appen på sin adress, med ändringen.</figcaption>
</figure>

<p class="mt-4">Om du ber om en ändring utan att be att den läggs online ändrar agenten bara koden. Lägg upp den online senare med <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 7: Testa appen</h2>

<p class="mt-4">Fråga i samma chatt:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: add a task with the title "Call the supplier", owner "Anna", any due date and priority High. Check that it appears in the list with its priority, then mark it done and check that it is counted under Done.</p>
</blockquote>

<p class="mt-4">Testaragenten öppnar din publicerade app i en egen webbläsare, klickar igenom den som en verklig besökare och rapporterar vad som fungerar och vad som inte gör det. Problem som den hittar sparas som ärenden som du kan lämna över till utvecklaragenten.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="Testaragenten klickar igenom live-appen och rapporterar resultatet" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Testaren arbetar mot den app som ligger online, så publicera en ändring innan du ber om att testa den.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 8: Starta, stoppa och uppdatera</h2>

<p class="mt-4">Allt finns i ett och samma fönster, <strong>Publish App</strong>. I Dev Mode hittar du det i menyn <strong>Run</strong>; i Design Mode ligger det under <strong>MCP &amp; Tools</strong>.</p>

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
<td class="py-3 px-4 text-gray-800">Klistra in anslutningssträngen igen och tryck på <strong>Publish</strong>. Adressen och databasens namn är sparade så dina poster finns kvar</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Gå tillbaka till ett tidigare tillstånd för filerna</td>
<td class="py-3 px-4 text-gray-800">Tryck på <strong>Versions</strong> och välj den version du vill ha</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Byta databas eller nyckel till en annan tjänst</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, och sedan <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> frågar först. Adressen slutar svara inom ungefär en halv minut. Ditt projekt, din kod och posterna i databasen rörs inte.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Bekräftelsen Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">För att starta appen igen klistrar du in anslutningssträngen och trycker på <strong>Publish</strong>. Think4Ever sparar inte anslutningssträngen och frågar därför efter den igen; adressen är sparad.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App efter att appen tagits offline" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 9: Vad som fungerar annorlunda här</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Appens serverdel arbetar medan den besvarar en begäran. Ett jobb som kördes på en egen timer eller en aktiv anslutning som den höll öppen körs inte här; fönstret talar om det före publicering om din app har ett sådant.</li>
<li>Filer som appen sparar på serverns disk är temporära här. Uppladdningar som måste finnas kvar kräver en lagringstjänst; agenten kan lägga till en.</li>
<li>En nyckel som serverdelen läser vid start visas i fönstret som ett eget fält. Fyll i den innan du publicerar: utan den kanske serverdelen inte startar, och fönstret anger då vilken nyckel som saknas.</li>
</ul>

<p class="mt-4">En serverdel med mycket tunga bibliotek (maskininlärning, en webbläsare) kan vara för stor för att köras här. Fönstret meddelar detta tillsammans med storleken.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 10: Härda appen för produktion</h2>

<p class="mt-4">Din app ligger online och du har testat den. Innan du delar adressen med riktiga användare bör du kontrollera om koden är redo för dem. Emergent gav dig snabbt en fungerande app; Produktionshärdning visar vad som krävs för att köra den säkert och tillförlitligt.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Vad Produktionshärdning gör</h3>

<p class="mt-4">Funktionen granskar din kod mot en checklista för produktionsberedskap inom nio pelare: Säkerhet; Konfiguration &amp; miljö; Tillförlitlighet &amp; felhantering; Data &amp; databas; Observerbarhet; Prestanda &amp; skalbarhet; Bygge, driftsättning &amp; drift; Testning &amp; kvalitet; samt Integritet &amp; regelefterlevnad. Du får tre saker tillbaka:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>en poäng och ett betyg för produktionsberedskap,</li>
<li>ett utlåtande för varje kontroll med beläggen den fann i din kod,</li>
<li>åtgärdsbegäranden som du kan lämna över till Think4Evers utvecklaragent eller din egen kodningsagent.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Rapporten för Produktionshärdning: beredskapspoäng, identifierad teknik och de första kontrollerna i säkerhetspelaren" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Läs mer om rapporten, dess pelare och kontroller i <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">dokumentationen för Produktionshärdning</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Starta en granskning</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>På Think4Evers startskärm väljer du <strong>Production Hardening</strong>.</li>
<li>Importera samma kod som du flyttade in tidigare: klistra in den publika GitHub-URL:en (du kan välja gren) eller ladda upp en ZIP. Om kodarkivet som Emergent skapade åt dig är privat laddar du ner det som ZIP från GitHub (<strong>Code → Download ZIP</strong>) och laddar upp den. Privata kodarkiv måste importeras som ZIP.</li>
<li>Think4Ever identifierar teknikstacken (för den här appen en React-webbdel med en Python-server och MongoDB) och analyserar koden för att kartlägga affärsflöden, roller och behörigheter samt dataobjekt. Granskningen startar när kartan är klar.</li>
<li>En granskningsagent per pelare går igenom sina kontroller, och du kan följa arbetet pelare för pelare. Du kan stänga fönstret; granskningen fortsätter i bakgrunden.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vad granskarna tittar på</h3>

<p class="mt-4">Varje granskare får konceptsammanfattningen, teknikprofilen, arbetsytans filträd samt nyckelfiler som beroendemanifest, Dockerfile, CI-konfiguration, README och startpunkter. Den kan be om fler filer, upp till tre omgångar om åtta. Värden i <code>.env</code>-filer ersätts med enbart variabelnamnen, filer över 400 KB läses aldrig, och hela kodarkivet skickas aldrig till modellen.</p>

<p class="mt-4">Granskningen arbetar enbart med kopian av koden i din Think4Ever-arbetsyta. Den ansluter aldrig till din dator eller till det ursprungliga kodarkivet. Körsammanfattningen och varje utlåtande med belägg och rekommendation sparas i ditt projekt.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Dina hemligheter stannar utanför granskningen.</strong> Din MongoDB-anslutningssträng sparas aldrig av Think4Ever, och eventuella nycklar i <code>.env</code>-filer reduceras till sina namn innan något skickas till modellen.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Läs rapporten</h3>

<p class="mt-4">Varje kontroll slutar i en av fyra statusar:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Status</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Vad det betyder</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Granskaren fann belägg för att kontrollen är uppfylld.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Delvis uppfylld. Har en allvarlighetsgrad som anger hur brådskande den bör åtgärdas.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Ej uppfylld. Har en allvarlighetsgrad (ett standardvärde för kontrollen som granskaren kan justera utifrån det konkreta fyndet).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Kontrollen gäller inte för den identifierade stacken och hoppas därför över innan någon granskare körs. En kontroll som slutar utan utlåtande registreras som ett fel och listas också här.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Varje resultat förklarar resonemanget och anger exakt vilka filer och radintervall det grundar sig på, så att du kan öppna koden och se problemet själv. Använd filtren ovanför checklistan för att visa enbart underkända, varningsmärkta, godkända eller ej tillämpliga kontroller. Börja med <strong>Failed</strong>.</p>

<p class="mt-4">Rapportens sidhuvud sammanfattar körningen: poäng och betyg, antal per status, en sammanfattning på klarspråk av de mest akuta problemen, när körningen startade och hur lång tid den tog, identifierad stack, antal skannade filer samt modell och antal modellanrop som användes.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Hur poängen räknas ut</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Poäng = 100 × (Godkända + 0,5 × Varningar) ÷ (Godkända + Varningar + Underkända)</p>
</blockquote>

<p class="mt-4">Resultatet avrundas till heltal. Ej tillämpliga kontroller och kontroller utan utlåtande utelämnas så att en liten app inte bestraffas för funktioner den saknar. Allvarlighetsgraden ändrar inte poängen; den avgör bara i vilken ordning du bör åtgärda saker. Till exempel ger 25 godkända, 6 varningar och 4 underkända 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Åtgärda fynden</h3>

<p class="mt-4">Du kan åtgärda allt på en gång eller ett fynd i taget:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> lämnar över alla underkända kontroller plus varningar av kritisk och hög allvarlighetsgrad, upp till 12 åt gången.</li>
<li><strong>Fix this check</strong>, bredvid valfritt resultat, lämnar över enbart det enskilda fyndet.</li>
</ul>

<p class="mt-4">Oavsett vilket väljer du sedan vem som genomför rättelsen.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Alternativ 1: Think4Evers utvecklaragent</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Agenten läser de filer som angetts som belägg.</li>
<li>Innan den ändrar något visar den en plan: varje fil den kommer att skapa, uppdatera eller radera, vad varje ändring gör och vilka kontroller ändringen åtgärdar.</li>
<li>Tryck på <strong>Confirm &amp; Apply</strong> för att fortsätta, eller <strong>Reject</strong> för att förkasta planen. Inget ändras förrän du bekräftar.</li>
</ol>

<p class="mt-4">Detta alternativ förbrukar plattformskrediter. Agenten skriver direkt till filerna i din Think4Ever-arbetsyta och kör projektets befintliga tester eller lintning efteråt, om sådana finns. Den öppnar inte en pull request och committar inte åt dig; committa och pusha från fönstret Version Control (GitHub, GitLab eller Bitbucket). Tryck sedan på <strong>Update the app</strong> i fönstret <strong>Publish App</strong> (eller be agenten lägga upp ändringen online) så att rättelserna når din live-adress.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Alternativ 2: Din egen kodningsagent (MCP)</h3>

<p class="mt-4">Kopiera åtgärdsbegäran till Claude Code, Cursor eller Codex. Den innehåller fynden, beläggen, de rekommenderade rättelserna samt de thinkMCP-anrop ditt verktyg kan använda för att hämta fullständiga resultat och bedömningsregler. Ditt verktyg redigerar din lokala kopia av koden på sin egen prenumeration, så inga Think4Ever-krediter förbrukas.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Viktigt:</strong> granskningen reviderar alltid kopian av koden i din Think4Ever-arbetsyta. Om du åtgärdar saker lokalt måste du återimportera koden eller skriva tillbaka den via fil-API:et innan du kör granskningen igen. Annars kommer nästa körning att betygsätta den gamla koden.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Verifiera och håll appen härdad</h3>

<p class="mt-4">Det finns inget separat verifieringssteg: nästa granskning är verifieringen. Tryck på <strong>Run again</strong> efter varje omgång rättelser och inför varje lansering. Det fångar regressioner såsom en hemlighet som smugit sig tillbaka in i koden eller en auktoriseringskontroll som tagits bort. Tidigare körningar sparas i granskningshistoriken så att du kan jämföra poäng över tid, och <strong>PDF</strong> exporterar valfri rapport för att dela med teamet eller en kund.</p>

<p class="mt-4">Produktionshärdning läser koden men bygger, kör eller testar inte appen. Två saker kompletterar den:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Testaragenten (se Testa appen) går igenom live-appen efter att rättelserna publicerats.</li>
<li>Ett penetrationstest inför en större lansering, eftersom ett penetrationstest angriper den körande applikationen, vilket en statisk granskning inte kan göra.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vad du särskilt bör kontrollera i en Emergent-app</h3>

<p class="mt-4">Vissa delar av den här flytten förtjänar extra uppmärksamhet när du läser rapporten:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Databasen.</strong> Din nätverksregel i MongoDB är öppen mot <code>0.0.0.0/0</code>, så databasens användarnamn och lösenord är det som skyddar den. Behandla varje fynd om hur anslutningssträngen eller inloggningsuppgifterna hanteras som brådskande.</li>
<li><strong>Inloggningen.</strong> Emergents inloggningssida flyttades inte med appen. Om du bad utvecklaragenten lägga till en egen kommer säkerhetsfynden att visa om rutter och data verkligen skyddas av den.</li>
<li><strong>Uppladdningar och bakgrundsarbete.</strong> Filer som sparas på serverns disk är temporära, och timerbaserade jobb körs inte (steg 9). Fynd inom Tillförlitlighet och Data i dessa områden innebär vanligtvis att lägga till en lagringstjänst eller flytta jobbet.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bra att veta</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Det ersätter inte din plattforms egen säkerhetsskanning. Fortsätt använda den; Produktionshärdning lägger till de övriga åtta pelarna och fungerar på kod från valfri källa.</li>
<li>Rapporten är inte en SOC 2-certifiering. Den är belägg för vad som kontrollerades och hittades. SOC 2 är ett intyg från en oberoende revisor. Kontrollerna SEC-03, SEC-09, PRIV-01 och PRIV-02 täcker kontroller som granskas vid SOC 2- och GDPR-revisioner.</li>
<li>Automatisera det. Starta en körning med <code>POST /v1/projects/{id}/hardening/run</code> med en åtkomsttoken som har scopet <code>agents:submit</code> (att läsa en granskning kräver <code>projects:read</code>). Token kan begränsas till specifika projekt. <code>get_hardening_checklist</code> med <code>include_instructions</code> returnerar checklistan och bedömningsreglerna via API:et eller MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tips och vanliga frågor</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kan jag flytta min Emergent-app med gratisplanen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergents <strong>Save to GitHub</strong> ingår i dess betalda planer. På gratisplanen visar Emergent filerna men lämnar inte ut dem, så du kan inte ta ut koden via GitHub.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Följer mina poster och uppladdade filer med?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Emergent tillåter inte åtkomst till sin databas utifrån, så posterna och de uppladdade filerna stannar kvar där. Den nya MongoDB-databasen börjar tom och appen skapar själv det den behöver i den.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Varför accepterar databasen anslutningar från 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Din app körs på en värd som saknar fasta IP-adresser, så databasen måste acceptera anslutningar från var som helst. Databasens användarnamn och lösenord är det som skyddar den.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Sparar Think4Ever min anslutningssträng?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Den går direkt till platsen där appen körs. Därför frågar Think4Ever efter den igen när du startar appen efter ett stopp.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Min inloggning kom från Emergent. Vad gör jag nu?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergents inloggningssida tillhör Emergent och flyttas inte. Be utvecklaragenten i Think4Ever att lägga till en egen inloggning.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Redo att flytta din app?</strong> Börja gratis på <a href="/sv/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, välj <strong>Analyze existing code</strong> och ta in ditt Emergent-projekt.</p>
</section>