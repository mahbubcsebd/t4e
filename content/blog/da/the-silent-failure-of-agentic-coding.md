---
title: "Spec-drift: Den stille fejl i agentisk kodning"
description: "Kontekst er ikke overholdelse: hvorfor kodningsagenter kræver design som deres harness, og hvordan Gap Analysis bringer koden tilbage til hensigten."
date: "23. november 2026"
readTime: "6 min læsning"
category: "Produkt"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>At give en kodningsagent detaljeret kontekst — selv et komplet design — betyder ikke, at den bygger den applikation, du havde til hensigt. Den vil bygge noget, der kører, mens den lydløst driver væk fra specifikationen. Vi kalder dette spec-drift, og agenten er ikke den, der fortæller dig om det.</p>
<p class="mt-4">Vi byggede think4ever Gap Analysis, vores nyeste funktion, til at fange det. Her er, hvad den fandt på et rigtigt projekt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hvad vi fandt</h2>
<p>Vi forbandt et rigtigt kundeprojekt til Claude Code gennem Think MCP-serveren. Hele designet lå klar til agenten: mere end 100 skærme, 34 forretningsflows, 92 forretningsregler, 26 roller og 126 dataobjekter. Claude Code læste det og byggede appen fase for fase.</p>
<p class="mt-4">Derefter målte vi koden op imod designet. Den første analyse af én fase fandt 72% af designet i koden. Den første analyse af næste fase fandt 8%.</p>
<p class="mt-4">Det skyldtes ikke en svag prompt eller en manglende specifikation. Agenten havde alt. Hullerne er af den slags, der ser færdige ud og ikke er det:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Skærme og felter der manglede, mens hovedskærmene virkede.</li>
<li>Flows der stoppede ved solskinsscenariet, hvor undtagelser, godkendelser og senere trin aldrig blev bygget.</li>
<li>Forretningsregler der ikke blev håndhævet, selvom de stod i det design, agenten læste.</li>
<li>Funktioner med de rigtige navne og tomme kroppe, som ser færdige ud i en opsummering.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hvorfor det sker</h2>
<p>Dette er ikke en fejl i ét bestemt værktøj. Sådan fungerer nutidens kodningsagenter:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>De optimerer for "det kører".</strong> Compilere, tests og browseren fortæller agenten, at koden virker. Intet fortæller den, at koden er komplet.</li>
<li><strong>Konteksten driver, så koden driver væk fra specifikationen.</strong> Et rigtigt design er stort. Over en lang session falder dele af det ud af agentens arbejdshukommelse, og plausible antagelser fylder hullerne ud. Kontekstdrift er årsagen; spec-drift er resultatet.</li>
<li><strong>"Færdig" selvrapporteres.</strong> Agenten beslutter selv, hvornår den stopper, og giver sit eget arbejde karakter.</li>
</ul>
<p class="mt-4">Fart og kontekst er ikke overensstemmelse. Spec-drift er lydløs: uden en uafhængig kontrol op imod designet forbliver kløften mellem "det kører" og "det er det, vi havde til hensigt" usynlig, indtil brugerne finder den.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Designet er harnesset</h2>
<p>Det er det stærkeste argument for at designe først. Uden et design er agentisk kodning ad hoc: agenten opfinder skærme, data og flows undervejs, og ingen kan sige, hvad der mangler, fordi intet definerer, hvad der burde være der.</p>
<p class="mt-4">Med et design i think4ever har "færdig" en definition. Men at udlevere designet til agenten giver den kun kontekst. Et harness har også brug for et feedback-loop, der måler koden mod designet og sender hullerne tilbage. Det er det, Gap Analysis tilføjer.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Introduktion til think4ever Gap Analysis</h2>
<p>Gap Analysis er vores nyeste think4ever-funktion. Den viser, hvad der er bygget, og hvad der stadig mangler: den sammenligner dit think4ever-design med koden i dit projekt og sætter en procentdel på hver eneste del.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Hver del af designet bliver scoret:</strong> skærme helt ned til hvert felt og hver knap, forretningsflows trin for trin, dataobjekter, forretningsregler, API-endpoints, roller og mere. Rød betyder stort set manglende, orange betyder delvist bygget, grøn betyder bygget.</li>
<li><strong>Hver score har en begrundelse:</strong> hvad der blev fundet, hvad der mangler, og selve koden med hullet markeret.</li>
<li><strong>Fund bliver til opgaver:</strong> "Create tasks from the findings" lægger hvert hul på opgavetavlen med en underopgave for hvert manglende punkt.</li>
<li><strong>Det virker fra din kodningsagent:</strong> Claude Code, Cursor eller Codex kan starte en analyse, læse hullerne og rette dem over MCP, f.eks. "Luk hullerne i denne opgave og tjek den igen."</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Det lukkede kredsløb</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">Design &rarr; Byg &rarr; Bring koden tilbage &rarr; Gap Analysis &rarr; Opgaver &rarr; Ret &rarr; Tjek igen</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>Design i think4ever:</strong> koncept, flows, data, regler og UI-skærme.</li>
<li><strong>Byg</strong> med Claude Code over MCP, eller Cursor, Codex eller think4ever-agenterne.</li>
<li><strong>Bring koden tilbage</strong> i think4ever og kør Gap Analysis mod designet.</li>
<li><strong>Opret opgavelisten</strong> ud fra fundene.</li>
<li><strong>Giv opgaverne til Claude Code</strong> til udbedring, og bring derefter den rettede kode tilbage.</li>
<li><strong>Tjek igen</strong> og gentag, indtil de dele, der betyder noget, er grønne.</li>
</ol>
<p class="mt-4">Kodningsagenten udfører arbejdet. Designet afgør, hvornår det er færdigt.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">I praksis: et rigtigt projekt gennem cyklussen</h2>
<p>Skærmbillederne nedenfor stammer fra et virkeligt kundeprojekt — et produktions-ERP designet i think4ever og kodet af Claude Code over MCP — der går gennem denne cyklus. Identificerende detaljer er sløret.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Fase</th><th class="py-3 px-4 font-bold border-b border-gray-200">Første analyse</th><th class="py-3 px-4 font-bold border-b border-gray-200">Efter lukning af huller</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Fase 2</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">94% én dag senere</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Fase 3</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%, derefter 95% to dage senere</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Gap Analysis i think4ever: hver analyse gemt efter dato og fase med score for hver del af designet." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Hver analyse gemmes efter dato og fase: Fase 3 gik fra 8% til 87% til 95%, og Fase 2 fra 72% til 94%.</figcaption>
</figure>
<p class="mt-4">Ved 95% var hvert eneste af de 90 elementer i fasen bygget. Alligevel fandt analysen stadig det, der betyder mest: forretningsregler. Bekræftelse af en skæreplan låste den ikke som designet, og reglen "ingen farveblanding i et udlæg" havde ingen afvisningssti i koden. Det er den slags huller, der består en demo og fejler i produktion — og agentens egen fornemmelse af "færdig" markerede dem ikke.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="Gap Analysis-resultatet på 95%: 90 elementer tjekket med de resterende regelhuller fremhævet i opsummeringen." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">95%-analysen: 90 elementer tjekket op imod mere end 1.100 filer, med de resterende regelhuller fremhævet i opsummeringen.</figcaption>
</figure>
<p class="mt-4">De 65 resterende åbne punkter blev til 65 opgaver med 53 underopgaver uden at køre en agent eller bruge credits. Opgaverne gives til Claude Code til rettelse, koden kommer tilbage, og Gap Analysis tjekker den igen.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="Dialogen Opret opgaver ud fra fundene, der omdanner 65 åbne punkter til 65 opgaver med 53 underopgaver." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Opret opgaver ud fra fundene: hvert hul bliver en opgave til teamet eller kodningsagenten.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hovedpointen</h2>
<p>Bed ikke en kodningsagent om at vurdere, om den byggede det, du havde til hensigt. Giv den et design, og mål derefter koden op imod det design — hver gang.</p>
<p class="mt-4">Kodningsagenter er hurtige og dygtige, og et design over MCP gør dem langt bedre. Men selv med fuld kontekst leverer de ikke pålideligt den tilsigtede applikation. Design definerer, hvad "færdig" betyder. Gap Analysis måler det, gør hullerne til opgaver og lukker kredsløbet, indtil koden stemmer overens med designet.</p>
<p class="mt-4">Prøv think4ever Gap Analysis på dit eget projekt: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Lær mere</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Dokumentation for Gap Analysis</a>: sådan kører du en analyse, læser resultaterne og lukker hullerne</li>
<li><a href="/da/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Vejledning: Design i Think, kod i Claude</a>: forbind Claude Code til dit think4ever-design over MCP</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP med Claude Code</a>: opsætning og værktøjer</li>
<li><a href="/da/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">Whitepaper: Think Design, Redefinering af AI-kodningsharnesset</a>: hvorfor design er harnesset</li>
<li><a href="/da/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Arkitektur-først agentisk udvikling med think4ever</a></li>
<li><a href="/da/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">Sæt blueprintet i arbejde</a>: brug af think4ever-designartefakter i hele SDLC</li>
</ul>
</section>
</div>
