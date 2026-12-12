---
unlisted: true
title: 'Guide: Flytta din Lovable-app och skapa härdningsrapport'
seoTitle: "Flytta Lovable-app till Think4Ever: Produktionshärdning"
date: '2026-12-04'
description: 'Ta in din Lovable-app till Think4Ever. Publicera den med HTTPS, med eller utan databas, serverfunktioner och AI, och fortsätt utveckla den här.'
author: 'Sunil'
category: 'Migrering'
readTime: '13 min lästid'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Översikt</h2>

<p class="mt-4">Du kan nu flytta ett projekt du byggt med Lovable till Think4Ever, så driftar Think4Ever det. <strong>Du tar med koden och trycker på Publish. Think4Ever konfigurerar allt och kör din app hos oss</strong> på en egen adress med HTTPS. Därefter fortsätter du arbeta vidare i den inne i Think4Ever: be om ändringar med egna ord precis som i Lovable, så ändrar agenterna koden och uppdaterar live-appen.</p>

<p class="mt-4">Det finns två sätt att flytta en Lovable-app. Vilket som gäller för dig beror på vad appen gör:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Väg A</span>
<p class="mt-3 text-lg font-bold text-gray-900">En app utan databas</p>
<p class="mt-2 text-sm text-gray-600">Den lagrar ingen data på en server: en kalkylator, ett verktyg, en webbplats eller en landningssida.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Du behöver:</strong> bara koden. Inget konto behöver kopplas och inget behöver fyllas i.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online på:</strong> ungefär en minut.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Väg B</span>
<p class="mt-3 text-lg font-bold text-gray-900">En app med databas, serverfunktioner eller AI</p>
<p class="mt-2 text-sm text-gray-600">Den lagrar data, loggar in användare, kör serverfunktioner eller använder Lovables AI.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Du behöver:</strong> koden samt ett eget Supabase-projekt, kopplat med ett klick.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online på:</strong> ungefär en minut. Tabeller och funktioner skapas åt dig.</p>
</div>
</div>

<p class="mt-6">Båda vägarna börjar på samma sätt: du tar ut koden ur Lovable och tar in den i Think4Ever. Den delen beskrivs en gång. Följ sedan den väg som passar din app. Båda slutar på samma ställe: en app som ligger online och som du kan ändra, testa, stoppa och starta från ett och samma fönster.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vad Think4Ever sköter automatiskt</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Känner igen att appen är byggd i Lovable, vilken typ av Lovable-projekt det är och vad den behöver.</li>
<li>Installerar och bygger den på samma sätt som Lovable gjorde.</li>
<li>Föreslår en adress och kontrollerar att den är ledig.</li>
<li><strong>Endast väg B:</strong> fyller i adressen och nyckeln till ditt Supabase-projekt, skapar appens tabeller där och lägger dess serverfunktioner på plats. Den hittar vilka nycklar funktionerna läser och frågar dig bara efter dem.</li>
<li><strong>Endast väg B:</strong> ser till att de förfrågningar som dina funktioner skickar till Lovables AI besvaras av Claude.</li>
<li>Bygger appen, ger den en adress med HTTPS och lägger den online.</li>
</ul>

<p class="mt-4">Skapa ett konto på Think4Ever på <a href="/sv/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> innan du börjar. Gratisplanen, Think Free, har ingen plattformsavgift och innehåller 500 krediter.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 1: Ta ut koden ur Lovable</h2>

<p class="mt-4">Lovable lämnar över hela projektet via Git. Du gör det här en gång, för båda vägarna.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Öppna ditt projekt i Lovable. Öppna menyn med projektets namn och välj <strong>Settings</strong>.</li>
<li>Öppna <strong>Developer</strong>, sedan <strong>Git</strong>, och välj <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Inställningar i Lovable: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Tryck på <strong>Add connection</strong> och låt Lovable använda ditt GitHub-konto. Lovable skapar ett kodarkiv med koden till ditt projekt.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Lägg till koppling till GitHub i Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kodarkivet finns nu på ditt GitHub-konto. Du behöver dess adress i nästa steg. Om du föredrar en fil öppnar du kodarkivet på GitHub och väljer <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 2: Ta in koden i Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tryck på <strong>Create New Project</strong> i Think4Ever. På den första skärmen väljer du <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Välj Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Välj var koden kommer från: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> för ett privat kodarkiv eller <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Välj var koden kommer från" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Klistra in adressen till kodarkivet, eller välj ZIP-filen, och tryck på <strong>Import</strong>. Importen tar några sekunder.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Ladda upp projektet som ZIP och importera det" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">När koden är inne öppnas fönstret <strong>Publish App</strong> automatiskt. Vad det frågar efter härnäst beror på din app: fortsätt med <strong>väg A</strong> om din app inte sparar någon data, eller med <strong>väg B</strong> om den har databas, serverfunktioner eller AI.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Väg A: En Lovable-app utan databas</h2>

<p class="mt-4">Det här exemplet flyttar en näringskalkylator.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publicera</h3>

<p class="mt-4">Första raden i fönstret <strong>Publish App</strong> säger vad den hittade: en React-app byggd med Lovable. Ett namn för adressen är redan ifyllt; ändra det om du vill. Raden under fältet visar direkt om adressen är ledig. Tryck på <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Fönstret Publish App med ett namn för adressen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Fönstret visar varje steg. Det tar ungefär en minut. Du kan stänga fönstret; publiceringen fortsätter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Publiceringsförlopp steg för steg" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Din app är online</h3>

<p class="mt-4">Fönstret visar adressen. <strong>Open</strong> öppnar appen, <strong>Copy</strong> kopierar adressen.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="Appen är online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="Näringskalkylatorn på sin nya adress" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Näringskalkylatorn, flyttad från Lovable, på sin nya adress.</figcaption>
</figure>

<p class="mt-4">Din app är flyttad. För att ändra den, testa den eller stoppa och starta den går du till <strong>Efter flytten</strong> nedan.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Väg B: En Lovable-app med databas, serverfunktioner och AI</h2>

<p class="mt-4">Det här exemplet flyttar en webbplats som listar evenemang för utvecklare. Den har fyra tabeller, fyra serverfunktioner, inloggning och tre av funktionerna använder Lovables AI.</p>

<p class="mt-4"><strong>Vad du behöver:</strong> ett Supabase-konto med ett nytt, tomt projekt i. Ett gratisprojekt räcker. Du loggar in på det en gång. Det finns inget att kopiera därifrån och ingen SQL att köra.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vad som flyttas och vad som stannar kvar</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Appens kod</td>
<td class="py-3 px-4 text-gray-800">I ditt Think4Ever-projekt. Du ändrar den här framöver.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tabeller, regler och inloggning</td>
<td class="py-3 px-4 text-gray-800">Skapas i ditt eget Supabase-projekt, likadana som de var tidigare.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Serverfunktioner</td>
<td class="py-3 px-4 text-gray-800">Körs i ditt eget Supabase-projekt.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovables AI</td>
<td class="py-3 px-4 text-gray-800">Den svarar bara inne i Lovable. Samma förfrågningar besvaras av Claude med din egen Anthropic-nyckel.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Rader och användarkonton i Lovables databas</td>
<td class="py-3 px-4 text-gray-800">De stannar där; den nya databasen börjar tom. Användare registrerar sig på nytt i den flyttade appen.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Koppla ditt Supabase-projekt</h3>

<p class="mt-4">Första raden i fönstret <strong>Publish App</strong> anger vad den hittade: en React-app byggd i Lovable med Supabase. Fönstret listar även appens serverfunktioner och vilka nycklar de läser.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Välj adress.</strong> Ett namn är redan ifyllt; ändra det om du vill. Raden under fältet visar direkt om adressen är ledig.</li>
<li><strong>Tryck på Connect Supabase.</strong> Ett Supabase-fönster öppnas. Logga in om du blir ombedd, välj din organisation och tryck på <strong>Authorize</strong>. Fönstret stängs av sig självt.</li>
<li><strong>Välj Supabase-projekt för den här appen:</strong> det nya, tomma projektet. Fönstret listar organisationens projekt.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Välj appens Supabase-projekt" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Välj den organisation som rymmer ditt projekt. Supabase ger åtkomst till en organisation åt gången. Om du valde en annan trycker du på <strong>Connect again</strong> och väljer den organisationen där. Du kopplar Supabase en gång: din nästa app frågar bara vilket Supabase-projekt den använder.</p>

<p class="mt-4">Fönstret visar nu ditt Supabase-projekt. Dess adress och nyckel fylls i åt dig. Tabellerna och serverfunktionerna sätts upp när du publicerar.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Supabase-projekt kopplat, serverfunktioner listade" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Fyll i nycklarna för dina funktioner</h3>

<p class="mt-4">Serverfunktioner läser ofta nycklar till andra tjänster. Think4Ever hittar namnen på de nycklar dina funktioner läser, så du ombeds bara fylla i dem. Tryck på <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Nycklar för dina funktioner" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>En nyckel du fyller i går direkt till ditt Supabase-projekt.</strong> Think4Ever sparar den inte.</li>
<li><strong>Din Anthropic-nyckel</strong> efterfrågas när en funktion använder Lovables AI. Lovables AI svarar bara inne i Lovable; med din nyckel besvaras samma förfrågningar av Claude. Dina funktioner skrivs inte om.</li>
<li><strong>Övriga nycklar</strong> är dem din app redan hade i Lovable. I det här exemplet är det nyckeln till en tjänst som läser webbsidor. Fyll i de nycklar som appen använder; en funktion vars nyckel saknas fungerar inte förrän du fyller i den.</li>
</ul>

<p class="mt-4">Du kan publicera först och fylla i nycklarna senare: fönstret sparar listan och anger vilka nycklar som ännu inte är ifyllda.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publicera</h3>

<p class="mt-4">Tryck på <strong>Publish</strong>. Think4Ever skapar tabellerna i ditt Supabase-projekt, lägger funktionerna på plats, bygger appen och lägger den online. I det här exemplet tog det under en minut. Du kan stänga fönstret; publiceringen fortsätter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Publicering: tabeller och funktioner i ditt Supabase-projekt" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Din app är online</h3>

<p class="mt-4">Fönstret visar adressen, Supabase-projektet och att alla funktioner är på plats.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="Appen är online med sitt Supabase-projekt och sina funktioner" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Loggar användare in i din app? Berätta för Supabase om den nya adressen.</strong> Fönstret visar vad du ska ange under <strong>Left for you to do</strong>: öppna <strong>Authentication → URL Configuration</strong> i Supabase och ställ in de två adresserna där. Utan detta skickar inloggningen användare till den gamla adressen.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Evenemangssajten på sin nya adress" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Evenemangssajten, flyttad från Lovable, på sin nya adress.</figcaption>
</figure>

<p class="mt-4">I ditt Supabase-projekt ser du vad som skapades. Appens tabeller:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Appens tabeller i Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Och dess serverfunktioner:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Appens serverfunktioner i Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Efter flytten: ändra, testa och kör din app</h2>

<p class="mt-4">Härifrån fungerar varje app på samma sätt, oavsett vilken väg som tog in den.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ändra appen</h3>

<p class="mt-4">Tryck på knappen <strong>Dev Mode</strong>. Appens filer visas till höger, chatten med utvecklaragenten till vänster, och överst på sidan syns var appen ligger online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode med utvecklaragentens chatt" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Be om en ändring med egna ord, precis som du gjorde i Lovable. Beskriv ändringen och säg att du vill ha den online i samma meddelande. För näringskalkylatorn från väg A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a short line under the title in the header: "Free for everyone. No sign-up needed." Then update the live app.</p>
</blockquote>

<p class="mt-4">Agenten visar först vad den tänker göra. <strong>Inget ändras förrän du trycker på Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="Utvecklaragenten visar ändringen innan den tillämpas" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sedan ändrar den koden och uppdaterar live-appen. I det här exemplet tog det ungefär två minuter.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="Agenten rapporterar att ändringen är online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="Kalkylatorn med den nya raden under rubriken" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Appen på sin adress, med ändringen.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">När en ändring behöver databasen</h3>

<p class="mt-4">För en app från väg B fungerar det på samma sätt. För evenemangssajten:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add an optional "Organizer" text to events: save it with the event and show it on the event card when it is set. Then update the live app.</p>
</blockquote>

<p class="mt-4">Den här ändringen behöver en ny kolumn i databasen, så planen innehåller en fil för den. Inget ändras förrän du trycker på <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="Planen innehåller en databasändring" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sedan ändrar den koden och uppdaterar live-appen. I det här exemplet tog det drygt en minut.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="Ändringen är färdig och publicerad" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever lade till kolumnen i ditt Supabase-projekt under uppdateringen: evenemangstabellen har nu en kolumn till. <strong>Du kör ingenting för hand.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="Evenemangstabellen har en kolumn till" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">När en ändring berör en serverfunktion läggs just den funktionen på plats igen under uppdateringen. De andra lämnas orörda. En ändring som skulle ta bort data visas för dig först och körs bara om du säger ja.</p>

<p class="mt-4">Om du ber om en ändring utan att be att den läggs online ändrar agenten bara koden. Lägg upp den online senare med <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Testa appen</h3>

<p class="mt-4">Fråga i samma chatt och ange vad som ska kontrolleras:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: check that the line "Free for everyone. No sign-up needed." is shown under the title, then enter age 35, height 70 and weight 180 and check that the results are calculated.</p>
</blockquote>

<p class="mt-4">Testaragenten öppnar din publicerade app i en egen webbläsare, klickar igenom den som en verklig besökare och rapporterar vad som fungerar och vad som inte gör det. Problem som den hittar sparas som ärenden som du kan lämna över till utvecklaragenten.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Rapport från testaragenten" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Testaren arbetar mot den app som ligger online, så publicera en ändring innan du ber om att testa den. För en app med databas kan den läsa din databas men inte ändra den.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Starta, stoppa och uppdatera</h3>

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
<td class="py-3 px-4 text-gray-800">Tryck på <strong>Publish</strong>. Adressen är densamma, och för väg B är Supabase fortfarande kopplat; inget behöver anges på nytt</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ändra en nyckel till en annan tjänst</td>
<td class="py-3 px-4 text-gray-800">Nycklar till dina serverfunktioner: <strong>Enter the keys</strong>. Andra nycklar: <strong>Settings</strong>, och sedan <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> frågar först. Adressen slutar svara inom ungefär en halv minut. Ditt projekt och din kod rörs inte, och för väg B rörs inte heller tabellerna, funktionerna eller datan i Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Bekräftelse för Take offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">För att starta appen igen trycker du på <strong>Publish</strong>. Adressen är sparad, och det är även Supabase-projektet.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Publicera igen på samma adress" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Förstå din app</h3>

<p class="mt-4">Think4Ever kan läsa koden du tog in och bygga appens <strong>levande blueprint</strong> utifrån den: dess vyer, affärsflöden, data, roller och regler. Öppna projektet och tryck på <strong>Analyze my codebase</strong>. Se <a href="/sv/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Guide: Omvandla befintlig kod till en levande blueprint</a> för en fullständig genomgång.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Skapa en rapport för Produktionshärdning</h2>

<p class="mt-4">Din Lovable-app är nu live på Think4Ever, och du kan ändra och testa den från ett och samma fönster. Det sista steget innan du bjuder in riktiga användare är att ta reda på om koden är produktionsklar. Det är vad rapporten för Produktionshärdning är till för.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vad Produktionshärdning gör</h3>

<p class="mt-4">Den granskar din kod mot en checklista för produktionsberedskap inom nio pelare: Säkerhet; Konfiguration &amp; miljö; Tillförlitlighet &amp; felhantering; Data &amp; databas; Observerbarhet; Prestanda &amp; skalbarhet; Bygge, driftsättning &amp; drift; Testning &amp; kvalitet; samt Integritet &amp; regelefterlevnad. Den fungerar på kod från valfri källa: vibe-kodningsplattformar som Lovable, kodningsagenter eller traditionella team. Du får tre saker tillbaka:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Starta en granskning</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>På Think4Evers startskärm väljer du <strong>Production Hardening</strong>.</li>
<li>Importera samma kod som du flyttade in tidigare: klistra in den publika GitHub-URL:en (du kan välja gren) eller ladda upp en ZIP. Använd det kodarkiv som Lovable skapade i steg 1. Om det är privat laddar du ner det från GitHub som en ZIP (<strong>Code → Download ZIP</strong>) och laddar upp den. Privata kodarkiv måste importeras som ZIP.</li>
<li>Think4Ever identifierar teknikstacken (till exempel en React-app samt Supabase för en väg B-app) och analyserar koden för att kartlägga affärsflöden, roller och behörigheter samt dataobjekt. Granskningen startar när kartan är klar.</li>
<li>En granskningsagent per pelare arbetar sig igenom sina kontroller och du kan följa förloppet pelare för pelare. Du kan stänga fönstret; granskningen fortsätter i bakgrunden.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vad granskarna tittar på</h3>

<p class="mt-4">Varje granskare får konceptsammanfattningen, teknikprofilen, arbetsytans filträd samt nyckelfiler som beroendemanifest, Dockerfile, CI-konfiguration, README och startpunkter. Den kan be om fler filer, upp till tre omgångar om åtta. Värden i <code>.env</code>-filer ersätts med enbart variabelnamnen, filer över 400 KB läses aldrig, och hela kodarkivet skickas aldrig till modellen.</p>

<p class="mt-4">Granskningen arbetar enbart med kopian av koden i din Think4Ever-arbetsyta. Den ansluter aldrig till din dator eller till det ursprungliga kodarkivet. Körsammanfattningen och varje utlåtande med belägg och rekommendation sparas i ditt projekt.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Dina nycklar stannar utanför granskningen.</strong> Nycklar du fyllt i för dina serverfunktioner gick direkt till ditt Supabase-projekt och sparas inte av Think4Ever, och eventuella värden i <code>.env</code>-filer reduceras till sina namn innan något skickas till modellen.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Läs rapporten</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Åtgärda fynden</h3>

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

<p class="mt-4">Detta alternativ förbrukar plattformskrediter. Agenten skriver direkt till filerna i din Think4Ever-arbetsyta och kör projektets befintliga tester eller lintning efteråt, om sådana finns. Den öppnar inte en pull request och committar inte åt dig; committa och pusha från fönstret Version Control (GitHub, GitLab eller Bitbucket). Tryck sedan på <strong>Update the app</strong> (eller be agenten lägga upp ändringen online) så att rättelserna når din live-adress. För en väg B-app tillämpas eventuella databasändringar i planen under uppdateringen, och allt som skulle ta bort data visas för dig först.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Alternativ 2: Din egen kodningsagent (MCP)</h3>

<p class="mt-4">Kopiera åtgärdsbegäran till Claude Code, Cursor eller Codex. Den innehåller fynden, beläggen, de rekommenderade rättelserna samt de thinkMCP-anrop ditt verktyg kan använda för att hämta fullständiga resultat och bedömningsregler. Ditt verktyg redigerar din lokala kopia av koden på sin egen prenumeration, så inga Think4Ever-krediter förbrukas.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Viktigt:</strong> granskningen reviderar alltid kopian av koden i din Think4Ever-arbetsyta. Om du åtgärdar saker lokalt måste du återimportera koden eller skriva tillbaka den via fil-API:et innan du kör granskningen igen. Annars kommer nästa körning att betygsätta den gamla koden.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Verifiera och håll appen härdad</h3>

<p class="mt-4">Det finns inget separat verifieringssteg: nästa granskning är verifieringen. Tryck på <strong>Run again</strong> efter varje omgång rättelser och inför varje lansering. Det fångar regressioner såsom en hemlighet som smugit sig tillbaka in i koden eller en auktoriseringskontroll som tagits bort. Tidigare körningar sparas i granskningshistoriken så att du kan jämföra poäng över tid, och <strong>PDF</strong> exporterar valfri rapport för att dela med teamet eller en kund.</p>

<p class="mt-4">Produktionshärdning läser koden men bygger, kör eller testar inte appen. Två saker kompletterar den:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Testaragenten (se Testa appen) går igenom live-appen efter att rättelserna publicerats.</li>
<li>Ett penetrationstest inför en större lansering, eftersom ett penetrationstest angriper den körande applikationen, vilket en statisk granskning inte kan göra.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vad du kan förvänta dig för varje väg</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Väg</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Vad rapporten vanligtvis fokuserar på</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Väg A</strong>: ingen databas</td>
<td class="py-3 px-4 text-gray-800">Kontroller som kräver en databas eller server, som Row Level Security, markeras som Not applicable och utelämnas ur poängen. Räkna med fokus på konfiguration, bygge och driftsättning, prestanda och frontend-säkerhet.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Väg B</strong>: Supabase, funktioner, AI</td>
<td class="py-3 px-4 text-gray-800">Hela checklistan används. Din app pratar med Supabase från webbläsaren, så kontroller för klientexponerad databas, som Row Level Security, gäller. Läs fynden under Säkerhet och Data &amp; databas först och granska noga hur inloggningen skyddar varje tabell och serverfunktion.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Tips:</strong> efter att ha åtgärdat inloggningsrelaterade fynd bör du bekräfta att du också har gjort det manuella steget under <strong>Left for you to do</strong>: att ange de två adresserna i Supabase under <strong>Authentication → URL Configuration</strong>. Granskningen läser din kod, inte dina Supabase-inställningar.</p>
</blockquote>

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
<span>Vilken väg är min?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Du behöver inte bestämma i förväg. Efter importen visar fönstret Publish App vad som hittades. Om det nämner Supabase eller listar serverfunktioner följer du väg B; annars väg A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Flyttas också datan i min Lovable-app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Tabellerna, reglerna och inloggningen återskapas i ditt eget Supabase-projekt, men raderna och användarkontona i Lovables databas stannar där. Den nya databasen börjar tom och användare registrerar sig på nytt i den flyttade appen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Varför behöver jag en Anthropic-nyckel?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Endast om appens funktioner använder Lovables AI. Den AI:n svarar bara inne i Lovable. Med din egen Anthropic-nyckel besvaras samma förfrågningar av Claude, och dina funktioner skrivs inte om.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Sparar Think4Ever mina nycklar?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. En nyckel du fyller i för dina funktioner går direkt till ditt Supabase-projekt. Think4Ever sparar den inte.</p>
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
<p>Skriv ändringen och begäran om att publicera den i ett och samma meddelande så gör agenten båda delarna. Publicera innan du ber om ett test: testaragenten arbetar alltid mot den app som ligger online.</p>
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
<p>Ja. Välj <strong>Connect a repository</strong>, eller ladda ner kodarkivet som en ZIP och välj <strong>Upload a ZIP</strong>.</p>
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
<p>Ett valfritt namn på thinkapp.ai med HTTPS, till exempel <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Du kan också koppla din egen domän under <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Har Think4Ever någon koppling till Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nej. Vi skrev den här guiden för att hjälpa Lovable-byggare att flytta sina appar till Think4Ever och fortsätta utveckla dem här.</p>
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
<p>Det finns ingen plattformsavgift. Think Free kostar $0 och inkluderar 500 krediter, ett projekt och att du tar med din egen AI-nyckel. Om du flyttar fler än en app börjar Think New-kreditpaket på $25 för 500 krediter, med obegränsat antal projekt, och du betalar bara för det du använder.</p>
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

<p class="mt-8 text-gray-600"><strong>Redo att flytta din app?</strong> Börja gratis på <a href="/sv/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, välj <strong>Analyze existing code</strong> och ta över ditt Lovable-projekt.</p>
</section>