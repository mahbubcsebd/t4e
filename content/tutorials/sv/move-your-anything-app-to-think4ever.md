---
title: 'Guide: Flytta din Anything-app till Think4Ever'
seoTitle: 'Anything stänger: Flytta din Anything-app till Think4Ever'
date: '2026-12-10'
description: 'Anything (tidigare Create) stänger ner. Exportera din Anything-app, koppla din egen Neon Postgres-databas, publicera med HTTPS och fortsätt utveckla här.'
author: 'Sunil'
category: 'Migrering'
readTime: '10 min lästid'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Översikt</h2>

<p class="mt-4">Du kan nu flytta en app du byggt med Anything (anything.com) till Think4Ever. Det är en webbapp med sidor, egna funktioner och en Postgres-databas. <strong>Du tar med exporten av din app, anger adressen till en egen databas och trycker på Publish.</strong> Ungefär en minut senare ligger appen online på en egen adress med sina sidor, funktioner och poster, och därifrån ändrar du den här.</p>
<p class="mt-4">Den här guiden följer ett exempel, webbplatsen för en lokal fond med projekt, donationer och volontärer.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Vad du behöver:</strong> exporten av din app från Anything (en ZIP-fil) samt en egen Postgres-databas hos Neon. En gratisdatabas räcker. Anything stänger av sin hosting den 4 januari 2027 och raderar det som inte har exporterats den 4 mars 2027.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vad Think4Ever sköter automatiskt</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Känner igen att appen är byggd i Anything, oavsett var exporten lade filerna.</li>
<li>Bygger appens sidor och funktioner och kör dem tillsammans på en adress, precis som de kördes i Anything.</li>
<li>Kontrollerar adressen till din databas innan något byggs.</li>
<li>Lägger in appens poster i din databas från Anythings databasexport.</li>
<li>Skapar tabellerna för inloggning när appen har konton, samt hemligheten som inloggningen signeras med.</li>
<li>Ger appen en adress med HTTPS och lägger den online.</li>
<li>Frågar den publicerade appen om den startade och om databasen svarar, och talar om det för dig.</li>
<li>Kör databasändringarna som agenten skriver senare, varje gång du uppdaterar appen.</li>
</ul>
<p class="mt-4">Skapa ett konto på Think4Ever på <a href="/sv/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> innan du börjar.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vad som flyttas och vad som stannar kvar</h2>

<p class="mt-4">Vissa delar av appen flyttas med koden. Andra stannar i Anything och ersätts med något eget.</p>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Appens kod, sidor och funktioner</td>
<td class="py-3 px-4 text-gray-800">I ditt Think4Ever-projekt. Du ändrar dem här framöver.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Databasen</td>
<td class="py-3 px-4 text-gray-800">En egen Postgres-databas hos Neon. Anything använde samma typ, så appen fungerar direkt med den.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Posterna</td>
<td class="py-3 px-4 text-gray-800">De följer med: filen <code>production.sql</code> i exporten läggs in i din databas vid första publiceringen.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Dina användares konton</td>
<td class="py-3 px-4 text-gray-800">De är också poster och följer med. Användare loggar in med den e-postadress och det lösenord de hade.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Anythings inbyggda tjänster (dess AI och andra integrationer)</td>
<td class="py-3 px-4 text-gray-800">De besvaras av Anythings egna servrar och slutar fungera när Anything stänger ner dem. Fönstret anger vilka din app använder; agenten här kan ersätta dem med en egen tjänst.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Filer uppladdade av dina användare</td>
<td class="py-3 px-4 text-gray-800">Tidigare uppladdade filer stannar där deras länkar pekar. Nya uppladdningar behöver egen lagring; agenten kan lägga till en.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Betalningar</td>
<td class="py-3 px-4 text-gray-800">Ange den hemliga nyckeln till ditt eget Stripe-konto i inställningarna. Koppla bort Stripe-kontot hos Anything först efter att appen är live här.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mobilappen</td>
<td class="py-3 px-4 text-gray-800">Publish App lägger webbappen online. Mobilappen byggs inte av den.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 1: Ta ut din app från Anything</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Logga in på <strong>anything.com/migrate</strong>, välj <strong>Export</strong> och tryck på <strong>Continue to export</strong>.</li>
<li>Välj ditt projekt och tryck på <strong>Export selected</strong>. Anything mejlar dig en länk till en ZIP-fil med appens kod, databas, tillgångar och hemligheter.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Om du bara har appens kod</strong> (<strong>Code → Download Project</strong>) tar du med posterna separat: öppna databasvisaren i Anything och tryck på <strong>Export database</strong>. ZIP-filen du får innehåller två filer; <code>production.sql</code> är den som innehåller posterna från din live-app. Steg 4 visar var du lägger till den.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 2: Skaffa en databas</h2>

<p class="mt-4">Inne i Anything hålls appens databas av Anything. Här använder appen en Postgres-databas som är din egen. Om du redan har en hos Neon tar du dess anslutningssträng och går vidare till steg 3. Annars tar en gratisdatabas två minuter:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Skapa ett konto och ett projekt på <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a>. Valfri region fungerar; den som ligger närmast dina användare är bäst.</li>
<li>På projektsidan trycker du på <strong>Connect</strong>, trycker på <strong>Show password</strong> och kopierar anslutningssträngen. Den ser ut ungefär så här: <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Använd en ny, tom databas.</strong> Posterna från exporten läggs in i en databas som ännu inte har några tabeller från appen.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 3: Importera exporten</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Klicka på <strong>Create New Project</strong> i Think4Ever. På den första skärmen väljer du <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Think4Evers startskärm med Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Välj <strong>Upload a ZIP</strong>. Om du har koden i ett GitHub-repository väljer du i stället <strong>Public GitHub URL</strong> eller <strong>Connect a repository</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Välj Upload a ZIP, Public GitHub URL eller Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Välj exportens ZIP-fil och tryck på <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Ladda upp projektet som ZIP med exportfilen vald" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 4: Publicera</h2>

<p class="mt-4">När exporten är inne öppnas fönstret <strong>Publish App</strong> automatiskt. Den första raden säger vad den hittade: en React-app med egna funktioner, byggd i Anything, med en PostgreSQL-databas. Under det visar fönstret vad som följer med och vad som inte gör det. Det ber om en sak.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="Fönstret Publish App innan anslutningssträngen har fyllts i" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Välj adress. Ett namn är redan ifyllt; ändra det om du vill. Raden under fältet visar direkt om adressen är ledig.</li>
<li>Klistra in anslutningssträngen från steg 2 i <strong>Database connection string</strong>. Den går direkt till platsen där appen körs; Think4Ever sparar den inte.</li>
<li>Tryck på <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="Fönstret Publish App med adress och anslutningssträng ifyllda" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Anslutningssträngen testas innan något byggs. Om lösenordet är fel, en platshållare finns kvar eller databasen inte ligger hos Neon säger fönstret ifrån direkt och ingenting publiceras.</p>
<p class="mt-4">Fönstret visar varje steg. Det tar ungefär en minut. Du kan stänga fönstret; publiceringen fortsätter i bakgrunden.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="Fönstret Publish App som visar varje steg i publiceringen" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Om din ZIP bara innehåller koden</h3>

<p class="mt-4">Fönstret meddelar då att posterna inte följde med projektet. Tryck på <strong>Add the database export (.sql)</strong> och välj filen <code>production.sql</code> från steg 1. Den läses in i din databas när du publicerar.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="Fönstret Publish App frågar efter databasexporten när ZIP-filen bara innehåller koden" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 5: Din app är online</h2>

<p class="mt-4">Fönstret visar adressen. Under den berättar Think4Ever vad den fann när den kontrollerade den publicerade appen: appen svarar, och det gör även dess databas. Nästa rad visar hur många tabeller och poster som hämtades in.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="Appen är online och dess databas svarar" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Om databasen inte svarar visas på samma ställe varför och vad du behöver ändra.</p>
<p class="mt-4">Appen på sin nya adress, med sina poster:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="Den publicerade webbplatsen för den lokala fonden på sin nya adress med sina poster" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 6: Ändra appen</h2>

<p class="mt-4">Tryck på knappen <strong>Dev Mode</strong>. Appens filer visas till höger, chatten med utvecklaragenten till vänster, och överst på sidan syns var appen ligger online.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode med utvecklaragentens chatt och appens filer" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Be om en ändring med egna ord, precis som du gjorde i Anything. Beskriv ändringen och säg att du vill ha den online i samma meddelande:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a location to projects: a new text column "location" in the database with the default value "Riverside district". Return it from the functions that read projects, and show it on each project card of the home page, under the title, as "Location: ...". Then update the live app.</p>
</blockquote>

<p class="mt-4">Agenten visar först vad den tänker göra. <strong>Inget ändras förrän du trycker på Confirm &amp; Apply.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="Listan över planerade ändringar med Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sedan ändrar den koden och uppdaterar live-appen. Den här ändringen krävde en ny kolumn i databasen: agenten skrev den som en liten SQL-fil i projektet, och Think4Ever körde den filen i din databas innan den nya versionen gick live. Du behöver varken skriva eller klistra in något för det. I det här exemplet tog det drygt två minuter.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="Utvecklaragenten rapporterar att ändringen är klar och live" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Appen på sin adress, med ändringen:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="Live-appen som visar platsen på varje projektkort" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Om du ber om en ändring utan att be att den läggs online ändrar agenten bara koden. Lägg upp den online senare med <strong>Update the app</strong>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 7: Testa appen</h2>

<p class="mt-4">Fråga i samma chatt:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: open the home page and check that each of the three project cards shows "Location: Riverside district". Then open the page /admin and check that the dashboard shows the total raised and the recent donations.</p>
</blockquote>

<p class="mt-4">Testaragenten öppnar din publicerade app i en egen webbläsare, klickar igenom den som en verklig besökare och rapporterar vad som fungerar och vad som inte gör det. Problem som den hittar sparas som ärenden som du kan lämna över till utvecklaragenten.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="Testaragenten klickar igenom live-appen och rapporterar resultatet" class="w-full h-auto" />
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
<td class="py-3 px-4 text-gray-800">Klistra in anslutningssträngen igen och tryck på <strong>Publish</strong>. Adressen är sparad och dina poster ligger kvar i din databas</td>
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
<img src="/images/tutorials/anything/anything-15.jpg" alt="Dialogrutan Take the app offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">För att starta appen igen klistrar du in anslutningssträngen och trycker på <strong>Publish</strong>. Think4Ever sparar inte anslutningssträngen och frågar därför efter den igen; adressen är sparad.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="Fönstret Publish App med knappen Versions, redo att publicera igen" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Produktionshärdning</h2>

<p class="mt-4">Läs om hur det fungerar i <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">dokumentationen för Produktionshärdning</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vanliga frågor</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>När stänger Anything ner?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (tidigare Create) stänger av sin hosting den 4 januari 2027 och raderar det som inte har exporterats den 4 mars 2027. Exportera din app före dess.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Vad behöver jag för att flytta min Anything-app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Exporten av din app från Anything (en ZIP-fil), en egen Postgres-databas hos Neon (en gratisdatabas räcker) och ett Think4Ever-konto.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Följer mina poster med appen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ja. Think4Ever lägger in appens poster i din egen databas från Anythings databasexport. När appen har konton skapar den även tabellerna för inloggning.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hur lång tid tar det att publicera en Anything-app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ungefär en minut efter att du tryckt på Publish. Think4Ever kontrollerar adressen till din databas först, bygger sidorna och funktionerna, ger appen en adress med HTTPS och frågar den publicerade appen om den startade och om databasen svarar.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Jämför Think4Ever med andra AI-appbyggare</a></p>
</section>