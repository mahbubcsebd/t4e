---
title: 'Opas: Suunnittele Thinkissä, koodaa Claudessa'
date: '2026-10-07'
description: 'Opitte yhdistämään Claude Coden Think4Everiin MCP:n kautta, valitsemaan toteutustavan ja rakentamaan sekä testaamaan sovelluksen jaetussa työtilassa.'
author: 'Sunil'
category: 'Kehitys'
readTime: '5 min lukuaika'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Yleiskatsaus</h2>
<p>Think4Ever pitää hallussaan projektinne suunnitelmaa: konsepteja, vaatimuksia, prosesseja, käyttöliittymänäkymiä ja tehtäviä. Claude Code kirjoittaa koodin. Think MCP -palvelin yhdistää nämä kaksi, joten Claude Code lukee Think-suunnitelmanne ja rakentaa sitä vasten.</p>

<p class="mt-4">Tämä opas näyttää, miten:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Yhdistätte Claude Code -projektin Think4Everiin noin kahdessa minuutissa</li>
<li>Valitsette miten ja missä koodi rakennetaan</li>
<li>Rakennatte, testaatte ja ajatte sovelluksen julkisessa Think4Ever-URL-osoitteessa</li>
<li>Pidätte Think4Everin ja koodinne synkronoituna</li>
</ul>

<p class="mt-4">Samat vaiheet toimivat minkä tahansa MCP:tä tukevan koodausagentin, kuten Cursorin tai OpenAI Codexin, kanssa.</p>

<p class="mt-4"><strong>Kenelle se on tarkoitettu.</strong> Jos työskentelette yksin pienen projektin parissa, Claude Code voi riittää sellaisenaan. Käyttäkää Think4Everiä Claude Coden kanssa, kun useat kehittäjät jakavat projektin tai kun teidän täytyy nähdä ja hallita sen taustalla olevia liiketoimintaprosesseja. Think4Ever pitää yllä projektin jaettuja ”aivoja”, joten tiimin jäsenet voivat työskennellä rinnakkain omista Claude Code -istunnoistaan.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Miten osat yhdistyvät" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Miten osat yhdistyvät</figcaption>
</figure>

<p>Claude Code lukee suunnitelman Think4Ever-projektistanne ja kirjoittaa koodin Think4Ever-työtilaan, jossa sovellus ajetaan.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ennen aloittamista</h2>
<p>Tarvitsette:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Think4Ever-tilin ja projektin, jossa konsepti on paikoillaan (vaatimukset, prosessit ja mielellään käyttöliittymänäkymät)</li>
<li>Windowsiin tai macOS:ään asennetun Claude Coden</li>
<li>Tyhjän kansion tietokoneellanne tätä projektia varten</li>
<li>Valinnaisesti: Gitin tai muun versionhallintajärjestelmän, jos haluatte koodin omaan tietovarastoonne</li>
</ul>

<p class="mt-4"><strong>Vinkki:</strong> suunnitelkaa käyttöliittymänäkymät Think4Everissä ennen koodauksen aloittamista. Demosovellus ohitti tämän vaiheen, joten Claude Code suunnitteli näkymät itse. Kun näkymät suunnitellaan ensin Think4Everissä, sovellus rakennetaan näkymä kerrallaan niitä vasten ja lopputulos näyttää paljon paremmalta.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vaihe 1: Yhdistäkää Claude Code Think4Everiin</h2>
<p>Yhdistätte kerran projektia kohden. Se kestää noin kaksi minuuttia.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Luokaa projektille kansio tietokoneellenne, avatkaa pääte, siirtykää kansioon komennolla <code>cd</code> ja käynnistäkää Claude Code.</li>
<li>Avatkaa projektinne Think4Everissä ja valitkaa <strong>MCP & Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="MCP and Tools -valikko" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Klikatkaa <strong>Create token</strong> ja kopioikaa tunniste heti. Se näytetään vain kerran. Voitte hallita tai kumota tunnisteita myöhemmin kohdassa <strong>API → Access Tokens</strong>.</li>
<li>Kopioikaa <strong>Add the server</strong> -komento samalta sivulta. Se näyttää tältä:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="MCP Claude Code -sivu" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>Liittäkää komento päätteeseenne tai Claude Codeen ja antakaa sen suorittaa komento. Claude Code vahvistaa, että Think4Ever MCP -palvelin on lisätty ja yhdistetty.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Claude Coden pääteasennus" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Käynnistäkää Claude Code uudelleen samassa kansiossa. Uuden MCP-palvelimen työkalut latautuvat vain uudessa istunnossa. Voitte myös suorittaa komennon <code>/mcp</code> varmistaaksenne, että ne on ladattu.</li>
<li>Tarkistakaa yhteys. Kysykää Claude Codelta esimerkiksi <em>”Do you see my Think4Ever project?”</em> Sen pitäisi nimetä projektinne.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Yhteyden tarkistaminen Claude Codella" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Asennuksen jakamiseksi tiimillenne sama sivu tarjoaa myös valitsimen <code>--scope user</code> (käytettävissä jokaisessa projektissa) sekä <code>.mcp.json</code>-tiedoston, jonka voitte viedä tietovarastoon. Älä koskaan laita tunnistettasi tiedostoon, jonka commitoit. Anna jaetun tiedoston lukea tunniste ympäristömuuttujasta ja anna jokaisen luoda oma tunnisteensa.</p>

<p class="mt-4">Kun yhteys on muodostettu, Claude Code voi käyttää Think MCP -työkaluja projektinne lukemiseen ja muuttamiseen:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Alue</th><th class="px-6 py-3 border border-gray-200">Mitä agentti voi tehdä</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Projektit</td><td class="px-6 py-4 border border-gray-200">Listata, noutaa, luoda ja päivittää projekteja</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Konsepti</td><td class="px-6 py-4 border border-gray-200">Noutaa aktiivisen konseptin, listata teknologiavaihtoehdot</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Tehtävät</td><td class="px-6 py-4 border border-gray-200">Listata tehtäviä, noutaa tehtävän</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Tiedostot</td><td class="px-6 py-4 border border-gray-200">Noutaa tiedostopuun, hakea tiedostoja, hakea tiedostojen sisältä, etsiä ja korvata, poistaa tiedostoja</td></tr>
</tbody>
</table>
</div>

<p>Nähdäksenne jokaisen työkalun avatkaa Think4Ever-projektissanne <strong>MCP & Tools → Tools & Test</strong> ja klikatkaa <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="MCP-työkalujen luettelo" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vaihe 2: Valitkaa rakennustapa</h2>
<p>Kysykää Claude Codelta, miten tätä projektia voidaan kehittää, esimerkiksi: <em>”Which development options do we have?”</em> Teidän ei tarvitse mainita paikallista tai pilveä. Think MCP -palvelin kertoo jo vaihtoehdoista Claude Codelle, ja se listaa ne puolestanne.</p>

<p class="mt-4">Jokaisessa skenaariossa suunnittelette Think4Everissä. Se mikä muuttuu on, kuka rakentaa koodin ja missä se suoritetaan.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Skenaario</th>
<th class="px-6 py-3 border border-gray-200">Kuka rakentaa</th>
<th class="px-6 py-3 border border-gray-200">Missä se suoritetaan</th>
<th class="px-6 py-3 border border-gray-200">Tekoälyn käyttö</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Suunnittelu Think4Everissä, rakentaminen Think4Everissä</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever-agentit (Developer, Database, Security, Test Cases ja muut) kirjoittavat koodin suunnitelmanne pohjalta</td>
<td class="px-6 py-4 border border-gray-200">Think4Everin pilvi</td>
<td class="px-6 py-4 border border-gray-200">Think4Everin tekoälykrediitit</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Suunnittelu Think4Everissä, rakentaminen paikallisesti Claude Codella</td>
<td class="px-6 py-4 border border-gray-200">Claude Code lukee suunnitelman MCP:n kautta ja rakentaa sovelluksen paikalliseen kansioonne</td>
<td class="px-6 py-4 border border-gray-200">Koneenne. Suoritatte sovelluspalvelimen, tietokannan ja palvelut paikallisesti (esim. Node ja MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Oma Claude Code -tilauksenne</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Suunnittelu Think4Everissä, rakentaminen Think4Everin pilvessä Claude Coden kautta (suositeltu)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code lukee suunnitelman ja kirjoittaa koodin suoraan Think4Ever-työtilaanne</td>
<td class="px-6 py-4 border border-gray-200">Think4Everin pilvityökalut: sovelluspalvelin, tietokanta, palvelut ja julkinen URL</td>
<td class="px-6 py-4 border border-gray-200">Oma Claude Code -tilauksenne</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code saattaa käyttää näistä omia nimiään. Demossa se kutsui niitä nimillä ”Develop inside Think4Ever” (skenaario 1), ”Develop locally with me” (skenaario 2) ja ”Hybrid” (skenaario 3).</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Claude Coden kehitysvaihtoehdot" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Suositeltu: skenaario 3.</strong> Claude Code hoitaa koodaamisen omalla tilauksellanne, ja Think4Ever pitää suunnitelman, isännöidyn sovelluksen ja sen tietokannan yhdessä paikassa, jonka tiiminne jakaa.</p>

<p class="mt-4">Skenaariossa 3 Claude Code kysyy seuraavaksi <strong>miten koodi tulisi rakentaa Think4Everin sisällä</strong>. Valitkaa <strong>I write it into Think4Ever</strong>. Silloin Claude Code kirjoittaa jokaisen tiedoston suoraan Think4Ever-työtilaanne. Muut vaihtoehdot antavat koodaamisen Think4Ever-agenteille, mikä on skenaario 1 ja kuluttaa Think4Everin tekoälykrediittejä.</p>

<p class="mt-4">Jos Claude Code alkaa kuitenkin kirjoittaa tiedostoja paikallisesti, sanokaa sille <em>”not locally”</em>. Se kysyy poistetaanko paikallinen runko ja vaihtaa kirjoittamaan Think4Everiin.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Koodin rakennustavan valinta" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vaihe 3: Rakentakaa, testatkaa ja ajakaa sovellus</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Aloittakaa kehitys.</strong> Käskekää Claude Codea aloittamaan rakentaminen. Se kirjoittaa tiedostoja Think4Ever-projektiinne, ja voitte seurata niiden ilmestymistä projektin tiedostoselaimeen sitä mukaa kun niitä kirjoitetaan.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Tiedostojen ilmestymisen seuraaminen Think4Everissä" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Käynnistäkää palvelu.</strong> Käskekää Claude Codea käynnistämään palvelu. Think4Ever isännöi sovelluksen ja antaa julkisen URL-osoitteen, jonka kuka tahansa voi avata. Jakakaa kyseinen URL Claude Codelle.</li>
<li><strong>Antakaa Claude Coden testata sitä.</strong> Claude Code avaa julkisen URL-osoitteen selaimessa, tarkistaa sivut ja korjaa löytämänsä bugit. Kaikki virheenjäljitys tapahtuu Claude Codessa.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code testaamassa sovellusta" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Lisätkää demodataan.</strong> Uusi sovellus on tyhjä. Pyytäkää Claude Codea <em>”also add demo data”</em>. Demossa se lisäsi alustusskriptin, jossa oli demoartisteja ja kappaleita kansikuvineen.</li>
<li><strong>Antakaa myös Think4Everin korjata ongelmia.</strong> Think4Ever-agentti voi havaita ongelmia Claude Coden lähettämässä koodissa. Lähettäkää ne korjattaviksi Think4Everistä. Tässä kaksi agenttia työskentelee saman projektin parissa.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever ja Claude Code työskentelemässä yhdessä" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Tarkastakaa ja iteroikaa.</strong> Avatkaa julkinen URL, tarkistakaa sovellus ja pyytäkää Claude Codelta mahdolliset suunnittelu- tai ominaisuusmuutokset.</li>
</ol>

<p class="mt-4"><strong>Hallitkaa, kuinka syvällisesti Claude Code ajattelee.</strong> Claude Codessa voitte asettaa panostustason (esimerkiksi high, medium tai max). Korkeampi taso tarkoittaa pidempää päättelyä jokaisessa vaiheessa ja suurempaa token-kulutusta.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vinkit ja vianmääritys</h2>

<p class="mt-4"><strong>Claude Code rakentaa paikallisesti, vaikka käskettiin rakentaa Think4Everissä.</strong> Claude Code ei aina noudata ohjeita. Se saattaa rakentaa ja testata ensin koneellanne ja viedä sitten Think4Everiin. Jos ette halua niin tapahtuvan, sanokaa alussa selvästi: <em>”Do not run anything locally. Build and run only inside Think4Ever.”</em> Muistuttakaa sitä, jos se poikkeaa tästä.</p>

<p class="mt-4"><strong>Kaksi agenttia ylikirjoittaa toistensa koodia.</strong> Älkää antako Claude Coden ja Think4Ever-agentin muuttaa samoja tiedostoja samanaikaisesti. Odottakaa, että toinen on valmis, tai pysäyttäkää toinen ennen kuin toinen aloittaa.</p>

<p class="mt-4"><strong>Think4Everissä oleva sovellus ei näytä viimeisimpiä muutoksiani.</strong> Claude Code saattaa olla vielä julkaisemassa tai se on saattanut rakentaa paikallisesti viemättä muutoksia palvelimelle. Odottakaa julkaisun valmistumista ja käynnistäkää sovellus uudelleen Think4Everissä.</p>

<p class="mt-4"><strong>Linkit osoittavat paikalliseen tietokantaan koodin siirtämisen jälkeen.</strong> Ensin omalle koneellenne kirjoitettu koodi (tietokantalinkit, yhteysmerkkijonot) on päivitettävä ennen kuin se toimii Think4Everissä. Pyytäkää Claude Codea korjaamaan ne Think4Ever-ympäristöön.</p>

<p class="mt-4"><strong>Think4Everin konsepti on vanhentunut koodaamisen jälkeen.</strong> Pyytäkää Think4Everiä käynnistämään koodin uudelleenskannaus. Se päivittää projektin rakenteen ja konseptit vastaamaan koodia.</p>

<p class="mt-4"><strong>Versionhallinta.</strong> Teillä on kaksi vaihtoehtoa: pitää koodi paikallisesti ja yhdistää Git tai SVN koneeltanne tai käyttää Think4Everin versionhallintaa. Valitkaa tiimillenne sopiva tapa.</p>

<p class="mt-4"><strong>Tiimityöskentely.</strong> Antakaa tiimitovereillenne pääsy Think4Ever-projektiin. Jokainen yhdistää oman Claude Code -istuntonsa (Vaihe 1) ja työskentelee rinnakkain rikkomatta muiden työtä.</p>

<p class="mt-4"><strong>Muut koodausagentit.</strong> Cursor, OpenAI Codex ja muut MCP:tä tukevat agentit yhdistävät samalla tavalla ja saavat samat Think MCP -työkalut.</p>
</section>

</div>
