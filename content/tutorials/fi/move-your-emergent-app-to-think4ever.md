---
unlisted: true
title: 'Näin siirrätte Emergent-sovelluksen ja kovennatte sen'
seoTitle: "Emergent-sovellus Think4Everiin: tuotantoon kovennus"
date: '2026-12-09'
description: "Tuokaa Emergentillä rakennettu sovellus Think4Everiin. Yhdistäkää MongoDB-tietokantanne, julkaiskaa HTTPS-yhteydellä ja ajakaa tuotantokovennustarkastus."
author: 'Sunil'
category: 'Siirto'
readTime: '11 min lukuaika'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Yleiskatsaus</h2>

<p class="mt-4">Voitte nyt tuoda Emergentillä rakentamanne sovelluksen Think4Everiin. Kyseessä on verkkosovellus, jossa on oma palvelin ja MongoDB-tietokanta. <strong>Tuotte koodin, annatte oman tietokantanne osoitteen ja painatte Publish.</strong> Noin minuuttia myöhemmin sovellus on verkossa omassa osoitteessaan sivuineen ja palvelimineen yhdessä, ja siitä lähtien muokkaatte sitä täällä.</p>

<p class="mt-4">Tämä opas seuraa yhtä esimerkkiä, tiimin tehtävätaulua.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Mitä tarvitsette:</strong> sovelluksenne koodin GitHub-tietovarastossa (Emergent tallentaa sen sinne) sekä oman MongoDB-tietokannan. Ilmainen tietokanta MongoDB Atlasissa riittää.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mitä Think4Ever tekee automaattisesti</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Tunnistaa, että sovellus on tehty Emergentillä verkkokäyttöliittymineen ja palvelinosineen.</li>
<li>Selvittää, mitä paketteja palvelinosa todella käyttää, ja asentaa ne.</li>
<li>Ajaa palvelinosan samassa osoitteessa kuin sivut, samalla tavoin kuin se toimi Emergentissä.</li>
<li>Valitsee tietokannan nimen ja luo salaisen avaimen, jolla sovellus allekirjoittaa kirjautumisensa.</li>
<li>Tarkistaa tietokantanne osoitteen ennen kuin mitään käännetään.</li>
<li>Kääntää sovelluksen, antaa sille HTTPS-osoitteen ja vie sen verkkoon.</li>
<li>Kysyy julkaistulta sovellukselta, käynnistyikö sen palvelinosa ja vastaako tietokanta, ja kertoo teille.</li>
</ul>

<p class="mt-4">Rekisteröitykää Think4Everiin osoitteessa <a href="/fi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> ennen kuin aloitatte.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mikä siirtyy ja mikä jää</h2>

<p class="mt-4">Osa sovelluksestanne siirtyy koodin mukana. Osa jää Emergentiin, ja korvaatte ne omalla ratkaisullanne.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Sovelluksen osa</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Siirron jälkeen</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Sovelluksen koodi, verkko-osa ja palvelinosa</td>
<td class="py-3 px-4 text-gray-800">Think4Ever-projektissanne. Muokkaatte sitä täällä tästä lähtien.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tietokanta</td>
<td class="py-3 px-4 text-gray-800">Oma MongoDB-tietokantanne. Sovellus luo sinne tarvitsemansa asiat itse.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergentissä olevat tietueet ja ladatut tiedostot</td>
<td class="py-3 px-4 text-gray-800">Ne jäävät sinne: Emergent ei anna käyttää tietokantaansa ulkopuolelta. Uusi tietokanta alkaa tyhjänä.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergentin tekoälyavain</td>
<td class="py-3 px-4 text-gray-800">Se toimii vain Emergentin sisällä. Syötätte oman avaimenne siitä tekoälypalvelusta, jota sovelluksenne käyttää; ikkuna kertoo minkä palvelun.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kirjautuminen Emergentin oman sivun kautta</td>
<td class="py-3 px-4 text-gray-800">Kyseinen sivu kuuluu Emergentille eikä siirry. Pyytäkää täkäläistä agenttia lisäämään oma kirjautuminen.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 1: Ottakaa koodi ulos Emergentistä</h2>

<p class="mt-4">Emergent luovuttaa koko projektin GitHubin kautta. Teette tämän kerran.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Avatkaa projektinne Emergentissä. Painakaa viestikentän vasemmassa alakulmassa olevaa <strong>+</strong>-painiketta ja valitkaa <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="+ -valikko Emergentissä Save to GitHub -toiminnolla" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Sallikaa Emergentin käyttää GitHub-tiliänne, valitkaa tai luokaa tietovarasto ja painakaa <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Tietovarasto on nyt GitHub-tilillänne. Tarvitsette sen osoitteen vaiheessa 3. Jos haluatte mieluummin tiedoston, avatkaa tietovarasto GitHubissa ja valitkaa <strong>Code</strong> ja sitten <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> kuuluu Emergentin maksullisiin paketteihin. Ilmaisessa paketissa Emergent näyttää tiedostot muttei luovuta niitä.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 2: Hankkikaa tietokanta</h2>

<p class="mt-4">Emergentin sisällä sovelluksenne tietokantaa pitää Emergent. Täällä sovellus käyttää omaa MongoDB-tietokantaanne. Jos teillä on jo sellainen, ottakaa sen yhteysmerkkijono ja siirtykää vaiheeseen 3. Muuten ilmaisen luominen vie muutaman minuutin:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Luokaa osoitteessa <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> tili ja klusteri, ja valitkaa <strong>Free</strong>. MongoDB Atlas luo teille tietokantakäyttäjän ja näyttää sen salasanan kerran: ottakaa se talteen.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Avatkaa <strong>Network Access</strong>, painakaa <strong>Add IP Address</strong>, syöttäkää <code>0.0.0.0/0</code> ja painakaa <strong>Confirm</strong>. Sovelluksenne toimii palvelimella, jolla ei ole kiinteitä IP-osoitteita, joten tietokannan on sallittava yhteydet mistä tahansa; käyttäjätunnus ja salasana suojaavat sitä.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Add IP Access List Entry MongoDB Atlasissa osoitteella 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Avatkaa klusterinne, painakaa <strong>Connect</strong>, valitkaa <strong>Drivers</strong> ja kopioikaa yhteysmerkkijono. Laittakaa tietokantakäyttäjän salasana kohdan <code>&lt;db_password&gt;</code> tilalle.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Yhdistäminen klusteriin Drivers-yhteysmerkkijonolla" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 3: Tuokaa koodi Think4Everiin</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Painakaa Think4Everissä <strong>Create New Project</strong>. Valitkaa ensimmäisessä näkymässä <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Valitkaa Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Valitkaa, mistä koodi tulee: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> yksityiselle tietovarastolle tai <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Valitkaa mistä koodi tulee" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Liittäkää tietovaraston osoite tai valitkaa ZIP ja painakaa <strong>Import</strong>. Tuonti kestää muutaman sekunnin.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Ladatkaa projektinne ZIP-tiedostona" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 4: Julkaiskaa</h2>

<p class="mt-4">Kun koodi on tuotu, <strong>Publish App</strong> -ikkuna avautuu itsestään. Ensimmäinen rivi kertoo, mitä löytyi: Emergentillä tehty React-sovellus Python-palvelimella ja MongoDB:llä. Sen alla ikkuna kertoo, mikä ei siirry mukana. Se pyytää yhtä asiaa.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Publish App -ikkuna ennen yhteysmerkkijonon syöttämistä" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Valitkaa osoite. Nimi on valmiiksi täytettynä; muuttakaa sitä halutessanne. Kentän alla oleva rivi kertoo heti, onko osoite vapaa.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Liittäkää vaiheen 2 yhteysmerkkijono kohtaan <strong>MongoDB connection string</strong>. Se menee suoraan paikkaan, jossa sovelluksenne pyörii; Think4Ever ei säilytä sitä.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Painakaa <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Publish App -ikkuna yhteysmerkkijono syötettynä" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Yhteysmerkkijono tarkistetaan ennen kuin mitään käännetään. Jos salasanan paikkamerkki on yhä paikallaan tai kyseessä on osoite, jota Emergent käytti oman koneensa sisällä, ikkuna kertoo sen heti eikä mitään julkaista.</p>

<p class="mt-4">Ikkuna näyttää jokaisen vaiheen. Se kestää noin minuutin. Voitte sulkea ikkunan; julkaisu jatkuu taustalla.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Julkaisun eteneminen: valmistelu, lukeminen, lähetys, kääntäminen, verkossa" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 5: Sovelluksenne on verkossa</h2>

<p class="mt-4">Ikkuna näyttää osoitteen. Sen alla Think4Ever kertoo, mitä se sai selville kysyessään julkaistulta sovellukselta: palvelinosa vastaa ja myös sen tietokanta vastaa.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="Sovellus on verkossa ja sen palvelin sekä tietokanta vastaavat" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Jos tietokanta ei vastaa, sama kohta kertoo syyn ja mitä pitää muuttaa – yleensä vaiheen 2 <strong>Network Access</strong> -sääntö tai yhteysmerkkijonon salasana.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Tehtävätaulu uudessa osoitteessaan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Sovellus uudessa osoitteessaan.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 6: Muuttakaa sovellusta</h2>

<p class="mt-4">Painakaa <strong>Dev Mode</strong> -painiketta. Sovelluksenne tiedostot ovat oikealla, keskustelu kehittäjäagentin kanssa on vasemmalla ja sivun yläreuna näyttää, missä sovellus on verkossa.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode kehittäjäagentin chatilla ja sovelluksen tiedostoilla" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pyytäkää muutosta omin sanoin, kuten teitte Emergentissä. Kertokaa yhdessä viestissä muutos ja että haluatte sen verkkoon:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Lisätkää tehtäville prioriteetti: Low, Normal tai High. Valitaan tehtävää lisätessä (oletuksena Normal), tallennetaan tehtävän mukana ja näytetään omistajan vieressä listassa. Päivittäkää sitten julkaistu sovellus.</p>
</blockquote>

<p class="mt-4">Agentti näyttää ensin, mitä se aikoo tehdä. <strong>Mikään ei muutu ennen kuin painatte Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Agentin suunnitelma sekä Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sitten se muuttaa koodin ja päivittää julkaistun sovelluksen. Tämä muutos koski molempia osia: palvelinosa tallentaa nyt prioriteetin jokaisen tehtävän mukana ja verkko-osa kysyy sen sekä näyttää sen. Tässä esimerkissä se kesti noin kaksi minuuttia.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="Agentti raportoi palvelinosaan ja verkko-osaan tehdyistä muutoksista" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Tehtävätaulu uudella prioriteettikentällä" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Sovellus osoitteessaan muutoksen jälkeen.</figcaption>
</figure>

<p class="mt-4">Jos pyydätte muutosta pyytämättä viemään sitä verkkoon, agentti muuttaa vain koodin. Viekää se verkkoon myöhemmin painikkeella <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 7: Testatkaa sovellus</h2>

<p class="mt-4">Pyytäkää samassa chatissa:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Testaa julkaistu sovellus: lisää tehtävä otsikolla "Call the supplier", omistajaksi "Anna", mikä tahansa määräpäivä ja prioriteetiksi High. Tarkista, että se ilmestyy listaan prioriteetteineen, merkitse se sitten tehdyksi ja tarkista, että se lasketaan kohtaan Done.</p>
</blockquote>

<p class="mt-4">Testaaja-agentti avaa julkaistun sovelluksenne omassa selaimessaan, klikkailee sen läpi kuten ihminen ja raportoi, mikä toimii ja mikä ei. Sen löytämä ongelma tallennetaan tikettinä, jonka voitte antaa kehittäjäagentille.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="Testaaja-agentti klikkailee julkaistun sovelluksen läpi ja raportoi tuloksen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Testaaja työskentelee verkossa olevan sovelluksen parissa, joten julkaiskaa muutos ennen kuin pyydätte sitä testaamaan.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 8: Käynnistäminen, pysäyttäminen ja päivittäminen</h2>

<p class="mt-4">Kaikki on yhdessä ikkunassa, <strong>Publish App</strong>. Dev Modessa se on <strong>Run</strong>-valikossa; Design Modessa se on kohdassa <strong>MCP &amp; Tools</strong>.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Haluatte</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Tehkää näin</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Käynnistää sovelluksen (viedä verkkoon)</td>
<td class="py-3 px-4 text-gray-800">Painakaa <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Viedä koodimuutoksen verkkoon</td>
<td class="py-3 px-4 text-gray-800">Painakaa <strong>Update the app</strong> tai pyytäkää agentilta: ”update the live app”</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Pysäyttää sovelluksen</td>
<td class="py-3 px-4 text-gray-800">Painakaa <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Käynnistää sen uudelleen pysäytyksen jälkeen</td>
<td class="py-3 px-4 text-gray-800">Liittäkää yhteysmerkkijono uudelleen ja painakaa <strong>Publish</strong>. Osoite ja tietokannan nimi muistetaan, joten tietueenne ovat siellä</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Palata tiedostojen aiempaan tilaan</td>
<td class="py-3 px-4 text-gray-800">Painakaa <strong>Versions</strong> ja valitkaa haluamanne versio</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Nähdä miksi päivitys ei valmistunut</td>
<td class="py-3 px-4 text-gray-800">Ikkuna näyttää syyn. <strong>Show the build log</strong> avaa koko lokin</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Käyttää omaa verkkotunnusta</td>
<td class="py-3 px-4 text-gray-800">Kirjoittakaa se kohtaan <strong>Your own domain</strong> ja painakaa <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Vaihtaa tietokannan tai muun palvelun avaimen</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, ja sitten <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> kysyy ensin vahvistuksen. Osoite lakkaa vastaamasta noin puolessa minuutissa. Projektiinne, koodiinne ja tietokantanne tietueisiin ei kosketa.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Take the app offline? -vahvistus" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Käynnistääksenne sovelluksen uudelleen liittäkää yhteysmerkkijono ja painakaa <strong>Publish</strong>. Think4Ever ei säilytä yhteysmerkkijonoa, joten se kysyy sitä vielä kerran; osoite muistetaan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App sovelluksen pois verkosta ottamisen jälkeen" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 9: Mikä toimii täällä eri tavalla</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Sovelluksenne palvelinosa toimii silloin, kun se vastaa pyyntöön. Oma-ajastimella ajettava taustatyö tai avoimena pidetty yhteys ei pyöri täällä; ikkuna ilmoittaa tästä ennen julkaisua, jos sovelluksessanne on sellainen.</li>
<li>Sovelluksen palvelimen levylle tallentamat tiedostot ovat täällä väliaikaisia. Pysyvät tiedostolataukset tarvitsevat tallennuspalvelun; agentti voi lisätä sellaisen.</li>
<li>Avain, jonka palvelinosa lukee käynnistyessään, näytetään ikkunassa omana kenttänään. Syöttäkää se ennen julkaisua: ilman sitä palvelinosa ei välttämättä käynnisty, jolloin ikkuna nimeää avaimen.</li>
</ul>

<p class="mt-4">Palvelinosa, jossa on hyvin raskaita kirjastoja (koneoppiminen, selain), saattaa olla liian suuri ajettavaksi täällä. Ikkuna kertoo tämän kokotiedon kera.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 10: Koventakaa sovellus tuotantoon</h2>

<p class="mt-4">Sovelluksenne on verkossa ja olette testanneet sitä. Ennen kuin annatte osoitteen oikeille käyttäjille, tarkistakaa onko koodi valmis heitä varten. Emergent auttoi saamaan toimivan sovelluksen nopeasti; Production Hardening kertoo, mitä sen ajaminen turvallisesti ja luotettavasti vaatii.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Mitä Production Hardening tekee</h3>

<p class="mt-4">Se tarkastaa koodinne tuotantovalmiuden tarkistuslistaa vasten, joka kattaa yhdeksän pilaria: Tietoturva; Määritykset ja ympäristö; Luotettavuus ja virheenkäsittely; Data ja tietokanta; Havainnoitavuus; Suorituskyky ja skaalautuvuus; Koonti, julkaisu ja ylläpito; Testaus ja laatu; sekä Tietosuoja ja vaatimustenmukaisuus. Saatte kolme asiaa takaisin:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>tuotantovalmiuspistemäärän ja arvosanan,</li>
<li>päätöksen jokaiselle tarkistukselle koodistanne löytyneine todisteineen,</li>
<li>korjauspyynnöt, jotka voitte antaa Think4Everin kehittäjäagentille tai omalle koodausagentillenne.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Production Hardening -raportti: valmiuspistemäärä, tunnistettu teknologia ja tietoturvapilarin ensimmäiset tarkistukset" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Lukekaa lisää raportista, sen pilareista ja tarkistuksista <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening -dokumentaatiosta</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Aloittakaa tarkastus</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Valitkaa Think4Everin aloitusnäkymässä <strong>Production Hardening</strong>.</li>
<li>Tuokaa sama koodi, jonka siirsitte aiemmin: liittäkää julkinen GitHub-osoite (voitte valita haaran) tai ladatkaa ZIP. Jos Emergentin teille luoma tietovarasto on yksityinen, ladatkaa se GitHubista ZIP-tiedostona (<strong>Code → Download ZIP</strong>) ja ladatkaa se alustalle. Yksityiset tietovarastot on tuotava ZIP-tiedostona.</li>
<li>Think4Ever tunnistaa teknologiapinon (tässä sovelluksessa React-verkko-osan Python-palvelimella ja MongoDB:llä) ja analysoi koodin kartoittaakseen sen liiketoimintaprosessit, roolit ja käyttöoikeudet sekä tieto-objektit. Tarkastus alkaa heti, kun tämä kartta on valmis.</li>
<li>Yksi tarkastaja-agentti pilaria kohden käy läpi tarkistuksensa, ja voitte seurata etenemistä pilari kerrallaan. Voitte sulkea ikkunan; tarkastus jatkaa ajoaan.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mitä tarkastajat katsovat</h3>

<p class="mt-4">Jokainen tarkastaja saa konseptiyhteenvedon, teknologiaprofiilin, työtilan tiedostopuun sekä keskeiset tiedostot kuten riippuvuusmanifestit, Dockerfile-tiedoston, CI-asetukset, README-tiedoston ja aloituspisteet. Se voi pyytää lisää tiedostoja, enintään kolmella kahdeksan tiedoston kierroksella. <code>.env</code>-tiedostojen arvot korvataan pelkillä muuttujien nimillä, yli 400 kt:n tiedostoja ei koskaan lueta eikä koko tietovarastoa koskaan lähetetä mallille.</p>

<p class="mt-4">Tarkastus kohdistuu vain Think4Ever-työtilassanne olevaan koodikopioon. Se ei koskaan yhdistä tietokoneeseenne tai alkuperäiseen tietovarastoon. Ajotiivistelmä ja jokainen päätös todisteineen sekä suosituksineen tallennetaan projektinne yhteyteen.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Salaisuutenne pysyvät tarkastuksen ulkopuolella.</strong> Think4Ever ei koskaan tallenna MongoDB-yhteysmerkkijonoanne, ja kaikki <code>.env</code>-tiedostojen avaimet typistetään pelkiksi nimiksi ennen kuin mitään lähetetään mallille.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Lukekaa raportti</h3>

<p class="mt-4">Jokainen tarkistus päättyy yhteen neljästä tilasta:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Tila</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Mitä se tarkoittaa</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Tarkastaja löysi näyttöä siitä, että tarkistus täyttyy.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Osittain täytetty. Sisältää vakavuusasteen, joka kertoo kuinka pian siihen tulee puuttua.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Ei täyty. Sisältää vakavuusasteen (tarkistuksen oletusarvo, jota tarkastaja voi säätää kyseisen havainnon mukaan).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Tarkistus ei voi koskea tunnistettua teknologiapinoa, joten se ohitetaan ennen kuin yksikään tarkastaja ajetaan. Ilman päätöstä päättynyt tarkistus kirjataan virheeksi ja listataan myös täällä.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Jokainen tulos selittää päättelyn ja viittaa tarkkoihin tiedostoihin ja riviväleihin joihin se perustuu, joten voitte avata koodin ja nähdä ongelman itse. Käyttäkää tarkistuslistan yläpuolella olevia suodattimia näyttääksenne vain epäonnistuneet, varoituksen saaneet, läpäistyt tai ei sovellettavat tarkistukset. Aloittakaa kohdasta <strong>Failed</strong>.</p>

<p class="mt-4">Raportin ylätunniste tiivistää ajon: pistemäärän ja arvosanan, määrät tiloittain, selkokielisen yhteenvedon kiireellisimmistä ongelmista, milloin ajo alkoi ja kauanko se kesti, tunnistetun pinon, skannattujen tiedostojen määrän sekä käytetyn mallin ja mallikutsujen määrän.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Miten pistemäärä lasketaan</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Pistemäärä = 100 × (Läpäistyt + 0,5 × Varoitukset) ÷ (Läpäistyt + Varoitukset + Epäonnistuneet)</p>
</blockquote>

<p class="mt-4">Tulos pyöristetään kokonaislukuun. Ei sovellettavat ja ilman päätöstä jääneet tarkistukset jätetään pois, jotta pientä sovellusta ei rangaista ominaisuuksista joita sillä ei ole. Vakavuusaste ei muuta pistemäärää; se määrää vain järjestyksen, jossa asiat korjataan. Esimerkiksi 25 läpäistyä, 6 varoitusta ja 4 epäonnistunutta antaa 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Korjatkaa havainnot</h3>

<p class="mt-4">Voitte korjata kaiken kerralla tai yhden havainnon kerrallaan:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> välittää kaikki epäonnistuneet tarkistukset sekä kriittiset ja korkean vakavuuden varoitukset, enintään 12 kerrallaan.</li>
<li><strong>Fix this check</strong> minkä tahansa tuloksen vieressä välittää vain kyseisen yksittäisen havainnon.</li>
</ul>

<p class="mt-4">Kummassakin tapauksessa valitsette sitten, kuka tekee korjauksen.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vaihtoehto 1: Think4Everin kehittäjäagentti</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Agentti lukee todisteina viitatut tiedostot.</li>
<li>Ennen kuin muuttaa mitään, se näyttää suunnitelman: jokaisen luotavan, päivitettävän tai poistettavan tiedoston, mitä kukin muutos tekee ja mihin tarkistuksiin muutos vastaa.</li>
<li>Painakaa <strong>Confirm &amp; Apply</strong> jatkaaksenne tai <strong>Reject</strong> hylätäksenne suunnitelman. Mikään ei muutu ennen kuin vahvistatte.</li>
</ol>

<p class="mt-4">Tämä vaihtoehto kuluttaa alustan krediittejä. Agentti kirjoittaa suoraan Think4Ever-työtilassanne oleviin tiedostoihin ja ajaa projektin olemassa olevat testit tai linterin jälkikäteen, jos niitä on. Se ei avaa pull requestia tai tee committia puolestanne; tehkää commit ja push Version Control -ikkunasta (GitHub, GitLab tai Bitbucket). Painakaa sitten <strong>Update the app</strong> ikkunassa <strong>Publish App</strong> (tai pyytäkää agenttia viemään muutos verkkoon), jotta korjaukset saavuttavat julkisen osoitteenne.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vaihtoehto 2: Oma koodausagenttinne (MCP)</h3>

<p class="mt-4">Kopioikaa korjauspyyntö Claude Codeen, Cursoriin tai Codexiin. Se sisältää havainnot, todisteet, suositellut korjaukset sekä thinkMCP-kutsut, joilla työkalunne voi hakea täydet tulokset ja arviointisäännöt. Työkalunne muokkaa koodin paikallista kopiota omalla tilauksellaan, joten Think4Ever-krediittejä ei kulu.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Tärkeää:</strong> tarkastus auditoi aina Think4Ever-työtilassanne olevan koodikopion. Jos korjaatte asioita paikallisesti, tuokaa koodi uudelleen tai kirjoittakaa se takaisin tiedosto-API:n kautta ennen kuin ajatte tarkastuksen uudelleen. Muuten seuraava ajo arvioi vanhan koodin.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Todentakaa ja pitäkää sovellus kovennettuna</h3>

<p class="mt-4">Erillistä todentamisvaihetta ei ole: seuraava tarkastus on todentaminen. Painakaa <strong>Run again</strong> jokaisen korjauskierroksen jälkeen ja ennen jokaista julkaisua. Tämä paljastaa regressiot, kuten koodiin takaisin lipsahtaneen salaisuuden tai poistetun valtuutustarkistuksen. Aiemmat ajot jäävät tarkastushistoriaan jotta voitte vertailla pistemääriä ajan yli, ja <strong>PDF</strong> vie minkä tahansa raportin jaettavaksi tiimillenne tai asiakkaalle.</p>

<p class="mt-4">Production Hardening lukee koodin muttei käännä, aja tai testaa sovellusta. Kaksi asiaa täydentää sitä:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Testaaja-agentti (katso Testatkaa sovellus) koekäyttää julkaistua sovellusta korjausten julkaisemisen jälkeen.</li>
<li>Penetraatiotesti ennen merkittävää julkaisua, sillä penetraatiotesti hyökkää käynnissä olevaa sovellusta vastaan, mitä staattinen tarkastus ei voi tehdä.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mihin kiinnittää erityistä huomiota Emergent-sovelluksessa</h3>

<p class="mt-4">Jotkin tämän siirron osat ansaitsevat erityishuomiota raporttia luettaessa:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Tietokanta.</strong> MongoDB-verkkosääntönne on auki osoitteelle <code>0.0.0.0/0</code>, joten tietokannan käyttäjätunnus ja salasana suojaavat sitä. Kohdelkaa kaikkia yhteysmerkkijonon tai tunnusten käsittelyä koskevia havaintoja kiireellisinä.</li>
<li><strong>Kirjautuminen.</strong> Emergentin kirjautumissivu ei siirtynyt sovelluksenne mukana. Jos pyysitte kehittäjäagenttia lisäämään omanne, Tietoturva-havainnot näyttävät, suojaako se reittejä ja dataa todella.</li>
<li><strong>Tiedostolataukset ja taustatyöt.</strong> Palvelimen levylle tallennetut tiedostot ovat väliaikaisia, eivätkä ajastinpohjaiset työt pyöri (Vaihe 9). Luotettavuus- ja Data-havainnot näillä alueilla tarkoittavat yleensä tallennuspalvelun lisäämistä tai työn siirtämistä.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Hyvä tietää</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Se ei korvaa alustanne omaa tietoturvaskannausta. Jatkakaan sen käyttöä; Production Hardening tuo mukaan muut kahdeksan pilaria ja toimii mistä tahansa lähteestä peräisin olevalla koodilla.</li>
<li>Raportti ei ole SOC 2 -sertifiointi. Se on näyttöä siitä, mitä tarkistettiin ja mitä löydettiin. SOC 2 on riippumattoman auditoijan vahvistus. Tarkistukset SEC-03, SEC-09, PRIV-01 ja PRIV-02 kattavat kontrolleja, joita SOC 2- ja GDPR-arvioinneissa tarkastellaan.</li>
<li>Automatisointi. Käynnistäkää ajo komennolla <code>POST /v1/projects/{id}/hardening/run</code> käyttäen pääsytunnistetta, jolla on <code>agents:submit</code>-oikeus (tarkastuksen lukeminen vaatii <code>projects:read</code>-oikeuden). Tunnisteet voidaan rajata tiettyihin projekteihin. <code>get_hardening_checklist</code> parametrilla <code>include_instructions</code> palauttaa tarkistuslistan ja arviointisäännöt API:n tai MCP:n kautta.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vinkit ja UKK</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Voinko siirtää Emergent-sovellukseni ilmaisella paketilla?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergentin <strong>Save to GitHub</strong> kuuluu sen maksullisiin paketteihin. Ilmaisessa paketissa Emergent näyttää tiedostot muttei luovuta niitä, joten koodia ei voi ottaa ulos GitHubin kautta.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Siirtyvätkö tietueeni ja ladatut tiedostoni mukana?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Eivät. Emergent ei anna käyttää tietokantaansa ulkopuolelta, joten tietueet ja ladatut tiedostot jäävät sinne. Uusi MongoDB-tietokanta alkaa tyhjänä, ja sovellus luo siihen tarvitsemansa rakenteet itse.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Miksi tietokanta hyväksyy yhteydet osoitteesta 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sovelluksenne toimii palvelimella, jolla ei ole kiinteitä osoitteita, joten tietokannan on hyväksyttävä yhteydet mistä tahansa. Tietokannan käyttäjätunnus ja salasana suojaavat sitä.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Säilyttääkö Think4Ever yhteysmerkkijononi?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ei. Se menee suoraan paikkaan, jossa sovelluksenne pyörii. Siksi Think4Ever kysyy sitä uudelleen, kun käynnistätte sovelluksen pysäytyksen jälkeen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kirjautumiseni tuli Emergentistä. Mitä nyt?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergentin kirjautumissivu kuuluu Emergentille eikä siirry. Pyytäkää Think4Everin kehittäjäagenttia lisäämään oma kirjautuminen.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Valmiina tuomaan sovelluksenne?</strong> Aloittakaa ilmaiseksi osoitteessa <a href="/fi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, valitkaa <strong>Analyze existing code</strong> ja tuokaa Emergent-projektinne.</p>
</section>
