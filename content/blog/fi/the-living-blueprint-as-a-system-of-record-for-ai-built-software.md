---
title: "Konteksti ei ole tavoitetila: elävä blueprint"
seoTitle: "Konteksti ei ole tavoitetila: elävä blueprint | Think4Ever"
description: "Miten elävä, hyväksytty blueprint täydentää tekoälykoodausagentteja ja eroaa koodihausta sekä repo-wikeistä: elävä dokumentaatio tekoälysovelluksiin."
date: "20. lokakuuta 2026"
readTime: "8 min lukuaika"
category: "Arkkitehtuuri"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Konteksti ei ole tavoitetila: elävä blueprint tekoälyllä rakennettujen ohjelmistojen virallisena tietolähteenä</h2>
<p class="text-lg font-medium text-gray-700 mb-6">Miten elävä, hyväksytty blueprint täydentää tekoälykoodausagentteja ja miksi se on eri kategoria kuin koodihaku tai automaattisesti luodut tietovarastowikit. Sitä voi ajatella tekoälyllä rakennetun ohjelmiston elävänä dokumentaationa.</p>

<p>Tekoäly teki koodista halpaa. Se ei tehnyt koodista oikeaa.</p>

<p class="mt-4">Kehittäjä voi nyt pyytää Claude Codelta tai Cursorilta alennusominaisuuden tilausnäkymään ja saada toimivan rajapintapisteen, käyttöliittymän ja testit yhdessä istunnossa. Vaikea osa on siirtynyt muualle. Kysymys ei ole enää &rdquo;voimmeko kirjoittaa tämän?&rdquo;, vaan &rdquo;onko tämä sitä, mitä sovimme rakentavamme, sopiiko se muuhun järjestelmään ja voimmeko todistaa sen olevan turvallinen julkaista?&rdquo; Koodausagentit toimivat sen pohjalta, mitä niiden istunnossa kulloinkin on. Jokainen ihminen näkee järjestelmästä oman siivunsa. Kummallakaan ei ole jaettua, hyväksyttyä tietuetta siitä, millainen järjestelmän tulisi olla.</p>

<p class="mt-4">Tuota tietuetta Think4Ever kutsuu nimellä <strong>elävä blueprint</strong> (Living Blueprint). Tässä artikkelissa selitetään, mitä se sisältää, mitä kukin toimitusryhmän rooli sillä tekee, miten se liittyy tiimien jo käyttämiin koodausagentteihin ja miksi se on eri kategoria kuin Sourcegraphin ja DeepWikin kaltaiset kooditiedustelutyökalut, vaikka kaikki kolme pystyvät vastaamaan koodikantaa koskeviin kysymyksiin.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Mikä elävä blueprint on</h2>
<p>Jokainen Think4Ever-projekti tuottaa saman joukon toisiinsa kytkettyjä, tarkastettavia artefakteja riippumatta siitä, alkaako se yhdestä liiketoimintatavoitteen lauseesta (<strong>Design from intent</strong>) vai olemassa olevasta tietovarastosta (<strong>Analyze existing code</strong>). Artefakteja on kolmetoista viidessä perheessä:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Perhe</th>
<th class="px-6 py-3 border border-gray-200">Artefaktit</th>
<th class="px-6 py-3 border border-gray-200">Kysymys, jonka se ratkaisee</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Tavoitetila</td>
<td class="px-6 py-4 border border-gray-200">Vaatimukset, konseptikartta, toiminnallinen arkkitehtuuri</td>
<td class="px-6 py-4 border border-gray-200">Mitä rakennamme ja kenelle?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Käyttäytyminen</td>
<td class="px-6 py-4 border border-gray-200">Liiketoimintaprosessit, liiketoimintasäännöt, roolit ja käyttöoikeudet</td>
<td class="px-6 py-4 border border-gray-200">Miten sen tulisi toimia ja minkä on aina pysyttävä totena?</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Rakenne</td>
<td class="px-6 py-4 border border-gray-200">Tieto-objektit, integraatiokartat ja API-rajapinnat, tekninen arkkitehtuuri ja kaaviot</td>
<td class="px-6 py-4 border border-gray-200">Mistä se rakentuu ja minne data kulkee?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Käyttökokemus</td>
<td class="px-6 py-4 border border-gray-200">Käyttöliittymäsuunnitelmat</td>
<td class="px-6 py-4 border border-gray-200">Mitä käyttäjät näkevät?</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Toimitus ja varmennus</td>
<td class="px-6 py-4 border border-gray-200">Vaatimusdokumentit, tiekartta ja rakennussuunnitelma, tuotantovalmiusraportti</td>
<td class="px-6 py-4 border border-gray-200">Mitä julkaisemme, missä järjestyksessä ja onko se valmis?</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Kolme ominaisuutta tekee siitä enemmän kuin pelkän dokumentaation:</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>Se on hyväksytty, ei vain generoitu.</strong> ThinkBrain tuottaa vaatimukset tavoitteestanne ja vastauksistanne, minkä jälkeen ihmiset tarkastavat, karsivat ja hyväksyvät ne. Liiketoimintasäännöt esitetään selkokielellä ja lyhyenä lausekkeena, johon liittyy tyyppi, vakavuusaste ja toiminta rikkomustilanteessa. Esimerkiksi sääntö &rdquo;Käyttäjätunnus on yksilöivä liiketoiminta-avain&rdquo; sisältää lausekkeen <code>!exists(user, user.username)</code>, linkittyy rekisteröinti- ja profiilipolkuihin ja määrää 400-virheen rikkomustilanteessa. Sellaisen liiketoimintaomistaja voi allekirjoittaa ja testaaja suorittaa.</li>
<li><strong>Se on kytketty.</strong> Konseptilohkot linkittyvät näkymiin, polkuihin, tieto-objekteihin ja sääntöihin. Kun yhtä lohkoa muutetaan, näkyy heti ennen koodaamista, mitä polkuja, sääntöjä ja objekteja se koskettaa.</li>
<li><strong>Se elää molempiin suuntiin.</strong> Koodista aloittaminen palauttaa blueprintin järjestelmille, joilla ei koskaan ollut sellaista. Tavoitetilasta aloittaminen tuottaa blueprintin ennen koodia. Molemmissa tapauksissa ulkopuolisten koodimuutosten jälkeinen uudelleenskannaus tuo blueprintin takaisin tasalle, ja vaatimusdokumentit luodaan uudelleen nykytilasta yhdellä Rebuild-toiminnolla.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="Concept Ready -yhteenveto: yksi kappale tavoitetilaa tuotti 75 blueprint-kohdetta tekoälypohjaiseen eläkesuunnittelijaan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Concept Ready -yhteenveto: yksi kappale tavoitetilaa tuotti 75 blueprint-kohdetta tekoälypohjaiseen eläkesuunnittelijaan.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Yksi blueprint, kuusi persoonaa</h2>
<p>Samat artefaktit palvelevat hyvin erilaisia ihmisiä. Ero on ensimmäisessä klikkauksessa.</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Kehittäjät: &rdquo;Lopettakaa tuotteenne selittäminen uudelleen jokaiselle agentille.&rdquo;</h3>
<p>Kehittäjän kipupiste on jokaisen agentti-istunnon ensimmäiset kaksikymmentä minuuttia: tietomallin, sääntöjen ja näkymien uudelleenselittäminen ja sitten agentin kiinniottaminen sen keksiessä skeeman tai rikkoessa kutsujan. Kun blueprint on yhdistetty MCP:n kautta, agentti hakee konseptin, tieto-objektit, säännöt ja suunnitellun käyttöliittymän arvaamisen sijaan. Perityssä tietovarastossa kehittäjä lukee lohkoyhteenvedot ja liiketoimintaprosessit ennen koodin lukemista.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Avaa ensin:</strong> Konseptikartta ja yhteenvedot, tieto-objektit, liiketoimintasäännöt, käyttöliittymäsuunnitelmat. <strong>Tulos:</strong> vähemmän uudelleenkehottamista ja korjaustyötä, agentit jotka lakkaavat keksimästä skeemoja, sekä nopeampi perehdytys suoraan jo käytössä olevassa editorissa.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Arkkitehdit ja tekniset vetäjät: &rdquo;Arkkitehtuurinne pakotettuna jokaisessa agentissa.&rdquo;</h3>
<p>Kun kymmenen agenttia kirjoittaa koodia rinnakkain, arkkitehtuuri luisuu istunto kerrallaan ja kerran piirretyt kaaviot ovat vanhentuneita jo seuraavassa sprintissä. Blueprint tekee ER-kaaviosta, API-sopimuksista, integraatiokartasta ja nimetyistä säännöistä totuuden lähteen, jota jokainen agentti lukee. Vaikutus tarkistetaan blueprintissä ennen muutoksen hyväksymistä, ja tuotantokovennus ajetaan ennen jokaista julkaisua.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Avaa ensin:</strong> Tekninen arkkitehtuuri, tieto-objektit, integraatiokartat, konseptikartta. <strong>Tulos:</strong> arkkitehtuuri joka toteutetaan pelkän dokumentoinnin sijaan, sekä turvallisempi perinnäisjärjestelmien refaktorointi ja modernisointi.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Tuote- ja liiketoimintajohtajat: &rdquo;Hyväksykää tavoitetila. Tietäkää, että se rakennettiin.&rdquo;</h3>
<p>Vaatimukset luisuvat diojen, tikettien ja koodin välillä, eikä ole juuri keinoa tarkistaa, vastaako julkaistu kokonaisuus hyväksyttyä. Johtajat työskentelevät selkokielellä: tavoitteilla, onnistumis- ja virhepolut sisältävillä prosesseilla, vakavuusasteisilla säännöillä ja klikattavalla käyttöliittymän esikatselulla. He hyväksyvät rakennussuunnitelman vaihe vaiheelta, ja jokainen sääntö jäljitetään ohjaamaansa koodiin.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Avaa ensin:</strong> Vaatimukset, liiketoimintaprosessit, liiketoimintasäännöt, käyttöliittymäsuunnitelmat. <strong>Tulos:</strong> julkaistu ratkaisu vastaa hyväksyttyä, ja myöhäisiä yllätyksiä on vähemmän.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA, tietoturva, riskienhallinta ja vaatimustenmukaisuus: &rdquo;Tarkastakaa järjestelmä, älkää vain diffiä.&rdquo;</h3>
<p>Tarkastajia pyydetään yhä useammin kuittaamaan tekoälyllä rakennettua koodia, jota kukaan ei dokumentoinut. Blueprint antaa heille liiketoimintaprosessit joiden virhepolut ovat valmiita testirunkoja, säännöt joiden rikkomuskäyttäytyminen on odotettu tulos, rooli- ja käyttöoikeusmatriisin roolikohtaiseen testaukseen, tietovirta- ja tietoturvakaaviot sekä vakavuuden mukaan järjestetyn valmiusraportin.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Avaa ensin:</strong> Liiketoimintaprosessit, liiketoimintasäännöt, roolit ja käyttöoikeudet, valmiusraportti. <strong>Tulos:</strong> näyttöä katselmointiin ja auditointiin sekä näkyvyys koodiin, jota he eivät kirjoittaneet.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Liiketoimintajohto: &rdquo;Skaalatkaa tekoälykehitystä menettämättä hallintaa.&rdquo;</h3>
<p>Tietohallintojohtajat, teknologiajohtajat ja talousjohtajat rahoittavat tekoälytyökaluja ja ulkoistettuja toimituksia ilman selkeää näkymää siihen, onko tulos johdonmukainen tai turvallinen, samalla kun järjestelmätieto lukittuu ihmisiin, toimittajiin ja keskusteluhistorioihin. Blueprint on yksi hallittu tietue yli tiimien, toimittajien ja agenttien. Johtajat tarkistavat valmiuspistemäärän ja arvosanan jokaisesta julkaisuehdokkaasta, lukevat konseptiyhteenvedon ja pyytävät tiekartan vaiheet ennen budjettipäätöstä eikä sen jälkeen.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Avaa ensin:</strong> Tuotantovalmiusraportti, vaatimusdokumentit, tiekartan vaiheet. <strong>Tulos:</strong> tuottoa tekoälyinvestoinnille hallitusti ja tietämys joka pysyy yrityksessä.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Konsultti- ja toimituskumppanit: &rdquo;Ymmärrä, koodaa konteksti, rakenna, hallitse.&rdquo;</h3>
<p>Kumppanit toistavat alkukartoituksen jokaisessa toimeksiannossa ja menettävät kontekstia neuvonanto- ja toimitustiimien välillä. Blueprintin avulla he kartoittavat asiakkaan olemassa olevan järjestelmän ensimmäisellä viikolla, sopivat laajuuden blueprintissä diojen sijaan ja luovuttavat blueprintin sekä uudelleenrakennetut määrittelyt koodin mukana.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Avaa ensin:</strong> Toiminnallinen arkkitehtuuri, vaatimusdokumentit, rakennussuunnitelma. <strong>Tulos:</strong> toistettava menetelmä jota myydään tuloksena ja jossa osaaminen siirtyy asiakkaalle.</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">Yksi muutos, jokainen persoona mukana</h3>
<p class="text-sm leading-relaxed text-gray-700">Persoonat kohtaavat yhdessä muutoksessa. Myyntitoimintojen päällikkö hyväksyy säännön: jokainen yli 15 % alennettu tilaus tarvitsee myyntipäällikön hyväksynnän, ja hyväksyntä kirjataan tilaukseen. Viikkoja myöhemmin kehittäjä pyytää Claude Codea lisäämään määrälliset alennukset API:n kautta tehdyille kumppanitilauksille; agentti lukee säännön Think MCP:n kautta. Sen ehdotus soveltaa automaattisesti jopa 25 % alennuksia API-polussa, joten Think4Ever liputtaa ristiriidan ja näyttää sen vaikutuksen hinnoittelu-API:in, tilausnäkymään, hyväksyntäilmoituksiin ja testeihin. Arkkitehti tarkastaa vaikutuksen, korjaa sen ja hyväksyy sen. Johto ja tietoturva näkevät päätöksen kirjattuna, ja kovennus ajetaan uudelleen ennen julkaisua. Mitään ei tarvitse selittää uudelleen, eikä mitään julkaista hyväksymättä.</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Miten blueprint täydentää Claude Codea ja Cursoria</h2>
<p>Think4Ever ei yritä korvata koodausagenttia. Claude Code vastaa kysymykseen &rdquo;miten kirjoitan tämän koodin?&rdquo; Think4Ever vastaa kysymykseen &rdquo;millainen tämän järjestelmän tulisi olla?&rdquo; Nämä kaksi yhdistyvät Model Context Protocolin kautta – avoimen standardin, jota sekä <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a> että <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> käyttävät ulkoisiin työkaluihin ja tietolähteisiin yhdistämiseen [<a href="#source-1" aria-label="1 – Anthropic, Connect Claude Code to tools via MCP" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor), Model Context Protocol (MCP)" class="text-blue-600 hover:underline">2</a>].</p>

<p class="mt-4"><strong>Mekaniikka.</strong> Yhdistätte agenttinne projektiin kerran kohdan <em>MCP &amp; Tools</em> kautta. Think MCP tarjoilee sen jälkeen blueprintin mille tahansa MCP-asiakkaalle: Claude Codelle, Cursorille, Codexille, Windsurfille ja muille. Agentti lukee konseptit, polut, säännöt, tieto-objektit ja näkymät jäsenneltynä datana. Ulkoiset agentit toimivat omalla tilauksellanne eivätkä kuluta Think4Ever-krediittejä.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCP tarjoilee blueprintin mille tahansa MCP-asiakkaalle" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCP tarjoilee blueprintin mille tahansa MCP-asiakkaalle.</figcaption>
</figure>

<p><strong>Mikä muuttuu käytännössä.</strong> Yhdessä dokumentoidussa Claude Code -istunnossa kehittäjä pyysi agenttia rakentamaan käyttöliittymän paikallisesti. Agentti ei suunnitellut mitään: se haki 21 valmista näkymää jäsenneltynä datana sivumerkintöineen, globaaleine tyylitiedostoineen ja kirjoitettuine suunnittelusopimuksineen, ja sillä oli navigoitava sovellus localhostissa. Kun seuraavaksi pyydettiin palvelinmetodeja, se haki 23 entiteetin ER-kaavion ja nimetyt liiketoimintasäännöt ja koodasi niitä vasten ilman uudelleenselittämistä. Tiivistetty, simuloitu versio tästä istunnosta on artikkelissa <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">Yksi määritys, kaikki agentit: Think4Ever ja MCP</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">Missä kumpikin työkalu on vahvimmillaan</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Osa-alue</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Living Blueprint</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Koodin kirjoittaminen, refaktorointi ja testaus</td>
<td class="px-6 py-4 border border-gray-200">Ensisijainen</td>
<td class="px-6 py-4 border border-gray-200">Toimittaa määrityksen, jota vasten rakennetaan</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Tuotteen muisti</td>
<td class="px-6 py-4 border border-gray-200">Tuore konteksti jokaisessa istunnossa sekä kehittäjän kirjoittamat ohjetiedostot: <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a> Claude Codelle, <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> Cursorille [<a href="#source-3" aria-label="3 – Anthropic, How Claude remembers your project (CLAUDE.md and auto memory)" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor), Rules" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">Pysyvä, tarkastettu malli, jonka jokainen agentti ja ihminen jakaa</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kuka voi lukea ja muuttaa sitä</td>
<td class="px-6 py-4 border border-gray-200">Kehittäjät</td>
<td class="px-6 py-4 border border-gray-200">Kehittäjät, arkkitehdit, johtajat, QA, tietoturva, johto, kumppanit</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Liiketoimintasäännöt ja hyväksymiskriteerit</td>
<td class="px-6 py-4 border border-gray-200">Se mitä kehotteessa tai koodissa sattuu olemaan</td>
<td class="px-6 py-4 border border-gray-200">Nimetyt, hyväksytyt säännöt vakavuusasteineen ja rikkomustoimintoineen</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Työn suunnittelu</td>
<td class="px-6 py-4 border border-gray-200">Agentti suunnittelee tehtävä kerrallaan</td>
<td class="px-6 py-4 border border-gray-200">Rakennussuunnitelma tiekartan vaiheittain; jokainen vaihe nimeää sivut, API:t, datan, agentin ja kohdenäkymän; mitään ei ajeta ennen vahvistusta</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Julkaisuvalmius</td>
<td class="px-6 py-4 border border-gray-200">Agentin kirjoittamat testit</td>
<td class="px-6 py-4 border border-gray-200">39 tarkistusta 9 pilarissa, arvosana A–E, korjaushavainnot lähetetään agentillenne MCP:n kautta</td>
</tr>
</tbody>
</table>
</div>

<p>Silmukka toimii molempiin suuntiin. Kovennushavainnot menevät Claude Codelle tai Cursorille toiminnon <em>Fix findings</em> kautta. Think4Everin ulkopuolella muutettu koodi skannataan uudelleen, jotta blueprint pysyy ajan tasalla. Tiimit pitävät suosimansa editorin, agentin ja mallin; blueprint on se, mikä pysyy vakiona näiden vaihtuessa.</p>

<p class="mt-4"><strong>Käytännön vinkki oppaasta:</strong> rakentakaa näkymä kerrallaan suunniteltua käyttöliittymää vasten. Tiimit, jotka ohittavat käyttöliittymäsuunnittelun, antavat koodaustyökalun keksiä näkymät – ja se näkyy.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Miten se eroaa koodihausta ja tietovarastowikeistä</h2>
<p>Sourcegraph ja DeepWiki ovat hyviä tuotteita, ja ne vastaavat todellisiin kysymyksiin. Kannattaa olla täsmällinen siitä, mihin kysymyksiin.</p>

<p class="mt-4"><strong>Sourcegraph</strong> on yritystason koodihaku- ja kooditiedustelualusta. Sen <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Enterprise-paketti</a> kattaa &rdquo;haun ja navigoinnin koko koodikannassa&rdquo;, <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Searchin</a> (&rdquo;agenttinen koodihakutyökalu, joka ymmärtää koodikantaa koskevia luonnollisen kielen kysymyksiä&rdquo;), <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a> -toiminnon &rdquo;laajamittaisiin koodimuutoksiin useiden tietovarastojen ja koodipalvelujen yli&rdquo; sekä <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP-palvelimen</a>, joka yhdistää agentteja kuten <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>, Codex ja <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> instanssin koodihakuun yhden asiakkaan pilvi- tai itsehallinnoidulla käyttöönotolla alkaen $16K vuodessa [<a href="#source-5" aria-label="5 – Sourcegraph, Pricing (Enterprise plan)" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph, Sourcegraph MCP Server" class="text-blue-600 hover:underline">8</a>]. Jos kysymys on &rdquo;missä tätä funktiota kutsutaan 4 000 tietovarastossa?&rdquo; tai &rdquo;muuta tämä API-kutsu kaikkialla&rdquo;, Sourcegraph on rakennettu sitä varten.</p>

<p class="mt-4"><strong>DeepWiki</strong>, Cognitionilta (Devinin takana oleva tiimi), <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">julkaistiin toukokuussa 2025</a> &rdquo;muuttamaan minkä tahansa julkisen GitHub-tietovaraston ajan tasalla olevaksi dokumentaatioksi, jonka kanssa voi keskustella ilmaiseksi&rdquo; [<a href="#source-9" aria-label="9 – Cognition, DeepWiki (announcement, May 2025)" class="text-blue-600 hover:underline">9</a>]. <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Devinin dokumentaation</a> mukaan se &rdquo;tuottaa automaattisesti arkkitehtuurikaaviot, dokumentaation ja linkit lähdekoodiin&rdquo; [<a href="#source-10" aria-label="10 – Devin Docs, DeepWiki" class="text-blue-600 hover:underline">10</a>]. Sen <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP-palvelin</a> antaa agenteille kolme työkalua (<code>read_wiki_structure</code>, <code>read_wiki_contents</code> ja <code>ask_question</code>) ja on ilmainen julkisille tietovarastoille; yksityiset tietovarastot kulkevat Devin-tilin kautta [<a href="#source-11" aria-label="11 – Devin Docs, DeepWiki MCP" class="text-blue-600 hover:underline">11</a>]. Jos kysymys on &rdquo;auta minua ymmärtämään tämä tietovarasto nopeasti&rdquo;, DeepWikiä on vaikea voittaa.</p>

<p class="mt-6">Molemmat ovat <strong>kontekstimoottoreita</strong>. Ne lukevat olemassa olevan koodin ja hakevat tai tiivistävät sen. Elävä blueprint on <strong>tavoitetilan virallinen tietolähde</strong>. Ero näkyy viidessä paikassa.</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>Kuvaileva vs. normatiivinen.</strong> Kontekstimoottori kertoo, mitä koodi tekee. Blueprint kertoo myös, mitä järjestelmän kuuluu tehdä vastuullisten ihmisten hyväksymällä tavalla. Kun koodi hyväksyy automaattisesti jopa 25 % kumppanialennukset ja hyväksytty sääntö rajaa ne 15 %:iin ilman päällikön kuittausta, kontekstimoottori raportoi tunnollisesti 25 %. Blueprint liputtaa ristiriidan.</li>
<li><strong>Johdettu vs. omistettu.</strong> Koodista generoitu wiki generoidaan uudelleen koodista; se ei pysty säilyttämään päätöstä, jota koodi ei vielä heijasta. Liiketoimintaomistajat, arkkitehdit ja tietoturva tarkastavat, muokkaavat ja hyväksyvät blueprint-artefaktit, ja ne säilyvät koodin muuttuessa.</li>
<li><strong>Vain olemassa oleva koodi vs. molemmat suunnat.</strong> Kooditiedustelu tarvitsee koodia. Blueprint voi alkaa kappaleesta tavoitetilaa ennen yhtäkään koodiriviä (eläkesuunnittelijaesimerkissä: 23 konseptilohkoa, 20 tieto-objektia, 11 liiketoimintaprosessia, 9 liiketoimintasääntöä, 8 integraatiota ja 4 roolia) tai olemassa olevasta tietovarastosta. Molemmat päätyvät samaan malliin.</li>
<li><strong>Kehittäjäyleisö vs. jokainen rooli.</strong> Hakutulokset ja koodiin linkitetyt wikit on kirjoitettu kehittäjille. Blueprint esittää saman järjestelmän prosessina analyytikolle, sääntöinä liiketoimintaomistajalle, käyttöoikeusmatriisina tietoturvalle, ER-kaaviona kehittäjälle ja valmiusarvosanana johdolle.</li>
<li><strong>Vastaukset vs. hallinta.</strong> Kontekstimoottorit auttavat vastaamaan kysymykseen tai tekemään muutoksen. Blueprint lisää muutoksen ympärillä olevat vaiheet: vaikutus näytettynä ennen suoritusta, rakennussuunnitelma hyväksyttynä ennen agenttien ajoa ja tuotantovalmiusportti vietävine todisteineen ennen julkaisua.</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">Sourcegraph- ja DeepWiki-sarakkeet tiivistävät edellä mainitut toimittajasivut [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>], tarkistettu 19. lokakuuta 2026. &rdquo;Ei&rdquo; tarkoittaa, etteivät kyseiset sivut kuvaa tällaista kyvykkyyttä.</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Ulottuvuus</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Living Blueprint</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Lähtöpiste</td>
<td class="px-6 py-4 border border-gray-200">Olemassa oleva koodi yritysmittakaavassa</td>
<td class="px-6 py-4 border border-gray-200">Olemassa oleva tietovarasto</td>
<td class="px-6 py-4 border border-gray-200">Liiketoimintatavoite tai olemassa oleva koodi</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ydintuotos</td>
<td class="px-6 py-4 border border-gray-200">Hakutulokset, koodigraafi, laajamittaiset muokkaukset</td>
<td class="px-6 py-4 border border-gray-200">Generoitu wiki, kaaviot, lähdelinkitetty Q&amp;A</td>
<td class="px-6 py-4 border border-gray-200">13 kytkettyä artefaktia: vaatimukset, polut, säännöt, roolit, data, arkkitehtuuri, käyttöliittymä, suunnitelmat, valmius</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Totuuden lähde</td>
<td class="px-6 py-4 border border-gray-200">Koodi</td>
<td class="px-6 py-4 border border-gray-200">Koodi</td>
<td class="px-6 py-4 border border-gray-200">Hyväksytty tavoitetila, pidettynä synkronoituna koodin kanssa</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Liiketoimintasäännöt</td>
<td class="px-6 py-4 border border-gray-200">Löytyy koodista hakemalla</td>
<td class="px-6 py-4 border border-gray-200">Selitetty jos esiintyy koodissa</td>
<td class="px-6 py-4 border border-gray-200">Ensiluokkaisia, hyväksyttyjä, vakavuusasteineen ja rikkomustoimintoineen</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ensisijaiset käyttäjät</td>
<td class="px-6 py-4 border border-gray-200">Kehittäjät, alustatiimit</td>
<td class="px-6 py-4 border border-gray-200">Kehittäjät</td>
<td class="px-6 py-4 border border-gray-200">Jokainen toimitusrooli</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Palvelee agentteja MCP:n kautta</td>
<td class="px-6 py-4 border border-gray-200">Kyllä</td>
<td class="px-6 py-4 border border-gray-200">Kyllä</td>
<td class="px-6 py-4 border border-gray-200">Kyllä</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Hyväksyntä ja vaikutus ennen muutosta</td>
<td class="px-6 py-4 border border-gray-200">Ei</td>
<td class="px-6 py-4 border border-gray-200">Ei</td>
<td class="px-6 py-4 border border-gray-200">Kyllä</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Julkaisuvalmiusportti</td>
<td class="px-6 py-4 border border-gray-200">Ei</td>
<td class="px-6 py-4 border border-gray-200">Ei</td>
<td class="px-6 py-4 border border-gray-200">39 tarkistusta, 9 pilaria, arvosana A–E</td>
</tr>
</tbody>
</table>
</div>

<p>Kontekstin tarjoaminen agenteille MCP:n kautta on nyt yleistä, eikä blueprint väitä sitä ainutlaatuiseksi. Sen tuoma lisäarvo on se, että agentin saama konteksti on liiketoiminnan hyväksymä konteksti.</p>

<p class="mt-4">Nämä työkalut toimivat myös yhdessä. Yritys voi käyttää Sourcegraphia laajan koodiomaisuuden hakemiseen, DeepWikiä avoimen lähdekoodin riippuvuuteen perehtymiseen ja elävää blueprintiä hallittuna määrityksenä rakentamilleen ja muuttamilleen tuotteille. Haku kertoo, mitä siellä on. Blueprint kertoo, mitä siellä tulisi olla, ja tarkistaa eron ennen julkaisua.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Miltä se näyttää koko elinkaaren aikana</h2>
<p>Blueprint ei ole suunnitteluvaiheen tuotos, joka laitetaan hyllylle. Useimmat artefaktit jatkavat työskentelyä rakentamisen, testauksen ja muutosten läpi.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Hetki</th>
<th class="px-6 py-3 border border-gray-200">Ilman elävää blueprintiä</th>
<th class="px-6 py-3 border border-gray-200">Think4Everin artefakteilla</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Aloitus</td>
<td class="px-6 py-4 border border-gray-200">Vaatimukset dioissa ja tiketeissä, joita kukin tiimi tulkitsee eri tavalla</td>
<td class="px-6 py-4 border border-gray-200">Hyväksytyt tavoitteet, roolit, epicit ja tarinat, joista jokainen myöhempi artefakti johdetaan</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Suunnittelukatselmus</td>
<td class="px-6 py-4 border border-gray-200">Kerran piirretty kaavio, vanhentunut jo seuraavassa sprintissä</td>
<td class="px-6 py-4 border border-gray-200">Konsepti, polut, data ja näkymät tuotettuina yhdessä ja pidettyinä kytkettyinä</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Agentti-istunto</td>
<td class="px-6 py-4 border border-gray-200">Jokaisen istunnon alku kuluu tietomallin ja sääntöjen uudelleenselittämiseen</td>
<td class="px-6 py-4 border border-gray-200">Agentti hakee skeeman, säännöt ja näkymät MCP:n kautta ja rakentaa niitä vasten</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Testaus</td>
<td class="px-6 py-4 border border-gray-200">Testitapaukset takaisinmallinnettu kirjoitetusta koodista</td>
<td class="px-6 py-4 border border-gray-200">Testitapaukset otettu hyväksytyistä poluista ja sääntörikkomuspoluista</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Julkaisu</td>
<td class="px-6 py-4 border border-gray-200">Julkaisupäätös näppituntumalla</td>
<td class="px-6 py-4 border border-gray-200">Valmiuspistemäärä, arvosana ja tärkeysjärjestetyt havainnot, korjaukset välitettyinä agenteille</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Muutokset ja perehdytys</td>
<td class="px-6 py-4 border border-gray-200">Lue koodi, kysy niiltä jotka ovat vielä paikalla</td>
<td class="px-6 py-4 border border-gray-200">Lue yhteenvedot ja polut, tarkista vaikutus blueprintissä, skannaa uudelleen pysyäksesi tahdissa</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Kaksi esimerkkiä suunnitteluartefaktioppaasta tekee tämän konkreettiseksi:</p>

<div class="space-y-4">
<p><strong>Blueprintin palauttaminen koodista.</strong> Julkinen OpenAPI Petstore, Spring Boot -API ilman suunnitteludokumenttia, tuotiin GitHubista (26 tiedostoa). Think4Ever palautti 10 näkymää, 10 liiketoimintaprosessia, 11 liiketoimintasääntöä, 6 tieto-objektia, 4 roolia ja 4 moduulia. Säännöt, kuten &rdquo;Istuntotunniste vanhenee tunnin kuluttua myöntämisestä&rdquo;, tulivat ulos selkokielellä valmiina liiketoimintaomistajan vahvistettavaksi tai korjattavaksi. Lähdetietovarastoon ei tehty muutoksia.</p>

<p><strong>Julkaisun portittaminen näytön perusteella.</strong> Natter, Lovablella rakennettu React-viestintäsovellus, näytti valmiilta. Valmiustarkastus luki 86 tiedostoa alle kuudessa minuutissa ja antoi pistemäärän 57, arvosana D. Tärkein havainto oli puuttuva palvelinpuolen valtuutus: identiteetti tuli asiakassovellukselta, joten kuka tahansa käyttäjä saattoi esiintyä kenä tahansa. Havainto siirtyi agentille toiminnon Fix findings kautta eikä tuotantoon.</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Natterin tuotantovalmiusraportti: 86 tiedostoa, pistemäärä 57, arvosana D" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Natterin tuotantovalmiusraportti: 86 tiedostoa, pistemäärä 57, arvosana D.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Alkuun pääseminen</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>Valitkaa aloituspiste.</strong> Aloittakaa tavoitetilasta uudessa tuotteessa tai osoittakaa <em>Analyze existing code</em> tietovarastoon ja haaraan olemassa olevassa tuotteessa.</li>
<li><strong>Tarkastakaa ja hyväksykää.</strong> Käykää vaatimukset, polut ja säännöt läpi niistä vastuussa olevien ihmisten kanssa. Lukekaa säännöt ääneen liiketoimintaomistajan kanssa; ne ovat päätöksiä, jotka jäävät useimmin ääneen lausumatta.</li>
<li><strong>Yhdistäkää agenttinne.</strong> Lisätkää Think MCP Claude Codeen, Cursoriin tai Codexiin kerran ja pyytäkää agenttia noutamaan konsepti, skeema ja säännöt ennen koodin kirjoittamista.</li>
<li><strong>Portittakaa julkaisu.</strong> Ajakaa Production Hardening, lähettäkää epäonnistuneet tarkistukset takaisin agentillenne ja luokaa vaatimusdokumentit uudelleen, jotta määritykset vastaavat julkaistavaa tuotetta.</li>
</ol>

<p class="mt-6">Koko läpikäynti kunkin vaiheen ja persoonan kuvakaappauksineen löytyy <a href="/fi/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">suunnitteluartefaktien oppaasta</a>.</p>

<p class="mt-4 font-semibold text-gray-800">Tekoälyagentit kirjoittavat koodin. Elävä blueprint pitää sen johdonmukaisena ja hallittuna.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Lähteet</h2>
<p class="text-xs text-gray-400 mb-4">Toimittajasivut tarkistettu 19. lokakuuta 2026.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic, &rdquo;<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Connect Claude Code to tools via MCP</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor), &rdquo;<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic, &rdquo;<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How Claude remembers your project (CLAUDE.md and auto memory)</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor), &rdquo;<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rules</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph, &rdquo;<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pricing (Enterprise plan)</a>&rdquo; &mdash; <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph, &rdquo;<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph, &rdquo;<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph, &rdquo;<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition, &rdquo;<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (announcement, May 2025)</a>&rdquo; &mdash; <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Devin Docs, &rdquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Devin Docs, &rdquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever, &rdquo;<a href="/fi/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">Putting the blueprint to work (design artifacts guide)</a>&rdquo; &mdash; <a href="/fi/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>
