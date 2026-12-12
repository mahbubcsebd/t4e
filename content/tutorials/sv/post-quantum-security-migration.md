---
title: 'NSA rekommenderar övergång till postkvantkryptografi'
seoTitle: 'Postkvantmigrering: Agera utifrån NSA PQC-rådgivning'
date: '2026-12-07'
description: 'Hitta kryptografi i din kod som en kvantdator kan knäcka, se vad som måste ändras och när, och få den uppdaterade koden sida vid sida med originalet.'
author: 'Sunil'
category: 'Säkerhet'
readTime: '8 min lästid'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Källa: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">NSA-pressmeddelande: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — NSA uppmanar ägare, operatörer och leverantörer av National Security Systems (NSS) att omedelbart påskynda övergången till postkvantkryptografi (PQC). Att fördröja modernisering exponerar känslig information, ökar kostnaderna och stör kritiska uppdragssystem.</p>
<p class="mt-4">Ledande SI-företag har samarbetat med USA:s regering för att på ett ansvarsfullt sätt offentliggöra nya upptäckter som påverkar säkerheten i vissa kryptografiska system som används i dag. Detta hot, tillsammans med befintlig oro kring kvantdatorer, utgör ett betydande hot mot kryptografiska system som skyddar känslig information. NSS, kritisk infrastruktur och nästan varje annan del av modern teknik är beroende av kryptografi för säker kommunikation och betrodda system. Angripare samlar redan in krypterad information för att dekryptera den när möjligheterna blir tillgängliga.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">Texten ovan är citerad från NSA:s pressmeddelande. Think4Ever har ingen koppling till och stöds inte av NSA.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Postkvantsäkerhetsmigrering i Think4Ever</h2>

<p class="mt-4">Hitta kryptografin i din kod som en kvantdator knäcker, se vad som måste ändras och senast när, och få den uppdaterade koden sida vid sida med originalet tillsammans med motiveringen för varje ändring.</p>

<p class="mt-4">RSA, Diffie-Hellman och varje elliptisk kurva-algoritm kan knäckas av en stor kvantdator, oavsett nyckelstorlek. Trafik och filer som registreras i dag kan dekrypteras senare, och signaturer kan förfalskas senare. Standarderna som ersätter dem är publicerade (ML-KEM för nyckelutbyte, ML-DSA och SLH-DSA för signaturer), och NIST har fastställt datumen: de klassiska algoritmerna fasas ut efter 2030 och är inte tillåtna efter 2035.</p>

<p class="mt-4">Migreringen läser en kodbas och dess inställningar och besvarar fyra frågor:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Var används kryptografi, med fil och radnummer?</li>
<li>Vad av det kan en kvantdator knäcka, och vad är svagt redan i dag?</li>
<li>Vad ersätter varje användning i det språk och bibliotek du har?</li>
<li>Hur ser koden ut efter ändringen?</li>
</ul>

<p class="mt-4">Den arbetar i tre steg. En skanning listar varje förekomst; samma kod ger alltid samma lista. Granskningsagenter läser sedan koden runt fynden och dokumenterar det en lista inte kan visa: vad varje nyckel skyddar, vem som står på andra sidan och vad som inte längre passar. Till sist ändrar konverteringsagenter koden på din begäran. <strong>Din arbetsyta rörs inte förrän du säger till.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 1: Slå på funktionen</h2>

<p class="mt-4">Migreringen är en valfri funktion och är avstängd tills du aktiverar den. Öppna projektlistan, gå till <strong>API Keys &amp; Usage</strong> och leta upp kortet <strong>Additional capabilities</strong>. Slå på <strong>Post-Quantum Security Migration</strong>. Inställningen sparas omedelbart och hör till ditt konto.</p>

<p class="mt-4">Från och med nu visas migreringen på två ställen: som ett spår när du skapar ett projekt, och inne i varje projekt under <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Kortet Additional capabilities med Post-Quantum Security Migration påslagen" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 2: Börja med ett nytt projekt</h2>

<p class="mt-4">Skapa ett projekt. Startskärmen frågar vad du vill göra; välj <strong>Migration assessment</strong>. Kortet anger de migreringar du har slagit på.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Startskärm för ett nytt projekt med spåret Migration assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ange därefter var koden kommer från: ett GitHub-repository, en ZIP-fil eller din egen versionshantering. För GitHub klistrar du in adressen och grenen och trycker på knappen.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Steg för kodkälla med GitHub-adress och gren" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Inget mer krävs av dig. Koden importeras, projektet läser den och bygger sin blueprint, och därefter startar migreringsbedömningen automatiskt med standardvalen. Fönstret öppnas när skanningen är klar och fylls på medan granskarna arbetar.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Migreringsbedömning som startade automatiskt efter importen" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 3: Eller starta i ett projekt du redan har</h2>

<p class="mt-4">I ett projekt som redan innehåller kod öppnar du <strong>MCP &amp; Tools</strong> och väljer <strong>Migration Assessment</strong> i gruppen <strong>Quality</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment i gruppen Quality under MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Före den första körningen frågar fönstret om två saker. <strong>Policy</strong> är det regelverk som koden kontrolleras mot. Myndigheterna är inte överens sinsemellan, så du väljer ett:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (standard): ML-KEM-768 och ML-DSA-65, hybridnyckelutbyte, AES-128 och SHA-256 är fortfarande godkända.</li>
<li><strong>CNSA 2.0</strong>, för USA:s nationella säkerhetssystem: enbart ML-KEM-1024 och ML-DSA-87, AES-256, SHA-384.</li>
<li><strong>European profile</strong>: en postkvantalgoritm används alltid tillsammans med en klassisk algoritm.</li>
</ul>

<p class="mt-4">Det andra är <strong>hur länge datan måste hållas hemlig</strong>, vilket inte går att läsa ur koden. Om datan fortfarande är känslig om tio år är trafik som spelas in i dag den främsta risken och nyckelutbytet kommer först. Om du inte vet, lämna standardvärdet.</p>

<p class="mt-4">Tryck på <strong>Start the assessment</strong>. Det tar några minuter och ändrar ingenting i din kod.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Fönster före den första körningen med de två valen och startknappen" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 4: Läs resultatet</h2>

<p class="mt-4">Vänstra sidan visar utlåtandet. Siffran anger beredskapen från 0 till 100 och bokstaven är betyget; intill dem visas uppskattad arbetsinsats och vilka val körningen gjordes med. De färgade rutorna sorterar allt som hittades efter hur lätt det flyttas, från lätt till tungt:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> standardiserade postkvant- eller hybridalgoritmer, samt körmiljöer som redan har dem.</li>
<li><strong>Not affected:</strong> symmetriska chiffer och hashar. De listas så att inventeringen blir komplett och räknas inte in i beredskapen.</li>
<li><strong>Tests &amp; docs:</strong> tester, exempel och dokumentation. Hålls åtskilda från produktkoden.</li>
<li><strong>Waits:</strong> publika webbcertifikat, protokoll utan färdig standard, hårdvara, tredjepartskod. Hittade och listade, inte ändrade.</li>
<li><strong>Settings:</strong> en fast kurvlista, en TLS-versionsgräns. En rad ändras eller tas bort.</li>
<li><strong>Upgrade:</strong> en nyare version av körmiljön eller biblioteket har redan postkvantstöd.</li>
<li><strong>Replace:</strong> signaturer och nyckelöverenskommelse med en standardiserad motsvarighet.</li>
<li><strong>Weak today:</strong> gamla protokollversioner, knäckta hashar, korta nycklar, nycklar lagrade i koden. Dessa kommer först oavsett vad som händer med kvantdatorer.</li>
<li><strong>Redesign:</strong> kryptering med publik nyckel och nyckelomslag. Det finns ingen direkt ersättning; designen behöver ändras.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Slutförd bedömning med utlåtandet till vänster och modulerna till höger" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 5: Tre vyer av samma fynd</h2>

<p class="mt-4"><strong>Quantum status</strong> visar hur mycket av det som hittades som en kvantdator knäcker, hur mycket som är svagt redan i dag och hur mycket som redan är säkert.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Kortet Quantum status" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> sorterar samma fynd efter syfte: anslutningar, lagrad data, signaturer, token, nycklar och certifikat, bibliotek.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="Kortet What it protects" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> placerar dem i kalendern för den valda policyn. Nyckelutbyte och kryptering kommer först, eftersom det som spelas in i dag kan dekrypteras senare; signaturer följer; det som ännu saknar standard kommer sist. Klicka på valfri rad i dessa kort så visar listan till höger endast de matchande fynden.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: fynden mot datumen i den valda policyn" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 6: Bibliotek, planen och storlekar</h2>

<p class="mt-4"><strong>Libraries and tools</strong> namnger varje kryptobibliotek, körmiljö och server som hittades och anger vad som ger den postkvantstöd: ofta ett versionsnummer.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Libraries and tools, vart och ett med vad det blir" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> ordnar arbetet: ta bort det som är svagt i dag, uppgradera och lätta upp inställningar, byt ut nyckelutbyte och signaturer, designa om kryptering med publik nyckel, ta med tester och dokumentation. Det sista steget – certifikat, hårdvara och leverantörer – beslutas utanför koden.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="Korten What it protects och What comes when" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Postkvantnycklar och -signaturer är mycket större än dem de ersätter. Tabellen <strong>How much larger keys and signatures become</strong> ger siffrorna, så att databaskolumner, token och buffertar kan kontrolleras mot dem.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="Kortet What comes when med policydatumen" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 7: Moduler och fynd</h2>

<p class="mt-4">Högra sidan listar kodbasens moduler, med den svåraste först. Öppna en för att läsa granskningsanteckningarna: vad modulen gör med kryptografi, de risker som hittades i koden med fil och radnummer samt arbetsordningen.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="En öppnad modul: risker med fil och radnummer samt åtgärder" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Fliken <strong>What was found</strong> är den fullständiga inventeringen. Varje post visar vad det är, vad det blir, hur ofta den förekommer och var. Sök på namn, filtrera efter grupp eller modul eller gå hit från någon av de tre vyerna.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, filtrerad till en rad i kalendern" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 8: Ändra koden</h2>

<p class="mt-4">Under utlåtandet finns knappen <strong>Convert the code</strong>. Konverteringen avgör först vad som berör mer än en fil, till exempel det nya nyckelformatet och vilken fil som definierar det. Därefter gör en agent per fil ändringarna, och en sista genomgång kontrollerar att de ändrade filerna fortfarande passar ihop.</p>

<p class="mt-4">Fliken <strong>Converted code</strong> visar resultatet. Högst upp finns besluten som fattats för hela projektet. Till vänster finns filerna; till höger originalet och den ändrade versionen sida vid sida.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: beslut för hela projektet, filerna och jämförelsen" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Original och konverterad kod sida vid sida" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ovanför jämförelsen listas varje ändring med sin motivering, och granskningsanteckningarna anger vad som lämnats till en människa och varför.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Varje ändring med motivering och granskningsanteckningar" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Din arbetsyta har ännu inte ändrats. Ladda ner valfri version som en ZIP, eller tryck på <strong>Use the converted code</strong> för att lägga in de ändrade filerna i arbetsytan. <strong>Put the original back</strong> ångrar detta.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Steg 9: Ta med dig resultatet</h2>

<p class="mt-4">Knappen <strong>PDF</strong> i sidhuvudet ger hela bedömningen som en rapport. Under planen erbjuder <strong>Take the inventory with you</strong> två filer: en kryptografiförteckning (cryptography bill of materials) i CycloneDX-format med fil och radnummer för varje post, samt samma inventering som kalkylblad.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Tabellen Libraries and tools, rader för token och körmiljö" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">För att kontrollera koden mot en annan policy väljer du den under <strong>Assess again with other choices</strong> och trycker på <strong>Run again</strong>. Tidigare bedömningar sparas i listan längst ner.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Tabellen Libraries and tools, första raderna" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vad som täcks och vad som lämnas till dig</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Den läser källkod och inställningar i projektet. Den ser inte in i stängda tredjepartsprodukter, hårdvarumoduler eller aktiv nätverkstrafik.</li>
<li>Publika webbcertifikat förblir klassiska tills vidare: ingen publik certifikatutfärdare ger ut postkvantcertifikat för webbservrar. Certifikat från din egen utfärdare kan flyttas.</li>
<li>SAML, WebAuthn, DNSSEC och Kerberos har ingen färdig postkvantstandard. De hittas och listas, inte ändras.</li>
<li>Där ett språk eller bibliotek ännu saknar utgivet postkvantstöd blir resultatet en kommentar, inte en ändring.</li>
<li>När den andra parten i ett utbyte inte finns i projektet (en partner, ett annat team, en enhet) står koden kvar och en kommentar anger vem som måste flytta först.</li>
<li>Granska den ändrade koden på samma sätt som du granskar varje ändring innan den går i drift, med start i granskningsanteckningarna.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vad som kontrolleras</h2>

<p class="mt-4">Sextiofyra kontroller i tio grupper:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Publika nyckelalgoritmer i koden:</strong> RSA, Diffie-Hellman, elliptiska kurvor; kurva och nyckelstorlek; vad varje användning tjänar till.</li>
<li><strong>Symmetriska chiffer, hashar, slumpmässighet:</strong> svaga chiffer och hashar, lägen, slumpkällan för nycklar.</li>
<li><strong>Postkvantkod som redan finns:</strong> förstandardiserad Kyber och Dilithium, parameteruppsättningar, hur hybrider är byggda.</li>
<li><strong>Protokoll och token:</strong> TLS-versioner och grupper, SSH, VPN, JWT, SAML, e-post- och filkryptering.</li>
<li><strong>Inställningar, infrastruktur, beroenden:</strong> webbservrar, databaser, e-postservrar, molnnycklar, containrar, biblioteksversioner.</li>
<li><strong>Nycklar och certifikat i kodarkivet:</strong> nyckelfiler, nyckelkommandon, nycklar inskrivna i kod, nyckelomslag.</li>
<li><strong>Exponering och prioritet:</strong> inspelad-nu-dekrypterad-senare, förfalskad-senare, datum i vald policy.</li>
<li><strong>Vad ändringen kan påverka:</strong> fält- och buffertstorlekar, token i cookies, lagrad data, andra parter, hårdvara.</li>
<li><strong>Möjlighet att ändra igen:</strong> algoritmnamn på ett ställe, en algoritmmarkör lagrad med datan.</li>
<li><strong>Gamla svagheter som påträffas längs vägen:</strong> korta nycklar, gammal TLS, SHA-1, token utan signatur.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Redo att kontrollera din kod?</strong> Börja gratis på <a href="/sv/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, slå på <strong>Post-Quantum Security Migration</strong> och kör din första bedömning.</p>
</section>