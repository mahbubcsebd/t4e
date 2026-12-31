---
title: "Kontext är inte intent: Levande blueprint för AI-mjukvara"
seoTitle: "Kontext är inte intent: Den levande blueprinten för AI-kod"
description: "Hur en levande, godkänd blueprint kompletterar AI-kodningsagenter och skiljer sig från kodsökning och genererade repo-wikis som levande dokumentation."
date: "20 oktober 2026"
readTime: "8 min läsning"
category: "Arkitektur"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kontext är inte intent: Den levande blueprinten som systemjournal för AI-byggd mjukvara</h2>
<p class="text-lg font-medium text-gray-700 mb-6">Hur en levande, godkänd blueprint kompletterar AI-kodningsagenter och varför den är en egen kategori skild från kodsökning och automatiskt genererade repository-wikis. Se det som levande dokumentation för AI-byggd mjukvara</p>

<p>AI gjorde kod billig. Den gjorde inte kod rätt.</p>

<p class="mt-4">En utvecklare kan nu be Claude Code eller Cursor om en rabattfunktion på orderskärmen och ha en fungerande ändpunkt, ett UI och tester på en enda session. Den svåra delen har flyttat. Frågan är inte längre &ldquo;kan vi skriva detta?&rdquo; utan &ldquo;är detta vad vi kom överens om att bygga, passar det ihop med resten av systemet och kan vi bevisa att det är säkert att skeppa?&rdquo; Kodningsagenter arbetar utifrån det som finns i deras session. Människor ser varsin del av systemet. Ingen av dem har en gemensam, godkänd dokumentation av vad systemet ska vara.</p>

<p class="mt-4">Den dokumentationen är vad Think4Ever kallar den <strong>levande blueprinten</strong>. Det här inlägget förklarar vad den innehåller, vad varje roll i ett leveransteam gör med den, hur den kopplas in i de kodningsagenter teamen redan använder och varför den utgör en helt annan kategori än kodintelligensverktyg som Sourcegraph och DeepWiki, trots att alla tre kan besvara frågor om en kodbas.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vad den levande blueprinten är</h2>
<p>Varje Think4Ever-projekt producerar samma uppsättning sammankopplade, granskningsbara artefakter, oavsett om det börjar från en mening affärsintent (<strong>Design from intent</strong>) eller från ett befintligt repository (<strong>Analyze existing code</strong>). Det finns tretton artefakter i fem familjer:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Familj</th>
<th class="px-6 py-3 border border-gray-200">Artefakter</th>
<th class="px-6 py-3 border border-gray-200">Frågan den avgör</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Intent</td>
<td class="px-6 py-4 border border-gray-200">Krav, konceptkarta, funktionell arkitektur</td>
<td class="px-6 py-4 border border-gray-200">Vad bygger vi, och för vem?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Beteende</td>
<td class="px-6 py-4 border border-gray-200">Affärsflöden, affärsregler, roller och behörigheter</td>
<td class="px-6 py-4 border border-gray-200">Hur ska det fungera, och vad måste alltid gälla?</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Struktur</td>
<td class="px-6 py-4 border border-gray-200">Dataobjekt, integrationskartor och API:er, teknisk arkitektur och diagram</td>
<td class="px-6 py-4 border border-gray-200">Vad består det av, och vart tar data vägen?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Upplevelse</td>
<td class="px-6 py-4 border border-gray-200">UI-designer</td>
<td class="px-6 py-4 border border-gray-200">Vad kommer användare att se?</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Leverans och kvalitetssäkring</td>
<td class="px-6 py-4 border border-gray-200">Kravdokument, vägkarta och byggplan, produktionsberedskapsrapport</td>
<td class="px-6 py-4 border border-gray-200">Vad skeppar vi, i vilken ordning, och är det redo?</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Tre egenskaper gör den till mer än dokumentation:</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>Den är godkänd, inte bara genererad.</strong> Krav tas fram av ThinkBrain utifrån ditt mål och dina svar och granskas, gallras och godkänns sedan av människor. Affärsregler uttrycks på klartext och som ett kort uttryck med typ, allvarlighetsgrad och beteende vid överträdelse. En regel som &ldquo;Användarnamn är den unika affärsnyckeln&rdquo; bär uttrycket <code>!exists(user, user.username)</code>, länkar till registrerings- och profilflöden och anger att en överträdelse ger ett 400-avslag. Det är något som en affärsägare kan signera och en testare kan köra.</li>
<li><strong>Den är sammankopplad.</strong> Konceptblock länkar till skärmar, flöden, dataobjekt och regler. Ändra ett block så ser du direkt vilka flöden, regler och objekt som berörs innan något kodas.</li>
<li><strong>Den lever i båda riktningarna.</strong> Att börja från kod återskapar blueprinten för system som aldrig haft någon. Att börja från intent skapar blueprinten före koden. Oavsett väg för en omskanning efter externa kodändringar tillbaka blueprinten i fas, och kravdokument genereras om från aktuellt läge med ett enda klick på Rebuild.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="Sammanfattning av Concept Ready: ett stycke intent skapade 75 blueprint-objekt för en AI-pensionsplanerare" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Sammanfattning av Concept Ready: ett stycke intent skapade 75 blueprint-objekt för en AI-pensionsplanerare.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">En blueprint, sex roller</h2>
<p>Samma artefakter tjänar helt olika roller. Det som skiljer är det första klicket.</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Utvecklare: &ldquo;Sluta förklara din produkt om och om igen för varje agent.&rdquo;</h3>
<p>Utvecklarens smärtpunkt är de första tjugo minuterna av varje agentsession: att beskriva datamodellen, reglerna och skärmarna på nytt, och sedan fånga upp agenten när den hittar på ett schema eller bryter en anropare. Med blueprinten ansluten via MCP hämtar agenten konceptet, dataobjekten, reglerna och planerad UI i stället för att gissa. På ett ärvt repository läser utvecklaren blocksammanfattningar och affärsflöden innan den läser kod.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Öppnar först:</strong> Konceptkarta och sammanfattningar, dataobjekt, affärsregler, UI-designer. <strong>Resultat:</strong> mindre ompromptande och omarbete, agenter som slutar hitta på scheman och snabbare onboarding i den editor de redan använder.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Arkitekter och tech leads: &ldquo;Din arkitektur, efterlevd i varje agent.&rdquo;</h3>
<p>När tio agenter skriver kod parallellt glider arkitekturen isär en session i taget, och diagram ritade en gång är föråldrade nästa sprint. Blueprinten gör ERD:n, API-kontrakten, integrationskartan och de namngivna reglerna till den sanningskälla som varje agent läser. Påverkan kontrolleras i blueprinten innan en ändring godkänns, och produktionshärdning körs före varje release.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Öppnar först:</strong> Teknisk arkitektur, dataobjekt, integrationskartor, konceptkarta. <strong>Resultat:</strong> arkitektur som faktiskt efterlevs snarare än bara dokumenteras, samt säkrare refaktorering och modernisering av äldre system.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Produkt- och affärsansvariga: &ldquo;Godkänn intent. Vet att det blev byggt.&rdquo;</h3>
<p>Krav glider mellan presentationer, ärenden och kod, och det finns sällan något sätt att kontrollera att det som skeppades stämmer med det godkända. Chefer arbetar på klartext: mål, flöden med framgångs- och felvägar, regler med allvarlighetsgrad samt en klickbar UI-förhandsgranskning. De godkänner byggplanen fas för fas, och varje regel kan spåras till den kod den styr.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Öppnar först:</strong> Krav, affärsflöden, affärsregler, UI-designer. <strong>Resultat:</strong> det som skeppas stämmer med det som godkändes, med färre sena överraskningar.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA, säkerhet, risk och efterlevnad: &ldquo;Granska systemet, inte bara diffen.&rdquo;</h3>
<p>Granskare ombeds allt oftare godkänna AI-byggd kod som ingen dokumenterat. Blueprinten ger dem affärsflöden vars felvägar är färdiga testutkast, regler vars överträdelsebeteende utgör förväntat resultat, en roll- och behörighetsmatris att testa en roll i taget, dataflödes- och säkerhetsdiagram samt en beredskapsrapport med fynd ordnade efter allvarlighetsgrad.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Öppnar först:</strong> Affärsflöden, affärsregler, roller och behörigheter, beredskapsrapport. <strong>Resultat:</strong> bevis för granskning och revision samt insyn i kod de inte skrivit själva.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Företagsledare: &ldquo;Skala AI-utvecklingen utan att tappa kontrollen.&rdquo;</h3>
<p>CIO:er, CTO:er och CFO:er finansierar AI-verktyg och utlagd leverans utan tydlig bild av om resultatet är sammanhängande eller säkert, och med systemkunskap inlåst i individer, leverantörer och chatthistorik. Blueprinten är en enda styrd journal över team, leverantörer och agenter. Ledare kontrollerar beredskapspoäng och betyg på varje releasekandidat, läser konceptsammanfattningen och ber om vägkartefaser före budget snarare än efter.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Öppnar först:</strong> Produktionsberedskapsrapport, kravdokument, vägkartefaser. <strong>Resultat:</strong> avkastning på AI-investeringar med kontroll, och kunskap som stannar i bolaget.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Konsult- och leveranspartners: &ldquo;Förstå, koda in, bygg, styr.&rdquo;</h3>
<p>Partners upprepar kartläggningsfasen i varje uppdrag och tappar kontext mellan rådgivnings- och leveransteam. Med blueprinten kartlägger de kundens befintliga system första veckan, enas om omfattning direkt i blueprinten i stället för i presentationer och överlämnar blueprinten samt ombyggda specifikationer tillsammans med koden.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Öppnar först:</strong> Funktionell arkitektur, kravdokument, byggplan. <strong>Resultat:</strong> en upprepningsbar metod såld som resultat, med kunskap överförd till kunden.</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">En ändring, varje roll i loopen</h3>
<p class="text-sm leading-relaxed text-gray-700">Rollerna möts kring en och samma ändring. En säljdriftsansvarig godkänner en regel: varje order med mer än 15 % rabatt kräver en säljchefs godkännande, och godkännandet loggas på ordern. Veckor senare ber en utvecklare Claude Code lägga till mängdrabatter för partnerordrar via API:et; agenten läser regeln via Think MCP. Dess förslag applicerar rabatter på upp till 25 % automatiskt i API-vägen, så Think4Ever flaggar konflikten och visar påverkan på prissättnings-API:et, orderskärmen, aviseringar och tester. Arkitekten granskar påverkan, korrigerar den och godkänner. Ledning och säkerhet ser beslutet dokumenterat och härdning körs om före release. Inget behöver förklaras på nytt och inget skeppas ogodkänt.</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hur blueprinten kompletterar Claude Code och Cursor</h2>
<p>Think4Ever försöker inte ersätta kodningsagenten. Claude Code svarar på &ldquo;hur skriver jag den här koden?&rdquo; Think4Ever svarar på &ldquo;vad ska det här systemet vara?&rdquo; De två möts via Model Context Protocol, den öppna standard som både <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a> och <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> använder för att ansluta till externa verktyg och datakällor [<a href="#source-1" aria-label="1 – Anthropic: Connect Claude Code to tools via MCP" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor): Model Context Protocol (MCP)" class="text-blue-600 hover:underline">2</a>].</p>

<p class="mt-4"><strong>Mekaniken.</strong> Du ansluter din agent till ett projekt en gång via <em>MCP &amp; Tools</em>. Think MCP serverar sedan blueprinten till valfri MCP-klient: Claude Code, Cursor, Codex, Windsurf med flera. Agenten läser koncept, flöden, regler, dataobjekt och skärmar som strukturerade data. Externa agenter körs på ditt eget abonnemang och förbrukar inga Think4Ever-credits.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCP serverar blueprinten till valfri MCP-klient" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCP serverar blueprinten till valfri MCP-klient.</figcaption>
</figure>

<p><strong>Vad som förändras i praktiken.</strong> I en dokumenterad session med Claude Code bad utvecklaren agenten att bygga gränssnittet lokalt. Agenten designade ingenting själv: den hämtade 21 färdiga skärmar som strukturerade data, med sidkod, global stilmall och ett skrivet designkontrakt, och hade en navigerbar app körande på localhost. När den därefter ombads bygga servermetoderna hämtade den en ERD med 23 entiteter samt de namngivna affärsreglerna och kodade mot dem utan några omförklaringar. En förkortad, simulerad version av den här sessionen finns i <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">En specifikation, varje agent: Think4Ever och MCP</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">Var respektive verktyg är starkast</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Område</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Levande Blueprint</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Skriva, refaktorera och testa kod</td>
<td class="px-6 py-4 border border-gray-200">Primärt</td>
<td class="px-6 py-4 border border-gray-200">Levererar specifikationen att bygga mot</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Produktens minne</td>
<td class="px-6 py-4 border border-gray-200">En ny kontext per session, plus instruktionsfiler utvecklaren skriver: <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a> för Claude Code, <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> för Cursor [<a href="#source-3" aria-label="3 – Anthropic: How Claude remembers your project (CLAUDE.md and auto memory)" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor): Rules" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">En beständig, granskad modell delad av varje agent och person</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Vem som kan läsa och ändra den</td>
<td class="px-6 py-4 border border-gray-200">Utvecklare</td>
<td class="px-6 py-4 border border-gray-200">Utvecklare, arkitekter, chefer, QA, säkerhet, ledning, partners</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Affärsregler och acceptanskriterier</td>
<td class="px-6 py-4 border border-gray-200">Det som råkar stå i prompten eller koden</td>
<td class="px-6 py-4 border border-gray-200">Namngivna, godkända regler med allvarlighetsgrad och överträdelsebeteende</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Planering av arbetet</td>
<td class="px-6 py-4 border border-gray-200">Agenten planerar per uppgift</td>
<td class="px-6 py-4 border border-gray-200">En byggplan per vägkartefas där varje steg namnger sidor, API:er, data, agent och målskärm; inget körs före bekräftelse</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Releaseberedskap</td>
<td class="px-6 py-4 border border-gray-200">Tester som agenten skriver</td>
<td class="px-6 py-4 border border-gray-200">39 kontroller i 9 pelare, betyg A till E, där Fix findings skickas tillbaka till din agent via MCP</td>
</tr>
</tbody>
</table>
</div>

<p>Loopen går i båda riktningarna. Härdningsfynd skickas till Claude Code eller Cursor via <em>Fix findings</em>. Kod som ändras utanför Think4Ever skannas om så att blueprinten förblir aktuell. Team behåller den editor, agent och modell de föredrar; blueprinten är det som består när de byts ut.</p>

<p class="mt-4"><strong>Ett praktiskt tips från guiden:</strong> bygg skärm för skärm utifrån den planerade UI:n. Team som hoppar över UI-design låter kodningsverktyget hitta på skärmarna, och det syns.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hur den skiljer sig från kodsökning och repository-wikis</h2>
<p>Sourcegraph och DeepWiki är bra produkter som besvarar verkliga frågor. Det lönar sig att vara exakt med vilka frågor de besvarar.</p>

<p class="mt-4"><strong>Sourcegraph</strong> är en företagsprodukt för kodsökning och kodintelligens. Dess <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Enterprise-plan</a> omfattar &ldquo;sökning och navigering i hela din kodbas&rdquo;, <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a> (&ldquo;ett agentiskt kodsökningsverktyg som förstår frågor på naturligt språk om din kodbas&rdquo;), <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a> för &ldquo;storskaliga kodändringar över många repositorier och kodvärdar&rdquo; samt en <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP-server</a> som ansluter agenter som <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>, Codex och <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> till instansens kodsökning, med enskild molnklient eller egen drift från $16K per år [<a href="#source-5" aria-label="5 – Sourcegraph: Pricing (Enterprise plan)" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph: Sourcegraph MCP Server" class="text-blue-600 hover:underline">8</a>]. Om frågan är &ldquo;var anropas den här funktionen över 4 000 repositorier?&rdquo; eller &ldquo;ändra det här API-anropet överallt&rdquo; är Sourcegraph byggt för det.</p>

<p class="mt-4"><strong>DeepWiki</strong> från Cognition (teamet bakom Devin) <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">lanserades i maj 2025</a> för att &ldquo;förvandla valfritt offentligt GitHub-repo till aktuell dokumentation du kan prata med, gratis&rdquo; [<a href="#source-9" aria-label="9 – Cognition: DeepWiki (announcement, May 2025)" class="text-blue-600 hover:underline">9</a>]. Enligt <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Devins dokumentation</a> &ldquo;genererar den automatiskt arkitekturdiagram, dokumentation och länkar till källkod&rdquo; [<a href="#source-10" aria-label="10 – Devin Docs: DeepWiki" class="text-blue-600 hover:underline">10</a>]. Dess <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP-server</a> ger agenter tre verktyg (<code>read_wiki_structure</code>, <code>read_wiki_contents</code> och <code>ask_question</code>) och är gratis för offentliga repositorier; privata repositorier går via ett Devin-konto [<a href="#source-11" aria-label="11 – Devin Docs: DeepWiki MCP" class="text-blue-600 hover:underline">11</a>]. Om frågan är &ldquo;hjälp mig förstå det här repositoriet snabbt&rdquo; är DeepWiki svårslaget.</p>

<p class="mt-6">Båda är <strong>kontextmotorer</strong>. De läser den kod som finns och hämtar eller sammanfattar den. Den levande blueprinten är en <strong>systemjournal för intent</strong>. Skillnaden syns på fem punkter.</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>Beskrivande kontra normativ.</strong> En kontextmotor talar om vad koden gör. Blueprinten talar också om vad systemet ska göra, så som det godkänts av dem som ansvarar för det. När koden automatgodkänner partnerrabatter på upp till 25 % och den godkända regeln sätter taket till 15 % utan chefs signatur rapporterar en kontextmotor plikttroget 25 %. Blueprinten flaggar konflikten.</li>
<li><strong>Härledd kontra ägd.</strong> En wiki som genererats ur kod genereras om från kod; den kan inte bära ett beslut som koden ännu inte återspeglar. Blueprint-artefakter granskas, redigeras och godkänns av affärsägare, arkitekter och säkerhetsansvariga och består när koden ändras.</li>
<li><strong>Bara brownfield kontra båda riktningarna.</strong> Kodintelligens kräver kod. Blueprinten kan starta från ett stycke intent innan en enda kodrad existerar (i exemplet med pensionsplaneraren: 23 konceptblock, 20 dataobjekt, 11 affärsflöden, 9 affärsregler, 8 integrationer och 4 roller), eller från ett befintligt repository. Båda landar i samma modell.</li>
<li><strong>Utvecklarpublik kontra varje roll.</strong> Sökresultat och kodlänkade wikis skrivs för utvecklare. Blueprinten visar samma system som flöden för analytikern, regler för affärsägaren, behörighetsmatris för säkerhet, ERD för ingenjören och beredskapsbetyg för ledaren.</li>
<li><strong>Svar kontra styrning.</strong> Kontextmotorer hjälper dig besvara en fråga eller göra en ändring. Blueprinten lägger till stegen runt ändringen: påverkan visad före körning, en byggplan godkänd innan agenter körs och en port för produktionsberedskap med exporterbara bevis före release.</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">Kolumnerna Sourcegraph och DeepWiki sammanfattar leverantörssidorna ovan [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>], kontrollerade 19 oktober 2026. &ldquo;Nej&rdquo; innebär att dessa sidor inte beskriver någon sådan funktion.</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Dimension</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Levande Blueprint</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Startpunkt</td>
<td class="px-6 py-4 border border-gray-200">Befintlig kod, i företagsskala</td>
<td class="px-6 py-4 border border-gray-200">Ett befintligt repository</td>
<td class="px-6 py-4 border border-gray-200">Affärsintent eller befintlig kod</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kärnresultat</td>
<td class="px-6 py-4 border border-gray-200">Sökresultat, kodgraf, storskaliga ändringar</td>
<td class="px-6 py-4 border border-gray-200">Genererad wiki, diagram, källkodsanknutna frågor</td>
<td class="px-6 py-4 border border-gray-200">13 sammankopplade artefakter: krav, flöden, regler, roller, data, arkitektur, UI, planer, beredskap</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Sanningens källa</td>
<td class="px-6 py-4 border border-gray-200">Koden</td>
<td class="px-6 py-4 border border-gray-200">Koden</td>
<td class="px-6 py-4 border border-gray-200">Godkänd intent, hållen i synk med koden</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Affärsregler</td>
<td class="px-6 py-4 border border-gray-200">Hittas i kod om du söker efter dem</td>
<td class="px-6 py-4 border border-gray-200">Förklaras om de syns i koden</td>
<td class="px-6 py-4 border border-gray-200">Förstklassiga, godkända, med allvarlighetsgrad och överträdelsebeteende</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Primära användare</td>
<td class="px-6 py-4 border border-gray-200">Utvecklare, plattformsteam</td>
<td class="px-6 py-4 border border-gray-200">Utvecklare</td>
<td class="px-6 py-4 border border-gray-200">Varje leveransroll</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Serverar agenter via MCP</td>
<td class="px-6 py-4 border border-gray-200">Ja</td>
<td class="px-6 py-4 border border-gray-200">Ja</td>
<td class="px-6 py-4 border border-gray-200">Ja</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Godkännande och påverkan före ändring</td>
<td class="px-6 py-4 border border-gray-200">Nej</td>
<td class="px-6 py-4 border border-gray-200">Nej</td>
<td class="px-6 py-4 border border-gray-200">Ja</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kontrollpunkt för releaseberedskap</td>
<td class="px-6 py-4 border border-gray-200">Nej</td>
<td class="px-6 py-4 border border-gray-200">Nej</td>
<td class="px-6 py-4 border border-gray-200">39 kontroller, 9 pelare, betyg A till E</td>
</tr>
</tbody>
</table>
</div>

<p>Att skicka kontext till agenter via MCP är numera vanligt, och blueprinten gör inte anspråk på att vara unik i det. Det den tillför är att den kontext agenten tar emot är den kontext verksamheten har godkänt.</p>

<p class="mt-4">Verktygen passar också ihop. Ett företag kan använda Sourcegraph för att söka i ett stort kodbestånd, DeepWiki för att orientera sig i ett open source-beroende och den levande blueprinten som styrd specifikation för de produkter det bygger och förändrar. Sökning berättar vad som finns där. Blueprinten berättar vad som borde finnas där och kontrollerar skillnaden innan det skeppas.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hur det ser ut genom livscykeln</h2>
<p>Blueprinten är ingen leverans från designfasen som hamnar på hyllan. De flesta artefakter fortsätter att arbeta genom bygge, test och förändring.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Ögonblick</th>
<th class="px-6 py-3 border border-gray-200">Utan en levande blueprint</th>
<th class="px-6 py-3 border border-gray-200">Med Think4Evers artefakter</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kickoff</td>
<td class="px-6 py-4 border border-gray-200">Krav i presentationer och ärenden, tolkade olika av varje team</td>
<td class="px-6 py-4 border border-gray-200">Godkända mål, roller, epiker och stories som varje senare artefakt härleds ur</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Designgranskning</td>
<td class="px-6 py-4 border border-gray-200">Ett diagram ritat en gång, föråldrat till nästa sprint</td>
<td class="px-6 py-4 border border-gray-200">Koncept, flöden, data och skärmar genererade tillsammans och hållna sammankopplade</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Agentsession</td>
<td class="px-6 py-4 border border-gray-200">Första delen av varje session går åt till att beskriva datamodell och regler på nytt</td>
<td class="px-6 py-4 border border-gray-200">Agenten hämtar schema, regler och skärmar via MCP och bygger mot dem</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Testning</td>
<td class="px-6 py-4 border border-gray-200">Testfall baklängeskonstruerade från koden som redan skrivits</td>
<td class="px-6 py-4 border border-gray-200">Testfall hämtade från godkända flöden och regelbrottsvägar</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Release</td>
<td class="px-6 py-4 border border-gray-200">Go/no-go på magkänsla</td>
<td class="px-6 py-4 border border-gray-200">Beredskapspoäng, betyg och rangordnade fynd, med rättelser lämnade till agenter</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ändring och onboarding</td>
<td class="px-6 py-4 border border-gray-200">Läs koden, fråga den som råkar vara kvar</td>
<td class="px-6 py-4 border border-gray-200">Läs sammanfattningar och flöden, kontrollera påverkan i blueprinten, skanna om för att hålla takt</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Två exempel från guiden om designartefakter gör det konkret:</p>

<div class="space-y-4">
<p><strong>Återställa en blueprint från kod.</strong> Det offentliga exemplet OpenAPI Petstore, ett Spring Boot-API utan designdokument, importerades från GitHub (26 filer). Think4Ever återskapade 10 skärmar, 10 affärsflöden, 11 affärsregler, 6 dataobjekt, 4 roller och 4 moduler. Regler som &ldquo;Sessionstoken löper ut en timme efter utfärdande&rdquo; kom fram på klartext, redo för en affärsägare att bekräfta eller rätta. Källrepositoriet rördes inte.</p>

<p><strong>Säkra en release med evidens.</strong> Natter, en React-meddelandeapp byggd i Lovable, såg färdig ut. Beredskapsgranskningen läste 86 filer på under sex minuter och gav den 57 poäng, betyg D. Det främsta fyndet var avsaknad av auktorisering på serversidan: identiteten levererades av klienten, så vem som helst kunde utge sig för att vara någon annan. Fyndet skickades till en agent via Fix findings i stället för ut i produktion.</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Produktionsberedskapsrapport för Natter: 86 filer, poäng 57, betyg D" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Produktionsberedskapsrapport för Natter: 86 filer, poäng 57, betyg D.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kom igång</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>Välj startpunkt.</strong> Starta från intent för en ny produkt, eller peka <em>Analyze existing code</em> mot ett repository och en gren för en befintlig.</li>
<li><strong>Granska och godkänn.</strong> Gå igenom krav, flöden och regler tillsammans med dem som bär ansvaret. Läs reglerna högt med affärsägaren; de är de beslut som oftast lämnas outtalade.</li>
<li><strong>Anslut din agent.</strong> Lägg till Think MCP i Claude Code, Cursor eller Codex en gång och be agenten hämta koncept, schema och regler innan den skriver kod.</li>
<li><strong>Säkra releasen.</strong> Kör Produktionshärdning, skicka underkända kontroller tillbaka till din agent och generera om kravdokumenten så att specifikationerna matchar det som skeppas.</li>
</ol>

<p class="mt-6">Hela genomgången, med skärmdumpar för varje fas och roll, finns i <a href="/sv/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">guiden om designartefakter</a>.</p>

<p class="mt-4 font-semibold text-gray-800">AI-agenter skriver koden. Den levande blueprinten håller den sammanhängande och styrd.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Källor</h2>
<p class="text-xs text-gray-400 mb-4">Leverantörssidor kontrollerades 19 oktober 2026.</p>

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
<li id="source-12">Think4Ever, &ldquo;<a href="/sv/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">Sätt blueprinten i arbete (guide om designartefakter)</a>&rdquo; &mdash; <a href="/sv/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>
