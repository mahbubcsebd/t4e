---
title: 'Näin siirrätte Rocket.new-sovelluksen Think4Everiin'
seoTitle: 'Rocket.new suljetaan: siirtäkää sovellus Think4Everiin'
date: '2026-12-03'
description: 'Rocket.new sulkeutuu 31.12.2026. Viekää Rocket.new-koodinne, julkaiskaa Think4Everissä HTTPS-yhteydellä, säilyttäkää Supabase-data ja jatkakaa täällä.'
author: 'Sunil'
category: 'Siirto'
readTime: '10 min lukuaika'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Yleiskatsaus</h2>

<p class="mt-4">Rocket.new sulkeutuu 31. joulukuuta 2026. Rocket on pyytänyt käyttäjiään lataamaan koodinsa ja tietonsa ennen sitä eikä myy enää uusia paketteja (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Älkää luottako siihen, että sovelluksenne on yhä verkossa Rocketissa 31. joulukuuta jälkeen. Jos rakensitte sovelluksen Rocketilla, se tarvitsee uuden kodin ennen sitä.</p>

<p class="mt-4">Think4Ever ottaa jo olemassa olevan koodinne ja vie sen takaisin verkkoon, tavallisesti yhdessä tai kahdessa minuutissa. Mitään ei generoida alusta alkaen uudelleen: <strong>tuotte koodinne, painatte Publish, ja sovelluksenne toimii uudessa osoitteessaan HTTPS-yhteydellä</strong>. Jos sovelluksenne säilyttää datansa Supabasessa, se pysyy omassa Supabase-projektissanne ja jatkaa toimintaa samalla datalla.</p>

<p class="mt-4">Kun sovelluksenne on verkossa, jatkatte sen kehittämistä pyytämällä muutoksia selkokielellä. Kehittäjäagentti muuttaa koodin ja päivittää julkaistun sovelluksen, testaaja-agentti tarkistaa sen kuin vierailija, ja Think4Ever voi muuttaa koodinne <strong>eläväksi blueprintiksi</strong>: kartaksi sovelluksenne jokaisesta näkymästä, liiketoimintaprosessista, säännöstä ja tieto-objektista.</p>

<p class="mt-4">Tämä opas kattaa kolme polkua. Valitkaa sovelluksellenne sopiva:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Polku 1: Rocket-sovelluksessanne ei ole tietokantaa.</strong> Sivusto, verkkokauppajuliste tai laskeutumissivu. Tuotte koodin ja painatte Publish. Yhdistettävää tiliä eikä syötettäviä tietoja ole.</li>
<li><strong>Polku 2: Rocket-sovelluksenne käyttää Supabase-tietokantaa.</strong> Tuotte koodin, yhdistätte Supabase-tilinne yhdellä klikkauksella ja painatte Publish. Datanne ei liiku.</li>
<li><strong>Polku 3: Teillä ei ole tuotavaa koodia tai haluatte aloittaa alusta.</strong> Kuvailkaa sovellus omin sanoin. Think4Ever suunnittelee sen, rakentaa sen Next.js:llä ja Supabasella ja vie sen verkkoon.</li>
</ul>

<p class="mt-4">Kaikki kolme polkua päättyvät samaan paikkaan: verkossa olevaan sovellukseen, jota voitte muokata, testata, pysäyttää ja käynnistää yhdestä ikkunasta. Kyseinen osuus on kuvattu kerran kolmen polun jälkeen.</p>

<p class="mt-4"><strong>Älkää odottako viimeiseen viikkoon.</strong> Viekää koodinne ulos Rocketista nyt, vaikka siirtäisitte sen myöhemmin. Think4Ever ei ole sidoksissa Rocketiin; kirjoitimme tämän oppaan auttaaksemme Rocket-rakentajia pitämään sovelluksensa toiminnassa.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ennen aloittamista: ottakaa koodi ulos Rocketista</h2>

<p class="mt-4">Think4Ever tuo sovelluksenne koodin jommallakummalla kahdesta tavasta:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>ZIP-tiedosto</strong>, joka on ladattu Rocket-projektistanne.</li>
<li><strong>GitHub-tietovarasto</strong>, jos otitte GitHub-synkronoinnin käyttöön Rocketissa. Sekä julkinen että yksityinen tietovarasto toimivat.</li>
</ul>

<p class="mt-4">Käyttäkää jompaakumpaa ennen 31. joulukuuta. Jos voitte, käyttäkää GitHub-synkronointia: Rocketista ladattu ZIP saattaa jättää osan tietokanta-asetuksista pois, ja ladattavan tiedoston on oltava .zip. Jos jotain puuttuu, Think4Ever kertoo mikä ja – kun se on korjattavissa – ehdottaa miten. Rocketissa koodin lataus ja GitHub-synkronointi ovat maksullisten pakettien ominaisuuksia. Jos olitte Rocketin ilmaisella paketilla ettekä voi viedä koodia, seuratkaa <strong>Polkua 3</strong> ja kuvailkaa sovelluksenne sen sijaan.</p>

<p class="mt-4">Jos sovelluksenne käyttää Supabasea, ette vie mitään tietokannasta. Tietokanta, käyttäjänne ja tiedostonne ovat jo omassa Supabase-projektissanne, ja sovellus yhdistää siihen uudelleen Think4Everistä.</p>

<p class="mt-4">Rekisteröitykää sitten Think4Everiin osoitteessa <a href="/fi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Ilmaisessa Think Free -paketissa ei ole alustamaksua, ja siihen sisältyy 500 krediittiä. Jokainen säilyttämäsi projekti käyttää 90 krediittiä kuukaudessa. Think Free sisältää yhden projektin ilman kustannuksia.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Polku 1: Rocket-sovellus ilman tietokantaa</h2>

<p class="mt-4">Sovellukselle, joka ei säilytä dataa palvelimella: sivusto, myymäläesittely tai laskeutumissivu. Tämä esimerkki siirtää leipomosivuston. Tuonnista verkkoon vientiin kuluu muutama minuutti, eikä yhdistettävää tiliä ole.</p>

<p class="mt-4"><strong>Mitä Think4Ever tekee automaattisesti:</strong> tunnistaa Rocketista tulleen viennin, ehdottaa osoitetta ja tarkistaa että se on vapaa, kääntää sovelluksen, antaa sille HTTPS-osoitteen ja vie sen verkkoon.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vaihe 1: Tuokaa koodi sisään</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Valitkaa Analyze existing code.</strong> Painakaa <strong>Create New Project</strong>. Valitkaa ensimmäisessä näkymässä <strong>Analyze existing code</strong>.</li>
<li><strong>Valitkaa, mistä koodi tulee:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> tai <strong>Connect a repository</strong> yksityiselle tietovarastolle.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Valitkaa mistä koodi tulee" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Liittäkää tietovaraston osoite tai valitkaa ZIP ja painakaa Import.</strong> Tuonti kestää muutaman sekunnin.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Tuokaa tietovarasto tai ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vaihe 2: Julkaiskaa</h3>

<p class="mt-4">Kun koodi on tuotu, <strong>Publish App</strong> -ikkuna avautuu itsestään. Se tietää jo mitä löytyi: Next.js-sovellus Rocketista. Osoitteen nimi on valmiiksi täytettynä; muuttakaa sitä halutessanne. Kentän alla oleva rivi kertoo heti, onko osoite vapaa.</p>

<p class="mt-4"><strong>Muut asetukset</strong> (Other settings) ovat sovelluksenne mahdollisesti käyttämien palvelujen avaimia varten, kuten analytiikkaa varten. Jättäkää kenttä tyhjäksi, jos sovelluksenne ei käytä sitä. Painakaa <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Publish App -ikkuna osoitteen nimellä" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ikkuna näyttää jokaisen vaiheen. Se kestää yhdestä kahteen minuuttia. Voitte sulkea ikkunan; julkaisu jatkuu taustalla.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Julkaisun eteneminen vaihe vaiheelta" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vaihe 3: Sovelluksenne on verkossa</h3>

<p class="mt-4">Ikkuna näyttää osoitteen. <strong>Open</strong> avaa sovelluksen, <strong>Copy</strong> kopioi osoitteen.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="Sovellus on verkossa" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="Leipomosivusto uudessa osoitteessaan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Leipomosivusto, siirretty Rocketista, uudessa osoitteessaan.</figcaption>
</figure>

<p class="mt-4">Sovelluksenne on siirretty. Muokataksenne, testataksenne tai pysäyttääksenne ja käynnistääksenne sen siirtykää alla olevaan kohtaan <strong>Siirron jälkeen</strong>. Jos sovelluksenne täytyy myöhemmin tallentaa dataa, esimerkiksi yhteydenottolomakkeella, pyytäkää sitä kehittäjäagentilta: se ehdottaa Supabasea, ja siitä eteenpäin sovellus toimii kuten Polulla 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Polku 2: Rocket-sovellus Supabase-tietokannalla</h2>

<p class="mt-4">Rocketilla rakennetulle sovellukselle, joka säilyttää datansa Supabasessa. Se jatkaa toimintaansa samalla datalla uudesta osoitteesta. Tämä esimerkki siirtää tehtävänhallinnan.</p>

<p class="mt-4"><strong>Datanne ei liiku.</strong> Tietokantanne, käyttäjänne ja tiedostonne pysyvät omassa Supabase-projektissanne. Siirto ei muuta siellä mitään.</p>

<p class="mt-4"><strong>Mitä Think4Ever tekee automaattisesti:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Tunnistaa Rocketista tulleen viennin ja mitä sovellus tarvitsee.</li>
<li>Täyttää Supabase-projektinne osoitteen ja avaimen. Mitään ei tarvitse kopioida eikä SQL:ää ajaa.</li>
<li>Jättää siellä olevat taulut ja datan sellaisiksi kuin ne ovat.</li>
<li>Kääntää sovelluksen, antaa sille HTTPS-osoitteen ja vie sen verkkoon.</li>
<li>Kun muutos myöhemmin tarvitsee uuden taulun tai sarakkeen, lisää sen Supabase-projektiinne päivityksen aikana.</li>
</ul>

<p class="mt-4"><strong>Mitä tarvitsette:</strong> sovelluksenne koodin (ZIP Rocketista tai sen GitHub-tietovarasto) ja Supabase-tilin, jota sovelluksenne jo käyttää. Kirjaudutte Supabaseen kerran.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vaihe 1: Tuokaa koodi sisään</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Painakaa <strong>Create New Project</strong>. Valitkaa ensimmäisessä näkymässä <strong>Analyze existing code</strong>.</li>
<li>Valitkaa, mistä koodi tulee: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> tai <strong>Connect a repository</strong> yksityiselle tietovarastolle.</li>
<li>Valitkaa tiedosto ja painakaa <strong>Import</strong>. Tuonti kestää muutaman sekunnin.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Tuokaa sovelluksen koodi" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vaihe 2: Yhdistäkää Supabase ja julkaiskaa</h3>

<p class="mt-4">Kun koodi on tuotu, <strong>Publish App</strong> -ikkuna avautuu itsestään. Ensimmäinen rivi kertoo, mitä löytyi: Next.js-sovellus Rocketista, Supabasella.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Valitkaa osoite.</strong> Nimi on valmiiksi täytettynä; muuttakaa sitä halutessanne. Kentän alla oleva rivi kertoo heti, onko osoite vapaa.</li>
<li><strong>Painakaa Connect Supabase.</strong> Supabase-ikkuna avautuu. Kirjautukaa sisään jos sitä pyydetään, valitkaa organisaationne ja painakaa <strong>Authorize</strong>. Ikkuna sulkeutuu itsestään.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Yhdistäkää Supabase Publish App -ikkunasta" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Valitkaa organisaatio, jossa sovelluksenne projekti sijaitsee. Supabase antaa pääsyn yhdelle organisaatiolle kerrallaan. Jos valitsitte toisen, ikkuna ilmoittaa siitä ja tarjoaa painikkeen <strong>Connect again</strong>.</p>

<p class="mt-4">Ikkuna näyttää nyt Supabase-projektinne. Sen osoite ja avain on täytetty puolestanne, ja sovelluksen taulut löytyvät paikoiltaan. Jos organisaatiolla on useita Supabase-projekteja, valitkaa se jota tämä sovellus käyttää.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Supabase-projekti yhdistetty, taulut löydetty" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> ovat sovelluksenne mahdollisesti käyttämien muiden palvelujen avaimia varten. Jättäkää kenttä tyhjäksi, jos sovelluksenne ei käytä sitä.</li>
<li><strong>Painakaa Publish.</strong> Ikkuna näyttää jokaisen vaiheen. Se kestää yhdestä kahteen minuuttia. Voitte sulkea ikkunan; julkaisu jatkuu taustalla.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Sovelluksen julkaisu Supabasen kanssa" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vaihe 3: Sovelluksenne on verkossa</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="Tehtävänhallinta on verkossa" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Tehtävänhallinta uudessa osoitteessaan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Tehtävänhallinta uudessa osoitteessaan aiempine tietoineen.</figcaption>
</figure>

<p class="mt-4">Yhdistätte Supabasen kerran. Seuraava tuomanne sovellus kysyy vain, mitä Supabase-projektia se käyttää.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Polku 3: Aloittakaa puhtaalta pöydältä kuvauksesta</h2>

<p class="mt-4">Rocket-rakentajille, joilla ei ole vietävää koodia tai jotka haluavat mieluummin rakentaa sovelluksensa uudelleen puhtaasti. Kuvaatte sovelluksen; Think4Ever suunnittelee sen, kirjoittaa sen Next.js:llä ja Supabasella, perustaa sen tietokannan ja vie sen verkkoon. Tämä esimerkki on ilmoittautumissivu yrityksen työpajapäivään.</p>

<p class="mt-4"><strong>Mitä tarvitsette:</strong> Supabase-tilin, jossa on projekti. Ilmainen riittää. Kirjaudutte siihen kerran; siitä ei tarvitse kopioida mitään eikä ajaa SQL:ää.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vaihe 1: Kuvailkaa sovellus</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Painakaa <strong>Create New Project</strong>. Valitkaa ensimmäisessä näkymässä <strong>Design from intent</strong>.</li>
<li>Kirjoittakaa omin sanoin, mitä sovelluksen tulee tehdä. Jos rakennatte Rocket-sovellustanne uudelleen, kuvailkaa mitä se tekee: sen sivut, mitä kävijät voivat tehdä ja mitä se tallentaa.</li>
<li>Valitkaa kohdassa <strong>Where the app will run</strong> vaihtoehto <strong>Next.js + Supabase</strong> ja painakaa <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Kuvailkaa sovellus ja valitkaa missä se ajetaan" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tässä esimerkissä käytetty kuvaus:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Ilmoittautumissovellus yrityksen työpajapäivään. Kävijä avaa sivun, näkee tapahtuman (sen nimen, päivämäärän ja paikan) ja ilmoittautuu lomakkeella: nimi, sähköposti, mihin osioon osallistuu (aamu, iltapäivä vai molemmat) ja lyhyt viesti. Lomakkeen alla kaikki näkevät ilmoittautuneiden listan uusin ensin. Toinen sivu, Summary, näyttää kuinka monta henkilöä osallistuu kuhunkin osioon sekä ilmoittautumisten kokonaismäärän. Kukaan ei kirjaudu sisään.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vaihe 2: Vastatkaa muutamaan kysymykseen</h3>

<p class="mt-4">Avustaja lukee kuvauksen ja kysyy kohdista, jotka jäivät avoimiksi. Valitkaa vastaus, lisätkää omanne tai valitkaa <strong>Let AI decide</strong>. Painakaa <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Avustajan kysymykset" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sitten se näyttää vaatimukset, joista rakentaminen aloitetaan. Poistakaa valinta kaikesta mitä ette halua ja painakaa <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vaihe 3: Blueprint ja näkymäsuunnitelmat</h3>

<p class="mt-4">Think4Ever rakentaa sovelluksen blueprintin: sen näkymät, liiketoimintaprosessit, datan, roolit ja säännöt. Voitte seurata sen rakentumista; tässä esimerkissä se kesti alle kolme minuuttia. Jokainen näkymä on kortti teksteineen, kenttineen ja painikkeineen.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="Sovelluksen blueprint" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Avatkaa <strong>UI Designs</strong> -välilehti ja painakaa <strong>Build UI screens</strong>.</li>
<li>Valitkaa teema ja painakaa <strong>Create Design</strong>. Näkymät ilmestyvät välilehdelle sitä mukaa kuin ne valmistuvat.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Näkymäsuunnitelmat UI Designs -välilehdellä" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> avaa ne yhtenä sovelluksena, jota voitte klikkailla läpi tietokoneella, tabletilla tai puhelimella.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vaihe 4: Rakentakaa sovellus</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Painakaa <strong>Dev Mode</strong> -painiketta.</li>
<li>Painakaa <strong>What's next?</strong> -ikkunassa <strong>Develop the app</strong> ja valitkaa <strong>Think4Ever Agents</strong>. Voitte myös antaa suunnitelman Claude Codelle, Cursorille tai Codexille Think MCP Serverin kautta.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Valitkaa miten sovellus rakennetaan" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Painakaa <strong>Draft plan</strong>. Käykää suunnitelma läpi ja painakaa <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Agentit kirjoittavat koko sovelluksen blueprintistä ja suunnitelmista vaihe vaiheelta. Tässä esimerkissä se kesti kahdeksan minuuttia.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vaihe 5: Julkaiskaa</h3>

<p class="mt-4">Kun sovellus on rakennettu, <strong>Publish App</strong> -ikkuna avautuu itsestään. Se tarvitsee teiltä kaksi asiaa: sovelluksenne osoitteen ja Supabase-projektinne. Painakaa <strong>Connect Supabase</strong>, kirjautukaa sisään, valitkaa organisaationne ja painakaa <strong>Authorize</strong> kuten Polulla 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Publish App -ikkuna Supabasen kanssa" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Painakaa <strong>Publish</strong>. Think4Ever luo sovelluksen taulut Supabase-projektiinne, kääntää sovelluksen ja vie sen verkkoon. Se kestää yhdestä kahteen minuuttia.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="Työpajan ilmoittautumissovellus osoitteessaan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Työpajan ilmoittautumissovellus osoitteessaan. Kävijöiden lomakkeella lähettämät tiedot tallentuvat Supabase-projektiinne.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Siirron jälkeen: muuttakaa, testatkaa ja ajakaa sovellustanne</h2>

<p class="mt-4">Tästä eteenpäin jokainen sovellus toimii samalla tavalla riippumatta siitä, mikä polku toi sen sisään.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Muuttakaa sovellusta</h3>

<p class="mt-4">Painakaa <strong>Dev Mode</strong> -painiketta. Sovelluksenne tiedostot ovat oikealla, keskustelu kehittäjäagentin kanssa on vasemmalla ja sivun yläreuna näyttää, missä sovellus on verkossa.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode kehittäjäagentin chatilla" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pyytäkää muutosta omin sanoin. Kertokaa yhdessä viestissä muutos ja että haluatte sen verkkoon:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Lisätkää tehtäville valinnainen määräpäivä: uuden tehtävän lomakkeeseen päivämääräkenttä nimikkeellä "Due date", joka tallennetaan tehtävän mukana ja näytetään tehtävän vieressä listassa. Päivittäkää sitten julkaistu sovellus.</p>
</blockquote>

<p class="mt-4">Agentti näyttää ensin, mitä se aikoo tehdä. <strong>Mikään ei muutu ennen kuin painatte Confirm &amp; Apply.</strong> Sitten se muuttaa koodin ja päivittää julkaistun sovelluksen. Pieni muutos on tavallisesti verkossa noin kahdessa minuutissa.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="Kehittäjäagentti näyttää muutoksen ennen sen käyttöönottoa" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kun muutos tarvitsee uuden sarakkeen tietokantaan, Think4Ever lisää sen Supabase-projektiinne päivityksen aikana. Te ette aja mitään käsin. Päivitys ei koskaan koske sovelluksellanne jo olleisiin tauluihin ja dataan, ja muutos joka poistaisi dataa näytetään teille ensin ja ajetaan vasta hyväksyntänne jälkeen.</p>

<p class="mt-4">Jos pyydätte muutosta pyytämättä viemään sitä verkkoon, agentti muuttaa vain koodin. Viekää se verkkoon myöhemmin painikkeella <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Testatkaa sovellus</h3>

<p class="mt-4">Pyytäkää samassa chatissa:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Testaa julkaistu sovellus: lisää tehtävä määräpäivineen, tarkista että se näkyy listassa määräpäivänsä kanssa ja tarkista tietokannasta, että se tallentui.</p>
</blockquote>

<p class="mt-4">Testaaja-agentti avaa julkaistun sovelluksenne omassa selaimessaan, käyttää sitä kuten ihminen, kurkistaa tietokantaan ja raportoi, mikä toimii ja mikä ei. Sen löytämä ongelma tallennetaan tikettinä, jonka voitte antaa kehittäjäagentille.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Testaaja-agentin raportti" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Testaaja työskentelee verkossa olevan sovelluksen parissa, joten julkaiskaa muutos ennen kuin pyydätte sitä testaamaan. Se avaa vain teidän sovelluksenne ja voi lukea tietokantaa muttei muuttaa sitä.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Käynnistäminen, pysäyttäminen ja päivittäminen</h3>

<p class="mt-4">Kaikki on yhdessä ikkunassa, <strong>Publish App</strong>. Dev Modessa se on <strong>Run</strong>-valikossa; Design Modessa se on kohdassa <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App Run-valikossa" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">Painakaa <strong>Publish</strong>. Osoite on sama, ja Supabase on yhä yhdistettynä; mitään ei tarvitse syöttää uudelleen</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Keskeyttää käynnissä olevan julkaisun</td>
<td class="py-3 px-4 text-gray-800">Painakaa <strong>Stop</strong> edistymisnäkymässä</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tarkistaa onko sovellus verkossa</td>
<td class="py-3 px-4 text-gray-800">Katsokaa Dev Moden yläreunaan tai kysykää agentilta: ”is my app online?”</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Vaihtaa toisen palvelun avaimen</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, ja sitten <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> kysyy ensin vahvistuksen. Osoite lakkaa vastaamasta noin puolessa minuutissa. Projektiinne, koodiinne ja Supabasen dataanne ei kosketa. Käynnistääksenne sovelluksen uudelleen painakaa <strong>Publish</strong>; osoite ja Supabase-projekti muistetaan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Take offline -vahvistus" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ymmärtäkää sovellustanne</h3>

<p class="mt-4">Think4Ever voi lukea tuomanne koodin ja rakentaa siitä sovelluksen <strong>elävän blueprintin</strong>: sen näkymät, liiketoimintaprosessit, datan, roolit ja säännöt. Avatkaa projekti ja painakaa <strong>Analyze my codebase</strong>. Blueprintistä saatte myös jokaisen näkymän suunnitelman: avatkaa <strong>UI Designs</strong> ja painakaa <strong>Build UI screens</strong>. Katsokaa täydellinen läpikäynti oppaasta <a href="/fi/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Näin muutatte koodin eläväksi blueprintiksi</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vinkit ja UKK</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Viekää nyt.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket on pyytänyt käyttäjiään lataamaan koodinsa ja tietonsa ennen 31. joulukuuta. Ottakaa koodinne ulos nyt, vaikka siirtäisitte sen myöhemmin.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Sanokaa ”update the live app”.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sisällyttäkää muutos ja julkaisupyyntö samaan viestiin, niin agentti tekee molemmat.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Julkaiskaa ennen testausta.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Testaaja-agentti työskentelee aina verkossa olevan sovelluksen parissa.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Onko Think4Ever sidoksissa Rocketiin?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ei. Rocket ilmoitti sulkeutuvansa 31. joulukuuta 2026, ja kirjoitimme tämän oppaan auttaaksemme sen rakentajia siirtämään sovelluksensa.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Siirtyykö datani?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ei. Jos sovelluksenne käyttää Supabasea, tietokantanne, käyttäjänne ja tiedostonne pysyvät omassa Supabase-projektissanne. Think4Ever yhdistää sovelluksen siihen ja jättää olemassa olevat taulut ja datan ennalleen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Voinko tuoda yksityisen tietovaraston?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Kyllä. Valitkaa <strong>Connect a repository</strong> tai ladatkaa ZIP, jonka latasitte Rocketista.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Minkä osoitteen sovellukseni saa?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Valitsemanne nimen osoitteessa thinkapp.ai HTTPS-yhteydellä, esimerkiksi <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Voitte yhdistää myös oman verkkotunnuksen kohdasta <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Entä jos Rocket-sovelluksessani ei ollut tietokantaa ja haluan lisätä sellaisen myöhemmin?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Pyytäkää kehittäjäagentilta mitä tarvitsette, esimerkiksi yhteydenottolomakkeen joka tallentaa viestit. Se ehdottaa Supabasea, ja siitä eteenpäin sovellus toimii kuten Polulla 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Olin Rocketin ilmaisella paketilla enkä voi viedä koodiani. Voinko silti siirtyä?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Kyllä. Seuratkaa Polkua 3: kuvailkaa mitä sovelluksenne tekee, ja Think4Ever suunnittelee ja rakentaa sen uudelleen Next.js:llä ja Supabasella.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Paljonko se maksaa?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Alustamaksua ei ole. Think Free on $0 ja sisältää 500 krediittiä, yhden projektin ja tuotte oman tekoälyavaimenne. Jos siirrätte useamman kuin yhden sovelluksen, Think New -krediittipaketit alkavat $25:stä 500 krediitillä enintään 10 projektilla, ja maksatte vain siitä mitä käytätte. Jokainen säilyttämäsi projekti käyttää 90 krediittiä kuukaudessa.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Voinko jatkaa rakentamista Claude Codella tai Cursorilla?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Kyllä. Yhdistäkää ne projektiinne Think MCP Serverin kautta. Ulkoiset työkalut toimivat omalla tilauksellanne eivätkä kuluta Think4Ever-krediittejä.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Valmiina siirtämään sovelluksenne?</strong> Aloittakaa ilmaiseksi osoitteessa <a href="/fi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, valitkaa <strong>Analyze existing code</strong> ja tuokaa Rocket-sovelluksenne ennen 31. joulukuuta.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Usein kysytyt kysymykset</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Milloin Rocket.new sulkeutuu, ja mitä voin vielä tehdä?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new sulkeutuu 31. joulukuuta 2026. Rocket on pyytänyt käyttäjiään lataamaan koodinsa ja tietonsa ennen sitä eikä myy enää uusia paketteja. 31. joulukuuta asti voitte yhä viedä koodinne, mutta älkää luottako siihen, että sovelluksenne on Rocketissa verkossa sen jälkeen.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Miten saan koodini ulos Rocket.new’sta?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ladatkaa ZIP-tiedosto Rocket-projektistanne tai käyttäkää GitHub-synkronointia ja tuokaa tietovarasto (julkinen tai yksityinen). GitHub-synkronointi on turvallisempi vaihtoehto, sillä Rocketista ladattu ZIP saattaa jättää osan tietokanta-asetuksista pois. Rocketissa koodin lataus ja GitHub-synkronointi ovat maksullisten pakettien ominaisuuksia; ilmaisella paketilla kuvailkaa sovelluksenne sen sijaan (Polku 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Menetänkö Supabase-datani siirron yhteydessä?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ette. Tietokanta, käyttäjänne ja tiedostonne ovat jo omassa Supabase-projektissanne. Sovellus yhdistää siihen uudelleen Think4Everistä, joten datanne ei liiku ja jatkaa toimintaansa samalla datalla.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kauanko siirto kestää, ja rakennetaanko sovellukseni uudelleen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tavallisesti yhdestä kahteen minuuttia. Mitään ei generoida alusta alkaen uudelleen: tuotte koodinne, painatte Publish ja sovelluksenne toimii uudessa osoitteessaan HTTPS-yhteydellä.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Vertaile Think4Everiä muihin tekoälysovellusten rakennustyökaluihin</a></p>
</section>
