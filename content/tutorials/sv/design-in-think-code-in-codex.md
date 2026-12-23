---
title: 'Guide: Designa i Think, koda i Codex'
date: '2026-10-15'
description: 'Lär dig hur du kopplar OpenAI Codex till Think4Ever via MCP och bygger ditt projekt utifrån din godkända design och levande blueprint.'
category: 'Utveckling'
readTime: '5 min lästid'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Översikt</h2>
<p>Du designar applikationen i Think4Ever, från affärsintention till godkänd blueprint och UI-vyer. Därefter bygger OpenAI Codex den på din dator genom att läsa designen från Think4Ever via MCP. Think4Ever förblir designens sanningskälla medan Codex skriver och testar koden med din egen OpenAI-prenumeration.</p>

<p class="mt-4">Den här guiden följer ett verkligt exempel, <strong>AppointFlow</strong>: ett bokningssystem som kopplar samman kunder med tjänsteleverantörer, med separata dashboards för kunder, leverantörer och administratörer. Den går igenom:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Att designa appen från intention och godkänna blueprinten</li>
<li>Att välja ett tema och generera UI-vyerna</li>
<li>Att koppla Codex till Think4Ever</li>
<li>Att ge Codex en byggspecifikation och verifiera det som byggs</li>
</ul>

<p class="mt-4">Samma arbetssätt fungerar med Claude Code. Se <a href="/sv/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Guide: Designa i Think, koda i Claude</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Innan du börjar</h2>
<p>Du behöver:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Ett Think4Ever-konto</li>
<li>Codex installerat och inloggat med ditt OpenAI-konto</li>
<li>Node.js, så att Codex kan köra npx-bryggan som kopplar den till Think4Ever</li>
<li>En tom mapp på datorn för applikationen</li>
</ul>

<p class="mt-4">Håll åtkomsttoken borta från skärmdumpar och versionshantering.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Steg 1: Designa appen i Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Välj Design from intent.</strong> Skapa ett projekt och välj <strong>Design from intent &rarr; Design a system</strong>. Den vägen förvandlar ett affärsresultat till en granskningsbar systemdesign innan någon kod skrivs.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="Välj Design from intent i Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Beskriv affärsmålet.</strong> Ange vad applikationen ska uppnå: användare, huvudflöden, affärsvillkor, önskad teknikstack, integrationer och hur framgång ser ut. Bifoga specifikationer eller skisser om de är viktiga. Klicka sedan på <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="Beskriv affärsmålet" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Avgör de första besluten.</strong> Think4Ever flaggar konflikter och öppna val i din beskrivning, som en teknikkonflikt, ORM, betalningsmodell och aviseringskanaler. Välj det avsedda alternativet för varje val så att designen inte vilar på dolda antaganden, och klicka sedan på <strong>Submit</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="Avgör de första besluten" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Gå igenom omgångarna i Requirements Analysis.</strong> Varje omgång ställer mer specifika frågor, till exempel hur bokningsbara tider skapas, hur depositioner fungerar eller om kunder kan boka som gäster. Välj det alternativ som passar, lägg till ett eget svar med <strong>Add new item</strong>, eller kryssa endast i <strong>Let AI decide</strong> när valet verkligen inte spelar någon roll. Klicka på <strong>Submit Answers</strong> efter varje omgång.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="Requirements Analysis omgång 1" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="Requirements Analysis omgång 2" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>Godkänn blueprinten.</strong> Granska de samlade målen, rollerna, reglerna, arbetsflödena och tekniska besluten. Rätta det som är ofullständigt eller motsägelsefullt och klicka sedan på <strong>Approve &amp; Build</strong>. Det markerar övergången från produktdefinition till genererad design.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="Godkänn blueprinten" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Välj ett tema.</strong> Välj det visuella tema som passar produkten. Klicka på <strong>Full Demo</strong> för att utforska ett tema och sedan på <strong>Select Theme</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="Välj ett tema" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>Generera UI:t.</strong> Starta UI-bygget och vänta tills det blir klart. Vyer dyker upp allt eftersom de färdigställs. AppointFlow fick 21 vyer som täcker kund-, leverantörs- och administratörsflöden.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="Generera UI-vyerna" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>Granska vyerna.</strong> Öppna <strong>UI Designs</strong> och kontrollera galleriet samt den interaktiva prototypen <strong>Preview Designs</strong> i alla huvudflöden. Åtgärda saknade vyer eller produktbeslut i Think4Ever innan du börjar koda.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="Granska UI-vyerna" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Steg 2: Koppla Codex till Think4Ever</h2>

<p>Du kopplar upp en gång. Därefter kan varje Codex-session på din dator läsa dina Think4Ever-designer.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Öppna <strong>MCP &amp; Tools &rarr; Codex</strong> i ditt Think4Ever-projekt.</li>
<li>Klicka på <strong>Create token</strong> och kopiera tokenet direkt. Det visas bara en gång. Hantera eller återkalla token senare under <strong>API &rarr; Access Tokens</strong>.</li>
<li>Kopiera det genererade konfigurationsblocket till din Codex-konfigurationsfil, <code>~/.codex/config.toml</code>. Codex når Think4Evers HTTP-server via bryggan mcp-remote. Blocket ser ut så här, med din egen serveradress och ditt token:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>[mcp_servers.think4ever]
command = "npx"
args = [
  "-y", "mcp-remote",
  "https://YOUR_THINK_CELL/mcp",
  "--header", "Authorization: Bearer tf_YOUR_TOKEN"
]</code></pre>
</div>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li>Spara filen och starta om Codex. Think4Ever-verktygen läses in i den nya sessionen.</li>
<li>Kontrollera anslutningen: be Codex att lista sina Think4Ever-verktyg eller att ange namnet på ditt aktiva projekt.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="MCP and Tools — Codex-panelen i Think4Ever" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Committa aldrig tokenet till ditt repository.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Steg 3: Ge Codex byggspecifikationen</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Välj Build with Codex.</strong> Klicka på <strong>Build UI</strong> i UI Designs. Under <strong>How do you want to build it?</strong> väljer du <strong>Codex</strong>. Codex bygger på din dator med din OpenAI-prenumeration, så inga Think4Ever-krediter förbrukas.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="Välj Build with Codex i UI Designs" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Kopiera specifikationen.</strong> Codex-panelen sammanfattar engångskopplingen (med en länk till <strong>Open the connection guide</strong>) och visar en projektspecifik byggspecifikation. Klicka på <strong>Copy the brief</strong>. Specifikationen anger ditt projekt och koncept och instruerar Codex att läsa in aktivt koncept, tekniska krav, varje konceptblock och varje UI-design innan kod skrivs. Kopiera den på nytt när du byter projekt eller bygger om konceptet.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Kopiera byggspecifikationen från Codex-panelen" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Öppna en tom projektmapp.</strong> Skapa eller välj en tom mapp i Codex och öppna den som projektrot. Codex skriver applikationen och dess projektinstruktioner där.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Öppna en tom projektmapp i Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Klistra in specifikationen och skicka den.</strong> Starta en ny uppgift, klistra in hela specifikationen och skicka den. Låt Codex läsa in designen från Think4Ever innan den skapar några filer. Specifikationen säger också åt Codex att fråga i stället för att gissa när något i specifikationen är oklart, och att kontrollera sin kod mot Think4Evers checklista för härdning innan bygget förklaras klart.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="Klistra in specifikationen och skicka till Codex" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Steg 4: Bygg och verifiera appen</h2>

<p>Codex skapar applikationens struktur, installerar beroenden, kör sina kontroller och jämför resultatet med Think4Ever-designen. Godkänn varje kommando endast när det passar ditt projekt och din miljö.</p>

<p class="mt-4">När den är klar kontrollerar du att:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Teknikstacken motsvarar de tekniska kraven i Think4Ever</li>
<li>Varje viktig vy i Think4Ever har en rutt eller ett apptillstånd</li>
<li>Roller, behörigheter, validering, feltillstånd och affärsregler upprätthålls i koden</li>
<li>Layout, formulär, navigering och responsivt beteende stämmer med UI-designerna</li>
<li>Tester och produktionsbygge går igenom, och appen startar från en ren utcheckning</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">Användbara uppföljningsprompter</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>"Compare the current app with every Think UI design and list the remaining differences before changing code."</em></li>
<li><em>"Run the tests and production build, fix failures, then summarize the commands and results."</em></li>
<li><em>"Reload the Think role definitions and check every route for missing permission enforcement."</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Felsökning</h2>

<p class="mt-4"><strong>Codex ser inte Think4Ever-verktygen.</strong> Starta om Codex efter att du har ändrat <code>config.toml</code>. Om bryggan inte startar kontrollerar du att Node.js och npx är installerade.</p>

<p class="mt-4"><strong>Autentiseringsfel.</strong> Skapa ett nytt token i Think4Ever, byt ut det gamla i <code>config.toml</code> och starta om Codex. Återkalla alla token som kan ha exponerats.</p>

<p class="mt-4"><strong>Codex öppnar fel design.</strong> Kopiera en ny byggspecifikation och kontrollera dess projekt- och koncept-ID:n.</p>

<p class="mt-4"><strong>Appen glider bort från designen.</strong> Be Codex läsa in relevanta Think4Ever-vyer och affärsregler på nytt innan den ändrar mer kod.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Referenser</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/sv/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Guide: Designa i Think, koda i Claude</a>, samma arbetsflöde med Claude Code</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAI Codex MCP-dokumentation</a></li>
</ul>
</section>

</div>