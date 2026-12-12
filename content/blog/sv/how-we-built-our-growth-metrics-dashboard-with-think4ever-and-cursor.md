---
title: "Hur vi byggde vår tillväxtöversikt med think4ever & Cursor"
description: "Designa systemet i think4ever, ge ett byggunderlag till Cursor och kontrollera mot designen. Så byggde vi vår interna tillväxtöversikt på bara två dagar."
date: "17 november 2026"
readTime: "8 min läsning"
category: "Produkt"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Varje internt verktyg hos think4ever börjar som en design i think4ever och slutar som kod skriven av en AI-kodningsagent. Vi designar systemet i think4ever och lämnar sedan ett byggunderlag till den agent som passar jobbet bäst: Codex, Claude eller, i detta inlägg, Cursor.</p>
<p class="mt-4">Här är ett verkligt exempel: översikten som vår ledningsgrupp använder för att följa hur think4ever växer. Den följer samma mönster som vår guide <a href="/sv/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Designa i Think, koda i Codex</a>, fast med Cursor som skriver koden.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Den färdiga översikten: varje datakälla på ett ställe." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Den färdiga översikten: varje datakälla på ett ställe.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Problemet: våra siffror låg utspridda på åtta ställen</h2>
<p>Våra tillväxtdata var utspridda över åtta verktyg som mätte olika delar av tratten, med överlappande siffror och inget enkelt sätt att rensa dubbletter. Ledningen ville ha en enda vy över hur anskaffning och konvertering gick, och var den största friktionen satt — från ögonblicket någon ser en annons tills de skapar ett projekt.</p>
<p class="mt-4">Så vi bestämde oss för att bygga en enda översikt som:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Följer nya konton varje månad och hela tratten, från annonsvisning till skapat projekt</li>
<li>Visar annonskostnad per plattform och besök på landningssidor per kanal</li>
<li>Hämtar data från HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn och Google Ads</li>
<li>Endast låter vårt team logga in med företagets single sign-on</li>
</ul>
<p class="mt-4">Inne i verktyget har varje person en av tre roller:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Roll</th><th class="py-3 px-4 font-bold border-b border-gray-200">Vem</th><th class="py-3 px-4 font-bold border-b border-gray-200">Vad de kan göra</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">Teamet som bygger översikten</td><td class="py-3 px-4">Allt: ansluta och synka datakällor, redigera data och förbereda mätvärden för ledningen</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">Ledningen och alla som behöver siffrorna</td><td class="py-3 px-4">Visa alla mätvärden</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">Marknadsteamet</td><td class="py-3 px-4">Allt en läsare kan göra, plus annonsladdaren: ladda upp en annons en gång och publicera den till Meta, LinkedIn och Google Ads</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Steg 1: Designa den i think4ever</h2>
<p>Vi började inte i en kodeditor. Vi började i think4ever med Design from intent.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Beskriv målet.</strong> Vi skrev ner vilka mätvärden vi ville ha, hur de skulle delas upp i sektioner, vilka som skulle använda översikten och hur "färdig" ser ut.</li>
<li><strong>Avgör de stora besluten först.</strong> think4ever lyfte upp de öppna frågorna direkt: hur ofta data uppdateras, vilken databas som ska användas, hur en aktiv användare definieras och hur varje datakälla ska anslutas.</li>
<li><strong>Besvara kravfrågorna.</strong> Under tre omgångar spikade vi definitioner av mätvärden, datumintervall och åtkomstregler. Vi lät AI bestämma enbart där ett val inte spelade någon roll.</li>
<li><strong>Godkänn blueprinten.</strong> Vi granskade mål, roller, regler, arbetsflöden och tekniska beslut och klickade sedan på Approve &amp; Build.</li>
<li><strong>Granska skärmarna.</strong> think4ever genererade alla nio skärmar, från inloggning till tidslinjeanteckningar. Vi kontrollerade dem i Preview Designs och åtgärdade luckor innan någon kod existerade.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Krav: mål, roller och funktioner fastställda före kod." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Krav: mål, roller och funktioner fastställda före kod.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Blueprinten i think4ever: varje skärm och block i översikten." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Blueprinten i think4ever: varje skärm och block i översikten.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="De nio genererade skärmarna, klara att granska." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">De nio genererade skärmarna, klara att granska.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Skärmen Data Sources så som den designades i think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Skärmen Data Sources så som den designades i think4ever.</figcaption>
</figure>
<p class="mt-4">Resultatet blev en enda sanningskälla: varje mätvärde definierat och varje skärm godkänd. Det var det som gjorde nästa steg snabbt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Steg 2: Lämna över designen till Cursor</h2>
<p>Med designen godkänd lät vi Cursor skriva koden. Cursor läser designen rakt från think4ever via MCP så att inget går förlorat i en inklistrad specifikation. Vår <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP-dokumentation</a> förklarar hur du ansluter Claude, Codex och Cursor.</p>
<p class="mt-4"><strong>Anslut Cursor en gång.</strong> I projektet öppnar du MCP &amp; Tools och skapar en åtkomsttoken. Lägg till think4ever-servern i Cursors MCP-inställningar, starta om Cursor och kontrollera att think4ever-verktygen läses in. Stegen är desamma som i vår guide <a href="/sv/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Designa i Think, koda i Codex</a>.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="think4ever ger dig konfigurationssnutten för Cursor. Din token visas bara en gång." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever ger dig konfigurationssnutten för Cursor. Din token visas bara en gång.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="think4ever ansluten i Cursor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever ansluten i Cursor.</figcaption>
</figure>
<p class="mt-4"><strong>Kopiera byggunderlaget.</strong> Under UI Designs klickar du på Build UI och kopierar underlaget. Det säger åt agenten att läsa in koncept, tekniska krav och skärmdesigner innan den skriver någon kod.</p>
<p class="mt-4"><strong>Börja i en tom mapp.</strong> Vi öppnade en ny mapp i Cursor, klistrade in underlaget och lät Cursor hämta designen.</p>
<p class="mt-4">Därifrån byggde Cursor en Node.js- och Express-app med en MySQL-databas och en ren JavaScript-frontend. Den kopplade upp datakällorna och byggde varje skärm mot de godkända designerna. Bygget körs i Cursor, så det använder inga think4ever-credits.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor bygger översikten utifrån think4ever-designen." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor bygger översikten utifrån think4ever-designen.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Ta tillbaka koden</h3>
<p>För att hålla design och kod i takt kopplade vi projektet till GitHub via think4evers versionshantering. En push från Cursor och en pull i think4ever, så läste think4ever in koden och kartlade vad Cursor hade byggt.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Översiktens kod på GitHub." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Översiktens kod på GitHub.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="think4ever läser tillbaka koden och kartlägger den mot designen." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever läser tillbaka koden och kartlägger den mot designen.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Så hänger delarna ihop: varje källa hamnar i en gemensam databas innan översikten läser den." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Så hänger delarna ihop: varje källa hamnar i en gemensam databas innan översikten läser den.</figcaption>
</figure>
<p class="mt-4">think4ever kontrollerade även koden mot våra egna byggregler. Den flaggade att alla API-rutter ligger i en enda serverfil i stället för separata mappar. Det fungerar för ett internt verktyg tills vidare, och vår produktionshärdningsgranskning visar om vi bör dela upp den innan den växer.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Steg 3: Kontrollera mot designen</h2>
<p>Eftersom designen finns i think4ever har "är det klart?" ett tydligt svar. Vi bad Cursor kontrollera sitt arbete mot blueprinten:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Varje skärm i designerna har en sida</li>
<li>Definitionerna av mätvärden i koden stämmer med dem vi kom överens om</li>
<li>Roller upprätthålls: läsare kan inte redigera data eller synka källor</li>
<li>Varje diagram har lägen för tomt innehåll, laddning och fel</li>
<li>Tester och bygge passerar från en ren utcheckning</li>
</ul>
<p class="mt-4">När koden gled iväg argumenterade vi inte med agenten. Vi bad den läsa in de aktuella skärmarna och reglerna från think4ever igen och stänga gapet. När vi ville göra en ändring gjorde vi den först i designen och lät sedan Cursor bygga om utifrån det uppdaterade underlaget.</p>
<p class="mt-4">Från första prompt till en översikt som teamet använder varje dag tog det två dagar, inklusive ändringar som teammedlemmar gjorde parallellt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">En design, många kodningsagenter</h2>
<p>Översikten är ingen engångsföreteelse. Varje internt verktyg vi bygger följer samma loop: designa i think4ever, bygg med den AI-kodningsagent som passar uppgiften bäst och kontrollera resultatet mot designen.</p>
<p class="mt-4">Det låter oss välja agent per projekt utan att ändra vårt arbetssätt: Cursor när vi vill stanna i editorn, Codex för långa autonoma körningar och Claude för att granska ett verktyg och hitta luckor i logiken. För att använda Claude Code som byggare i stället, se vår guide <a href="/sv/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Designa i Think, koda i Claude</a>. Designen, reglerna och checklistan förblir desamma.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="En design i think4ever matar varje kodningsagent." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">En design i think4ever matar varje kodningsagent.</figcaption>
</figure>
<p class="mt-4">Andra verktyg vi byggt på det här sättet inkluderar ett verktyg för vårt early builders-program och Research Hub, som spårar vad vi har gjort och vad som fortfarande saknas.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vad vi lärde oss</h2>
<p><strong>Definiera mätvärden före kod.</strong> De flesta buggar i översikter är definitionsbuggar. Att bestämma vad som räknas som aktiv användare under kravarbetet sparade omarbete åt oss.</p>
<p class="mt-4"><strong>Ändra designen, inte prompten.</strong> När något behöver ändras, uppdatera det i think4ever och bygg om. Designen förblir sanningens källa.</p>
<p class="mt-4"><strong>Håll underlaget färskt.</strong> Kopiera det igen när du ändrar designen eller byter projekt, annars arbetar agenten utifrån en gammal version.</p>
<p class="mt-4"><strong>Behandla tokens som lösenord.</strong> Håll dem borta från kod och skärmdumpar och återkalla alla som läcker.</p>
<p class="mt-4"><strong>Använd varje verktyg till det som det gör bäst.</strong> Det finns fler AI-agenter än någonsin. Arbetet handlar om att veta vilken som passar varje uppgift och koppla ihop dem. think4ever gör den kopplingen enkel och ser till att kontexten inte går förlorad.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Testa själv</h2>
<p>Välj ett internt verktyg du har skjutit upp. Designa det i think4ever, anslut din favoritkodningsagent och låt den bygga utifrån underlaget. Du kan <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">börja gratis</a>, med 500 credits.</p>
<p class="mt-4">Vill du ha steg-för-steg-inställningen? Se vår guide <a href="/sv/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Designa i Think, koda i Codex</a>. Samma steg fungerar för Cursor.</p>
</section>
</div>