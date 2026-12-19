---
title: 'Näin teette ”vibe-coded”-sovelluksista tuotantovalmiita'
date: '2026-10-15'
seoTitle: "Näin teette ”vibe-coded”-sovelluksesta tuotantovalmiin"
description: 'Auditoikaa tekoälysovellus tietoturvan, kokoonpanon, luotettavuuden, datan ja julkaisun osalta sekä korjatkaa puutteet ennen tuotantoon vientiä.'
category: 'Kehitys'
readTime: '6 min lukuaika'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">Tiedättekö jo miksi? Siirtykää suoraan vaiheittaisiin ohjeisiin &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">Miksi ”vibe-coded”-sovellukset eivät ole valmiita yrityskäyttöön</h2>

<p>Tekoälysovellusten rakennustyökalut, kuten Lovable ja Emergent, voivat muuttaa idean toimivaksi sovellukseksi tunneissa. Tuo nopeus syntyy <strong>peruspolun</strong> rakentamisesta: kulusta, jossa jokainen käyttäjä toimii odotetusti, jokainen palvelu vastaa ja liikenne pysyy pienenä. Yrityssovellusten on kestettävä väärinkäytöksiä, riippuvuuksien häiriöitä ja liikennepiikkejä sekä pysyttävä ylläpidettävinä niiden periville kehittäjille.</p>

<p class="mt-4">Saadakseen demon toimimaan nopeasti ”vibe coding” -sovellukset ottavat usein oikoteitä, jotka eivät kuulu yritysjärjestelmään:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Käyttöliittymä keskustelee suoraan tietokannan kanssa.</strong> Selain lukee ja kirjoittaa dataa suoraan vain tietokannan rivitason sääntöjen suojaamana. Liiketoimintalogiikkaa, käyttöoikeuksia tai syötteitä validoivaa palvelinkerrosta ei ole.</li>
<li><strong>Luottamus asuu selaimessa.</strong> Asiakasohjelma syöttää käyttäjäidentiteetin, roolit tai hinnat, joten käyttäjä voi muuttaa niitä.</li>
<li><strong>Salaisuudet ja asetukset on kovakoodattu.</strong> API-avaimet ovat suoraan koodissa, eikä kokoonpanoa ole eroteltu ympäristöittäin.</li>
<li><strong>Virheitä ei ole käsitelty.</strong> Ei uudelleenyrityksiä, varapolkuja tai selkeitä virheilmoituksia, ja pinojäljitykset vuotavat käyttäjille.</li>
<li><strong>Kukaan ei näe mitä tapahtuu.</strong> Ei jäsenneltyjä lokeja, virheseurantaa tai metriikoita.</li>
<li><strong>Se on rakennettu yhdelle käyttäjälle.</strong> Muistinvarainen tila rikkoutuu sovelluksen pyöriessä useammalla kuin yhdellä palvelimella, eikä listoja ole sivutettu.</li>
<li><strong>Polku tuotantoon puuttuu.</strong> Ei versioituja tietokantamigraatioita, CI-putkea, varmuuskopioita, testejä tai ylläpito-ohjetta.</li>
</ul>

<p class="mt-4">Rakennustyökalujen omat julkaisua edeltävät skannaukset auttavat, mutta ne tarkistavat vain yhden alustan tietoturva-asetukset. Ne eivät kata laajempia yritysvaatimuksia: määrityksiä, luotettavuutta, dataa, havainnoitavuutta, suorituskykyä, julkaisua, testausta ja tietosuojaa.</p>

<p class="mt-4"><strong>Think4Ever Production Hardening</strong> sulkee tämän kuilun. Se auditoi minkä tahansa koodikannan – olipa se peräisin Lovablesta, Emergentistä, koodausagentista tai perinteiseltä tiimiltä – tuotantovalmiuden tarkistuslistaa vasten. Saatte pistemäärän, viitatut todisteet jokaisesta havainnosta sekä korjaukset, jotka hyväksytte ennen kuin mitään muutetaan.</p>

<p class="mt-4">Lisälukemista: <a href="/fi/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">Prototyypistä tuotantoon</a> ja <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">Production Hardening -dokumentaatio</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Mitä Production Hardening tarkistaa</h2>

<p>Tarkastus kattaa yhdeksän pilaria. Jokaisella on oma tarkastaja-agenttinsa ja tarkistusjoukkonsa.</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Pilari</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Tarkistukset</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Tyypilliset puutteet ”vibe-coded”-sovelluksissa</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Tietoturva</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">Liian salliva rivitason suojaus (RLS), puuttuva palvelinpuolen valtuutus, heikot istunnot, paljastetut salaisuudet, ei nopeusrajoitusta tai tietoturvaotsikoita</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Data ja tietokanta</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Ei versioituja migraatioita, rajoittamattomat yhteydet, puuttuvat rajoitteet ja indeksit, ei varmuuskopioita</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Havainnoitavuus</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Ei jäsenneltyä lokitusta, korrelaatiotunnisteita, virheseurantaa tai metriikoita</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Luotettavuus ja virheenkäsittely</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Käsittelemättömät poikkeukset, vuodetut pinojäljitykset, ei varapolkua riippuvuuden pettäessä</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Suorituskyky ja skaalautuvuus</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Muistinvarainen tila joka rikkoutuu instanssien välillä, sivuttamattomat listat, N+1-kyselyt, hidas työ pyynnössä</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Koonti, julkaisu ja ylläpito</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Kiinnittämättömät ajonaikaiset versiot, ei CI-putkea, root-käyttäjänä ajettavat kontit sisäänrakennettuine salaisuuksineen, ei ylläpito-ohjetta</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Määritykset ja ympäristö</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Kovakoodatut parametrit, validoimattomat ympäristömuuttujat, kokoonpanon ajautuminen</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Testaus ja laatu</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Vähän tai ei lainkaan automaattista testikattavuutta</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Tietosuoja ja vaatimustenmukaisuus</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">Henkilödataa ei ole minimoitu tai salattu, ei poistopolkua, ei kirjausketjua arkaluonteisille toimille</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Jokaisella pilarilla on oma tarkistuslistansa, johon sisältyvät tunnus, tarkistuksen vaatimus ja oletusvakavuusaste. Tietoturvapilari on suurin:</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="Tietoturvapilarin tarkistuslista (SEC-01 – SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kaikkien yhdeksän pilarin tarkistuslistat ovat <strong>Full checklist</strong> -välilehdellä.</p>

<p class="mt-4">Jokainen tarkistus saa yhden neljästä tuloksesta perusteluineen sekä tiedostoineen ja riviväleineen, joihin se perustuu:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed:</strong> tarkistus täyttyy.</li>
<li><strong>Warning:</strong> osittainen puute vakavuusasteineen.</li>
<li><strong>Failed:</strong> selkeä puute vakavuusasteineen.</li>
<li><strong>Not applicable:</strong> tarkistus ei koske teknologiapinoanne, esimerkiksi rivitason tietoturva silloin kun asiakassovellukselle altistettua tietokantaa ei ole.</li>
</ul>

<p class="mt-6"><strong>Tuotantovalmiuspistemäärä</strong> (Production Readiness Score) on läpäistyjen soveltuvien tarkistusten osuus – varoitukset lasketaan puolikkaiksi – asteikolla A–E:</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">Vakavuusaste ei muuta pistemäärää. Se määrittää järjestyksen, jossa asiat korjataan.</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="Tuotantovalmiuden arviointiasteikko (A–E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>Esimerkki blogista:</strong> Lovablella rakennettu React-viestintäsovellus <strong>Natter</strong> (86 tiedostoa) tarkastettiin alle kuudessa minuutissa ja sai tuloksen <strong>57, arvosana D</strong>. Kiireellisin havainto oli, että käyttäjäidentiteetti tuli kokonaan selaimelta, joten kuka tahansa käyttäjä saattoi esiintyä toisena. Koska sovelluksessa ei ollut tietokantaa, rivitason suojaukseen keskittyvä skannaus ei olisi löytänyt mitään.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Natterin Production Hardening -tarkastus" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">Vaihe vaiheelta</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">Vaihe 1: Aloittakaa kovennusprojekti</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Valitkaa Think4Everin aloitusnäkymässä (<em>”What do you need to understand or change?”</em>) <strong>Production hardening &rarr; Harden a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="Valitkaa Production hardening aloitusnäkymässä" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>Tuokaa koodikanta jollakin kolmesta tavasta:</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP:</strong> käyttäkää paikallista projektia yhdistämättä versionhallintatiliä</li>
<li><strong>Public GitHub URL:</strong> liittäkää julkisen tietovaraston linkki ja valitkaa haara</li>
<li><strong>Connect a repository:</strong> valtuuttakaa GitHub-, GitLab-, Bitbucket-, Git- tai SVN-tietovarasto tunnuksilla</li>
</ul>
<p class="mt-2">Lovable- tai Emergent-sovellukselle yhdistäkää GitHub-tietovarasto johon se synkronoi, tai viekää koodi ZIP-tiedostona.</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="Tuokaa kovennettava koodikanta" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Vaihe 2: Antakaa Think4Everin kartoittaa järjestelmä</h3>

<p>Think4Ever tunnistaa teknologiapinon ja rakentaa projektin konseptin: liiketoimintaprosessit (jokaisen vaiheen rooleineen, näkymineen ja datoineen), roolit ja käyttöoikeudet sekä tieto-objektit. Tarkistukset arvioidaan tätä karttaa vasten, joten tarkastus ymmärtää mitä sovelluksen on tarkoitus tehdä eikä vain miltä koodi näyttää. Tarkastus odottaa, kunnes kartta on valmis.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="Konseptin rakentaminen koodikannasta" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Vaihe 3: Suorittakaa tarkastus</h3>

<p>Yksi tarkastaja-agentti pilaria kohden käy läpi sen tarkistukset. Jokainen agentti lukee konseptiyhteenvedon, tiedostopuun ja keskeiset tiedostot kuten riippuvuusmanifestit, Dockerfile-tiedoston, CI-asetukset, README-tiedoston ja aloituspisteet, ja voi pyytää lisää lähdetiedostoja. Eteneminen päivittyy reaaliaikaisesti, ja voitte sulkea ikkunan ajon aikana.</p>

<p class="mt-4">Tarkastus on <strong>lähdekoodin staattinen läpiluku</strong>. Se ei käännä, suorita tai testaa sovellustanne. <code>.env</code>-tiedostojen arvot piilotetaan tarkastajilta, jotka näkevät vain muuttujien nimet.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="Koodikannan tarkastus tuotantovalmiutta varten" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Vaihe 4: Lukekaa raportti</h3>

<p>Raportin ylätunniste näyttää pistemäärän ja arvosanan, tarkistusten määrän kussakin tilassa, selkokielisen yhteenvedon kiireellisimmistä ongelmista, tunnistetun teknologiapinon, skannattujen tiedostojen määrän ja käytetyn mallin. Käyttäkää kohtaa <strong>Report Filters</strong> näyttääksenne epäonnistuneet, varoituksen saaneet, läpäistyt tai ei sovellettavat tarkistukset. Jokainen tulos viittaa tiedostoihin ja riveihin, joihin se perustuu.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="Tuotantovalmiuspistemäärä ja havaintoyhteenveto" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Käyttäkää painiketta <strong>PDF</strong> viedäksenne raportin tiimillenne tai auditoijille. Aiemmat ajot säilyvät tarkastushistoriassa.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="Täysi tarkastusraportti ja Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Vaihe 5: Korjatkaa havainnot</h3>

<p>Klikatkaa <strong>Fix findings</strong> korjataksenne jokaisen epäonnistuneen tarkistuksen sekä kriittiset ja korkean vakavuuden varoitukset, enintään 12 kerrallaan, tai <strong>Fix this check</strong> yksittäiselle havainnolle. Valitkaa sitten, kuka tekee työn:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Klikatkaa Fix findings" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="Valitkaa miten haluatte korjata havainnot" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Think4Everin kehittäjäagentti</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Oma koodausagenttinne</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Miten</td>
<td class="p-3 border border-gray-200">Toimii DEV-tilassa Think4Everin sisällä</td>
<td class="p-3 border border-gray-200">Kopioikaa korjauspyyntö Claude Codeen, Cursoriin tai Codexiin</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Hallinta</td>
<td class="p-3 border border-gray-200">Näyttää suunnitelman, joka listaa jokaisen luotavan, muutettavan tai poistettavan tiedoston ja mitkä tarkistukset kukin muutos korjaa. Mitään ei muuteta ennen kuin klikkaatte <strong>Confirm &amp; Apply</strong></td>
<td class="p-3 border border-gray-200">Työkalunne muokkaa paikallista kopiotanne omien hyväksyntäsääntöjensä mukaisesti</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Kustannus</td>
<td class="p-3 border border-gray-200">Kuluttaa Think4Ever-krediittejä</td>
<td class="p-3 border border-gray-200">Käyttää omaa tilaustanne ilman Think4Ever-krediittejä</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Tuloksen tallennus</td>
<td class="p-3 border border-gray-200">Kirjoittaa työtilan tiedostoihin. Viekää muutokset kohdasta <strong>Version Control</strong></td>
<td class="p-3 border border-gray-200">Tuokaa korjattu koodi takaisin Think4Everiin ennen tarkastuksen uudelleenajoa</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="Tarkastakaa suunnitellut muutokset ja Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ulkoisten työkalujen korjauspyyntö sisältää havainnot, todisteet, suositukset sekä Think MCP -kutsut, jotka noutavat täydet tulokset ja arviointisäännöt.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Vaihe 6: Ajakaa uudelleen ennen jokaista julkaisua</h3>

<p>Klikatkaa <strong>Run again</strong> jokaisen korjauskierroksen jälkeen ja ennen jokaista julkaisua. Uusi ajo tarkistaa korjauksenne ja havaitsee regressiot, kuten takaisin hiipineen salaisuuden tai poistetun valtuutustarkistuksen. Voitte käynnistää ajoja myös REST API:n (<code>POST /v1/projects/{id}/hardening/run</code>) tai MCP:n kautta, esimerkiksi CI-putkesta.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Suositeltu polku tuotantoon</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>Ajakaa rakennustyökalun oma tietoturvaskannaus, esimerkiksi Lovablen julkaisua edeltävät tarkistukset.</li>
<li>Koventakaa sovellus Think4Everillä kaikissa yhdeksässä pilarissa.</li>
<li>Ajakaa Think4Ever-tarkastus uudelleen ennen jokaista julkaisua.</li>
<li>Suorittakaa penetraatiotesti ennen merkittäviä julkaisuja.</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">UKK</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Korvaako tämä rakennustyökaluni sisäänrakennetun skannauksen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ei. Jatkakaan sen käyttöä. Production Hardening kattaa kaikki yhdeksän pilaria, ei vain tietoturvaa, ja toimii mistä tahansa lähteestä peräisin olevalla koodilla.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Onko raportti SOC 2 -sertifiointi?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ei. Se on näyttöä siitä, mitä tarkistettiin ja löydettiin, mikä auttaa SOC 2- ja GDPR-katselmuksissa, mutta se ei ole riippumattoman auditoijan vahvistus.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Korvaako tämä penetraatiotestin?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ei. Se lukee lähdekoodia ajamatta sovellusta. Suorittakaa penetraatiotesti ennen merkittäviä julkaisuja.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mitä koodilleni tapahtuu?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tarkastus lukee vain Think4Ever-työtilaanne tuotua kopiota. Se ei koskaan yhdistä tietokoneeseenne tai alkuperäiseen tietovarastoonne. Tarkastajat näkevät yhteenvedon, tiedostopuun ja rajatun joukon tiedostoja, joista <code>.env</code>-arvot on piilotettu. Yli 400 kt:n tiedostoja ei koskaan lueta.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Onko kaikki korjattava Think4Everin sisällä?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ei. Voitte lähettää havainnot Claude Codeen, Cursoriin tai Codexiin ja korjata ne omassa ympäristössänne kuluttamatta Think4Ever-krediittejä. Katsokaa <a href="/fi/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Opas: Suunnittele Thinkissä, koodaa Claudessa</a> työkalun yhdistämiseksi.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Nouseeko pistemäärä korjausten jälkeen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ajakaa tarkastus uudelleen. Jokainen ajo tallennetaan omalla pistemäärällään ja päätöksillään, joten voitte seurata edistymistä ja havaita regressiot.</p>
</div>
</details>
</div>
</section>

</div>
