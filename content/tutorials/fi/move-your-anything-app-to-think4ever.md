---
title: 'Näin siirrätte Anything-sovelluksen Think4Everiin'
seoTitle: 'Anything suljetaan: siirtäkää sovellus Think4Everiin'
description: 'Anything (entinen Create) suljetaan. Tuokaa sovelluksenne Think4Everiin: viekää koodi, yhdistäkää Neon Postgres -tietokanta ja julkaiskaa HTTPS-yhteydellä.'
author: 'Sunil'
date: '2026-12-10'
category: 'Siirto'
readTime: '10 min lukuaika'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Yleiskatsaus</h2>

<p class="mt-4">Voitte nyt tuoda Anythingilla (anything.com) rakentamanne sovelluksen Think4Everiin. Kyseessä on verkkosovellus, jossa on sivut, omat funktiot ja Postgres-tietokanta. <strong>Tuotte sovelluksen viennin, annatte oman tietokantanne osoitteen ja painatte Publish.</strong> Noin minuuttia myöhemmin sovellus on verkossa omassa osoitteessaan sivuineen, funktioineen ja tietueineen, ja siitä lähtien muokkaatte sitä täällä.</p>
<p class="mt-4">Tämä opas seuraa yhtä esimerkkiä, yhteisörahaston sivustoa projekteineen, lahjoituksineen ja vapaaehtoisineen.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Mitä tarvitsette:</strong> sovelluksenne viennin Anythingista (yksi ZIP-tiedosto) ja oman Postgres-tietokannan Neonissa. Ilmainen riittää. Anything sammuttaa palvelinympäristönsä 4. tammikuuta 2027 ja poistaa viemättömät kohteet 4. maaliskuuta 2027.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mitä Think4Ever tekee automaattisesti</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Tunnistaa, että sovellus on tehty Anythingilla riippumatta siitä, minne vienti tiedostot sijoitti.</li>
<li>Kääntää sovelluksen sivut ja funktiot ja ajaa niitä yhdessä samassa osoitteessa samalla tavoin kuin Anythingissa.</li>
<li>Tarkistaa tietokantanne osoitteen ennen kuin mitään käännetään.</li>
<li>Vie sovelluksenne tietueet tietokantaanne Anythingin tietokantaviennistä.</li>
<li>Luo sisäänkirjautumisen taulut, kun sovelluksessa on käyttäjätilejä, sekä salaisen avaimen, jolla kirjautumiset allekirjoitetaan.</li>
<li>Antaa sovellukselle HTTPS-osoitteen ja vie sen verkkoon.</li>
<li>Tarkistaa julkaistulta sovellukselta, käynnistyikö se ja vastaako sen tietokanta, ja kertoo tuloksen.</li>
<li>Suorittaa agentin myöhemmin kirjoittamat tietokantamuutokset joka kerta, kun päivitätte sovelluksen.</li>
</ul>
<p class="mt-4">Rekisteröitykää Think4Everiin osoitteessa <a href="/fi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> ennen kuin aloitatte.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mikä siirtyy ja mikä jää</h2>

<p class="mt-4">Osa sovelluksestanne siirtyy koodin mukana. Osa jää Anythingiin, ja korvaatte ne omalla ratkaisullanne.</p>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Sovelluksen koodi, sivut ja funktiot</td>
<td class="py-3 px-4 text-gray-800">Think4Ever-projektissanne. Muokkaatte sitä täällä tästä lähtien.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tietokanta</td>
<td class="py-3 px-4 text-gray-800">Oma Postgres-tietokantanne Neonissa. Anything käytti samaa tyyppiä, joten sovellus toimii sillä sellaisenaan.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tietueet</td>
<td class="py-3 px-4 text-gray-800">Siirtyvät mukana: viennin tiedosto <code>production.sql</code> viedään tietokantaanne ensimmäisen julkaisun yhteydessä.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Käyttäjienne tilit</td>
<td class="py-3 px-4 text-gray-800">Ne ovat myös tietueita ja siirtyvät mukana. Ihmiset kirjautuvat aiemmalla sähköpostillaan ja salasanallaan.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Anythingin sisäänrakennetut palvelut (sen tekoäly ja muut integraatiot)</td>
<td class="py-3 px-4 text-gray-800">Niihin vastaavat Anythingin omat palvelimet, ja ne lakkaavat kun Anything sammuttaa ne. Ikkuna nimeää ne joita sovelluksenne käyttää; täkäläinen agentti voi korvata ne omalla palvelullanne.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Käyttäjien lataamat tiedostot</td>
<td class="py-3 px-4 text-gray-800">Aiemmin ladatut tiedostot jäävät sinne, minne niiden linkit osoittavat. Uudet lataukset tarvitsevat oman tallennustilan; agentti voi lisätä sen.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Maksut</td>
<td class="py-3 px-4 text-gray-800">Syöttäkää oman Stripe-tilinne salainen avain asetuksiin. Vapauttakaa Stripe-tili Anythingissa vasta kun sovellus on täällä verkossa.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mobiilisovellus</td>
<td class="py-3 px-4 text-gray-800">Publish App vie verkkosovelluksen verkkoon. Se ei käännä mobiilisovellusta.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 1: Viekää sovelluksenne ulos Anythingista</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Kirjautukaa osoitteessa <strong>anything.com/migrate</strong>, valitkaa <strong>Export</strong> ja painakaa <strong>Continue to export</strong>.</li>
<li>Valitkaa projektinne ja painakaa <strong>Export selected</strong>. Anything lähettää sähköpostitse linkin yhteen ZIP-tiedostoon, joka sisältää sovelluksen koodin, tietokannan, tiedostot ja salaisuudet.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Jos teillä on vain sovelluksen koodi</strong> (<strong>Code → Download Project</strong>), ottakaa tietueet erikseen: avatkaa tietokantanäkymä Anythingissa ja painakaa <strong>Export database</strong>. Saamanne ZIP sisältää kaksi tiedostoa; <code>production.sql</code> sisältää julkaistun sovelluksenne tietueet. Vaihe 4 näyttää, minne se lisätään.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 2: Hankkikaa tietokanta</h2>

<p class="mt-4">Anythingin sisällä sovelluksenne tietokantaa säilyttää Anything. Täällä sovellus käyttää omaa Postgres-tietokantaanne. Jos teillä on jo sellainen Neonissa, ottakaa sen yhteysmerkkijono ja siirtykää vaiheeseen 3. Muuten ilmaisen luominen kestää kaksi minuuttia:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Luokaa osoitteessa <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a> tili ja projekti. Mikä tahansa alue käy; käyttäjiänne lähimpänä oleva on paras.</li>
<li>Painakaa projektin sivulla <strong>Connect</strong>, painakaa <strong>Show password</strong> ja kopioikaa yhteysmerkkijono. Se näyttää suunnilleen tältä: <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Käyttäkää uutta, tyhjää tietokantaa.</strong> Viennin tietueet viedään tietokantaan, jossa ei vielä ole sovelluksen tauluja.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 3: Tuokaa vienti sisään</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Painakaa Think4Everissä <strong>Create New Project</strong>. Valitkaa ensimmäisessä näkymässä <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Think4Everin aloitusnäyttö Analyze existing code -valinnalla" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Valitkaa <strong>Upload a ZIP</strong>. Jos säilytätte koodia GitHub-tietovarastossa, valitkaa sen sijaan <strong>Public GitHub URL</strong> tai <strong>Connect a repository</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Valitkaa Upload a ZIP, Public GitHub URL tai Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Valitkaa viennin ZIP-tiedosto ja painakaa <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Ladattava ZIP-projekti vientitiedosto valittuna" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 4: Julkaiskaa</h2>

<p class="mt-4">Kun vienti on tuotu, <strong>Publish App</strong> -ikkuna avautuu itsestään. Ensimmäinen rivi kertoo, mitä löytyi: Anythingilla tehty React-sovellus omine funktioineen ja PostgreSQL-tietokantoineen. Sen alla ikkuna kertoo, mikä siirtyy mukana ja mikä ei. Se pyytää yhtä asiaa.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="Publish App -ikkuna ennen yhteysmerkkijonon syöttämistä" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Valitkaa osoite. Nimi on valmiiksi täytettynä; muuttakaa sitä halutessanne. Kentän alla oleva rivi kertoo heti, onko osoite vapaa.</li>
<li>Liittäkää vaiheen 2 yhteysmerkkijono kohtaan <strong>Database connection string</strong>. Se menee suoraan paikkaan, jossa sovelluksenne pyörii; Think4Ever ei säilytä sitä.</li>
<li>Painakaa <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="Publish App -ikkuna osoitteen ja yhteysmerkkijonon kanssa" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Yhteysmerkkijonoa kokeillaan ennen kuin mitään käännetään. Jos salasana on väärä, siinä on yhä paikkamerkki tai tietokanta ei ole Neonissa, ikkuna kertoo sen heti eikä mitään julkaista.</p>
<p class="mt-4">Ikkuna näyttää jokaisen vaiheen. Se kestää noin minuutin. Voitte sulkea ikkunan; julkaisu jatkuu taustalla.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="Publish App -ikkuna näyttämässä julkaisun vaiheet" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Jos ZIP-tiedostossanne on vain koodi</h3>

<p class="mt-4">Ikkuna ilmoittaa tällöin, että tietueet eivät tulleet projektin mukana. Painakaa <strong>Add the database export (.sql)</strong> ja valitkaa vaiheen 1 tiedosto <code>production.sql</code>. Se viedään tietokantaanne julkaistaessa.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="Publish App -ikkuna pyytämässä tietokantavientiä, kun ZIP sisältää vain koodin" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 5: Sovelluksenne on verkossa</h2>

<p class="mt-4">Ikkuna näyttää osoitteen. Sen alla Think4Ever kertoo, mitä se sai selville kysyessään julkaistulta sovellukselta: sovellus vastaa ja myös sen tietokanta vastaa. Seuraava rivi kertoo, kuinka monta taulua ja tietuetta tuotiin.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="Sovellus on verkossa ja sen tietokanta vastaa" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Jos tietokanta ei vastaa, sama kohta kertoo syyn ja mitä pitää muuttaa.</p>
<p class="mt-4">Sovellus uudessa osoitteessaan tietueineen:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="Julkaistu yhteisörahastosivusto uudessa osoitteessaan tietueineen" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 6: Muuttakaa sovellusta</h2>

<p class="mt-4">Painakaa <strong>Dev Mode</strong> -painiketta. Sovelluksenne tiedostot ovat oikealla, keskustelu kehittäjäagentin kanssa on vasemmalla ja sivun yläreuna näyttää, missä sovellus on verkossa.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode kehittäjäagentin chatilla ja sovelluksen tiedostoilla" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pyytäkää muutosta omin sanoin, kuten teitte Anythingissa. Kertokaa yhdessä viestissä sekä muutos että toive viedä se verkkoon:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Lisätkää projekteille sijainti: uusi tekstisarake "location" tietokantaan oletusarvolla "Riverside district". Palauttakaa se projekteja lukevista funktioista ja näyttäkää se etusivun jokaisessa projektikortissa otsikon alla muodossa "Location: ...". Päivittäkää sitten julkaistu sovellus.</p>
</blockquote>

<p class="mt-4">Agentti näyttää ensin, mitä se aikoo tehdä. <strong>Mikään ei muutu ennen kuin painatte Confirm &amp; Apply.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="Suunniteltujen muutosten luettelo sekä Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sitten se muuttaa koodin ja päivittää julkaistun sovelluksen. Tämä muutos tarvitsi uuden sarakkeen tietokantaan: agentti kirjoitti sen pienenä SQL-tiedostona projektiin, ja Think4Ever ajoi kyseisen tiedoston tietokannassanne ennen uuden version julkaisua. Mitään ei tarvitse kirjoittaa tai liittää käsin. Tässä esimerkissä se kesti hieman yli kaksi minuuttia.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="Kehittäjäagentti raportoi muutoksen valmistumisesta ja julkaisusta" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sovellus osoitteessaan muutoksen jälkeen:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="Julkaistu sovellus näyttämässä sijainnin jokaisessa projektikortissa" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Jos pyydätte muutosta pyytämättä viemään sitä verkkoon, agentti muuttaa vain koodin. Viekää se verkkoon myöhemmin painikkeella <strong>Update the app</strong>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 7: Testatkaa sovellus</h2>

<p class="mt-4">Pyytäkää samassa chatissa:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Testaa julkaistu sovellus: avaa etusivu ja tarkista, että jokaisessa kolmessa projektikortissa lukee "Location: Riverside district". Avaa sitten sivu /admin ja tarkista, että koontinäyttö näyttää kerätyn kokonaissumman ja tuoreet lahjoitukset.</p>
</blockquote>

<p class="mt-4">Testaaja-agentti avaa julkaistun sovelluksenne omassa selaimessaan, klikkailee sen läpi kuten ihminen ja raportoi, mikä toimii ja mikä ei. Sen löytämä ongelma tallennetaan tikettinä, jonka voitte antaa kehittäjäagentille.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="Testaaja-agentti klikkailee julkaistun sovelluksen läpi ja raportoi tuloksen" class="w-full h-auto" />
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
<td class="py-3 px-4 text-gray-800">Liittäkää yhteysmerkkijono uudelleen ja painakaa <strong>Publish</strong>. Osoite muistetaan, ja tietueenne ovat tietokannassanne</td>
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
<img src="/images/tutorials/anything/anything-15.jpg" alt="Take the app offline -valintaikkuna" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Käynnistääksenne sovelluksen uudelleen liittäkää yhteysmerkkijono ja painakaa <strong>Publish</strong>. Think4Ever ei säilytä yhteysmerkkijonoa, joten se kysyy sitä vielä kerran; osoite muistetaan.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="Publish App -ikkuna Versions-painikkeineen, valmiina uudelleenjulkaisuun" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">Lukekaa miten se toimii <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening -dokumentaatiosta</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Usein kysytyt kysymykset</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Milloin Anything suljetaan?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (entinen Create) sammuttaa palvelinympäristönsä 4. tammikuuta 2027 ja poistaa viemättömät kohteet 4. maaliskuuta 2027. Viekää sovelluksenne ennen sitä.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mitä tarvitsen Anything-sovellukseni siirtämiseen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sovelluksenne viennin Anythingista (yksi ZIP-tiedosto), oman Postgres-tietokannan Neonissa (ilmainen riittää) ja Think4Ever-tilin.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Siirtyvätkö tietueeni sovelluksen mukana?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Kyllä. Think4Ever vie sovelluksenne tietueet omaan tietokantaanne Anythingin tietokantaviennistä. Kun sovelluksessa on tilejä, se luo myös kirjautumisen taulut.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kauanko Anything-sovelluksen julkaiseminen kestää?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Noin minuutin Publish-painikkeen painamisen jälkeen. Think4Ever tarkistaa ensin tietokantanne osoitteen, kääntää sivut ja funktiot, antaa sovellukselle HTTPS-osoitteen sekä kysyy julkaistulta sovellukselta, käynnistyikö se ja vastaako sen tietokanta.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Vertaile Think4Everiä muihin tekoälysovellusten rakennustyökaluihin</a></p>
</section>
