---
title: "Määritysluisu: agenttisen koodauksen hiljainen vika"
description: "Konteksti ei takaa vaatimustenmukaisuutta: miksi koodausagentit tarvitsevat suunnittelun valjaikseen ja miten Gap Analysis palauttaa koodin tavoitetilaan."
date: "23. marraskuuta 2026"
readTime: "6 min lukuaika"
category: "Tuote"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Yksityiskohtaisen kontekstin – edes täydellisen suunnitelman – antaminen koodausagentille ei tarkoita, että se rakentaisi tarkoitetun sovelluksen. Se rakentaa jotain, mikä toimii, mutta luisuu huomaamatta sivuun määrityksestä. Kutsumme tätä määritysluisuksi (spec drift), eikä agentti itse kerro siitä.</p>
<p class="mt-4">Rakensimme think4ever Gap Analysis -ominaisuuden – uusimman toimintomme – havaitsemaan sen. Tässä on, mitä se löysi todellisesta projektista.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Mitä havaitsimme</h2>
<p>Yhdistimme todellisen asiakasprojektin Claude Codeen Think MCP -palvelimen kautta. Koko suunnitelma oli agentin luettavissa: yli 100 näkymää, 34 liiketoimintaprosessia, 92 liiketoimintasääntöä, 26 roolia ja 126 tieto-objektia. Claude Code luki sen ja rakensi sovelluksen vaihe vaiheelta.</p>
<p class="mt-4">Sitten mittasimme koodia suunnitelmaa vasten. Ensimmäisen vaiheen analyysi löysi koodista 72 % suunnitelmasta. Seuraavan vaiheen ensimmäinen analyysi löysi 8 %.</p>
<p class="mt-4">Kyse ei ollut heikosta kehotteesta tai puuttuvasta määrityksestä. Agentilla oli kaikki. Puutteet ovat sellaisia, jotka näyttävät valmiilta mutteivät ole:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Näkymiä ja kenttiä puuttui, vaikka päänäkymät toimivat.</li>
<li>Prosessit pysähtyivät perustapaukseen, eikä poikkeuksia, hyväksyntöjä tai myöhempiä vaiheita koskaan rakennettu.</li>
<li>Liiketoimintasääntöjä ei pakotettu, vaikka ne olivat agentin lukemassa suunnitelmassa.</li>
<li>Funktioita, joilla oli oikeat nimet mutta tyhjät rungot, mikä näyttää yhteenvedossa valmiilta.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Miksi näin tapahtuu</h2>
<p>Tämä ei ole yhden työkalun vika. Näin nykypäivän koodausagentit toimivat:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Ne optimoivat sille, että ”koodi toimii”.</strong> Kääntäjät, testit ja selain kertovat agentille, että koodi toimii. Mikään ei kerro sille, että koodi on täydellinen.</li>
<li><strong>Konteksti luisuu, joten koodi luisuu määrityksestä.</strong> Todellinen suunnitelma on suuri. Pitkän istunnon aikana osia siitä putoaa pois agentin työmuistista, ja uskottavat oletukset täyttävät aukot. Kontekstiluisu on syy; määritysluisu on seuraus.</li>
<li><strong>”Valmis” on oma ilmoitus.</strong> Agentti päättää itse, milloin lopettaa, ja arvioi oman työnsä.</li>
</ul>
<p class="mt-4">Nopeus ja konteksti eivät tarkoita vaatimustenmukaisuutta. Määritysluisu on hiljaista: ilman riippumatonta tarkistusta suunnitelmaa vasten kuilu ”se toimii” ja ”se on mitä tarkoitimme” välillä pysyy näkymättömänä, kunnes käyttäjät löytävät sen.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Suunnittelu on valjaat</h2>
<p>Tämä on vahvin peruste suunnitella ensin. Ilman suunnitelmaa agenttinen koodaus on sattumanvaraista: agentti keksii näkymiä, dataa ja polkuja edetessään, eikä kukaan pysty sanomaan, mikä puuttuu, koska mikään ei määrittele, mitä siellä pitäisi olla.</p>
<p class="mt-4">Kun suunnitelma on think4everissä, ”valmiilla” on määritelmä. Suunnitelman antaminen agentille antaa sille kuitenkin vain kontekstin. Valjaat tarvitsevat myös palautesilmukan, joka mittaa koodia suunnitelmaa vasten ja lähettää puutteet takaisin. Juuri sen Gap Analysis lisää.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Esittelyssä think4ever Gap Analysis</h2>
<p>Gap Analysis on uusin think4ever-toimintomme. Se näyttää, mikä on rakennettu ja mikä puuttuu yhä: se vertaa think4ever-suunnitelmaanne projektin koodiin ja laskee prosenttiosuuden jokaiselle sen osalle.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Jokainen suunnitelman osa pisteytetään:</strong> näkymät aina jokaista kenttää ja painiketta myöten, liiketoimintaprosessit vaihe vaiheelta, tieto-objektit, liiketoimintasäännöt, API-rajapintapisteet, roolit ja paljon muuta. Punainen tarkoittaa enimmäkseen puuttuvaa, oranssi osittain rakennettua ja vihreä rakennettua.</li>
<li><strong>Jokaisella pistemäärällä on syy:</strong> mitä löytyi, mikä puuttuu ja itse koodi aukko merkittynä.</li>
<li><strong>Havainnoista tulee tehtäviä:</strong> ”Create tasks from the findings” vie jokaisen aukon tehtävätaululle ja luo alitehtävän jokaisesta puuttuvasta kohdasta.</li>
<li><strong>Se toimii suoraan koodausagentista:</strong> Claude Code, Cursor tai Codex voi käynnistää analyysin, lukea aukot ja korjata ne MCP:n kautta esimerkiksi komennolla ”Close the gaps of this task and check it again.”</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Suljettu silmukka</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">Suunnittelu &rarr; Rakentaminen &rarr; Tuo koodi takaisin &rarr; Gap Analysis &rarr; Tehtävät &rarr; Korjaa &rarr; Tarkista uudelleen</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>Suunnittele think4everissä:</strong> konsepti, polut, data, säännöt ja käyttöliittymänäkymät.</li>
<li><strong>Rakenna</strong> Claude Codella MCP:n kautta tai Cursorilla, Codexilla tai think4ever-agenteilla.</li>
<li><strong>Tuo koodi takaisin</strong> think4everiin ja suorita Gap Analysis suunnitelmaa vasten.</li>
<li><strong>Luo tehtävälista</strong> havainnoista.</li>
<li><strong>Anna tehtävät Claude Codelle</strong> korjattavaksi ja tuo korjattu koodi takaisin.</li>
<li><strong>Tarkista uudelleen</strong> ja toista, kunnes tärkeät osat ovat vihreitä.</li>
</ol>
<p class="mt-4">Koodausagentti tekee työn. Suunnitelma päättää, milloin se on valmis.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Käytännössä: todellinen projekti syklin läpi</h2>
<p>Alla olevat näkymät ovat todellisesta asiakasprojektista, think4everissä suunnitellusta ja Claude Coden MCP:n kautta koodaamasta tuotannon ERP-järjestelmästä tämän syklin läpi kulkiessaan. Tunnistetiedot on sumennettu.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Vaihe</th><th class="py-3 px-4 font-bold border-b border-gray-200">Ensimmäinen analyysi</th><th class="py-3 px-4 font-bold border-b border-gray-200">Aukkojen sulkemisen jälkeen</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Vaihe 2</td><td class="py-3 px-4">72 %</td><td class="py-3 px-4">94 % päivää myöhemmin</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Vaihe 3</td><td class="py-3 px-4">8 %</td><td class="py-3 px-4">87 %, sitten 95 % kaksi päivää myöhemmin</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Gap Analysis think4everissä: jokainen analyysi tallennettuna päivämäärän ja vaiheen mukaan suunnitelman kunkin osan pistemäärän kera." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Jokainen analyysi tallennetaan päivämäärän ja vaiheen mukaan: Vaihe 3 nousi 8 %:sta 87 %:iin ja 95 %:iin, ja Vaihe 2 nousi 72 %:sta 94 %:iin.</figcaption>
</figure>
<p class="mt-4">95 %:n kohdalla jokainen vaiheen 90 kohteesta oli rakennettu. Silti analyysi löysi edelleen sen, mikä merkitsee eniten: liiketoimintasäännöt. Leikkuusuunnitelman vahvistaminen ei lukinnut sitä suunnitellusti, eikä säännöllä ”ei värien sekoittamista kerroksessa” ollut hylkäyspolkua koodissa. Nämä ovat aukkoja, jotka läpäisevät demon ja pettävät tuotannossa, eikä agentin oma tunne ”valmiudesta” nostanut niitä esiin.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="95 %:n Gap Analysis -tulos: 90 kohdetta tarkistettu ja jäljellä olevat sääntöaukot nostettu esiin yhteenvedossa." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">95 %:n analyysi: 90 kohdetta tarkistettu yli 1 100 tiedostoa vasten ja jäljellä olevat sääntöaukot nostettu esiin yhteenvedossa.</figcaption>
</figure>
<p class="mt-4">Jäljelle jääneistä 65 avoimesta kohdasta tuli 65 tehtävää ja 53 alitehtävää ajamatta agenttia tai kuluttamatta krediittejä. Tehtävät annetaan Claude Codelle korjattavaksi, koodi palautetaan ja Gap Analysis tarkistaa sen uudelleen.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="Create tasks from the findings -valintaikkuna, joka muuttaa 65 avointa kohtaa 65 tehtäväksi ja 53 alitehtäväksi." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Create tasks from the findings: jokaisesta aukosta tulee tehtävä tiimille tai koodausagentille.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Keskeinen oppi</h2>
<p>Älkää pyytäkö koodausagenttia arvioimaan, rakensiko se tarkoitetun ratkaisun. Antakaa sille suunnitelma ja mitatkaa koodia sitä vasten joka kerta.</p>
<p class="mt-4">Koodausagentit ovat nopeita ja kyvykkäitä, ja MCP:n kautta tarjottu suunnitelma tekee niistä huomattavasti parempia. Täydelliselläkin kontekstilla ne eivät kuitenkaan tuota luotettavasti tarkoitettua sovellusta. Suunnitelma määrittelee, mitä ”valmis” tarkoittaa. Gap Analysis mittaa sitä, muuttaa aukot tehtäviksi ja sulkee silmukan, kunnes koodi vastaa suunnitelmaa.</p>
<p class="mt-4">Kokeilkaa think4ever Gap Analysis -ominaisuutta omassa projektissa: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Lue lisää</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Gap Analysis -dokumentaatio</a>: miten analyysi ajetaan, tuloksia luetaan ja aukkoja suljetaan</li>
<li><a href="/fi/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Opas: Suunnittele Thinkissä, koodaa Claudessa</a>: yhdistäkää Claude Code think4ever-suunnitelmaan MCP:n kautta</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP ja Claude Code</a>: käyttöönotto ja työkalut</li>
<li><a href="/fi/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">White paper: Think Design – tekoälykoodauksen valjaiden uudelleenmäärittely</a>: miksi suunnittelu on valjaat</li>
<li><a href="/fi/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Arkkitehtuurilähtöinen agenttinen kehitys think4everin avulla</a></li>
<li><a href="/fi/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">Vie blueprint käytäntöön</a>: think4everin suunnitteluartefaktien hyödyntäminen koko SDLC:ssä</li>
</ul>
</section>
</div>
