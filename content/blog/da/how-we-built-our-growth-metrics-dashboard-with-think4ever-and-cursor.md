---
title: "Vores vækstdashboard bygget med think4ever og Cursor"
description: "Design systemet i think4ever, giv en byggeinstruks til Cursor og tjek resultatet mod designet. Sådan byggede vi vores vækstdashboard på to dage."
date: "17. november 2026"
readTime: "8 min læsning"
category: "Produkt"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Hvert internt værktøj hos think4ever begynder som et design i think4ever og ender som kode skrevet af en AI-kodningsagent. Vi designer systemet i think4ever og giver derefter en byggeinstruks til den agent, der passer bedst til opgaven: Codex, Claude eller, i dette indlæg, Cursor.</p>
<p class="mt-4">Her er et virkeligt eksempel: det dashboard, vores ledelsesteam bruger til at følge, hvordan think4ever vokser. Det følger det samme mønster som vores vejledning <a href="/da/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Design i Think, kod i Codex</a>, hvor Cursor skriver koden.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Det færdige dashboard: alle datakilder samlet ét sted." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Det færdige dashboard: alle datakilder samlet ét sted.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Problemet: vores tal boede otte forskellige steder</h2>
<p>Vores vækstdata var spredt ud over otte værktøjer, der hver især målte en forskellig del af tragten, med overlappende tal og ingen nem måde at fjerne dubletter på. Ledelsen ønskede ét samlet billede af, hvordan tilgang og konvertering gik, og hvor den største friktion sad — fra det øjeblik nogen ser en annonce, til de opretter et projekt.</p>
<p class="mt-4">Derfor satte vi os for at bygge ét enkelt dashboard, som:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>sporer nye konti hver måned og hele tragten, fra annoncevisning til projektoprettelse</li>
<li>viser annonceforbrug pr. platform og besøg på landingssider pr. kanal</li>
<li>henter data fra HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn og Google Ads</li>
<li>kun lader vores eget team logge ind med virksomhedens single sign-on</li>
</ul>
<p class="mt-4">Inde i løsningen har hver person én af tre roller:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Rolle</th><th class="py-3 px-4 font-bold border-b border-gray-200">Hvem</th><th class="py-3 px-4 font-bold border-b border-gray-200">Hvad de kan gøre</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">Teamet, der bygger dashboardet</td><td class="py-3 px-4">Alt: forbinde og synkronisere datakilder, redigere data og klargøre tallene til ledelsen</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">Ledelsen og alle, der har brug for tallene</td><td class="py-3 px-4">Se alle målinger</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">Marketingteamet</td><td class="py-3 px-4">Alt det, en læser kan, plus annonceindlæseren: upload en annonce én gang og udgiv den til Meta, LinkedIn og Google Ads</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Trin 1: Design det i think4ever</h2>
<p>Vi begyndte ikke i en kodeeditor. Vi begyndte i think4ever med Design ud fra hensigt.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Beskriv målet.</strong> Vi skrev ned, hvilke målinger vi ønskede, hvordan de skulle opdeles i sektioner, hvem der skulle bruge dashboardet, og hvordan "færdig" ser ud.</li>
<li><strong>Afklar de store beslutninger først.</strong> think4ever bragte de åbne spørgsmål frem på forhånd: hvor ofte data opdateres, hvilken database der skal bruges, hvordan en aktiv bruger defineres, og hvordan hver datakilde forbindes.</li>
<li><strong>Besvar kravspørgsmålene.</strong> Over tre runder låste vi definitioner af målinger, datointervaller og adgangsregler fast. Vi lod kun AI'en vælge dér, hvor et valg var underordnet.</li>
<li><strong>Godkend blueprintet.</strong> Vi gennemgik mål, roller, regler, arbejdsgange og tekniske beslutninger og klikkede på Approve &amp; Build.</li>
<li><strong>Gennemgå skærmene.</strong> think4ever genererede alle ni skærme, fra login til tidslinjenoter. Vi tjekkede dem i Preview Designs og rettede mangler, før der fandtes nogen kode.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Krav: mål, roller og funktioner, aftalt før nogen kode." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Krav: mål, roller og funktioner, aftalt før nogen kode.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Blueprintet i think4ever: hver skærm og blok i dashboardet." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Blueprintet i think4ever: hver skærm og blok i dashboardet.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="De ni genererede skærme, klar til gennemgang." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">De ni genererede skærme, klar til gennemgang.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Skærmen Data Sources som designet i think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Skærmen Data Sources som designet i think4ever.</figcaption>
</figure>
<p class="mt-4">Resultatet var én fælles sandhedskilde: hver måling defineret og hver skærm aftalt. Det var det, der gjorde næste trin hurtigt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Trin 2: Giv designet videre til Cursor</h2>
<p>Med designet godkendt lod vi Cursor skrive koden. Cursor læser designet direkte fra think4ever over MCP, så intet går tabt i en copy-paste-specifikation. Vores <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP-dokumentation</a> forklarer, hvordan man forbinder Claude, Codex og Cursor.</p>
<p class="mt-4"><strong>Forbind Cursor én gang.</strong> Åbn MCP &amp; Tools i projektet og opret et adgangstoken. Tilføj think4ever-serveren til Cursors MCP-indstillinger, genstart Cursor og tjek, at think4ever-værktøjerne indlæses. Trinene er de samme som i vores vejledning <a href="/da/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Design i Think, kod i Codex</a>.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="think4ever giver dig opsætningskoden til Cursor. Dit token vises kun én gang." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever giver dig opsætningskoden til Cursor. Dit token vises kun én gang.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="think4ever forbundet i Cursor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever forbundet i Cursor.</figcaption>
</figure>
<p class="mt-4"><strong>Kopiér byggeinstruksen.</strong> Klik på Build UI i UI Designs og kopiér instruksen. Den beder agenten hente konceptet, de tekniske krav og skærmdesignene, før den skriver nogen kode.</p>
<p class="mt-4"><strong>Start i en tom mappe.</strong> Vi åbnede en ny mappe i Cursor, indsatte instruksen og lod Cursor hente designet.</p>
<p class="mt-4">Derfra byggede Cursor en Node.js- og Express-app med en MySQL-database og en almindelig JavaScript-frontend. Den koblede datakilderne sammen og byggede hver skærm ud fra de godkendte design. Byggeriet kører i Cursor, så det bruger ingen think4ever-credits.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor bygger dashboardet ud fra designet i think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor bygger dashboardet ud fra designet i think4ever.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">At bringe koden tilbage</h3>
<p>For at holde design og kode i takt forbandt vi projektet til GitHub gennem think4evers versionsstyring. Ét push fra Cursor og ét pull i think4ever, og think4ever læste koden og kortlagde det, Cursor havde bygget.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Dashboardets kode på GitHub." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Dashboardets kode på GitHub.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="think4ever læser koden tilbage og kortlægger den mod designet." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever læser koden tilbage og kortlægger den mod designet.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Sådan hænger delene sammen: hver datakilde lander i én database, før dashboardet læser den." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Sådan hænger delene sammen: hver datakilde lander i én database, før dashboardet læser den.</figcaption>
</figure>
<p class="mt-4">think4ever kontrollerede også koden mod vores egne byggeregler. Den markerede, at alle API-ruter ligger i én serverfil i stedet for separate mapper. Det er fint til et internt værktøj indtil videre, og vores gennemgang af produktionshærdning vil fortælle os, om vi skal opdele det, før det vokser.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Trin 3: Tjek det op imod designet</h2>
<p>Fordi designet bor i think4ever, har "er det færdigt?" et klart svar. Vi bad Cursor tjekke sit arbejde mod blueprintet:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>hver skærm i designene har en side</li>
<li>målingernes definitioner i koden matcher det, vi aftalte</li>
<li>roller håndhæves: læsere kan ikke redigere data eller synkronisere kilder</li>
<li>hvert diagram har tomme tilstande, indlæsningstilstande og fejltilstande</li>
<li>tests og byg består fra en ren checkout</li>
</ul>
<p class="mt-4">Når koden drev væk fra sporet, diskuterede vi ikke med agenten. Vi bad den genindlæse de relevante skærme og regler fra think4ever og lukke hullet. Når vi ville ændre noget, ændrede vi det i designet først og lod derefter Cursor genbygge ud fra den opdaterede instruks.</p>
<p class="mt-4">Fra den første prompt til et dashboard, teamet bruger hver dag, tog det to dage — inklusive de ændringer, teammedlemmer lavede parallelt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ét design, mange kodningsagenter</h2>
<p>Dashboardet er ikke et enkeltstående tilfælde. Hvert internt værktøj, vi bygger, følger det samme kredsløb: design i think4ever, byg med den AI-kodningsagent der passer til opgaven, og tjek resultatet mod designet.</p>
<p class="mt-4">Det lader os vælge agent pr. projekt uden at ændre måden, vi arbejder på: Cursor når vi vil blive i editoren, Codex til lange autonome kørsler, og Claude til at gennemgå et værktøj og finde huller i dets logik. For at bruge Claude Code som bygger i stedet, se vores vejledning <a href="/da/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Design i Think, kod i Claude</a>. Designet, reglerne og tjeklisten forbliver de samme.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Ét design i think4ever fodrer enhver kodningsagent." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Ét design i think4ever fodrer enhver kodningsagent.</figcaption>
</figure>
<p class="mt-4">Andre værktøjer, vi har bygget på denne måde, omfatter et værktøj til vores tidlige byggerprogram samt Research Hub, der holder styr på, hvad vi har lavet, og hvad der stadig mangler.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hvad vi lærte</h2>
<p><strong>Definer målinger før koden.</strong> De fleste dashboardfejl er definitionsfejl. At fastlægge, hvad der tæller som en aktiv bruger under kravfasen, sparede os for omarbejde.</p>
<p class="mt-4"><strong>Ændr designet, ikke prompten.</strong> Når noget skal ændres, opdater det i think4ever og genbyg. Designet forbliver sandhedskilden.</p>
<p class="mt-4"><strong>Hold instruksen frisk.</strong> Kopiér den igen, hver gang du ændrer designet eller skifter projekt, ellers arbejder agenten ud fra en gammel version.</p>
<p class="mt-4"><strong>Behandl tokens som adgangskoder.</strong> Hold dem ude af kode og skærmbilleder, og tilbagekald ethvert, der lækker.</p>
<p class="mt-4"><strong>Brug hvert værktøj til det, det er bedst til.</strong> Der findes flere AI-agenter end nogensinde før. Kunsten er at vide, hvilken der passer til hver opgave, og koble dem sammen. think4ever gør den forbindelse nem og forhindrer konteksten i at gå tabt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Prøv det selv</h2>
<p>Vælg ét internt værktøj, du har udskudt. Design det i think4ever, forbind din foretrukne kodningsagent og lad den bygge ud fra instruksen. Du kan <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">starte gratis</a> med 500 credits.</p>
<p class="mt-4">Vil du have opsætningen trin for trin? Se vores vejledning <a href="/da/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Design i Think, kod i Codex</a>. De samme trin virker i Cursor.</p>
</section>
</div>
