---
title: "Näin rakennatte sovelluksen tavoitetilasta"
date: '2026-10-10'
description: "Opitte aloittamaan liiketoiminnallisesta tavoitteesta ja muuttamaan sen eläväksi blueprintiksi näkymien, rakennussuunnitelman ja sovelluksen luomiseksi."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Yleiskatsaus</h2>
<p>Toimiva sovellus voi silti jättää vastaamatta liiketoiminnan tarpeeseen. Siksi kannattaa sopia käyttäjistä, liiketoimintasäännöistä ja julkaisun laajuudesta ennen rakentamista. Think4Everissä aloitatte liiketoiminnallisesta tavoitteesta, ette tyhjästä koodauskehotteesta. Kuvaatte sen selkokielellä, ja Think4Ever muuttaa sen <strong>eläväksi blueprintiksi</strong>: yhdeksi kytketyksi sovellussuunnitelmaksi, jota se käyttää näkymien suunnitteluun, rakentamisen suunnitteluun ja sovelluksen ajamiseen.</p>

<p class="mt-4">Aloituspisteitä on kaksi: liiketoimintatavoite tai olemassa oleva koodi. Molemmat johtavat samaan elävään blueprintiin. Tämä opas alkaa tavoitetilasta.</p>

<p class="mt-4">Blueprint sisältää kaiken, mistä tiimin täytyy sopia ennen koodaamista:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Vaatimusmäärittelyt, käyttäjäroolit, epicit ja käyttäjätarinat</li>
<li>Liiketoimintaprosessit ja liiketoimintasäännöt</li>
<li>Konseptikartta ja tieto-objektit</li>
<li>Toiminnallinen arkkitehtuuri, API-rajapintapisteet ja integraatiokartat</li>
<li>Käyttöliittymäsuunnittelu</li>
</ul>

<p class="mt-4">Koska koodi rakennetaan blueprintistä, suunnitelma pysyy yhtenä totuuden lähteenä sovelluksen kasvaessa.</p>

<p class="mt-4">Tämä opas seuraa todellista esimerkkiä alusta loppuun: tekoälypohjaista eläkesuunnittelusovellusta, joka toimii kuin ammattimainen sijoituspankkiiri.</p>

<p class="mt-4"><strong>Katsokaa ensin:</strong> näette koko kulun kahden minuutin <a href="https://www.youtube.com/watch?v=Lq-vza9_CzI" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Suunnittelu &rarr; Koodi -videolta</a>, joka löytyy myös <a href="/fi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>-etusivulta.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Matka yhdellä silmäyksellä</h2>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-1.jpg" alt="Matka yhdellä silmäyksellä" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tavoitetilasta toimivaan sovellukseen &middot; 6 vaihetta</p>

<p class="mt-4">Selkeytätte tavoitetilaa, kunnes siitä muodostuu elävä blueprint. Näkymät, rakennussuunnitelma ja toimiva sovellus syntyvät kaikki tästä blueprintistä.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 1: Kuvailkaa tavoitetilanne</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Valitkaa Design from intent.</strong> Kun aloitatte, Think4Ever kysyy <em>”What do you need to understand or change?”</em> Valitkaa <strong>Design from intent &rarr; Design a system</strong>. Valitkaa sen sijaan <strong>Analyze existing code</strong>, jos teillä on jo koodikanta.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-2.jpg" alt="Mitä tarvitsette ymmärtää tai muuttaa?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>Ilmaiskaa liiketoimintatavoite.</strong> Kuvailkaa liiketoiminnan termein, mitä sovelluksen tulisi saada aikaan. Esimerkiksi: <em>”Asiakkaat voivat pyytää hyvityksiä, esihenkilöt voivat tarkastaa poikkeukset, ja jokainen päätös pysyy näkyvissä asiakkaalle.”</em> Voitte myös:
<ul class="list-disc pl-6 mt-2 space-y-1">
<li><strong>Liittää tiedostoja</strong> (Attach files), kuten määrittelyjä tai luonnoksia</li>
<li><strong>Tuoda Jiran ja muiden työkalujen kautta</strong> (Import from Jira &amp; other tools)</li>
<li>aloittaa yhdestä 299 valmiista ratkaisusuunnitelmasta, kuten Teletherapy Session Hub tai Class Scheduling System</li>
</ul>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-3.jpg" alt="Mitä tämän sovelluksen tulisi saada aikaan?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="3">
<li><strong>Klikatkaa Continue.</strong> Tavoitetilanne siirtyy ThinkBrainille, Think4Everin tekoälyavustajalle. Esimerkissä: <em>”Tämä projekti on henkilökohtainen eläkesuunnittelusovellus, joka jäljittelee ammattimaisen sijoituspankkiirin neuvoja tekoälyn avulla.”</em></li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-4.jpg" alt="Keskustelu ThinkBrainin kanssa" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>Vastatkaa ThinkBrainin kysymyksiin.</strong> ThinkBrain esittää chatissa muutamia kysymyksiä, kuten onko kyseessä henkilökohtainen työkalu vai saako jokainen käyttäjä oman tilin, onko teillä olemassa olevaa koodia tai määrittelyjä sekä kuinka syvälle edetään ennen koodaamista. Tärkeässä projektissa valitkaa täysi yksityiskohtainen kartoitus.</li>
<li><strong>Suorittakaa Requirements Analysis.</strong> ThinkBrain kysyy seuraavaksi kohdennettuja kysymyksiä sovelluksestanne. Valitkaa sopivat vaihtoehdot, lisätkää omanne kohdasta <strong>Add new item</strong> tai valitkaa <strong>Let AI decide</strong>. Klikatkaa sitten <strong>Submit Answers</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-5.jpg" alt="Requirements Analysis -kysymykset" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="6">
<li><strong>Tarkastakaa ja hyväksykää vaatimukset.</strong> ThinkBrain tuottaa tavoitteet, käyttäjäroolit, epicit, ominaisuudet ja käyttäjätarinat. Tarkastakaa yhteenveto, poistakaa valinta mistä ette halua mukaan ja vahvistakaa suunta klikkaamalla <strong>Approve &amp; Build</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-6.jpg" alt="Requirements Analysis -yhteenveto" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 2: Tarkastakaa sovellusblueprint</h2>
<p>ThinkBrain rakentaa konseptin hyväksymistänne vaatimuksista. Kun se on valmis, <strong>Concept Ready</strong> -yhteenveto näyttää, mitä luotiin. Eläkesovellukselle syntyi 75 kohdetta:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/2">Blueprintin osa</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/2">Kohteita</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Konseptilohkot</td>
<td class="py-3 px-4 text-gray-800">23</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tieto-objektit</td>
<td class="py-3 px-4 text-gray-800">20</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Liiketoimintaprosessit</td>
<td class="py-3 px-4 text-gray-800">11</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Liiketoimintasäännöt</td>
<td class="py-3 px-4 text-gray-800">9</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Integraatiokartoitus</td>
<td class="py-3 px-4 text-gray-800">8</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Roolit ja käyttöoikeudet</td>
<td class="py-3 px-4 text-gray-800">4</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-7.jpg" alt="Concept Ready" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tarkastakaa jokainen osa projektin yläreunan välilehdiltä: <strong>Requirements</strong>, <strong>Functional Architecture</strong>, <strong>Concept</strong>, <strong>Business Flows</strong>, <strong>Roles &amp; Permissions</strong>, <strong>Business Rules</strong> ja <strong>UI Designs</strong>. Esimerkiksi liiketoimintaprosessit näyttävät jokaisen prosessin vaihe vaiheelta mukaan lukien päätökset, onnistumis- ja virhepolut sekä datan, jota jokainen vaihe koskettaa.</p>
</section>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-8.jpg" alt="Business Flows -kartta" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Yhdessä nämä artefaktit antavat tiimillenne 360 asteen näkymän sovellukseen ennen kehitystä: liiketoimintatavoitteen, tekniset määrittelyt, ulkoasun ja toiminnalliset työnkulut. Muuttakaa kaikki mikä ei ole kohdallaan ennen jatkamista joko pyytämällä ThinkBrainia chatissa tai muokkaamalla suoraan. Suunnitelman korjaaminen nyt säästää korjaustyötä myöhemmin.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 3: Suunnitelkaa käyttöliittymänäkymät</h2>
<ol class="list-decimal pl-6 space-y-4">
<li>Klikatkaa <strong>Concept Ready</strong> -yhteenvedossa <strong>Start UI screens creation</strong>. Voitte myös seurata <strong>What's next?</strong> -tarkistuslistaa, joka seuraa etenemistänne: Create the concept &rarr; Create the UI screens &rarr; Develop the app &rarr; Run the app &rarr; Improve &amp; maintain.</li>
<li>ThinkBrain suunnittelee yhden näkymän jokaiselle konseptilohkolle ja raportoi jokaisen näkymän chatissa sen valmistuessa. Eläkesovellus sai 23 näkymää kirjautumisesta ja ohjatusta käyttöönotosta salkun allokointiin, skenaariomallinnukseen ja hallintapaneeliin.</li>
<li>Avatkaa <strong>UI Designs</strong> -välilehti nähdäksenne jokaisen näkymän. Klikatkaa <strong>Preview Designs</strong> saadaksenne interaktiivisen luonnoksen kaikista näkymistä tai <strong>Open</strong> minkä tahansa näkymän kohdalla tutkiaksenne sitä yksityiskohtaisesti.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-9.jpg" alt="UI Designs -välilehti" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pyytäkää ThinkBrainilta mahdolliset suunnittelumuutokset. Kun olette valmiit, valitkaa <strong>Develop the app</strong> kohdassa <strong>What's next?</strong>. Elävä blueprint kuljettaa järjestelmäsuunnittelun ja jokaisen näkymän taustalla olevan toiminnan kehitykseen.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 4: Rakentakaa ja ajakaa sovellus</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Valitkaa rakennustapa</h3>
<p>Suunnitelmanne on täydellinen, koneluettava määritys, joten voitte rakentaa sen Think4Everissä tai luovuttaa sen jo käyttämällenne koodaustyökalulle:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">Vaihtoehto</th>
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">Miten se toimii</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/3">Käyttää</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Think4Ever Agents</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Think4Ever-agentit rakentavat koko sovelluksen alustalle (tietokanta, palvelut ja käyttöliittymä) sekä ajavat ja testaavat sen puolestanne</td>
<td class="py-3 px-4 text-gray-800">Think4Ever-krediittejä</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Claude Code</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lukee suunnitelman MCP:n kautta ja rakentaa sen koneellanne</td>
<td class="py-3 px-4 text-gray-800">Oma Claude-tilauksenne</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cursor</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Yhdistäkää kerran MCP:n kautta, ja Cursor rakentaa suunnitelmasta IDE-editorissanne</td>
<td class="py-3 px-4 text-gray-800">Oma Cursor-tilauksenne</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Codex</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Noutaa suunnitelman MCP:n kautta ja rakentaa sen paikallisesti</td>
<td class="py-3 px-4 text-gray-800">Oma OpenAI-tilauksenne</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Myös muut MCP-alustat toimivat, mukaan lukien Claude Desktop, VS Code, Windsurf, Gemini CLI, Amazon Q ja Kiro. Ulkoiset työkalut eivät kuluta Think4Ever-krediittejä.</p>

<p class="mt-4"><strong>Rakennatteko Claude Codella tai muulla MCP-työkalulla?</strong> Suunnitelma pysyy Think4Everissä. Yhdistätte työkalunne kerran projektia kohden: avatkaa <strong>MCP &amp; Tools &rarr; Claude Code</strong>, klikatkaa <strong>Create token</strong>, suorittakaa <strong>Add the server</strong> -komento ja käynnistäkää Claude Code uudelleen. Claude Code voi sen jälkeen rakentaa sovelluksen koneellanne tai kirjoittaa koodin suoraan Think4Ever-työtilaanne, missä se toimii Think4Everin sovelluspalvelimella ja tietokannalla julkisessa URL-osoitteessa. Täydellisen ohjeen löydätte oppaasta <a href="/fi/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Opas: Suunnittele Thinkissä, koodaa Claudessa</a>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-10.jpg" alt="Miten haluatte rakentaa sen?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tämän vaiheen loppuosa käyttää toimintoa <strong>Think4Ever Agents</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Rakentamisen suunnittelu</h3>
<ol class="list-decimal pl-6 space-y-4">
<li>Valitkaa kohdassa <strong>From Design &mdash; audit and plan</strong> ne vaiheet, jotka haluatte rakentaa nyt. Tiekartan vaiheet tulevat suunnitelmastanne. Eläkesovelluksella oli kolme vaihetta: MVP; Tekoälyneuvonta, neuvonantajaportaali ja seuranta; sekä Kaupallistaminen, dokumentit ja vaatimustenmukaisuus.</li>
<li>Voitte halutessanne kertoa Think4Everille mihin keskittyä, esimerkiksi teknologiapinon valintoihin, pakollisiin ominaisuuksiin tai ohitettaviin kohtiin.</li>
<li>Klikatkaa <strong>Draft plan</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-11.jpg" alt="From Design – auditointi ja suunnittelu" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>Tarkastakaa suunnitelma.</strong> Jokainen askel listaa sivut, API:t ja datan jotka se rakentaa, minkä agentin se tekee (esimerkiksi Developer tai Database) sekä käyttöliittymänäkymän jonka se toteuttaa. Poistakaa valinta mistä tahansa askeleesta jota ette halua ja klikatkaa sitten <strong>Confirm and run</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-12.jpg" alt="Suunnitelman tarkastus" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Seuratkaa rakentamista</h3>
<p>Agentit käyvät suunnitelman läpi askel askeleelta. Eteneminen näkyy chatissa lukuna kuten <strong>22/22</strong>, ja tiedostot ilmestyvät <strong>Explorer</strong>-näkymään sitä mukaa kuin niitä kirjoitetaan. <strong>What's next?</strong> -tarkistuslista merkitsee kohdat <strong>Develop the app</strong> ja <strong>Run the app</strong> valmiiksi, kun rakentaminen valmistuu ja sovellus on käynnissä.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-13.jpg" alt="Koodigeneroinnin IDE" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ajakaa ja parantakaa</h3>
<p>Klikatkaa <strong>Open App</strong> käyttääksenne toimivaa sovellusta. Eläkesovellus avautui ohjatulla nelivaiheisella käyttöönotolla: About You, Assets &amp; Debts, Import &amp; Link ja Your Goals.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-14.jpg" alt="Toimiva sovellus" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Toimiva sovellus on rakentamisen tulos, ei todiste siitä, että jokainen vaatimus täyttyy. Tarkastakaa tuotetut tiedostot, kokeilkaa päätyönkulut ja suorittakaa toiminnallinen sekä laadun testaus ennen tuotantoon vientiä.</p>

<p class="mt-4">Täältä käsin käyttäkää toimintoa <strong>Improve &amp; maintain</strong> ongelmien raportoimiseen ja ominaisuuksien lisäämiseen. Muuttakaa suunnitelmaa ensin, ja Think4Ever pitää koodin sen mukaisena.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vinkit ja UKK</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kirjoittakaa tavoite lopputuloksena.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Kertokaa mitä käyttäjien tulee pystyä tekemään ja minkä on pysyttävä totena – älkää vain mitä ohjelmistokehystä käytetään. ThinkBrain muuttaa lopputulokset rooleiksi, työnkuluiksi, säännöiksi ja hyväksymiskriteereiksi.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Käyttäkää Let AI decide -valintaa, kun olette epävarmoja.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Requirements Analysis -vaiheessa voitte antaa ThinkBrainin valita minkä tahansa kysymyksen kohdalla ja tarkastaa sen valinnan jälkeenpäin.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Tarkastakaa ennen rakentamista.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Jokainen vaihe odottaa teitä: hyväksytte vaatimukset, tarkastatte konseptin, käytte läpi näkymät ja vahvistatte rakennussuunnitelman. Mitään ei ajeta ennen lupaamme.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Suunnitelkaa näkymät ennen koodaamista.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rakentaminen näkymä kerrallaan suunniteltua käyttöliittymää vasten tuottaa paremmat tulokset kuin se, että koodaustyökalun annetaan keksiä näkymät. Tämä pätee riippumatta siitä, kirjoittavatko koodin Think4Ever-agentit vai ulkoinen työkalu.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Tarvitsenko olemassa olevaa koodia tai määrittelyjä?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ette. Voitte aloittaa yhdestä lauseesta. Liittäkää määrittelyjä, luonnoksia tai Jira-kohteita jos teillä on niitä, ja ThinkBrain hyödyntää niitä suunnittelun pohjana.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Voinko rakentaa ensin vain osan sovelluksesta?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Kyllä. Rakentamista suunnitellessanne valitkaa vain ne tiekartan vaiheet, jotka haluatte nyt, ja lisätkää loput myöhemmin.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Voinko käyttää omaa koodaustyökaluani?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Kyllä. Claude Code, Cursor, Codex ja muut MCP-työkalut rakentavat samasta blueprintistä omalla tilauksellanne kuluttamatta Think4Ever-krediittejä. Katsokaa <a href="/fi/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Opas: Suunnittele Thinkissä, koodaa Claudessa</a>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Muuttuiko koodi Think4Everin ulkopuolella?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Pyytäkää Think4Everiltä koodin uudelleenskannausta. Se päivittää projektin rakenteen ja konseptit niin, että blueprint vastaa taas koodia.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Onko teillä jo koodikanta?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Valitkaa alussa <strong>Analyze existing code</strong>. Think4Ever muuttaa projektinne visuaaliseksi, tarkasteltavaksi järjestelmäkartaksi.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">Valmiina kokeilemaan? Aloittakaa ilmaiseksi osoitteessa <a href="/fi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> ja valitkaa <strong>Design from intent</strong>.</p>
</section>
