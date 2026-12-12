---
title: "Specifikationsglidning: Agentkodningens tysta brist"
description: "Kontext är inte efterlevnad: varför kodningsagenter behöver design som styrram och hur Gapanalys för koden tillbaka till det du faktiskt avsåg."
date: "23 november 2026"
readTime: "6 min läsning"
category: "Produkt"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Att ge en kodningsagent detaljerad kontext, även en komplett design, betyder inte att den kommer att bygga den applikation du avsett. Den kommer att bygga något som körs, medan det i tysthet glider iväg från specifikationen. Vi kallar det specifikationsglidning (spec drift), och det är inte agenten som kommer att berätta för dig om det.</p>
<p class="mt-4">Vi byggde think4ever Gapanalys, vår nyaste funktion, för att fånga det. Här är vad den hittade i ett verkligt projekt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vad vi hittade</h2>
<p>Vi anslöt ett verkligt kundprojekt till Claude Code via Think MCP-servern. Hela designen fanns där för agenten att läsa: över 100 skärmar, 34 affärsflöden, 92 affärsregler, 26 roller och 126 dataobjekt. Claude Code läste den och byggde appen fas för fas.</p>
<p class="mt-4">Sedan mätte vi koden mot designen. Den första analysen av en fas hittade 72 % av designen i koden. Den första analysen av nästa fas hittade 8 %.</p>
<p class="mt-4">Det här var ingen svag prompt eller saknad specifikation. Agenten hade allt. Luckorna är av det slag som ser färdiga ut utan att vara det:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Skärmar och fält som saknades, medan huvudskärmarna fungerade.</li>
<li>Flöden som stannade vid grundflödet (happy path), där undantag, godkännanden och senare steg aldrig byggts.</li>
<li>Affärsregler som inte upprätthölls trots att de stod i designen agenten läste.</li>
<li>Funktioner med rätt namn men tomma funktionskroppar, som ser klara ut i en sammanfattning.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Varför det händer</h2>
<p>Detta är inte en brist hos ett enskilt verktyg. Så fungerar dagens kodningsagenter:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>De optimerar för "det körs".</strong> Kompilatorer, tester och webbläsaren säger åt agenten att koden fungerar. Inget talar om att koden är komplett.</li>
<li><strong>Kontexten glider, så koden glider från specifikationen.</strong> En verklig design är stor. Under en lång session faller delar av den bort ur agentens arbetsminne, och rimliga antaganden fyller luckorna. Kontextglidning är orsaken; specifikationsglidning är resultatet.</li>
<li><strong>"Klar" är självrapporterat.</strong> Agenten bestämmer när den ska sluta och betygsätter sitt eget arbete.</li>
</ul>
<p class="mt-4">Hastighet och kontext är inte efterlevnad. Specifikationsglidning är tyst: utan en oberoende kontroll mot designen förblir gapet mellan "det körs" och "det är vad vi avsåg" osynligt tills användarna hittar det.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Design är styrramen</h2>
<p>Detta är det starkaste argumentet för att designa först. Utan en design blir agentkodning ad hoc: agenten hittar på skärmar, data och flöden under gång, och ingen kan säga vad som saknas eftersom inget definierar vad som borde finnas där.</p>
<p class="mt-4">Med en design i think4ever får "klar" en definition. Men att lämna designen till agenten ger den bara kontext. En styrram (harness) behöver också en återkopplingsloop som mäter koden mot designen och skickar tillbaka luckorna. Det är vad Gapanalys lägger till.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vi introducerar think4ever Gapanalys</h2>
<p>Gapanalys är vår nyaste funktion i think4ever. Den visar vad som är byggt och vad som fortfarande saknas: den jämför din think4ever-design med koden i ditt projekt och sätter en procentsats på varje del av den.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Varje del av designen poängsätts:</strong> skärmar ner till varje fält och knapp, affärsflöden steg för steg, dataobjekt, affärsregler, API-ändpunkter, roller med mera. Rött saknas till stor del, orange är delvis byggt och grönt är byggt.</li>
<li><strong>Varje poäng har en motivering:</strong> vad som hittades, vad som saknas och själva koden med gapet markerat.</li>
<li><strong>Fynd blir uppgifter:</strong> "Create tasks from the findings" lägger varje gap på uppgiftstavlan, med en deluppgift för varje punkt som saknas.</li>
<li><strong>Den fungerar från din kodningsagent:</strong> Claude Code, Cursor eller Codex kan starta en analys, läsa luckorna och rätta dem via MCP, till exempel "Close the gaps of this task and check it again."</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Den slutna loopen</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">Design &rarr; Bygg &rarr; Ta tillbaka koden &rarr; Gapanalys &rarr; Uppgifter &rarr; Åtgärda &rarr; Kontrollera igen</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>Designa i think4ever:</strong> koncept, flöden, data, regler och UI-skärmar.</li>
<li><strong>Bygg</strong> med Claude Code via MCP, eller Cursor, Codex eller think4ever-agenterna.</li>
<li><strong>Ta tillbaka koden</strong> in i think4ever och kör Gapanalys mot designen.</li>
<li><strong>Skapa uppgiftslistan</strong> från fynden.</li>
<li><strong>Ge uppgifterna till Claude Code</strong> för att rätta och ta sedan tillbaka den rättade koden.</li>
<li><strong>Kontrollera igen</strong> och upprepa tills de delar som spelar roll är gröna.</li>
</ol>
<p class="mt-4">Kodningsagenten gör arbetet. Designen avgör när det är färdigt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">I praktiken: ett verkligt projekt genom cykeln</h2>
<p>Skärmdumparna nedan kommer från ett verkligt kundprojekt, ett tillverknings-ERP designat i think4ever och kodat av Claude Code via MCP, som går igenom denna cykel. Identifierande detaljer har maskerats.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Fas</th><th class="py-3 px-4 font-bold border-b border-gray-200">Första analysen</th><th class="py-3 px-4 font-bold border-b border-gray-200">Efter stängda gap</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Fas 2</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">94% en dag senare</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Fas 3</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%, sedan 95% två dagar senare</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Gapanalys i think4ever: varje analys sparad per datum och fas med poäng för varje del av designen." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Varje analys sparas per datum och fas: Fas 3 gick från 8 % till 87 % till 95 %, och Fas 2 från 72 % till 94 %.</figcaption>
</figure>
<p class="mt-4">Vid 95 % var vartenda av de 90 objekten i fasen byggt. Ändå hittade analysen det som spelar störst roll: affärsregler. Att bekräfta en tillskärningsplan låste den inte som designat, och regeln "no colour mixing in a lay" hade ingen avvisningsväg i koden. Det är sådana luckor som klarar en demo och fallerar i produktion, och agentens egen känsla av "klar" flaggade dem inte.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="Resultatet vid 95 % Gapanalys: 90 kontrollerade objekt med kvarvarande regelluckor markerade i sammanfattningen." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">95 %-analysen: 90 objekt kontrollerade mot över 1 100 filer med kvarvarande regelluckor utpekade i sammanfattningen.</figcaption>
</figure>
<p class="mt-4">De 65 återstående öppna punkterna blev 65 uppgifter med 53 deluppgifter utan att köra någon agent eller förbruka credits. Uppgifterna skickas till Claude Code för rättning, koden kommer tillbaka och Gapanalys kontrollerar den på nytt.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="Dialogen Create tasks from the findings som förvandlar 65 öppna punkter till 65 uppgifter med 53 deluppgifter." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Skapa uppgifter från fynden: varje lucka blir en uppgift för teamet eller kodningsagenten.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Slutsatsen</h2>
<p>Be inte en kodningsagent bedöma om den byggt det du avsåg. Ge den en design och mät sedan koden mot den designen, varje gång.</p>
<p class="mt-4">Kodningsagenter är snabba och kompetenta, och en design via MCP gör dem mycket bättre. Men även med full kontext skapar de inte tillförlitligt den avsedda applikationen. Designen definierar vad "klar" betyder. Gapanalys mäter det, gör om luckorna till uppgifter och sluter loopen tills koden stämmer med designen.</p>
<p class="mt-4">Prova think4ever Gapanalys på ditt eget projekt: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Läs mer</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Dokumentation för Gapanalys</a>: hur du kör en analys, läser resultaten och stänger luckorna</li>
<li><a href="/sv/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Guide: Designa i Think, koda i Claude</a>: anslut Claude Code till din think4ever-design via MCP</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP med Claude Code</a>: installation och verktyg</li>
<li><a href="/sv/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">White paper: Think Design, Att omdefiniera AI-kodningsmiljön</a>: varför designen är styrramen</li>
<li><a href="/sv/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Arkitektur-först agentdriven utveckling med think4ever</a></li>
<li><a href="/sv/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">Sätt blueprinten i arbete</a>: använd think4evers designartefakter genom hela SDLC</li>
</ul>
</section>
</div>
