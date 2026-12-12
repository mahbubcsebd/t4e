---
unlisted: true
title: 'Näin siirrätte Lovable-sovelluksen ja kovennatte sen'
seoTitle: "Lovable-sovellus Think4Everiin: tuotantoon kovennus"
date: '2026-12-04'
description: 'Tuokaa Lovable-sovelluksenne Think4Everiin. Julkaiskaa se HTTPS-yhteydellä tietokannan, palvelinfunktioiden ja tekoälyn kanssa ja muokatkaa täällä.'
author: 'Sunil'
category: 'Siirto'
readTime: '13 min lukuaika'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Yleiskatsaus</h2>

<p class="mt-4">Voitte nyt tuoda Lovablella rakentamanne projektin Think4Everiin, ja Think4Ever isännöi sen. <strong>Tuotte koodin ja painatte Publish. Think4Ever asentaa kaiken ja ajaa sovelluksenne meidän puolellamme</strong> omassa HTTPS-osoitteessaan. Siitä lähtien jatkatte sen kehittämistä Think4Everissä: pyydätte muutoksia omin sanoin kuten Lovablessa, ja agentit muuttavat koodin sekä päivittävät julkaistun sovelluksen.</p>

<p class="mt-4">Lovable-sovelluksen siirtämiseen on kaksi tapaa. Kumpi kuuluu teille, riippuu siitä mitä sovellus tekee:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Polku A</span>
<p class="mt-3 text-lg font-bold text-gray-900">Sovellus ilman tietokantaa</p>
<p class="mt-2 text-sm text-gray-600">Se ei säilytä dataa palvelimella: laskin, työkalu, sivusto tai laskeutumissivu.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Tarvitsette:</strong> vain koodin. Yhdistettävää tiliä eikä syötettäviä tietoja ole.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Verkossa:</strong> noin minuutissa.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Polku B</span>
<p class="mt-3 text-lg font-bold text-gray-900">Sovellus, jossa on tietokanta, palvelinfunktioita tai tekoäly</p>
<p class="mt-2 text-sm text-gray-600">Se säilyttää dataa, kirjaa käyttäjiä sisään, ajaa palvelinfunktioita tai käyttää Lovablen tekoälyä.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Tarvitsette:</strong> koodin ja oman Supabase-projektin, joka yhdistetään yhdellä klikkauksella.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Verkossa:</strong> noin minuutissa. Taulut ja funktiot luodaan puolestanne.</p>
</div>
</div>

<p class="mt-6">Molemmat polut alkavat samalla tavalla: otatte koodin ulos Lovablesta ja tuotte sen Think4Everiin. Kyseinen osuus on kuvattu kerran. Seuratkaa sen jälkeen sovelluksellenne sopivaa polkua. Molemmat päätyvät samaan paikkaan – verkossa olevaan sovellukseen, jota voitte muokata, testata, pysäyttää ja käynnistää yhdestä ikkunasta.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mitä Think4Ever tekee automaattisesti</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Tunnistaa, että sovellus on tehty Lovablella, minkä tyyppinen Lovable-projekti se on ja mitä se tarvitsee.</li>
<li>Asentaa ja kääntää sen samalla tavalla kuin Lovable teki.</li>
<li>Ehdottaa osoitetta ja tarkistaa, että se on vapaa.</li>
<li><strong>Vain Polku B:</strong> täyttää Supabase-projektinne osoitteen ja avaimen, luo sinne sovelluksen taulut ja asettaa sen palvelinfunktiot paikoilleen. Se etsii, mitä avaimia funktiot lukevat, ja pyytää teiltä vain niitä.</li>
<li><strong>Vain Polku B:</strong> saa funktioidenne Lovablen tekoälylle lähettämät pyynnöt Claude-mallin vastattaviksi.</li>
<li>Kääntää sovelluksen, antaa sille HTTPS-osoitteen ja vie sen verkkoon.</li>
</ul>

<p class="mt-4">Rekisteröitykää Think4Everiin osoitteessa <a href="/fi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> ennen kuin aloitatte. Ilmaisessa Think Free -paketissa ei ole alustamaksua, ja siihen sisältyy 500 krediittiä.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 1: Ottakaa koodi ulos Lovablesta</h2>

<p class="mt-4">Lovable luovuttaa koko projektin Gitin kautta. Teette tämän kerran molemmille poluille.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Avatkaa projektinne Lovablessa. Avatkaa projektin nimellä varustettu valikko ja valitkaa <strong>Settings</strong>.</li>
<li>Avatkaa <strong>Developer</strong>, sitten <strong>Git</strong>, ja valitkaa <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Lovablen asetukset: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Painakaa <strong>Add connection</strong> ja sallikaa Lovablen käyttää GitHub-tiliänne. Lovable luo tietovaraston projektinne koodilla.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Add connection GitHubiin Lovablessa" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tietovarasto on nyt GitHub-tilillänne. Tarvitsette sen osoitteen seuraavassa vaiheessa. Jos haluatte mieluummin tiedoston, avatkaa tietovarasto GitHubissa ja valitkaa <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 2: Tuokaa koodi Think4Everiin</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Painakaa Think4Everissä <strong>Create New Project</strong>. Valitkaa ensimmäisessä näkymässä <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Valitkaa Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Valitkaa, mistä koodi tulee: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> yksityiselle tietovarastolle tai <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Valitkaa mistä koodi tulee" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Liittäkää tietovaraston osoite tai valitkaa ZIP ja painakaa <strong>Import</strong>. Tuonti kestää muutaman sekunnin.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Ladatkaa projekti ZIP-tiedostona ja tuokaa se" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kun koodi on tuotu, <strong>Publish App</strong> -ikkuna avautuu itsestään. Seuraavaksi kysyttävät asiat riippuvat sovelluksestanne: jatkakaa kohdasta <strong>Polku A</strong> jos sovellus ei säilytä dataa, tai kohdasta <strong>Polku B</strong> jos siinä on tietokanta, palvelinfunktioita tai tekoäly.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Polku A: Lovable-sovellus ilman tietokantaa</h2>

<p class="mt-4">Tämä esimerkki siirtää ravintolaskurin.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Julkaisu</h3>

<p class="mt-4"><strong>Publish App</strong> -ikkunan ensimmäinen rivi kertoo, mitä löytyi: React-sovellus, tehty Lovablella. Osoitteen nimi on täytetty valmiiksi; muuttakaa sitä halutessanne. Kentän alla oleva rivi kertoo heti, onko osoite vapaa. Painakaa <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Publish App -ikkuna osoitteen nimellä" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ikkuna näyttää jokaisen vaiheen. Se kestää noin minuutin. Voitte sulkea ikkunan; julkaisu jatkuu taustalla.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Julkaisun eteneminen vaihe vaiheelta" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Sovelluksenne on verkossa</h3>

<p class="mt-4">Ikkuna näyttää osoitteen. <strong>Open</strong> avaa sovelluksen, <strong>Copy</strong> kopioi osoitteen.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="Sovellus on verkossa" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="Ravintolaskuri uudessa osoitteessaan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Ravintolaskuri, siirretty Lovablesta, uudessa osoitteessaan.</figcaption>
</figure>

<p class="mt-4">Sovelluksenne on siirretty. Muokataksenne, testataksenne tai pysäyttääksenne ja käynnistääksenne sen siirtykää alla olevaan kohtaan <strong>Siirron jälkeen</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Polku B: Lovable-sovellus tietokannalla, palvelinfunktioilla ja tekoälyllä</h2>

<p class="mt-4">Tämä esimerkki siirtää sivuston, joka listaa tapahtumia kehittäjille. Siinä on neljä taulua, neljä palvelinfunktiota, kirjautuminen ja kolme sen funktioista käyttää Lovablen tekoälyä.</p>

<p class="mt-4"><strong>Mitä tarvitsette:</strong> Supabase-tilin, jossa on uusi, tyhjä projekti. Ilmainen riittää. Kirjaudutte siihen kerran. Siitä ei tarvitse kopioida mitään eikä ajaa yhtäkään SQL-komentoa.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mikä siirtyy ja mikä jää</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Sovelluksen koodi</td>
<td class="py-3 px-4 text-gray-800">Think4Ever-projektissanne. Muokkaatte sitä täällä tästä lähtien.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Taulut, säännöt ja kirjautuminen</td>
<td class="py-3 px-4 text-gray-800">Luodaan omaan Supabase-projektiinne täsmälleen entiselleen.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Palvelinfunktiot</td>
<td class="py-3 px-4 text-gray-800">Toimivat omassa Supabase-projektissanne.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovablen tekoäly</td>
<td class="py-3 px-4 text-gray-800">Se vastaa vain Lovablen sisällä. Samoihin pyyntöihin vastaa Claude omalla Anthropic-avaimellanne.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Rivit ja käyttäjätilit Lovablen tietokannassa</td>
<td class="py-3 px-4 text-gray-800">Ne jäävät sinne; uusi tietokanta alkaa tyhjänä. Käyttäjät rekisteröityvät uudelleen siirretyssä sovelluksessa.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Yhdistäkää Supabase-projektinne</h3>

<p class="mt-4"><strong>Publish App</strong> -ikkunan ensimmäinen rivi kertoo, mitä löytyi: React-sovellus, tehty Lovablella, Supabasella. Ikkuna listaa myös sovelluksen palvelinfunktiot ja avaimet, joita ne lukevat.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Valitkaa osoite.</strong> Nimi on valmiiksi täytettynä; muuttakaa sitä halutessanne. Kentän alla oleva rivi kertoo heti, onko osoite vapaa.</li>
<li><strong>Painakaa Connect Supabase.</strong> Supabase-ikkuna avautuu. Kirjautukaa sisään jos sitä pyydetään, valitkaa organisaationne ja painakaa <strong>Authorize</strong>. Ikkuna sulkeutuu itsestään.</li>
<li><strong>Valitkaa tämän sovelluksen Supabase-projekti:</strong> uusi, tyhjä projekti. Ikkuna listaa kyseisen organisaation projektit.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Valitkaa sovelluksen Supabase-projekti" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Valitkaa organisaatio, jossa projektinne sijaitsee. Supabase antaa pääsyn yhdelle organisaatiolle kerrallaan. Jos valitsitte toisen, painakaa <strong>Connect again</strong> ja valitkaa kyseinen organisaatio. Yhdistätte Supabasen kerran: seuraava sovellus kysyy vain, mitä Supabase-projektia se käyttää.</p>

<p class="mt-4">Ikkuna näyttää nyt Supabase-projektinne. Sen osoite ja avain täytetään puolestanne. Taulut ja palvelinfunktiot luodaan julkaisun yhteydessä.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Supabase-projekti yhdistetty, palvelinfunktiot listattuna" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Syöttäkää funktioidenne avaimet</h3>

<p class="mt-4">Palvelinfunktiot lukevat usein muiden palvelujen avaimia. Think4Ever etsii funktioiden lukemien avainten nimet, joten teiltä kysytään vain niitä. Painakaa <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Funktioidenne avaimet" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Syöttämänne avain menee suoraan Supabase-projektiinne.</strong> Think4Ever ei säilytä sitä.</li>
<li><strong>Anthropic-avaintanne</strong> pyydetään, kun funktio käyttää Lovablen tekoälyä. Lovablen tekoäly vastaa vain Lovablen sisällä; teidän avaimellanne samoihin pyyntöihin vastaa Claude. Funktioitanne ei kirjoiteta uudelleen.</li>
<li><strong>Muut avaimet</strong> ovat niitä, joita sovelluksellanne oli jo Lovablessa. Tässä esimerkissä se on verkkosivuja lukevan palvelun avain. Syöttäkää sovelluksenne käyttämät avaimet; funktio jonka avain puuttuu ei toimi ennen kuin syötätte sen.</li>
</ul>

<p class="mt-4">Voitte julkaista ensin ja syöttää avaimet myöhemmin: ikkuna säilyttää listan ja kertoo, mitkä avaimet ovat vielä syöttämättä.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Julkaisu</h3>

<p class="mt-4">Painakaa <strong>Publish</strong>. Think4Ever luo taulut Supabase-projektiinne, asettaa funktiot paikoilleen, kääntää sovelluksen ja vie sen verkkoon. Tässä esimerkissä se kesti alle minuutin. Voitte sulkea ikkunan; julkaisu jatkuu taustalla.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Julkaisu: taulut ja funktiot Supabase-projektissanne" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Sovelluksenne on verkossa</h3>

<p class="mt-4">Ikkuna näyttää osoitteen, Supabase-projektin sekä sen, että kaikki funktiot ovat paikoillaan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="Sovellus on verkossa Supabase-projekteineen ja funktioineen" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Kirjautuvatko ihmiset sovellukseenne? Kertokaa Supabaselle uusi osoite.</strong> Ikkuna näyttää kohdassa <strong>Left for you to do</strong> mitä syöttää: avatkaa Supabasessa <strong>Authentication → URL Configuration</strong> ja asettakaa sinne nämä kaksi osoitetta. Ilman tätä kirjautuminen ohjaa käyttäjät vanhaan osoitteeseen.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Tapahtumasivusto uudessa osoitteessaan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Tapahtumasivusto, siirretty Lovablesta, uudessa osoitteessaan.</figcaption>
</figure>

<p class="mt-4">Supabase-projektissanne näette, mitä sinne luotiin. Sovelluksen taulut:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Sovelluksen taulut Supabasessa" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ja sen palvelinfunktiot:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Sovelluksen palvelinfunktiot Supabasessa" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Siirron jälkeen: muuttakaa, testatkaa ja ajakaa sovellustanne</h2>

<p class="mt-4">Tästä eteenpäin jokainen sovellus toimii samalla tavalla riippumatta siitä, kumpaa polkua se tuli sisään.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Muuttakaa sovellusta</h3>

<p class="mt-4">Painakaa <strong>Dev Mode</strong> -painiketta. Sovelluksenne tiedostot ovat oikealla, keskustelu kehittäjäagentin kanssa on vasemmalla ja sivun yläreuna näyttää, missä sovellus on verkossa.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode kehittäjäagentin chatilla" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pyytäkää muutosta omin sanoin, kuten teitte Lovablessa. Kertokaa yhdessä viestissä muutos ja että haluatte sen verkkoon. Polun A ravintolaskurille:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Lisätkää ylätunnisteen otsikon alle lyhyt rivi: "Ilmainen kaikille. Ei vaadi rekisteröitymistä." Päivittäkää sitten julkaistu sovellus.</p>
</blockquote>

<p class="mt-4">Agentti näyttää ensin, mitä se aikoo tehdä. <strong>Mikään ei muutu ennen kuin painatte Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="Kehittäjäagentti näyttää muutoksen ennen sen käyttöönottoa" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sitten se muuttaa koodin ja päivittää julkaistun sovelluksen. Tässä esimerkissä se kesti noin kaksi minuuttia.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="Agentti raportoi muutoksen olevan verkossa" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="Laskin uudella rivillä otsikon alla" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Sovellus osoitteessaan muutoksen jälkeen.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Kun muutos tarvitsee tietokantaa</h3>

<p class="mt-4">Polun B sovelluksessa se toimii samalla tavalla. Tapahtumasivustolle:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Lisätkää tapahtumiin valinnainen "Organizer"-teksti: tallentakaa se tapahtuman mukana ja näyttäkää se tapahtumakortissa kun se on asetettu. Päivittäkää sitten julkaistu sovellus.</p>
</blockquote>

<p class="mt-4">Tämä muutos vaatii uuden sarakkeen tietokantaan, joten suunnitelmassa on tiedosto sitä varten. Mikään ei muutu ennen kuin painatte <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="Suunnitelma sisältää tietokantamuutoksen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sitten se muuttaa koodin ja päivittää julkaistun sovelluksen. Tässä esimerkissä se kesti hieman yli minuutin.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="Muutos on valmis ja julkaistu" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever lisäsi sarakkeen Supabase-projektiinne päivityksen aikana: tapahtumien taulussa on yksi sarake enemmän. <strong>Te ette aja mitään käsin.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="Tapahtumien taulussa on yksi sarake enemmän" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kun muutos koskettaa palvelinfunktiota, kyseinen funktio asetetaan päivityksen aikana uudelleen paikoilleen. Muut jätetään ennalleen. Muutos, joka poistaisi dataa, näytetään teille ensin ja ajetaan vasta hyväksyntänne jälkeen.</p>

<p class="mt-4">Jos pyydätte muutosta pyytämättä viemään sitä verkkoon, agentti muuttaa vain koodin. Viekää se verkkoon myöhemmin painikkeella <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Testatkaa sovellus</h3>

<p class="mt-4">Pyytäkää samassa chatissa ja kertokaa mitä tarkistetaan:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Testaa julkaistu sovellus: tarkista, että rivi "Ilmainen kaikille. Ei vaadi rekisteröitymistä." näkyy otsikon alla, syötä sitten iäksi 35, pituudeksi 70 ja painoksi 180 ja tarkista, että tulokset lasketaan.</p>
</blockquote>

<p class="mt-4">Testaaja-agentti avaa julkaistun sovelluksenne omassa selaimessaan, klikkailee sen läpi kuten ihminen ja raportoi, mikä toimii ja mikä ei. Sen löytämä ongelma tallennetaan tikettinä, jonka voitte antaa kehittäjäagentille.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Testaaja-agentin raportti" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Testaaja työskentelee verkossa olevan sovelluksen parissa, joten julkaiskaa muutos ennen kuin pyydätte sitä testaamaan. Tietokantaa käyttävissä sovelluksissa se voi lukea tietokantaanne muttei muuttaa sitä.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Käynnistäminen, pysäyttäminen ja päivittäminen</h3>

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
<td class="py-3 px-4 text-gray-800">Painakaa <strong>Publish</strong>. Osoite on sama, ja Polulla B Supabase on yhä yhdistettynä; mitään ei tarvitse syöttää uudelleen</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Vaihtaa toisen palvelun avaimen</td>
<td class="py-3 px-4 text-gray-800">Palvelinfunktioidenne avaimet: <strong>Enter the keys</strong>. Muut avaimet: <strong>Settings</strong>, ja sitten <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> kysyy ensin vahvistuksen. Osoite lakkaa vastaamasta noin puolessa minuutissa. Projektiinne ja koodiinne ei kosketa, eikä Polulla B kosketa myöskään Supabasen tauluihin, funktioihin tai dataan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Take offline -vahvistus" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Käynnistääksenne sovelluksen uudelleen painakaa <strong>Publish</strong>. Osoite ja Supabase-projekti muistetaan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Julkaise uudelleen samassa osoitteessa" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ymmärtäkää sovellustanne</h3>

<p class="mt-4">Think4Ever voi lukea tuomanne koodin ja rakentaa siitä sovelluksen <strong>elävän blueprintin</strong>: sen näkymät, liiketoimintaprosessit, datan, roolit ja säännöt. Avatkaa projekti ja painakaa <strong>Analyze my codebase</strong>. Katsokaa täydellinen läpikäynti oppaasta <a href="/fi/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Näin muutatte koodin eläväksi blueprintiksi</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tuotantokovennusraportin luominen</h2>

<p class="mt-4">Lovable-sovelluksenne on nyt verkossa Think4Everissä, ja voitte muokata sekä testata sitä yhdestä ikkunasta. Viimeinen askel ennen oikeiden käyttäjien kutsumista on selvittää, onko koodi tuotantovalmis. Juuri sitä varten Production Hardening -raportti on.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mitä Production Hardening tekee</h3>

<p class="mt-4">Se tarkastaa koodinne tuotantovalmiuden tarkistuslistaa vasten, joka kattaa yhdeksän pilaria: Tietoturva; Määritykset ja ympäristö; Luotettavuus ja virheenkäsittely; Data ja tietokanta; Havainnoitavuus; Suorituskyky ja skaalautuvuus; Koonti, julkaisu ja ylläpito; Testaus ja laatu; sekä Tietosuoja ja vaatimustenmukaisuus. Se toimii mistä tahansa lähteestä peräisin olevalla koodilla: ”vibe coding” -alustoilta kuten Lovable, koodausagenteilta tai perinteisiltä tiimeiltä. Saatte kolme asiaa takaisin:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Aloittakaa tarkastus</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Valitkaa Think4Everin aloitusnäkymässä <strong>Production Hardening</strong>.</li>
<li>Tuokaa sama koodi, jonka siirsitte aiemmin: liittäkää julkinen GitHub-osoite (voitte valita haaran) tai ladatkaa ZIP. Käyttäkää tietovarastoa, jonka Lovable loi vaiheessa 1. Jos se on yksityinen, ladatkaa se GitHubista ZIP-tiedostona (<strong>Code → Download ZIP</strong>) ja ladatkaa se alustalle. Yksityiset tietovarastot on tuotava ZIP-tiedostona.</li>
<li>Think4Ever tunnistaa teknologiapinon (esimerkiksi React-sovelluksen sekä Supabasen Polun B sovelluksessa) ja analysoi koodin kartoittaakseen sen liiketoimintaprosessit, roolit ja käyttöoikeudet sekä tieto-objektit. Tarkastus alkaa heti, kun tämä kartta on valmis.</li>
<li>Yksi tarkastaja-agentti pilaria kohden käy läpi tarkistuksensa, ja voitte seurata etenemistä pilari kerrallaan. Voitte sulkea ikkunan; tarkastus jatkaa ajoaan.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mitä tarkastajat katsovat</h3>

<p class="mt-4">Jokainen tarkastaja saa konseptiyhteenvedon, teknologiaprofiilin, työtilan tiedostopuun sekä keskeiset tiedostot kuten riippuvuusmanifestit, Dockerfile-tiedoston, CI-asetukset, README-tiedoston ja aloituspisteet. Se voi pyytää lisää tiedostoja, enintään kolmella kahdeksan tiedoston kierroksella. <code>.env</code>-tiedostojen arvot korvataan pelkillä muuttujien nimillä, yli 400 kt:n tiedostoja ei koskaan lueta eikä koko tietovarastoa koskaan lähetetä mallille.</p>

<p class="mt-4">Tarkastus kohdistuu vain Think4Ever-työtilassanne olevaan koodikopioon. Se ei koskaan yhdistä tietokoneeseenne tai alkuperäiseen tietovarastoon. Ajotiivistelmä ja jokainen päätös todisteineen sekä suosituksineen tallennetaan projektinne yhteyteen.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Avaimenne pysyvät tarkastuksen ulkopuolella.</strong> Palvelinfunktioillenne syöttämänne avaimet menivät suoraan Supabase-projektiinne eikä Think4Ever tallenna niitä, ja kaikki <code>.env</code>-tiedostojen arvot typistetään nimiksi ennen kuin mitään lähetetään mallille.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Lukekaa raportti</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Korjatkaa havainnot</h3>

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

<p class="mt-4">Tämä vaihtoehto kuluttaa alustan krediittejä. Agentti kirjoittaa suoraan Think4Ever-työtilassanne oleviin tiedostoihin ja ajaa projektin olemassa olevat testit tai linterin jälkikäteen, jos niitä on. Se ei avaa pull requestia tai tee committia puolestanne; tehkää commit ja push Version Control -ikkunasta (GitHub, GitLab tai Bitbucket). Painakaa sitten <strong>Update the app</strong> (tai pyytäkää agenttia viemään muutos verkkoon), jotta korjaukset saavuttavat julkisen osoitteenne. Polun B sovelluksessa suunnitelmaan sisältyvät tietokantamuutokset ajetaan päivityksen aikana, ja kaikki dataa poistavat muutokset näytetään teille ensin.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vaihtoehto 2: Oma koodausagenttinne (MCP)</h3>

<p class="mt-4">Kopioikaa korjauspyyntö Claude Codeen, Cursoriin tai Codexiin. Se sisältää havainnot, todisteet, suositellut korjaukset sekä thinkMCP-kutsut, joilla työkalunne voi hakea täydet tulokset ja arviointisäännöt. Työkalunne muokkaa koodin paikallista kopiota omalla tilauksellaan, joten Think4Ever-krediittejä ei kulu.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Tärkeää:</strong> tarkastus auditoi aina Think4Ever-työtilassanne olevan koodikopion. Jos korjaatte asioita paikallisesti, tuokaa koodi uudelleen tai kirjoittakaa se takaisin tiedosto-API:n kautta ennen kuin ajatte tarkastuksen uudelleen. Muuten seuraava ajo arvioi vanhan koodin.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Todentakaa ja pitäkää sovellus kovennettuna</h3>

<p class="mt-4">Erillistä todentamisvaihetta ei ole: seuraava tarkastus on todentaminen. Painakaa <strong>Run again</strong> jokaisen korjauskierroksen jälkeen ja ennen jokaista julkaisua. Tämä paljastaa regressiot, kuten koodiin takaisin lipsahtaneen salaisuuden tai poistetun valtuutustarkistuksen. Aiemmat ajot jäävät tarkastushistoriaan jotta voitte vertailla pistemääriä ajan yli, ja <strong>PDF</strong> vie minkä tahansa raportin jaettavaksi tiimillenne tai asiakkaalle.</p>

<p class="mt-4">Production Hardening lukee koodin muttei käännä, aja tai testaa sovellusta. Kaksi asiaa täydentää sitä:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Testaaja-agentti (katso Testatkaa sovellus) koekäyttää julkaistua sovellusta korjausten julkaisemisen jälkeen.</li>
<li>Penetraatiotesti ennen merkittävää julkaisua, sillä penetraatiotesti hyökkää käynnissä olevaa sovellusta vastaan, mitä staattinen tarkastus ei voi tehdä.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mitä odottaa kullakin polulla</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Polku</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Mihin raportti yleensä keskittyy</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Polku A</strong>: ei tietokantaa</td>
<td class="py-3 px-4 text-gray-800">Tietokantaa tai palvelinta vaativat tarkistukset, kuten Row Level Security, merkitään tilaan Not applicable ja jätetään pistemäärän ulkopuolelle. Fokus on kokoonpanossa, koonnissa ja julkaisussa, suorituskyvyssä sekä käyttöliittymän tietoturvassa.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Polku B</strong>: Supabase, funktiot, tekoäly</td>
<td class="py-3 px-4 text-gray-800">Koko tarkistuslista on käytössä. Sovelluksenne puhuu Supabaselle selaimesta, joten asiakkaalle altistuvaa tietokantaa koskevat tarkistukset, kuten Row Level Security, ovat mukana. Lukekaa Tietoturva- sekä Data ja tietokanta -havainnot ensin ja tarkastelkaa tarkasti, miten kirjautuminen suojaa jokaista taulua ja palvelinfunktiota.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Vinkki:</strong> kirjautumiseen liittyvien havaintojen korjaamisen jälkeen varmistakaa, että olette tehneet myös manuaalisen vaiheen kohdasta <strong>Left for you to do</strong>: kahden osoitteen asettamisen Supabasen kohdassa <strong>Authentication → URL Configuration</strong>. Tarkastus lukee koodinne, ei Supabase-asetuksianne.</p>
</blockquote>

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
<span>Kumpi polku on minun?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Teidän ei tarvitse päättää etukäteen. Tuonnin jälkeen Publish App -ikkuna kertoo, mitä se löysi. Jos se mainitsee Supabasen tai listaa palvelinfunktioita, seuratkaa Polkua B; muuten Polkua A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Siirtyykö myös Lovable-sovellukseni data?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ei. Taulut, säännöt ja kirjautuminen luodaan uudelleen omaan Supabase-projektiinne, mutta Lovablen tietokannassa olevat rivit ja käyttäjätilit jäävät sinne. Uusi tietokanta alkaa tyhjänä, ja ihmiset rekisteröityvät uudelleen siirretyssä sovelluksessa.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Miksi tarvitsen Anthropic-avaimen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Vain jos sovelluksenne funktiot käyttävät Lovablen tekoälyä. Kyseinen tekoäly vastaa vain Lovablen sisällä. Omalla Anthropic-avaimellanne samoihin pyyntöihin vastaa Claude, eikä funktioitanne kirjoiteta uudelleen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Säilyttääkö Think4Ever avaimiani?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ei. Funktioillenne syöttämänne avain menee suoraan Supabase-projektiinne. Think4Ever ei säilytä sitä.</p>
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
<p>Sisällyttäkää muutos ja julkaisupyyntö samaan viestiin, niin agentti tekee molemmat. Julkaiskaa ennen kuin pyydätte testiä: testaaja-agentti työskentelee aina verkossa olevan sovelluksen parissa.</p>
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
<p>Kyllä. Valitkaa <strong>Connect a repository</strong> tai ladatkaa tietovarasto ZIP-tiedostona ja valitkaa <strong>Upload a ZIP</strong>.</p>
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
<p>Valitsemanne nimen osoitteessa thinkapp.ai HTTPS-yhteydellä, esimerkiksi <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Voitte yhdistää myös oman verkkotunnuksen kohdasta <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Onko Think4Ever sidoksissa Lovableen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ei. Kirjoitimme tämän oppaan auttaaksemme Lovable-rakentajia tuomaan sovelluksensa Think4Everiin ja jatkamaan niiden kehittämistä täällä.</p>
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
<p>Alustamaksua ei ole. Think Free on $0 ja sisältää 500 krediittiä, yhden projektin ja tuotte oman tekoälyavaimenne. Jos siirrätte useamman kuin yhden sovelluksen, Think New -krediittipaketit alkavat $25:stä 500 krediitillä rajattomilla projekteilla, ja maksatte vain siitä mitä käytätte.</p>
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

<p class="mt-8 text-gray-600"><strong>Valmiina siirtämään sovelluksenne?</strong> Aloittakaa ilmaiseksi osoitteessa <a href="/fi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, valitkaa <strong>Analyze existing code</strong> ja tuokaa Lovable-projektinne.</p>
</section>
