---
title: 'Guide: Designa i Think, koda i Claude'
date: '2026-10-07'
description: 'Lär dig hur du kopplar Claude Code till Think4Ever via Think MCP-servern och bygger, testar och kör ditt projekt direkt i molnet eller lokalt.'
author: 'Sunil'
category: 'Utveckling'
readTime: '5 min lästid'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Översikt</h2>
<p>Think4Ever rymmer ditt projekts design: koncept, krav, flöden, UI-vyer och uppgifter. Claude Code skriver koden. Think MCP-servern kopplar ihop dem så att Claude Code läser din Think-design och bygger mot den.</p>

<p class="mt-4">Den här guiden visar hur du:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Kopplar ett Claude Code-projekt till Think4Ever på cirka två minuter</li>
<li>Väljer hur och var koden byggs</li>
<li>Bygger, testar och kör appen på en publik Think4Ever-URL</li>
<li>Håller Think4Ever och din kod synkroniserade</li>
</ul>

<p class="mt-4">Samma steg fungerar med alla kodningsagenter som stöder MCP, till exempel Cursor eller OpenAI Codex.</p>

<p class="mt-4"><strong>Vem det är till för.</strong> Om du arbetar ensam med ett litet projekt kan Claude Code på egen hand räcka. Använd Think4Ever tillsammans med Claude Code när flera utvecklare delar ett projekt, eller när du behöver se och styra affärsflödena bakom det. Think4Ever bevarar projektets gemensamma "hjärna" så att teammedlemmar kan arbeta parallellt från sina egna Claude Code-sessioner.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Hur delarna hänger ihop" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Hur delarna hänger ihop</figcaption>
</figure>

<p>Claude Code läser designen från ditt Think4Ever-projekt och skriver kod in i Think4Ever-arbetsytan, där appen körs.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Innan du börjar</h2>
<p>Du behöver:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Ett Think4Ever-konto och ett projekt med ett koncept på plats (krav, flöden och helst UI-vyer)</li>
<li>Claude Code installerat på Windows eller macOS</li>
<li>En tom mapp på datorn för det här projektet</li>
<li>Valfritt: Git eller ett annat versionshanteringssystem om du vill ha koden i ett eget repository</li>
</ul>

<p class="mt-4"><strong>Tips:</strong> designa UI-vyerna i Think4Ever innan du börjar koda. Demoappen hoppade över det steget, så Claude Code designade vyerna själv. När vyerna planeras i Think4Ever först byggs appen vy för vy utifrån dem, och resultatet blir mycket bättre.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Steg 1: Koppla Claude Code till Think4Ever</h2>
<p>Du kopplar upp en gång per projekt. Det tar cirka två minuter.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Skapa en mapp för projektet på din dator, öppna en terminal, kör <code>cd</code> in i den och starta Claude Code.</li>
<li>Öppna ditt projekt i Think4Ever och välj <strong>MCP &amp; Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="Menyn MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Klicka på <strong>Create token</strong> och kopiera tokenet direkt. Det visas bara en gång. Du kan hantera eller återkalla token senare under <strong>API → Access Tokens</strong>.</li>
<li>Kopiera kommandot under <strong>Add the server</strong> från samma sida. Det ser ut så här:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="MCP-sidan för Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>Klistra in kommandot i din terminal, eller i Claude Code och låt den köra det. Claude Code bekräftar att MCP-servern Think4Ever har lagts till och anslutits.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Terminalkonfiguration av Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Starta om Claude Code i samma mapp. Verktyg från en ny MCP-server läses bara in i en ny session. Du kan också köra <code>/mcp</code> för att bekräfta att de har laddats.</li>
<li>Kontrollera anslutningen. Fråga Claude Code något i stil med <em>"Do you see my Think4Ever project?"</em> Den bör ange namnet på ditt projekt.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Kontroll av anslutningen i Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">För att dela konfigurationen med ditt team erbjuder samma sida även <code>--scope user</code> (tillgänglig i alla projekt) och en <code>.mcp.json</code>-fil som du kan committa till repot. Lägg aldrig din token i en fil som du committar. Låt den delade filen läsa token från en miljövariabel och låt varje person skapa sin egen token.</p>

<p class="mt-4">När anslutningen är klar kan Claude Code använda Think MCP-verktygen för att läsa och ändra ditt projekt:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Område</th><th class="px-6 py-3 border border-gray-200">Vad agenten kan göra</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Projects</td><td class="px-6 py-4 border border-gray-200">Lista, hämta, skapa och uppdatera projekt</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Concept</td><td class="px-6 py-4 border border-gray-200">Hämta aktivt koncept, lista teknikalternativ</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Tasks</td><td class="px-6 py-4 border border-gray-200">Lista uppgifter, hämta en uppgift</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Files</td><td class="px-6 py-4 border border-gray-200">Hämta filträdet, sök filer, sök inuti filer, sök och ersätt, radera filer</td></tr>
</tbody>
</table>
</div>

<p>För att se alla verktyg öppnar du <strong>MCP &amp; Tools → Tools &amp; Test</strong> i ditt Think4Ever-projekt och klickar på <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="Lista över MCP-verktyg" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Steg 2: Välj hur du vill bygga</h2>
<p>Fråga Claude Code hur ni kan utveckla projektet, till exempel: <em>"Which development options do we have?"</em> Du behöver inte säga lokalt eller moln. Think MCP-servern berättar redan för Claude Code om alternativen och den listar dem åt dig.</p>

<p class="mt-4">I alla scenarier designar du i Think4Ever. Det som skiljer är vem som bygger koden och var den körs.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Scenario</th>
<th class="px-6 py-3 border border-gray-200">Vem bygger</th>
<th class="px-6 py-3 border border-gray-200">Var den körs</th>
<th class="px-6 py-3 border border-gray-200">AI-användning</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Designa i Think4Ever, bygg i Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever-agenter (Developer, Database, Security, Test Cases med flera) skriver koden utifrån din design</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever-molnet</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever AI-krediter</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Designa i Think4Ever, bygg lokalt med Claude Code</td>
<td class="px-6 py-4 border border-gray-200">Claude Code läser designen via MCP och bygger appen i din lokala mapp</td>
<td class="px-6 py-4 border border-gray-200">Din dator. Du kör appserver, databas och tjänster lokalt (till exempel Node och MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Din Claude Code-plan</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Designa i Think4Ever, bygg i Think4Ever-molnet via Claude Code (rekommenderas)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code läser designen och skriver koden direkt till din Think4Ever-arbetsyta</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever-molnverktyg: appserver, databas, tjänster och en publik URL</td>
<td class="px-6 py-4 border border-gray-200">Din Claude Code-plan</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code kan använda egna namn på dessa. I demon kallades de "Develop inside Think4Ever" (scenario 1), "Develop locally with me" (scenario 2) och "Hybrid" (scenario 3).</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Utvecklingsalternativ i Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Rekommenderas: scenario 3.</strong> Claude Code sköter kodningen på din egen plan, och Think4Ever håller designen, den driftade appen och dess databas på ett ställe som teamet delar.</p>

<p class="mt-4">För scenario 3 frågar Claude Code därefter <strong>hur koden ska byggas inne i Think4Ever</strong>. Välj <strong>I write it into Think4Ever</strong>. Claude Code skriver då varje fil rakt in i din Think4Ever-arbetsyta. De andra valen lämnar över kodningen till Think4Ever-agenter, vilket motsvarar scenario 1 och förbrukar Think4Ever AI-krediter.</p>

<p class="mt-4">Om Claude Code ändå börjar skriva filer lokalt säger du åt den <em>"not locally"</em>. Den frågar då om den lokala strukturen ska raderas och växlar till att skriva i Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Val av hur koden byggs" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Steg 3: Bygg, testa och kör appen</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Starta utvecklingen.</strong> Be Claude Code börja bygga. Den skriver filer in i ditt Think4Ever-projekt och du kan se dem dyka upp i projektets filutforskare allt eftersom de skapas.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Filer dyker upp i Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Starta tjänsten.</strong> Be Claude Code starta tjänsten. Think4Ever driftar appen och ger dig en publik URL som vem som helst kan öppna. Dela den URL:en med Claude Code.</li>
<li><strong>Låt Claude Code testa den.</strong> Claude Code öppnar den publika URL:en i en webbläsare, kontrollerar sidorna och åtgärdar de buggar den hittar. All felsökning sker i Claude Code.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code testar appen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Lägg till demodata.</strong> En ny app är tom. Be Claude Code att <em>"also add demo data"</em>. I demon lade den till ett seed-skript med demoartister och spår med omslagsbilder.</li>
<li><strong>Låt även Think4Ever rätta problem.</strong> Think4Ever-agenten kan upptäcka problem i koden som Claude Code skickade in. Skicka dem för rättning inifrån Think4Ever. Här arbetar två agenter i samma projekt.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever och Claude Code samarbetar" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Granska och iterera.</strong> Öppna den publika URL:en, kontrollera appen och be Claude Code om eventuella design- eller funktionsändringar.</li>
</ol>

<p class="mt-4"><strong>Styr hur djupt Claude Code tänker.</strong> I Claude Code kan du ställa in ansträngningsnivån (till exempel high, medium eller max). Högre nivå ger längre resonemang i varje steg och högre tokenförbrukning.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tips och felsökning</h2>

<p class="mt-4"><strong>Claude Code bygger lokalt trots att jag sa till den att bygga i Think4Ever.</strong> Claude Code följer inte alltid instruktioner fullt ut. Den kan bygga och testa på din dator först och sedan pusha till Think4Ever. Om du inte vill ha det så säger du tydligt från start: <em>"Do not run anything locally. Build and run only inside Think4Ever."</em> Påminn den om den driver iväg.</p>

<p class="mt-4"><strong>Två agenter skriver över varandras kod.</strong> Låt inte Claude Code och Think4Ever-agenten ändra samma filer samtidigt. Vänta tills den ena är klar, eller stoppa den ena, innan den andra startar.</p>

<p class="mt-4"><strong>Appen i Think4Ever visar inte mina senaste ändringar.</strong> Claude Code kan fortfarande hålla på att driftsätta, eller ha byggt lokalt utan att ha pushat ännu. Vänta tills driftsättningen är klar och kör appen igen i Think4Ever.</p>

<p class="mt-4"><strong>Länkar pekar mot en lokal databas efter flytt av koden.</strong> Kod som först skrevs för din dator (databaslänkar, anslutningssträngar) måste uppdateras innan den körs i Think4Ever. Be Claude Code anpassa dem för Think4Ever-miljön.</p>

<p class="mt-4"><strong>Think4Evers koncept är inaktuellt efter kodning.</strong> Be Think4Ever starta en ny skanning av koden. Den uppdaterar projektstrukturen och koncepten så att de stämmer.</p>

<p class="mt-4"><strong>Versionshantering.</strong> Du har två val: behålla koden lokalt och koppla Git eller SVN från din dator, eller använda Think4Evers versionshantering. Välj det som passar ditt team.</p>

<p class="mt-4"><strong>Arbeta som team.</strong> Ge teammedlemmar åtkomst till Think4Ever-projektet. Var och en kopplar sin egen Claude Code-session (steg 1) och arbetar parallellt utan att förstöra varandras arbete.</p>

<p class="mt-4"><strong>Andra kodningsagenter.</strong> Cursor, OpenAI Codex och andra agenter som stöder MCP kopplas upp på samma sätt och får samma Think MCP-verktyg.</p>
</section>

</div>