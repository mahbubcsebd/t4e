---
title: "Koodikannan visualisointi todellisille projekteille"
description: "Rakennekartat, riippuvuuskaaviot, ajonaikaiset jäljet ja arkkitehtuurinäkymät auttavat tiimejä ymmärtämään ja muuttamaan todellisia koodikantoja turvallisesti."
date: "26. elokuuta 2026"
readTime: "12 min lukuaika"
category: "Suunnittelu ja arkkitehtuuri"
author: "Sunil Kishen"
image: "/images/blog/white-paper-think-design-thumbnail.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">Koodikannan visualisointi todellisissa projekteissa: kartat, graafit ja arkkitehtuurinäkymät</h2>
<p class="text-lg mb-6">Miten valita oikea näkymä ohjelmistojärjestelmän ymmärtämiseen, muuttamiseen ja selittämiseen.</p>

<div class="bg-[#f0f4ff] border border-[#d2e0ff] rounded-lg p-5 md:p-6 my-8">
  <div class="text-[#1b30a7] text-xs font-bold uppercase tracking-wider mb-2">SUORA VASTAUS</div>
  <p class="text-gray-900 font-medium text-[15px] md:text-base leading-relaxed m-0">Koodin visualisointi muuttaa ohjelmistojärjestelmän rakenteen, riippuvuudet ja käyttäytymisen näkymiksi, joita ihmiset voivat tarkastella. Todellisessa koodikannassa paras visualisointi on harvoin yksi valtava graafi. Se on joukko toisiinsa kytkettyjä näkymiä – kuten rakennekartta, riippuvuusgraafi, ajonaikainen jälki ja arkkitehtuurinäkymä – jotka on valittu sen kysymyksen mukaan, johon tiimin täytyy vastata.</p>
</div>

<p>Tässä yhteydessä ”koodin visualisointi” tarkoittaa olemassa olevan ohjelmiston koodikannan visualisointia. Se ei tarkoita algoritmien oppimistyökalua, joka animoi lyhyen koodiesimerkin, eikä se ole lyhenne Visual Studio Codelle.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-[#1b30a7] mb-4">Miksi yksi valtava koodigraafi yleensä epäonnistuu</h2>
<p class="mb-4">Tietovarasto voi sisältää tuhansia tiedostoja, funktioita, paketteja, tietokantaobjekteja ja ulkoisia palveluja. Jos jokainen suhde laitetaan yhdelle kankaalle, tulos voi olla teknisesti täydellinen mutta käytännössä hyödytön: solmujen ja kaarien sotkuvailla selkeää lähtökohtaa.</p>
<p>Hyödyllinen visualisointi alkaa päätöksestä, ei kaaviosta. Pyyntöpolkua jäljittävä kehittäjä tarvitsee eri näkymän kuin palvelurajoja arvioiva arkkitehti. Liiketoimintasääntöä tarkastava tuoteomistaja tarvitsee jälleen jotain muuta. Oikea kysymys ei ole ”Miten piirrämme koodikannan?” Se on ”Mitä meidän täytyy ymmärtää ja millä tasolla?”</p>

<h3 class="text-xl font-bold text-[#1b30a7] mt-8 mb-4">Viisi näkymää – ja kysymys, johon kukin niistä vastaa</h3>

<div class="overflow-x-auto my-8">
  <table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
    <thead class="bg-[#eaf1ff] text-[#1b30a7]">
      <tr>
        <th class="py-3 px-4 font-bold border-b border-gray-200">Näkymä</th>
        <th class="py-3 px-4 font-bold border-b border-gray-200">Paras kysymys</th>
        <th class="py-3 px-4 font-bold border-b border-gray-200">Mitä se näyttää</th>
        <th class="py-3 px-4 font-bold border-b border-gray-200">Yleinen sokea piste</th>
      </tr>
    </thead>
    <tbody class="text-gray-900 text-[13px] md:text-sm">
      <tr class="border-b border-gray-200 bg-white">
        <td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Rakennekartta</td>
        <td class="py-3 px-4">Missä se sijaitsee?</td>
        <td class="py-3 px-4">Tiedostot, moduulit, luokat, omistajuus ja rajat.</td>
        <td class="py-3 px-4">Näyttää organisaation, ei todellista ajonaikaista käyttäytymistä.</td>
      </tr>
      <tr class="border-b border-gray-200 bg-gray-50/50">
        <td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Riippuvuusgraafi</td>
        <td class="py-3 px-4">Mikä riippuu mistäkin?</td>
        <td class="py-3 px-4">Tuonnit, paketit, kutsut tai palvelusuhteet.</td>
        <td class="py-3 px-4">Oikeakin graafi voi muuttua lukukelvottomaksi sotkuksi.</td>
      </tr>
      <tr class="border-b border-gray-200 bg-white">
        <td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ajonaikainen jälki</td>
        <td class="py-3 px-4">Mitä tapahtui?</td>
        <td class="py-3 px-4">Suoritetun polun kutsut, pyynnöt, kyselyt ja ajoitukset.</td>
        <td class="py-3 px-4">Näyttää havaitut polut, ei jokaista mahdollista polkua tai liiketoimintasääntöä.</td>
      </tr>
      <tr class="border-b border-gray-200 bg-gray-50/50">
        <td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Arkkitehtuurinäkymä</td>
        <td class="py-3 px-4">Miten järjestelmä on muotoiltu?</td>
        <td class="py-3 px-4">Järjestelmät, säilöt, komponentit ja niiden vastuut.</td>
        <td class="py-3 px-4">Vanhenee usein, kun sitä ylläpidetään erillään koodista.</td>
      </tr>
      <tr class="bg-white">
        <td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Elävä blueprint</td>
        <td class="py-3 px-4">Minkä pitäisi muuttua – ja minkä täytyy pysyä totena?</td>
        <td class="py-3 px-4">Arkkitehtuuri, työnkulut, säännöt, riippuvuudet, tavoitetila ja vaikutus jaetussa kontekstissa.</td>
        <td class="py-3 px-4">Vaatii tarkastuksen; tuotettua ymmärrystä ei pidä käsitellä kyseenalaistamattomana totuutena.</td>
      </tr>
    </tbody>
  </table>
</div>
</section>

<section>
<h3 class="text-xl font-bold text-[#1b30a7] mb-4">1. Rakennekartat: nopein hahmotuskerros</h3>
<p class="mb-4">Rakennekartta vastaa ensimmäisiin kysymyksiin, joita useimmat esittävät vieraassa projektissa: Missä on aloituspiste? Mitkä kansiot edustavat sovelluksia, palveluja tai kirjastoja? Missä testit sijaitsevat? Mitkä moduulit vaikuttavat keskeisiltä?</p>
<p>Tämä näkymä on hyödyllinen perehdytyksessä ja tietovarastossa suunnistamisessa, koska se tiivistää tiedostopuun merkityksellisiksi ryhmiksi. Hakemistorakenne ei kuitenkaan ole arkkitehtuuri. Siisti kansiorakenne voi kätkeä kehäriippuvuuksia, jaetun tietokannan käytön tai työnkulun, joka kulkee usean palvelun halki. Rakennekarttaa kannattaa pitää hakemistona, ei lopullisena selityksenä.</p>
</section>

<section class="mt-8">
<h3 class="text-xl font-bold text-[#1b30a7] mb-4">2. Riippuvuusgraafit: suhteet näkyviksi</h3>
<p class="mb-4">Riippuvuusgraafi esittää asiat solmuina ja niiden riippuvuudet kaarina. Työkalusta riippuen solmu voi olla paketti, tiedosto, luokka, funktio tai palvelu. Esimerkiksi GitHubin tietovaraston riippuvuusgraafi keskittyy manifesteista tunnistettuihin paketteihin ja voi näyttää versiot, lisenssit, suorat ja transitiiviset suhteet sekä tunnetut haavoittuvuudet.</p>
<p>Riippuvuusgraafit vastaavat vahvasti kysymykseen ”Jos muutan tätä, mikä on siihen suoraan kytkeytynyt?” Ne selittävät heikommin, miksi suhde on olemassa tai onko se tärkeä asiakkaan työnkululle. Ne vaativat myös asteittaista paljastamista: suodatusta, ryhmittelyä, hakua ja mahdollisuutta siirtyä ylätason alueesta tarkkaan lähdekoodiin. Ilman näitä hallintakeinoja suurempi kattavuus tuottaa vähemmän ymmärrystä.</p>
</section>

<section class="mt-8">
<h3 class="text-xl font-bold text-[#1b30a7] mb-4">3. Ajonaikaiset jäljet: mitä järjestelmä todella teki</h3>
<p class="mb-4">Staattinen analyysi löytää lähdekoodin vihjaamat suhteet. Ajonaikainen analyysi tallentaa, mitä tapahtui tietyn testin, pyynnön tai istunnon aikana. Ajonaikainen jälki voi näyttää aikajärjestyksessä etenevän polun funktioiden, palvelujen ja tietokantakyselyjen läpi. Sekvenssikaaviot ja liekkikaaviot (flame graphs) voivat sitten selittää järjestyksen ja suorituskyvyn.</p>
<p>Ajonaikainen näyttö on erityisen hyödyllistä dynaamista sidontaa, reflektiota tai kokoonpanopohjaista käyttäytymistä hyödyntäville kehyksille. Sen rajoite on kattavuus: suorittamaton polku ei näy. Jälki vastaa kysymykseen ”Mitä tässä ajossa tapahtui?” – ei ”Mitä voi koskaan tapahtua?” tai ”Mikä liiketoimintasäännön piti olla?”</p>
</section>

<section class="mt-8">
<h3 class="text-xl font-bold text-[#1b30a7] mb-4">4. Arkkitehtuurinäkymät: loitonna menettämättä merkitystä</h3>
<p class="mb-4">Arkkitehtuurinäkymät nousevat tiedostojen ja funktioiden yläpuolelle näyttämään järjestelmät, käyttöönotettavat yksiköt, komponentit, vastuut ja tärkeät suhteet. C4-malli muodollistaa tämän hierarkiaksi ohjelmistojärjestelmistä, säilöistä, komponenteista ja koodista, jota tukevat dynaamiset ja käyttöönotto kaaviot.</p>
<p>Tämä kerroksellinen lähestymistapa on arvokas, koska yleisö voi valita oikean korkeuden. Johtaja tai tuotejohto voi tarvita järjestelmäkontekstin. Arkkitehti voi tarvita säilöt ja komponentit. Kehittäjä voi tarvita reitin komponentista toteutukseen. Vikaantumismalli on tuttu: käsin ylläpidetystä kaaviosta tulee vähitellen kuva siitä, miten järjestelmä ennen toimi.</p>
</section>

<section class="mt-8">
<h3 class="text-xl font-bold text-[#1b30a7] mb-4">5. Elävä blueprint: kytke koodi ympärillään oleviin päätöksiin</h3>
<p class="mb-4">Todellinen ohjelmisto on enemmän kuin koodirakenne. Se sisältää myös työnkulkuja, rooleja, liiketoimintasääntöjä, hyväksymiskriteerejä, datasuhteita ja päätöksiä, jotka saattavat elää tiketeissä, dokumenteissa tai ihmisten muistissa. Nämä elementit määrittävät, onko teknisesti kelvollinen muutos todella oikea.</p>
<p>Think4Ever käyttää termiä elävä blueprint jaetulle, tarkastettavalle järjestelmämallille, joka yhdistää nämä näkökulmat. Tavoitteena ei ole korvata jokaista matalan tason graafia tai ajonaikaista jälkeä. Tavoitteena on yhdistää ihmisten tarvitsemat näkymät, säilyttää tarkastettu järjestelmän tavoitetila ja tehdä muutoksen odotettu vaikutus näkyväksi ennen toteutusta.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-[#1b30a7] mb-4">Staattinen rakenne, ajonaikainen käyttäytyminen ja hyväksytty tavoitetila</h2>
<p class="mb-4">Tiimit kiistelevät usein siitä, mikä visualisointimenetelmä on paras, koska ne vertailevat eri todisteista rakennettuja työkaluja. Nämä näyttötyypit täydentävät toisiaan:</p>
<ul class="list-disc marker:text-[#1b30a7] pl-5 space-y-3 mt-4 text-gray-900">
<li><strong>Staattinen näyttö</strong> osoittaa suhteet, jotka voidaan johtaa lähdekoodista, määrityksistä, manifesteista ja skeemoista.</li>
<li><strong>Ajonaikainen näyttö</strong> osoittaa polun, joka todella kuljettiin havaitun suorituksen aikana.</li>
<li><strong>Ihmisen tarkastama tavoitetila</strong> tallentaa säännön, tavoitteen tai rajoitteen, jonka toteutuksen odotetaan säilyttävän.</li>
</ul>
<p class="mt-4">Monimutkaisen järjestelmän luotettava ymmärtäminen vaatii yleensä useampaa kuin yhtä. Staattinen analyysi tarjoaa laajuuden. Ajonaikainen näyttö tarjoaa käyttäytymisen yksityiskohdat. Tarkastettu tavoitetila selittää, mitä ”oikea” tarkoittaa. Hyödyllisen koodikannan visualisointityökalun tulee kertoa, mitä näyttöä se käyttää, ja tehdä sokeat pisteensä selviksi.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-[#1b30a7] mb-4">Miten arvioida koodikannan visualisointityökalua</h2>
<p class="mb-4">Paras työkalu riippuu tehtävästä. Käyttäkää näitä testejä pelkän ominaisuuslistan sijaan:</p>
<ul class="list-disc marker:text-[#1b30a7] pl-5 space-y-3 mt-4 text-gray-900">
<li><strong>Jäljitettävyys.</strong> Voiko kaavion elementistä siirtyä sen taustalla olevaan lähdekoodiin, määritykseen tai näyttöön?</li>
<li><strong>Kerrostaminen.</strong> Voiko aloittaa järjestelmätason näkymästä ja porautua asteittain syvemmälle lataamatta koko graafia kerralla?</li>
<li><strong>Tuoreus.</strong> Mikä käynnistää visualisoinnin päivityksen, ja näkeekö tiimi, milloin se on viimeksi tuotettu tai tarkastettu?</li>
<li><strong>Kattavuus.</strong> Tukeeko se järjestelmällenne tärkeitä kieliä, kehyksiä, tietovarastoja ja käyttöönottorajoja?</li>
<li><strong>Käyttäytyminen.</strong> Pystyykö se selittämään työnkulkuja tai suoritettuja polkuja vai pelkästään staattisia suhteita?</li>
<li><strong>Muutosvaikutus.</strong> Pystyykö se näyttämään, mihin ehdotettu muutos voi vaikuttaa API-rajapinnoissa, datassa, työnkuluissa, käyttöliittymässä ja testeissä?</li>
<li><strong>Ihmisen tarkastus.</strong> Voivatko ihmiset korjata tuotettua ymmärrystä ja hyväksyä säännöt, joiden on pysyttävä voimassa?</li>
<li><strong>Jaettu konteksti.</strong> Voivatko kehittäjät, tuoteomistajat ja tuetut koodausagentit käyttää tarkastettua mallia rakentamatta kontekstia uudelleen jokaisessa istunnossa?</li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-[#1b30a7] mb-4">Käytännöllinen työnkulku todellisen koodikannan visualisointiin</h2>
<ol class="list-decimal marker:text-[#1b30a7] pl-5 space-y-3 mt-4 text-gray-900 font-bold">
<li><span class="text-[#1b30a7]">Aloita kysymyksestä.</span> <span class="font-normal text-gray-600">Valitse konkreettinen tehtävä: perehdy maksualueeseen, selitä kassaprosessi tai arvioi hyvityskäytännön muutos.</span></li>
<li><span class="text-[#1b30a7]">Aseta raja.</span> <span class="font-normal text-gray-600">Aloita yhdestä palvelusta, osa-alueesta tai työnkulusta. Rajattu kartta on hyödyllisempi kuin täydellinen sotku.</span></li>
<li><span class="text-[#1b30a7]">Tuota ensimmäinen näkymä.</span> <span class="font-normal text-gray-600">Käytä kysymykseen sopivaa näyttöä: rakennetta, riippuvuuksia, ajonaikaista käyttäytymistä tai arkkitehtuuria.</span></li>
<li><span class="text-[#1b30a7]">Varmista keskeiset solmut.</span> <span class="font-normal text-gray-600">Avaa keskeisten suhteiden taustalla oleva lähdekoodi ja varmista, että tuotetut nimet ja rajat pitävät paikkansa.</span></li>
<li><span class="text-[#1b30a7]">Jäljitä yksi päästä päähän -työnkulku.</span> <span class="font-normal text-gray-600">Seuraa käyttäjän toimintaa API-rajapintojen, datan, sääntöjen ja näkyvien tulosten läpi.</span></li>
<li><span class="text-[#1b30a7]">Testaa ehdotettu muutos.</span> <span class="font-normal text-gray-600">Kysy, mihin muuhun se vaikuttaisi ja mitä hyväksyttyä sääntöä tai hyväksymiskriteeriä voitaisiin rikkoa.</span></li>
<li><span class="text-[#1b30a7]">Jaa tarkastettu konteksti.</span> <span class="font-normal text-gray-600">Aseta korjattu ymmärrys työtä tekevien ihmisten ja tuettujen tekoälytyökalujen saataville.</span></li>
</ol>

<h3 class="text-xl font-bold text-[#1b30a7] mt-8 mb-4">Esimerkki: pieni käytäntömuutos suurella vaikutussäteellä</h3>
<p class="mb-4">Oletetaan, että hyväksytty sääntö sanoo hyvityspyyntöjen pysyvän tarkasteltavina 24 tuntia. Ehdotettu toteutus muuttaa asetusarvoksi 48 tuntia. Tiedostotason diff on pieni, mutta järjestelmämuutos voi olla huomattavasti suurempi.</p>
<p>Hyödyllisen visualisoinnin tulisi auttaa tiimiä tunnistamaan sääntöön kytkeytyvät käytäntömäärittelyt, maksu-API, asiakkaalle näkyvä tila, ilmoitukset ja hyväksymistestit. Tärkeä tulos ei ole näyttävämpi kaavio. Se on aikaisempi päätös: joko palautetaan hyväksytty 24 tunnin toiminta tai päivitetään tavoitetila ja jokainen vaikutuksen alainen odotus tietoisesti.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-[#1b30a7] mb-4">Mitä hyvän koodin visualisoinnin pitäisi tuottaa</h2>
<p class="mb-4">Hyvä koodin visualisointi pienentää todelliseen suunnittelukysymykseen vastaamisen kustannusta. Sen pitäisi tehdä järjestelmästä helpompi tarkastaa, haastaa ja muuttaa – ei pelkästään saada monimutkaisuutta näyttämään vaikuttavalta.</p>
<ul class="list-disc marker:text-[#1b30a7] pl-5 space-y-3 mt-4 text-gray-900">
<li>Uusi kehittäjä löytää oikean rajan ja aloituspisteen nopeammin.</li>
<li>Arkkitehti näkee riippuvuudet ja vastuut oikealla tasolla.</li>
<li>Tuote- tai toimintaomistaja voi tarkastella työnkulkuja ja sääntöjä lukematta lähdekoodia.</li>
<li>Tiimi voi tunnistaa todennäköiset muutosvaikutukset ennen toteutuksen aloittamista.</li>
<li>Koodausagentti voi vastaanottaa tarkastetun järjestelmäkontekstin sen sijaan, että joutuisi päättelemään järjestelmän kehotteesta ja kourallisesta tiedostoja.</li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-[#1b30a7] mb-4">Usein kysytyt kysymykset</h2>

<div class="space-y-6">
  <div>
    <h4 class="font-bold text-gray-900 mb-2">Mitä koodin visualisointi on?</h4>
    <p>Koodin visualisointi on ohjelmiston rakenteen, riippuvuuksien, käyttäytymisen tai arkkitehtuurin esittäminen tarkasteltavana visuaalisena mallina. Se voi sisältää tiedostokarttoja, riippuvuusgraafeja, kutsugraafeja, ajonaikaisia jälkiä, sekvenssikaavioita ja ylätason arkkitehtuurinäkymiä.</p>
  </div>
  <div>
    <h4 class="font-bold text-gray-900 mb-2">Mikä on paras tapa visualisoida suuri koodikanta?</h4>
    <p>Aloittakaa tietystä kysymyksestä ja rajatusta järjestelmän alueesta. Käyttäkää kerrostettuja näkymiä, joissa on haku, suodatus ja porautuminen. Välttäkää jokaisen tiedoston ja kaaren lataamista yhteen graafiin; täydellisyys ilman hierarkiaa luo yleensä kohinaa.</p>
  </div>
  <div>
    <h4 class="font-bold text-gray-900 mb-2">Mikä ero on koodigraafilla ja arkkitehtuurikaaviolla?</h4>
    <p>Koodigraafi johtaa suhteet tavallisesti toteutuksen yksityiskohdista, kuten tuonneista, kutsuista tai paketeista. Arkkitehtuurikaavio korostaa vastuita ja rajoja korkeammalla tasolla. Nämä kaksi ovat hyödyllisimmillään silloin, kun lukija voi siirtyä niiden välillä.</p>
  </div>
  <div>
    <h4 class="font-bold text-gray-900 mb-2">Voivatko koodikannan visualisoinnit pysyä ajan tasalla automaattisesti?</h4>
    <p>Tuotettuja näkymiä voidaan päivittää koodista, määrityksistä tai ajonaikaisesta näytöstä, mutta ”ajantasaisuus” edellyttää myös selvyyttä lähdeversiosta ja viimeisestä tarkastuksesta. Liiketoimintatavoite ja järjestelmärajat saattavat silti tarvita ihmisen vahvistuksen.</p>
  </div>
  <div>
    <h4 class="font-bold text-gray-900 mb-2">Voiko koodin visualisointi parantaa tekoälykoodauksen tuloksia?</h4>
    <p>Se voi auttaa, kun visualisointi on osa jäsenneltyä, tarkastettua kontekstia, jota tekoälytyökalu voi käyttää. Pelkkä staattinen kuva ei riitä; agentit tarvitsevat jäljitettäviä suhteita, olennaisia sääntöjä ja kyvyn hakea tehtävään oikean kontekstin.</p>
  </div>
  <div>
    <h4 class="font-bold text-gray-900 mb-2">Mitä koodikannan visualisointityökalun pitäisi näyttää ennen muutosta?</h4>
    <p>Vähintään sen tulisi näyttää olennainen komponentti, sen ylä- ja alavirran riippuvuudet, muutettava työnkulku sekä testit tai säännöt, jotka määrittelevät oikean toiminnan. Tarkka näkymä riippuu muutoksesta.</p>
  </div>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-[#1b30a7] mb-4">Aloittakaa järjestelmästä, älkää kaaviosta</h2>
<p class="mb-4">Rakennekartta, riippuvuusgraafi, ajonaikainen jälki ja arkkitehtuurinäkymä paljastavat kukin eri osan koodikannasta. Vahvin lähestymistapa yhdistää ne sen päätöksen ympärille, joka tiimin on tehtävä – ja kytkee toteutuksen näytön tavoitetilaan, jonka järjestelmän odotetaan säilyttävän.</p>
<p>Katsokaa, miten Think4Ever voi <a href="/fi/code-to-design/" class="text-[#1b30a7] hover:underline font-medium">muuttaa olemassa olevan projektin jaetuksi, tarkasteltavaksi järjestelmäkartaksi</a> ennen seuraavan muutoksen alkua.</p>
</section>

</div>
