---
title: 'NSA: välitön siirtymä kvanttiturvalliseen salaukseen'
seoTitle: 'Kvanttiturvallinen siirtymä Think4Everissä (NSA PQC)'
date: '2026-12-07'
description: 'Löytäkää koodin salaus jonka kvanttitietokone murtaa, nähkää mitä täytyy muuttaa ja milloin, ja saakaa muutettu koodi alkuperäisen rinnalle.'
author: 'Sunil'
category: 'Tietoturva'
readTime: '8 min lukuaika'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Lähde: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">NSA:n lehdistötiedote: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — NSA suosittelee kansallisen turvallisuuden järjestelmien (NSS) omistajille, operaattoreille ja toimittajille välitöntä siirtymisen nopeuttamista kvanttiturvalliseen salaukseen (PQC). Modernisoinnin viivyttäminen altistaa arkaluonteisia tietoja, kasvattaa kustannuksia ja häiritsee kriittisiä järjestelmiä.</p>
<p class="mt-4">Frontier SI -yritykset ovat olleet yhteydessä Yhdysvaltain hallitukseen paljastaakseen vastuullisesti tuoreita löydöksiä, jotka vaikuttavat eräiden nykyisin käytössä olevien salausjärjestelmien turvallisuuteen. Tämä uhka yhdessä kvanttilaskentaan liittyvien huolten kanssa muodostaa merkittävän uhan arkaluonteisia tietoja suojaaville salausjärjestelmille. NSS, kriittinen infrastruktuuri ja lähes kaikki muut modernin teknologian osa-alueet riippuvat salauksesta suojatussa viestinnässä ja luotetuissa järjestelmissä. Hyökkääjät keräävät jo salattua tietoa purkaakseen sen heti, kun kyvykkyys on saatavilla.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">Yllä oleva teksti on lainattu NSA:n lehdistötiedotteesta. Think4Ever ei ole sidoksissa NSA:han eikä NSA ole hyväksynyt sitä.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Kvanttiturvallinen tietoturvamigraatio Think4Everissä</h2>

<p class="mt-4">Löytäkää koodistanne salaus, jonka kvanttitietokone murtaa, nähkää mitä täytyy muuttaa ja mihin mennessä, ja saakaa muutettu koodi alkuperäisen rinnalle jokaisen muutoksen perusteluineen.</p>

<p class="mt-4">Suuri kvanttitietokone voi murtaa RSA:n, Diffie–Hellmanin ja jokaisen elliptisen käyrän algoritmin avaimen koosta riippumatta. Tänään tallennettu liikenne ja tiedostot voidaan purkaa myöhemmin, ja allekirjoitukset voidaan väärentää myöhemmin. Niitä korvaavat standardit on julkaistu (ML-KEM avaintenvaihtoon, ML-DSA ja SLH-DSA allekirjoituksiin), ja NIST on asettanut päivämäärät: klassiset algoritmit poistuvat käytöstä vuoden 2030 jälkeen eivätkä ole sallittuja vuoden 2035 jälkeen.</p>

<p class="mt-4">Migraatio lukee koodikannan ja sen asetukset ja vastaa neljään kysymykseen:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Missä salausta käytetään tiedosto- ja rivitarkkuudella?</li>
<li>Mikä siitä murtuu kvanttitietokoneella, ja mikä on heikkoa jo tänään?</li>
<li>Mikä korvaa kunkin käytön käytössä olevassa kielessä ja kirjastossa?</li>
<li>Miltä koodi näyttää muutoksen jälkeen?</li>
</ul>

<p class="mt-4">Se toimii kolmessa vaiheessa. Skannaus listaa jokaisen viittauksen; sama koodi tuottaa aina saman listan. Tarkastaja-agentit lukevat sitten koodin havaintojen ympärillä ja kirjoittavat ylös sen, mitä lista ei pysty näyttämään: mitä kukin avain suojaa, kuka on toisella puolella ja mikä ei enää sovi yhteen. Lopuksi pyynnöstänne muuntaja-agentit muuttavat koodin. <strong>Työtilaanne ei kosketa ennen kuin annatte luvan.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 1: Kytkekää se päälle</h2>

<p class="mt-4">Migraatio on valinnainen kyvykkyys ja pois päältä, kunnes kytkette sen päälle. Avatkaa projektilista, siirtykää kohtaan <strong>API Keys &amp; Usage</strong> ja etsikää kortti <strong>Additional capabilities</strong>. Kytkekää <strong>Post-Quantum Security Migration</strong> päälle. Asetus tallentuu heti ja kuuluu tilillenne.</p>

<p class="mt-4">Tästä hetkestä lähtien migraatio näkyy kahdessa paikassa: polkuna uutta projektia luotaessa sekä jokaisen projektin sisällä kohdassa <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Additional capabilities -kortti, jossa Post-Quantum Security Migration on kytketty päälle" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 2: Aloittakaa uudella projektilla</h2>

<p class="mt-4">Luokaa projekti. Aloitusnäyttö kysyy, mitä haluatte tehdä; valitkaa <strong>Migration assessment</strong>. Kortti nimeää päälle kytketyt migraatiot.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Uuden projektin aloitusnäyttö Migration assessment -polulla" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Valitkaa seuraavaksi, mistä koodi tulee: GitHub-tietovarastosta, ZIP-tiedostosta tai omasta versionhallinnastanne. GitHubin kohdalla liittäkää osoite ja haara ja painakaa painiketta.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Koodilähteen valinta GitHub-osoitteella ja haaralla" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Muuta ei tarvita teiltä. Koodi tuodaan, projekti lukee sen ja rakentaa blueprintinsä, minkä jälkeen migraatioarviointi käynnistyy itsestään oletusvalinnoilla. Ikkuna avautuu skannauksen valmistuttua ja täyttyy tarkastajien työskennellessä.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Tuonnin jälkeen itsestään käynnistynyt migraatioarviointi" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 3: Tai aloittakaa jo olemassa olevassa projektissa</h2>

<p class="mt-4">Projektissa, jossa on jo koodia, avatkaa <strong>MCP &amp; Tools</strong> ja valitkaa <strong>Migration Assessment</strong> ryhmästä <strong>Quality</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment Quality-ryhmässä kohdassa MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ennen ensimmäistä ajoa ikkuna kysyy kahta asiaa. <strong>Policy</strong> on sääntöstö, jota vasten koodi tarkistetaan. Viranomaiset eivät ole keskenään samaa mieltä, joten valitsette yhden:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (oletus): ML-KEM-768 ja ML-DSA-65, hybridiavaintenvaihto, AES-128 ja SHA-256 pysyvät hyväksyttyinä.</li>
<li><strong>CNSA 2.0</strong>, Yhdysvaltain kansallisen turvallisuuden järjestelmille: vain ML-KEM-1024 ja ML-DSA-87, AES-256, SHA-384.</li>
<li><strong>European profile</strong>: kvanttiturvallista algoritmia käytetään aina yhdessä klassisen algoritmin kanssa.</li>
</ul>

<p class="mt-4">Toinen on <strong>kuinka kauan datan on pysyttävä salaisena</strong>, mitä ei voida lukea koodista. Jos data on arkaluonteista vielä kymmenen vuoden kuluttua, tänään tallennettu liikenne on suurin riski ja avaintenvaihto tulee ensin. Jos ette tiedä, jättäkää oletus.</p>

<p class="mt-4">Painakaa <strong>Start the assessment</strong>. Se kestää muutaman minuutin eikä muuta mitään koodissanne.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Ikkuna ennen ensimmäistä ajoa kahdella valinnalla ja käynnistyspainikkeella" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 4: Lukekaa tulos</h2>

<p class="mt-4">Vasemmalla puolella on arvio. Numero on valmius välillä 0–100 ja kirjain on arvosana; niiden vieressä ovat arvioitu työmäärä ja valinnat, joilla ajo tehtiin. Värilliset ruudut lajittelevat kaiken löydetyn sen mukaan, miten muutos etenee kevyestä raskaaseen:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> standardoidut kvanttiturvalliset tai hybridialgoritmit sekä ajonaikaiset ympäristöt, joissa ne jo ovat.</li>
<li><strong>Not affected:</strong> symmetriset salaimet ja tiivisteet. Ne listataan, jotta inventaario on täydellinen, eivätkä ne vaikuta valmiuspisteisiin.</li>
<li><strong>Tests &amp; docs:</strong> testit, esimerkit ja dokumentaatio. Pidetään erillään tuotekoodista.</li>
<li><strong>Waits:</strong> julkiset verkkovarmenteet, protokollat joilla ei ole valmista standardia, laitteisto ja kolmannen osapuolen koodi. Löydetään ja listataan, ei muuteta.</li>
<li><strong>Settings:</strong> kiinteä käyrälista, TLS-versiorajoitus. Yksi rivi muuttuu tai poistuu.</li>
<li><strong>Upgrade:</strong> ajonaikaisen ympäristön tai kirjaston uudempi julkaisu tukee jo kvanttiturvallista salausta.</li>
<li><strong>Replace:</strong> allekirjoitukset ja avaintenvaihto standardivastineella.</li>
<li><strong>Weak today:</strong> vanhat protokollaversiot, murretut tiivisteet, lyhyet avaimet, koodin mukana säilytetyt avaimet. Nämä tulevat ensin riippumatta siitä, mitä kvanttitietokoneiden kanssa tapahtuu.</li>
<li><strong>Redesign:</strong> julkisen avaimen salaus ja avainten paketointi. Suoraan korvaavaa vaihtoehtoa ei ole; suunnittelu muuttuu.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Valmis arviointi: tuomio vasemmalla ja moduulit oikealla" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 5: Kolme näkymää samoihin havaintoihin</h2>

<p class="mt-4"><strong>Quantum status</strong> näyttää, kuinka suuren osan löydetystä kvanttitietokone murtaa, kuinka paljon on heikkoa jo tänään ja kuinka paljon on jo turvassa.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Quantum status -kortti" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> lajittelee samat havainnot käyttötarkoituksen mukaan: yhteydet, tallennettu data, allekirjoitukset, tunnisteet, avaimet ja varmenteet sekä kirjastot.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="What it protects -kortti" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> sijoittaa ne valitun käytännön aikatauluun. Avaintenvaihto ja salaus tulevat ensin, koska tänään tallennettu voidaan purkaa myöhemmin; allekirjoitukset seuraavat perässä; ne joilla ei ole vielä standardia ovat lopussa. Klikatkaa mitä tahansa riviä näissä korteissa, niin oikean puolen lista näyttää vain vastaavat havainnot.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: havainnot valitun käytännön päivämääriä vasten" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 6: Kirjastot, suunnitelma ja koot</h2>

<p class="mt-4"><strong>Libraries and tools</strong> nimeää jokaisen löydetyn salauskirjaston, ajonaikaisen ympäristön ja palvelimen sekä kertoo, mikä tuo siihen kvanttiturvallisen tuen – usein versionumeron.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Kirjastot ja työkalut sekä mihin kukin muuttuu" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> asettaa työt järjestykseen: poista mikä on heikkoa tänään, päivitä ja vapauta asetukset, korvaa avaintenvaihto ja allekirjoitukset, suunnittele uudelleen julkisen avaimen salaus ja tuo testit sekä dokumentaatio mukana. Viimeinen vaihe – varmenteet, laitteisto ja toimittajat – päätetään koodin ulkopuolella.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="What it protects- ja What comes when -kortit" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kvanttiturvalliset avaimet ja allekirjoitukset ovat huomattavasti suurempia kuin ne, jotka ne korvaavat. Taulukko <strong>How much larger keys and signatures become</strong> antaa numerot, jotta tietokantasarakkeet, tunnisteet ja puskurit voidaan tarkistaa niitä vasten.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="What comes when -kortti käytäntöpäivämäärillä" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 7: Moduulit ja havainnot</h2>

<p class="mt-4">Oikealla puolella luetellaan koodikannan moduulit vaikein ensin. Avatkaa yksi lukeaksenne tarkastajan huomiot: mitä moduuli tekee salauksella, koodista löydetyt riskit tiedostoineen ja riveineen sekä työjärjestys.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="Avattu moduuli: riskit tiedosto- ja rivitasolla sekä tehtävät toimenpiteet" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Välilehti <strong>What was found</strong> on täydellinen inventaario. Jokainen rivi näyttää mikä se on, mikä siitä tulee, kuinka usein se esiintyy ja missä. Hakekaa nimellä, suodattakaa ryhmän tai moduulin mukaan tai siirtykää tänne jostakin kolmesta näkymästä.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found suodatettuna yhdelle aikatauluriville" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 8: Muuttakaa koodi</h2>

<p class="mt-4">Arvion alla on painike <strong>Convert the code</strong>. Muunnos ratkaisee ensin sen, mistä useampi kuin yksi tiedosto riippuu, esimerkiksi uuden avainmuodon ja sen määrittävän tiedoston. Sitten yksi agentti tiedostoa kohden tekee muutokset, ja viimeinen kierros tarkistaa, että muutetut tiedostot sopivat yhä yhteen.</p>

<p class="mt-4">Välilehti <strong>Converted code</strong> näyttää tuloksen. Ylhäällä ovat koko projektia koskevat päätökset. Vasemmalla ovat tiedostot; oikealla alkuperäinen ja muutettu versio rinnakkain.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: koko projektia koskevat päätökset, tiedostot ja vertailu" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Alkuperäinen ja muunnettu koodi rinnakkain" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vertailun yläpuolella jokainen muutos on lueteltu perusteluineen, ja tarkastushuomiot kertovat, mitä jätettiin ihmiselle ja miksi.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Jokainen muutos perusteluineen sekä tarkastushuomiot" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Työtilanne ei ole vielä muuttunut. Ladatkaa kumpi tahansa versio ZIP-pakettina tai painakaa <strong>Use the converted code</strong> siirtääksenne muutetut tiedostot työtilaan. <strong>Put the original back</strong> kumoaa tämän.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 9: Ottakaa se mukaanne</h2>

<p class="mt-4">Otsikon <strong>PDF</strong>-painike antaa koko arvioinnin raporttina. Suunnitelman alla <strong>Take the inventory with you</strong> tarjoaa kaksi tiedostoa: CycloneDX-muotoisen salauksen materiaaliluettelon tiedosto- ja rivitiedoin jokaisesta kohteesta sekä saman inventaarion laskentataulukkona.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Libraries and tools -taulukko, tunniste- ja ajonaikaiset rivit" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tarkistaaksenne koodin toista käytäntöä vasten valitkaa se kohdasta <strong>Assess again with other choices</strong> ja painakaa <strong>Run again</strong>. Aiemmat arvioinnit säilyvät alareunan listalla.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Libraries and tools -taulukko, ensimmäiset rivit" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mitä se kattaa ja mitä jää teille</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Se lukee projektissa olevaa lähdekoodia ja asetuksia. Se ei näe suljettujen kolmannen osapuolen tuotteiden, laitteistomoduulien tai reaaliaikaisen verkkoliikenteen sisälle.</li>
<li>Julkiset verkkovarmenteet pysyvät toistaiseksi klassisina: mikään julkinen varmenneviranomainen ei myönnä kvanttiturvallisia varmenteita verkkopalvelimille. Oman varmenneviranomaisenne varmenteet voivat siirtyä.</li>
<li>SAML, WebAuthn, DNSSEC ja Kerberos eivät ole vielä saaneet valmista kvanttiturvallista standardia. Ne löydetään ja listataan, ei muuteta.</li>
<li>Jos kielellä tai kirjastolla ei ole julkaistua kvanttiturvallista tukea, tuloksena on huomautus, ei muutos.</li>
<li>Kun tiedonvaihdon toinen osapuoli ei ole projektissa (kumppani, toinen tiimi, laite), koodi jää ennalleen ja huomautus kertoo kenen täytyy siirtyä ensin.</li>
<li>Tarkastakaa muutettu koodi samalla tavalla kuin mikä tahansa muutos ennen tuotantoon vientiä, alkaen tarkastushuomioista.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mitä tarkistetaan</h2>

<p class="mt-4">Kuusikymmentäneljä tarkistusta kymmenessä ryhmässä:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Julkisen avaimen algoritmit koodissa:</strong> RSA, Diffie–Hellman, elliptiset käyrät; käyrä ja avaimen koko; mihin kutakin käyttöä tarvitaan.</li>
<li><strong>Symmetriset salaimet, tiivisteet, satunnaisuus:</strong> heikot salaimet ja tiivisteet, toimintatilat, avainten satunnaislähde.</li>
<li><strong>Jo olemassa oleva kvanttiturvallinen koodi:</strong> esivaiheen Kyber ja Dilithium, parametrijoukot, miten hybridit on rakennettu.</li>
<li><strong>Protokollat ja tunnisteet:</strong> TLS-versiot ja -ryhmät, SSH, VPN, JWT, SAML, sähköpostin ja tiedostojen salaus.</li>
<li><strong>Asetukset, infrastruktuuri, riippuvuudet:</strong> verkkopalvelimet, tietokannat, sähköpostipalvelimet, pilviavaimet, säilöt, kirjastoversiot.</li>
<li><strong>Avaimet ja varmenteet tietovarastossa:</strong> avaintiedostot, avainkomennot, koodiin kirjoitetut avaimet, avainten paketointi.</li>
<li><strong>Altistus ja tärkeysjärjestys:</strong> tallennetaan nyt – puretaan myöhemmin, väärennetään myöhemmin, valitun käytännön päivämäärät.</li>
<li><strong>Mitä muutos rikkoo:</strong> kenttien ja puskureiden koot, tunnisteet evästeissä, tallennettu data, muut osapuolet, laitteisto.</li>
<li><strong>Kyky muuttaa uudelleen:</strong> algoritmien nimet yhdessä paikassa, datan mukana tallennettu algoritmitunniste.</li>
<li><strong>Matkalla kohdatut vanhat heikkoudet:</strong> lyhyet avaimet, vanha TLS, SHA-1, allekirjoittamattomat tunnisteet.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Valmiina tarkistamaan koodinne?</strong> Aloittakaa ilmaiseksi osoitteessa <a href="/fi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, kytkekää päälle <strong>Post-Quantum Security Migration</strong> ja ajakaa ensimmäinen arviointinne.</p>
</section>
