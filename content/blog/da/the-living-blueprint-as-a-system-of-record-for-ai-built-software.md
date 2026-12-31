---
title: "Kontekst er ikke hensigt: Det levende blueprint som system of record for AI-bygget software"
seoTitle: "Kontekst er ikke hensigt: Levende blueprint for AI-software"
description: "Hvordan et levende, godkendt blueprint supplerer AI-kodningsagenter og adskiller sig fra kodesøgning og repo-wikier som dokumentation."
date: "20. oktober 2026"
readTime: "8 min læsning"
category: "Arkitektur"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kontekst er ikke hensigt: Det levende blueprint som system of record for AI-bygget software</h2>
<p class="text-lg font-medium text-gray-700 mb-6">Hvordan et levende, godkendt blueprint supplerer AI-kodningsagenter, og hvorfor det er en anden kategori end kodesøgning og automatisk genererede repository-wikier. Tænk på det som levende dokumentation til AI-bygget software.</p>

<p>AI gjorde kode billig. Den gjorde ikke koden rigtig.</p>

<p class="mt-4">En udvikler kan nu bede Claude Code eller Cursor om en rabatfunktion på ordreskærmen og have et fungerende endpoint, en UI og tests på én session. Den svære del har flyttet sig. Spørgsmålet er ikke længere &ldquo;kan vi skrive det her?&rdquo;, men &ldquo;er det her det, vi aftalte at bygge, passer det til resten af systemet, og kan vi bevise, at det er sikkert at sende ud?&rdquo; Kodningsagenter arbejder ud fra det, der ligger i deres session. Mennesker ser hver deres udsnit af systemet. Ingen af parterne har en fælles, godkendt optegnelse over, hvad systemet skal være.</p>

<p class="mt-4">Den optegnelse er det, Think4Ever kalder det <strong>levende blueprint</strong>. Dette indlæg forklarer, hvad der er i det, hvad hver rolle i et leveranceteam bruger det til, hvordan det kobles til de kodningsagenter, teams allerede bruger, og hvorfor det er en anden kategori end kodeintelligensværktøjer som Sourcegraph og DeepWiki, selvom alle tre kan besvare spørgsmål om en kodebase.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hvad det levende blueprint er</h2>
<p>Hvert Think4Ever-projekt producerer det samme sæt sammenhængende, gennemgåelige artefakter, uanset om det starter fra en sætning om forretningshensigt (<strong>Design ud fra hensigt</strong>) eller fra et eksisterende repository (<strong>Analyser eksisterende kode</strong>). Der er tretten artefakter fordelt på fem familier:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Familie</th>
<th class="px-6 py-3 border border-gray-200">Artefakter</th>
<th class="px-6 py-3 border border-gray-200">Spørgsmålet det besvarer</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Hensigt</td>
<td class="px-6 py-4 border border-gray-200">Krav, Konceptkort, Funktionel arkitektur</td>
<td class="px-6 py-4 border border-gray-200">Hvad bygger vi, og til hvem?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Adfærd</td>
<td class="px-6 py-4 border border-gray-200">Forretningsflows, Forretningsregler, Roller og rettigheder</td>
<td class="px-6 py-4 border border-gray-200">Hvordan skal det virke, og hvad skal altid være sandt?</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Struktur</td>
<td class="px-6 py-4 border border-gray-200">Dataobjekter, Integrationskort og API'er, Teknisk arkitektur og diagrammer</td>
<td class="px-6 py-4 border border-gray-200">Hvad består det af, og hvor går data hen?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Oplevelse</td>
<td class="px-6 py-4 border border-gray-200">UI-design</td>
<td class="px-6 py-4 border border-gray-200">Hvad vil folk se?</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Levering og kvalitetssikring</td>
<td class="px-6 py-4 border border-gray-200">Kravdokumenter, Køreplan og byggeplan, Rapport om produktionsparathed</td>
<td class="px-6 py-4 border border-gray-200">Hvad sender vi ud, i hvilken rækkefølge, og er det klar?</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Tre egenskaber gør det til mere end dokumentation:</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>Det er godkendt, ikke bare genereret.</strong> Krav udarbejdes af ThinkBrain ud fra dit mål og dine svar og gennemgås, tilpasses og godkendes derefter af mennesker. Forretningsregler formuleres i klart sprog og som et kort udtryk med type, alvorlighed og adfærd ved brud. En regel som &ldquo;Brugernavn er den unikke forretningsnøgle&rdquo; bærer udtrykket <code>!exists(user, user.username)</code>, kobler til registrerings- og profilflows og angiver en 400-afvisning, hvis den brydes. Det er noget, en forretningsejer kan underskrive, og en tester kan udføre.</li>
<li><strong>Det er forbundet.</strong> Konceptblokke linker til skærme, flows, dataobjekter og regler. Ændr en blok, og du kan se, hvilke flows, regler og objekter den berører, før noget bliver kodet.</li>
<li><strong>Det er levende i begge retninger.</strong> At starte fra kode genskaber blueprintet for systemer, der aldrig havde ét. At starte fra hensigt skaber blueprintet før koden. Uanset vejen bringer en ny scanning efter eksterne kodeændringer blueprintet tilbage i takt, og kravdokumenter regenereres ud fra den aktuelle tilstand med ét klik på Genbyg.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="Koncept klar-resumé: ét afsnit om hensigt frembragte 75 blueprint-elementer til en AI-pensionsplanlægger" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Koncept klar-resumé: ét afsnit om hensigt frembragte 75 blueprint-elementer til en AI-pensionsplanlægger.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ét blueprint, seks personaer</h2>
<p>De samme artefakter tjener vidt forskellige mennesker. Det, der adskiller dem, er deres første klik.</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Udviklere: &ldquo;Stop med at genforklare dit produkt til hver eneste agent.&rdquo;</h3>
<p>Udviklerens smertepunkt er de første tyve minutter af hver agentsession: at genbeskrive datamodellen, reglerne og skærmene, og derefter fange agenten, når den opfinder et skema eller ødelægger et kald. Når blueprintet er forbundet over MCP, henter agenten konceptet, dataobjekterne, reglerne og det planlagte UI i stedet for at gætte sig frem. På et arvet repository læser udvikleren blokresuméer og forretningsflows, før der læses kode.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Åbner først:</strong> Konceptkort og resuméer, Dataobjekter, Forretningsregler, UI-design. <strong>Resultat:</strong> mindre gentagen prompting og omarbejde, agenter der stopper med at opfinde skemaer, og hurtigere onboarding — direkte i den editor, de allerede bruger.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Arkitekter og tech leads: &ldquo;Din arkitektur håndhævet på tværs af hver agent.&rdquo;</h3>
<p>Når ti agenter skriver kode parallelt, driver arkitekturen én session ad gangen, og diagrammer tegnet én gang er forældede ved næste sprint. Blueprintet gør ERD'et, API-kontrakterne, integrationskortet og de navngivne regler til den sandhedskilde, som alle agenter læser. Påvirkning tjekkes i blueprintet, før en ændring godkendes, og produktionshærdning kører før hver udgivelse.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Åbner først:</strong> Teknisk arkitektur, Dataobjekter, Integrationskort, Konceptkort. <strong>Resultat:</strong> arkitektur der håndhæves frem for blot at være dokumenteret, og sikrere refaktorering og modernisering af legacy-systemer.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Produkt- og forretningschefer: &ldquo;Godkend hensigten. Vid, at den blev bygget.&rdquo;</h3>
<p>Krav glider fra hinanden mellem slides, tickets og kode, og der er sjældent en måde at tjekke, at det, der blev lanceret, matcher det, der blev godkendt. Chefer arbejder i klart sprog: mål, flows med succes- og fejlspor, regler med alvorlighedsgrad og en klikbar UI-forhåndsvisning. De godkender byggeplanen fase for fase, og hver regel spores tilbage til den kode, den styrer.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Åbner først:</strong> Krav, Forretningsflows, Forretningsregler, UI-design. <strong>Resultat:</strong> det, der leveres, matcher det, der blev godkendt, med færre sene overraskelser.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA, sikkerhed, risiko og compliance: &ldquo;Gennemgå systemet, ikke kun diffen.&rdquo;</h3>
<p>Reviewere bliver i stigende grad bedt om at godkende AI-bygget kode, ingen har dokumenteret. Blueprintet giver dem forretningsflows, hvis fejlspor er færdige testskitser, regler hvis brudadfærd udgør det forventede resultat, en rolle- og rettighedsmatrix til at teste én rolle ad gangen, dataflow- og sikkerhedsdiagrammer samt en parathedsrapport med fund rangeret efter alvorlighed.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Åbner først:</strong> Forretningsflows, Forretningsregler, Roller og rettigheder, Parathedsrapport. <strong>Resultat:</strong> dokumentation til gennemgang og revision samt synlighed i kode, de ikke selv har skrevet.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Forretningsledere: &ldquo;Skaler AI-udvikling uden at miste kontrollen.&rdquo;</h3>
<p>CIO'er, CTO'er og CFO'er finansierer AI-værktøjer og outsourcet leverance uden klart udsyn til, om resultatet er sammenhængende eller sikkert, og med systemviden låst hos enkeltpersoner, leverandører og chathistorik. Blueprintet er én styret optegnelse på tværs af teams, leverandører og agenter. Ledere tjekker parathedsscore og vurdering på hver release candidate, læser konceptresuméet og efterspørger køreplanens faser før budgettet snarere end efter.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Åbner først:</strong> Rapport om produktionsparathed, Kravdokumenter, Køreplanens faser. <strong>Resultat:</strong> afkast på AI-investeringer med kontrol og viden, der bliver i virksomheden.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Konsulent- og leverancepartnere: &ldquo;Forstå, kodificer, byg, styr.&rdquo;</h3>
<p>Partnere gentager afdækning på hvert nyt opdrag og mister kontekst mellem rådgivnings- og leveranceteams. Med blueprintet kortlægger de en kundes eksisterende system i den første uge, aftaler scope på blueprintet i stedet for i slides og overleverer blueprintet og de genopbyggede specifikationer sammen med koden.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Åbner først:</strong> Funktionel arkitektur, Kravdokumenter, Byggeplan. <strong>Resultat:</strong> en gentagelig metode solgt som et resultat, hvor viden overføres til kunden.</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">Én ændring, alle personaer i loopet</h3>
<p class="text-sm leading-relaxed text-gray-700">Personaerne mødes om én enkelt ændring. En salgschef for drift godkender en regel: enhver ordre med mere end 15% rabat kræver godkendelse fra en salgschef, og godkendelsen logges på ordren. Uger senere beder en udvikler Claude Code om at tilføje mængderabatter for partnerordrer afgivet via API'et; agenten læser reglen over Think MCP. Dens forslag tildeler rabatter på op til 25% automatisk på API-sporet, så Think4Ever markerer konflikten og viser dens påvirkning på pris-API'et, ordreskærmen, godkendelsesnotifikationerne og testsene. Arkitekten gennemgår påvirkningen, retter den og godkender den. Ledelse og sikkerhed ser beslutningen registreret, og hærdning køres igen før udgivelse. Intet genforklares, og intet sendes ud uden godkendelse.</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hvordan blueprintet supplerer Claude Code og Cursor</h2>
<p>Think4Ever forsøger ikke at erstatte kodningsagenten. Claude Code besvarer &ldquo;hvordan skriver jeg den her kode?&rdquo; Think4Ever besvarer &ldquo;hvad bør dette system være?&rdquo; De to forbindes via Model Context Protocol, den åbne standard som både <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a> og <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> bruger til at forbinde til eksterne værktøjer og datakilder [<a href="#source-1" aria-label="1 – Anthropic: Connect Claude Code to tools via MCP" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor): Model Context Protocol (MCP)" class="text-blue-600 hover:underline">2</a>].</p>

<p class="mt-4"><strong>Mekanikken.</strong> Du forbinder din agent til et projekt én gang via <em>MCP &amp; Tools</em>. Think MCP leverer derefter blueprintet til enhver MCP-klient: Claude Code, Cursor, Codex, Windsurf og andre. Agenten læser koncepter, flows, regler, dataobjekter og skærme som strukturerede data. Eksterne agenter kører på dit eget abonnement og forbruger ikke Think4Ever-credits.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCP leverer blueprintet til enhver MCP-klient" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCP leverer blueprintet til enhver MCP-klient.</figcaption>
</figure>

<p><strong>Hvad der ændrer sig i praksis.</strong> I én dokumenteret Claude Code-session bad udvikleren agenten om at bygge brugergrænsefladen lokalt. Agenten designede intet selv: den hentede 21 færdige skærme som strukturerede data med sidemarkup, ét globalt stylesheet og en skriftlig designkontrakt og havde en navigerbar app kørende på localhost. Da den dernæst blev bedt om servermetoderne, hentede den et ERD med 23 entiteter og de navngivne forretningsregler og kodede direkte op imod dem uden nogen genforklaring. En forkortet, simuleret version af denne session findes i <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">Én specifikation, hver agent: Saml det agentiske udviklerøkosystem via Think4Ever og MCP</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">Hvor hvert værktøj står stærkest</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Opgave</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Levende Blueprint</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Skrive, refaktorere og teste kode</td>
<td class="px-6 py-4 border border-gray-200">Primær</td>
<td class="px-6 py-4 border border-gray-200">Leverer specifikationen at bygge op imod</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Hukommelse om produktet</td>
<td class="px-6 py-4 border border-gray-200">En frisk kontekst i hver session plus instruktionsfiler, udvikleren skriver: <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a> til Claude Code, <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> til Cursor [<a href="#source-3" aria-label="3 – Anthropic: How Claude remembers your project (CLAUDE.md and auto memory)" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor): Rules" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">En vedvarende, gennemgået model delt af enhver agent og person</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Hvem kan læse og ændre den</td>
<td class="px-6 py-4 border border-gray-200">Udviklere</td>
<td class="px-6 py-4 border border-gray-200">Udviklere, arkitekter, chefer, QA, sikkerhed, ledelse, partnere</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Forretningsregler og acceptkriterier</td>
<td class="px-6 py-4 border border-gray-200">Det, der nu står i prompten eller koden</td>
<td class="px-6 py-4 border border-gray-200">Navngivne, godkendte regler med alvorlighed og adfærd ved brud</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Planlægning af arbejdet</td>
<td class="px-6 py-4 border border-gray-200">Agent planlægger pr. opgave</td>
<td class="px-6 py-4 border border-gray-200">En byggeplan efter køreplanens faser, hvor hvert trin nævner sider, API'er, data, agent og målskærm; intet kører før bekræftelse</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Klarhed til udgivelse</td>
<td class="px-6 py-4 border border-gray-200">Tests, som agenten skriver</td>
<td class="px-6 py-4 border border-gray-200">39 tjek på tværs af 9 søjler, vurderet A til E, med Ret fund sendt tilbage til din agent over MCP</td>
</tr>
</tbody>
</table>
</div>

<p>Kredsløbet løber i begge retninger. Hærdningsfund sendes til Claude Code eller Cursor via <em>Fix findings</em>. Kode ændret uden for Think4Ever scannes på ny, så blueprintet forbliver opdateret. Teams beholder den editor, agent og model, de foretrækker; blueprintet er det, der består uændret, når disse skifter.</p>

<p class="mt-4"><strong>Et praktisk tip fra guiden:</strong> byg skærm for skærm op imod det planlagte UI. Teams, der springer UI-design over, lader kodningsværktøjet opfinde skærmene, og det ses.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hvordan det adskiller sig fra kodesøgning og repository-wikier</h2>
<p>Sourcegraph og DeepWiki er gode produkter, og de besvarer reelle spørgsmål. Det er værd at være præcis omkring, hvilke spørgsmål.</p>

<p class="mt-4"><strong>Sourcegraph</strong> er en enterprise-platform til kodesøgning og kodeintelligens. Dens <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Enterprise-plan</a> dækker &ldquo;søgning og navigation på tværs af hele din kodebase,&rdquo; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a> (&ldquo;et agentisk kodesøgningsværktøj, der forstår spørgsmål i naturligt sprog om din kodebase&rdquo;), <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a> til &ldquo;storskala kodeændringer på tværs af mange repositories og kodeværter,&rdquo; og en <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP-server</a>, der forbinder agenter som <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>, Codex og <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> til instansens kodesøgning med single-tenant cloud eller self-hosted udrulning fra $16K om året [<a href="#source-5" aria-label="5 – Sourcegraph: Pricing (Enterprise plan)" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph: Sourcegraph MCP Server" class="text-blue-600 hover:underline">8</a>]. Hvis spørgsmålet er &ldquo;hvor bliver denne funktion kaldt på tværs af 4.000 repositories?&rdquo; eller &ldquo;skift dette API-kald overalt,&rdquo; er Sourcegraph bygget til det.</p>

<p class="mt-4"><strong>DeepWiki</strong>, fra Cognition (teamet bag Devin), <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">lancerede i maj 2025</a> for at &ldquo;omdanne ethvert offentligt GitHub-repo til opdateret dokumentation, du kan tale med, gratis&rdquo; [<a href="#source-9" aria-label="9 – Cognition: DeepWiki (announcement, May 2025)" class="text-blue-600 hover:underline">9</a>]. Ifølge <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Devins dokumentation</a> genererer det &ldquo;automatisk arkitekturdiagrammer, dokumentation og links til kildekoden&rdquo; [<a href="#source-10" aria-label="10 – Devin Docs: DeepWiki" class="text-blue-600 hover:underline">10</a>]. Dets <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP-server</a> giver agenter tre værktøjer (<code>read_wiki_structure</code>, <code>read_wiki_contents</code> og <code>ask_question</code>) og er gratis for offentlige repositories; private repositories går gennem en Devin-konto [<a href="#source-11" aria-label="11 – Devin Docs: DeepWiki MCP" class="text-blue-600 hover:underline">11</a>]. Hvis spørgsmålet er &ldquo;hjælp mig hurtigt med at forstå dette repository,&rdquo; er DeepWiki svær at slå.</p>

<p class="mt-6">Begge er <strong>kontekstmotorer</strong>. De læser den kode, der findes, og henter eller opsummerer den. Det levende blueprint er et <strong>system of record for hensigt</strong>. Forskellen viser sig fem steder.</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>Beskrivende over for normativ.</strong> En kontekstmotor fortæller dig, hvad koden gør. Blueprintet siger også, hvad systemet skal gøre, som godkendt af de personer, der står til ansvar for det. Når koden automatisk godkender partnerrabatter på op til 25%, og den godkendte regel sætter loftet ved 15% uden ledersamtykke, rapporterer en kontekstmotor trofast 25%. Blueprintet markerer konflikten.</li>
<li><strong>Afledt over for ejet.</strong> En wiki genereret ud fra kode regenereres ud fra kode; den kan ikke rumme en beslutning, koden endnu ikke afspejler. Blueprint-artefakter gennemgås, redigeres og godkendes af forretningsejere, arkitekter og sikkerhed, og de består, når koden ændrer sig.</li>
<li><strong>Kun brownfield over for begge retninger.</strong> Kodeintelligens kræver kode. Blueprintet kan starte fra ét afsnit om hensigt, før en eneste linje findes (i eksemplet med pensionsplanlæggeren: 23 konceptblokke, 20 dataobjekter, 11 forretningsflows, 9 forretningsregler, 8 integrationer og 4 roller), eller fra et eksisterende repository. Begge dele lander i den samme model.</li>
<li><strong>Udviklermålgruppe over for alle roller.</strong> Søgeresultater og kodekoblede wikier er skrevet til udviklere. Blueprintet præsenterer det samme system som et flow for analytikeren, regler for forretningsejeren, en rettighedsmatrix for sikkerhed, et ERD for udvikleren og en parathedskarakter for lederen.</li>
<li><strong>Svar over for governance.</strong> Kontekstmotorer hjælper dig med at besvare et spørgsmål eller foretage en ændring. Blueprintet tilføjer trinene omkring ændringen: påvirkning vist før udførelse, en byggeplan godkendt før agenter kører, og en produktionsparathedskontrol med eksporterbar evidens før udgivelse.</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">Kolonnerne for Sourcegraph og DeepWiki opsummerer de leverandørsider, der er citeret ovenfor [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>], kontrolleret 19. oktober 2026. &ldquo;Nej&rdquo; betyder, at de sider ikke beskriver en sådan funktion.</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Dimension</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Levende Blueprint</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Udgangspunkt</td>
<td class="px-6 py-4 border border-gray-200">Eksisterende kode i enterprise-skala</td>
<td class="px-6 py-4 border border-gray-200">Et eksisterende repository</td>
<td class="px-6 py-4 border border-gray-200">Forretningshensigt eller eksisterende kode</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kerneoutput</td>
<td class="px-6 py-4 border border-gray-200">Søgeresultater, kodegraf, storskala-redigeringer</td>
<td class="px-6 py-4 border border-gray-200">Genereret wiki, diagrammer, kildekoblet Q&amp;A</td>
<td class="px-6 py-4 border border-gray-200">13 sammenhængende artefakter: krav, flows, regler, roller, data, arkitektur, UI, planer, parathed</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Sandhedskilde</td>
<td class="px-6 py-4 border border-gray-200">Koden</td>
<td class="px-6 py-4 border border-gray-200">Koden</td>
<td class="px-6 py-4 border border-gray-200">Godkendt hensigt, holdt synkroniseret med koden</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Forretningsregler</td>
<td class="px-6 py-4 border border-gray-200">Findes i kode, hvis du leder efter dem</td>
<td class="px-6 py-4 border border-gray-200">Forklares, hvis de findes i koden</td>
<td class="px-6 py-4 border border-gray-200">Førsteklasses, godkendt, med alvorlighed og adfærd ved brud</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Primære brugere</td>
<td class="px-6 py-4 border border-gray-200">Udviklere, platformteams</td>
<td class="px-6 py-4 border border-gray-200">Udviklere</td>
<td class="px-6 py-4 border border-gray-200">Enhver leverancerolle</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Betjener agenter over MCP</td>
<td class="px-6 py-4 border border-gray-200">Ja</td>
<td class="px-6 py-4 border border-gray-200">Ja</td>
<td class="px-6 py-4 border border-gray-200">Ja</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Godkendelse og påvirkning før ændring</td>
<td class="px-6 py-4 border border-gray-200">Nej</td>
<td class="px-6 py-4 border border-gray-200">Nej</td>
<td class="px-6 py-4 border border-gray-200">Ja</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Gate for udgivelsesparathed</td>
<td class="px-6 py-4 border border-gray-200">Nej</td>
<td class="px-6 py-4 border border-gray-200">Nej</td>
<td class="px-6 py-4 border border-gray-200">39 tjek, 9 søjler, karakter A til E</td>
</tr>
</tbody>
</table>
</div>

<p>At servere kontekst til agenter over MCP er nu udbredt, og blueprintet påstår ikke at være ene om det. Det, det tilføjer, er, at den kontekst agenten modtager, er den kontekst forretningen har godkendt.</p>

<p class="mt-4">Disse værktøjer passer også sammen. En virksomhed kan bruge Sourcegraph til at søge i en stor kodeportefølje, DeepWiki til at orientere sig i en open source-afhængighed og det levende blueprint som den styrede specifikation for de produkter, den bygger og ændrer. Søgning fortæller dig, hvad der er der. Blueprintet fortæller dig, hvad der bør være der, og tjekker forskellen, før det sendes ud.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hvordan det ser ud gennem hele livscyklussen</h2>
<p>Blueprintet er ikke en designleverance, der bliver lagt på hylden. De fleste artefakter arbejder videre gennem byg, test og ændring.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Tidspunkt</th>
<th class="px-6 py-3 border border-gray-200">Uden et levende blueprint</th>
<th class="px-6 py-3 border border-gray-200">Med Think4Evers artefakter</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kickoff</td>
<td class="px-6 py-4 border border-gray-200">Krav i slides og tickets, fortolket forskelligt af hvert team</td>
<td class="px-6 py-4 border border-gray-200">Godkendte mål, roller, epics og historier, som hvert senere artefakt udledes af</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Designgennemgang</td>
<td class="px-6 py-4 border border-gray-200">Et diagram tegnet én gang, forældet ved næste sprint</td>
<td class="px-6 py-4 border border-gray-200">Koncept, flows, data og skærme genereret samlet og holdt forbundet</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Agentsession</td>
<td class="px-6 py-4 border border-gray-200">Den første del af hver session bruges på at genbeskrive datamodellen og reglerne</td>
<td class="px-6 py-4 border border-gray-200">Agenten henter skema, regler og skærme over MCP og bygger op imod dem</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Test</td>
<td class="px-6 py-4 border border-gray-200">Testcases reverse-engineered ud fra den kode, der blev skrevet</td>
<td class="px-6 py-4 border border-gray-200">Testcases taget ud fra godkendte flows og regelbrudsstier</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Udgivelse</td>
<td class="px-6 py-4 border border-gray-200">Go/no-go baseret på mavefornemmelse</td>
<td class="px-6 py-4 border border-gray-200">Parathedsscore, karakter og rangerede fund med rettelser givet til agenter</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ændring og onboarding</td>
<td class="px-6 py-4 border border-gray-200">Læs koden, spørg hvem der er tilbage</td>
<td class="px-6 py-4 border border-gray-200">Læs resuméer og flows, tjek påvirkning i blueprintet, scan igen for at følge med</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">To eksempler fra guiden til designartefakter gør dette konkret:</p>

<div class="space-y-4">
<p><strong>Gendannelse af et blueprint fra kode.</strong> Den offentlige OpenAPI Petstore, et Spring Boot-API uden designdokument, blev importeret fra GitHub (26 filer). Think4Ever genskabte 10 skærme, 10 forretningsflows, 11 forretningsregler, 6 dataobjekter, 4 roller og 4 moduler. Regler som &ldquo;Sessionstoken udløber én time efter udstedelse&rdquo; kom ud i klart sprog, klar til at en forretningsejer kunne bekræfte eller rette dem. Kilderepositoryet blev ikke ændret.</p>

<p><strong>Sikring af en udgivelse baseret på evidens.</strong> Natter, en React-beskedapp bygget med Lovable, så færdig ud. Parathedsgennemgangen læste 86 filer på under seks minutter og gav den scoren 57, Karakter D. Det vigtigste fund var manglende autorisation på serversiden: identiteten kom fra klienten, så enhver bruger kunne udgive sig for hvem som helst. Fundet gik til en agent gennem Ret fund i stedet for direkte i produktion.</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Rapport om produktionsparathed for Natter: 86 filer, score 57, Karakter D" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Rapport om produktionsparathed for Natter: 86 filer, score 57, Karakter D.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kom godt i gang</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>Vælg dit indgangspunkt.</strong> Start fra hensigt til et nyt produkt, eller peg <em>Analyser eksisterende kode</em> mod et repository og en branch til et eksisterende system.</li>
<li><strong>Gennemgå og godkend.</strong> Gå krav, flows og regler igennem med de personer, der står til ansvar for dem. Læs reglerne højt sammen med forretningsejeren; det er de beslutninger, der oftest forbliver implicitte.</li>
<li><strong>Forbind din agent.</strong> Tilføj Think MCP til Claude Code, Cursor eller Codex én gang, og bed agenten hente koncept, skema og regler, før den skriver kode.</li>
<li><strong>Sikring før udgivelse.</strong> Kør Production Hardening, send fejlede tjek tilbage til din agent og genbyg kravdokumenterne, så specifikationerne matcher det, der lanceres.</li>
</ol>

<p class="mt-6">Den fulde gennemgang med skærmbilleder for hver fase og persona findes i <a href="/da/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">guiden til designartefakter</a>.</p>

<p class="mt-4 font-semibold text-gray-800">AI-agenter skriver koden. Det levende blueprint holder den sammenhængende og styret.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Kilder</h2>
<p class="text-xs text-gray-400 mb-4">Leverandørsider blev kontrolleret den 19. oktober 2026.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Connect Claude Code to tools via MCP</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How Claude remembers your project (CLAUDE.md and auto memory)</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rules</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pricing (Enterprise plan)</a>&rdquo; &mdash; <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition, &ldquo;<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (announcement, May 2025)</a>&rdquo; &mdash; <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever, &ldquo;<a href="/da/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">Sæt blueprintet i arbejde (guide til designartefakter)</a>&rdquo; &mdash; <a href="/da/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/da/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>
