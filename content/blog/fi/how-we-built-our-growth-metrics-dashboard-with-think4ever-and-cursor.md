---
title: "Miten rakensimme kasvumittaristomme Think4Everillä"
description: "Suunnitelkaa järjestelmä Think4Everissä, antakaa työohje Cursorille ja tarkistakaa tulos suunnitelmaa vasten. Rakensimme kasvumittaristomme kahdessa päivässä."
date: "17. marraskuuta 2026"
readTime: "8 min lukuaika"
category: "Tuote"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Jokainen think4everin sisäinen työkalu alkaa suunnitelmana think4everissä ja päätyy tekoälykoodausagentin kirjoittamaksi koodiksi. Suunnittelemme järjestelmän think4everissä ja annamme sitten toteutusohjeen kulloiseenkin työhön parhaiten sopivalle agentille: Codexille, Claudelle tai – kuten tässä artikkelissa – Cursorille.</p>
<p class="mt-4">Tässä on yksi todellinen esimerkki: koontinäyttö, josta johtoryhmämme seuraa think4everin kasvua. Se noudattaa samaa mallia kuin <a href="/fi/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Suunnittele Thinkissä, koodaa Codexissa</a> -oppaamme, mutta koodin kirjoitti Cursor.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Valmis koontinäyttö: jokainen tietolähde samassa paikassa." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Valmis koontinäyttö: jokainen tietolähde samassa paikassa.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ongelma: lukumme sijaitsivat kahdeksassa eri paikassa</h2>
<p>Kasvudatamme oli jakautunut kahdeksaan eri työkaluun, joista jokainen mittasi suppilon eri osaa päällekkäisin luvuin ilman helppoa tapaa poistaa kaksoiskappaleita. Johto halusi yhden näkymän siihen, miten hankinta ja konversio sujuvat ja missä suurin kitka piilee – aina mainoksen näkemisestä projektin luomiseen asti.</p>
<p class="mt-4">Niinpä päätimme rakentaa yhden koontinäytön, joka:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Seuraa kuukausittaisia uusia tilejä ja koko suppiloa mainosnäytöstä projektin luomiseen</li>
<li>Näyttää mainoskulut alustakohtaisesti ja laskeutumissivujen käynnit kanavittain</li>
<li>Noutaa datan palveluista HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn ja Google Ads</li>
<li>Sallii sisäänkirjautumisen vain omalle tiimillemme yrityksen kertakirjautumisella</li>
</ul>
<p class="mt-4">Sisällä jokaisella henkilöllä on yksi kolmesta roolista:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Rooli</th><th class="py-3 px-4 font-bold border-b border-gray-200">Kuka</th><th class="py-3 px-4 font-bold border-b border-gray-200">Mitä voi tehdä</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">Koontinäyttöä rakentava tiimi</td><td class="py-3 px-4">Kaiken: tietolähteiden yhdistäminen ja synkronointi, datan muokkaus sekä mittareiden valmistelu johdolle</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">Johto ja kaikki lukuja tarvitsevat</td><td class="py-3 px-4">Kaikkien mittareiden tarkastelu</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">Markkinointitiimi</td><td class="py-3 px-4">Kaiken minkä lukijakin sekä mainosten lataustyökalun: lataa mainoksen kerran ja julkaisee sen Metassa, LinkedInissä ja Google Adsissa</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vaihe 1: Suunnittele think4everissä</h2>
<p>Emme aloittaneet koodieditorista. Aloitimme think4everissä toiminnolla Design from intent.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Kuvailkaa tavoite.</strong> Kirjoitimme ylös haluamamme mittarit, miten ne jaetaan osioihin, ketkä koontinäyttöä käyttävät ja miltä ”valmis” näyttää.</li>
<li><strong>Ratkaiskaa isot päätökset ensin.</strong> think4ever nosti avoimet kysymykset esiin etukäteen: kuinka usein data päivittyy, mitä tietokantaa käytetään, miten aktiivinen käyttäjä määritellään ja miten jokainen tietolähde yhdistetään.</li>
<li><strong>Vastatkaa vaatimuskysymyksiin.</strong> Kolmen kierroksen aikana lukitsimme mittarimäärittelyt, aikavälit ja käyttöoikeussäännöt. Annoimme tekoälyn päättää vain silloin, kun valinnalla ei ollut väliä.</li>
<li><strong>Hyväksykää blueprint.</strong> Tarkastimme tavoitteet, roolit, säännöt, työnkulut ja tekniset päätökset ja klikkasimme Approve &amp; Build.</li>
<li><strong>Tarkastakaa näkymät.</strong> think4ever loi kaikki yhdeksän näkymää kirjautumisesta aikajanamuistiinpanoihin. Tarkastimme ne Preview Designs -näkymässä ja korjasimme puutteet ennen yhtäkään koodiriviä.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Vaatimukset: tavoitteet, roolit ja ominaisuudet sovittuina ennen koodia." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Vaatimukset: tavoitteet, roolit ja ominaisuudet sovittuina ennen koodia.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Blueprint think4everissä: jokainen koontinäytön näkymä ja lohko." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Blueprint think4everissä: jokainen koontinäytön näkymä ja lohko.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="Yhdeksän luotua näkymää valmiina tarkastukseen." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Yhdeksän luotua näkymää valmiina tarkastukseen.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Data Sources -näkymä sellaisena kuin se suunniteltiin think4everissä." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Data Sources -näkymä sellaisena kuin se suunniteltiin think4everissä.</figcaption>
</figure>
<p class="mt-4">Tuloksena oli yksi totuuden lähde: jokainen mittari oli määritelty ja jokaisesta näkymästä oli sovittu. Juuri se teki seuraavasta vaiheesta nopean.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vaihe 2: Antakaa suunnitelma Cursorille</h2>
<p>Kun suunnitelma oli hyväksytty, annoimme Cursorin kirjoittaa koodin. Cursor lukee suunnitelman suoraan think4everistä MCP:n kautta, joten mikään ei katoa kopioi–liitä-määrityksissä. <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP -dokumentaatiomme</a> selittää, miten Claude, Codex ja Cursor yhdistetään.</p>
<p class="mt-4"><strong>Yhdistäkää Cursor kerran.</strong> Avatkaa projektissa MCP &amp; Tools ja luokaa käyttötunniste. Lisätkää think4ever-palvelin Cursorin MCP-asetuksiin, käynnistäkää Cursor uudelleen ja varmistakaa, että think4ever-työkalut latautuvat. Vaiheet ovat samat kuin <a href="/fi/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Suunnittele Thinkissä, koodaa Codexissa</a> -oppaassa.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="think4ever antaa Cursorin asennuskatkelman. Tunniste näytetään vain kerran." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever antaa Cursorin asennuskatkelman. Tunniste näytetään vain kerran.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="think4ever yhdistettynä Cursorissa." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever yhdistettynä Cursorissa.</figcaption>
</figure>
<p class="mt-4"><strong>Kopioikaa toteutusohje.</strong> Klikatkaa UI Designs -osiossa Build UI ja kopioikaa ohje. Se neuvoo agenttia lataamaan konseptin, tekniset vaatimukset ja näkymäsuunnitelmat ennen koodin kirjoittamista.</p>
<p class="mt-4"><strong>Aloittakaa tyhjästä kansiosta.</strong> Avasimme uuden kansion Cursorissa, liitimme ohjeen ja annoimme Cursorin noutaa suunnitelman.</p>
<p class="mt-4">Sieltä käsin Cursor rakensi Node.js- ja Express-sovelluksen MySQL-tietokannalla ja pelkällä JavaScript-käyttöliittymällä. Se kytki tietolähteet ja rakensi jokaisen näkymän hyväksyttyjä suunnitelmia vasten. Rakentaminen tapahtuu Cursorissa, joten se ei kuluta think4ever-krediittejä.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor rakentamassa koontinäyttöä think4ever-suunnitelmasta." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor rakentamassa koontinäyttöä think4ever-suunnitelmasta.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Koodin tuominen takaisin</h3>
<p>Pitääksemme suunnitelman ja koodin samassa tahdissa yhdistimme projektin GitHubiin think4everin versionhallinnan kautta. Yksi push Cursorista ja yksi pull think4everissä, ja think4ever luki koodin sekä kartoitti, mitä Cursor oli rakentanut.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Koontinäytön koodi GitHubissa." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Koontinäytön koodi GitHubissa.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="think4ever lukee koodin takaisin ja kartoittaa sen suunnitelmaan." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever lukee koodin takaisin ja kartoittaa sen suunnitelmaan.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Miten osat sopivat yhteen: jokainen lähde päätyy yhteen tietokantaan ennen kuin koontinäyttö lukee sen." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Miten osat sopivat yhteen: jokainen lähde päätyy yhteen tietokantaan ennen kuin koontinäyttö lukee sen.</figcaption>
</figure>
<p class="mt-4">think4ever tarkisti koodin myös omia rakennussääntöjämme vasten. Se huomautti, että kaikki API-reitit sijaitsevat yhdessä palvelintiedostossa erillisten kansioiden sijaan. Se riittää sisäiselle työkalulle toistaiseksi, ja tuotantokovennustarkastuksemme kertoo myöhemmin, kannattaako sitä jakaa ennen kasvua.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vaihe 3: Tarkistakaa suunnitelmaa vasten</h2>
<p>Koska suunnitelma asuu think4everissä, kysymykseen ”onko se valmis?” on selkeä vastaus. Pyysimme Cursoria tarkistamaan työnsä blueprintiä vasten:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Jokaisella suunnitelmien näkymällä on sivu</li>
<li>Koodin mittarimäärittelyt vastaavat sovittuja määritelmiä</li>
<li>Roolit on pakotettu: lukijat eivät voi muokata dataa tai synkronoida lähteitä</li>
<li>Jokaisella kaaviolla on tyhjä-, lataus- ja virhetila</li>
<li>Testit ja käännös menevät läpi puhtaasta kloonista</li>
</ul>
<p class="mt-4">Kun koodi luisui sivuun, emme väitelleet agentin kanssa. Käskimme sitä lataamaan asiaankuuluvat näkymät ja säännöt uudelleen think4everistä ja korjaamaan aukon. Kun halusimme muutoksen, teimme sen ensin suunnitelmassa ja annoimme sitten Cursorin rakentaa uudelleen päivitetystä ohjeesta.</p>
<p class="mt-4">Ensimmäisestä kehotteesta tiimin päivittäisessä käytössä olevaan koontinäyttöön kului kaksi päivää, mukaan lukien tiimin jäsenten rinnakkain tekemät muutokset.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Yksi suunnitelma, monta koodausagenttia</h2>
<p>Koontinäyttö ei ole yksittäistapaus. Jokainen rakentamamme sisäinen työkalu noudattaa samaa silmukkaa: suunnittele think4everissä, rakenna työhön parhaiten sopivalla tekoälykoodausagentilla ja tarkista tulos suunnitelmaa vasten.</p>
<p class="mt-4">Näin voimme valita agentin projektikohtaisesti muuttamatta työtapaamme: Cursor kun haluamme pysyä editorissa, Codex pitkiin autonomisiin ajoihin ja Claude työkalun tarkastamiseen sekä logiikka-aukkojen etsimiseen. Jos haluatte käyttää rakentajana Claude Codea, katsokaa <a href="/fi/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Suunnittele Thinkissä, koodaa Claudessa</a> -oppaamme. Suunnitelma, säännöt ja tarkistuslista pysyvät samoina.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Yksi suunnitelma think4everissä ruokkii jokaista koodausagenttia." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Yksi suunnitelma think4everissä ruokkii jokaista koodausagenttia.</figcaption>
</figure>
<p class="mt-4">Muita tällä tavalla rakentamiamme työkaluja ovat varhaisten rakentajien ohjelmamme työkalu sekä Research Hub, joka seuraa, mitä olemme tehneet ja mikä puuttuu yhä.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Mitä opimme</h2>
<p><strong>Määritelkää mittarit ennen koodia.</strong> Useimmat koontinäyttöbugit ovat määrittelybugeja. Aktiivisen käyttäjän määritelmän sopiminen vaatimusvaiheessa säästi meiltä korjaustyötä.</p>
<p class="mt-4"><strong>Muuttakaa suunnitelmaa, älkää kehotetta.</strong> Kun jokin kaipaa muutosta, päivittäkää se think4everissä ja rakentakaa uudelleen. Suunnitelma pysyy totuuden lähteenä.</p>
<p class="mt-4"><strong>Pitäkää toteutusohje tuoreena.</strong> Kopioikaa se uudelleen aina suunnitelmaa muutettaessa tai projektia vaihdettaessa, muuten agentti työskentelee vanhasta versiosta.</p>
<p class="mt-4"><strong>Kohdelkaa tunnisteita kuin salasanoja.</strong> Pitäkää ne poissa koodista ja kuvakaappauksista ja kumotkaa kaikki vuotaneet tunnisteet.</p>
<p class="mt-4"><strong>Käyttäkää jokaista työkalua siihen, missä se on parhaimmillaan.</strong> Tekoälyagentteja on enemmän kuin koskaan. Varsinainen työ on tietää, mikä niistä sopii kuhunkin tehtävään, ja yhdistää ne. think4ever tekee tästä yhteydestä helpon ja estää kontekstia katoamasta.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kokeilkaa itse</h2>
<p>Valitkaa yksi sisäinen työkalu, jota olette lykänneet. Suunnitelkaa se think4everissä, yhdistäkää suosikkikoodausagenttinne ja antakaa sen rakentaa ohjeen pohjalta. Voitte <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">aloittaa ilmaiseksi</a> 500 krediitillä.</p>
<p class="mt-4">Haluatteko vaiheittaiset ohjeet? Katsokaa oppaamme <a href="/fi/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Suunnittele Thinkissä, koodaa Codexissa</a>. Samat vaiheet toimivat Cursorille.</p>
</section>
</div>
