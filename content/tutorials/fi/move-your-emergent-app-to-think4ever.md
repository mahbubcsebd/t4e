---
title: 'Siirrä Emergent-sovellus Think4Everiin ja saat Production Hardening -raportin'
seoTitle: 'Emergent → Think4Ever: Production Hardening'
date: '2026-12-17'
description: 'Vie Emergent-sovelluksen koodi, tuo se Think4Everiin ja saat Production Hardening -raportin, jossa on pisteet, perustellut havainnot ja korjaukset.'
author: 'Sunil'
category: 'Siirto'
readTime: '6 min lukuaika'
hideThumbnail: true
---

<section>
<p class="mt-4">Vie koodi kerran, tuo se kerran ja anna yhdeksän tarkastaja-agentin käydä se läpi. Tuloksena on valmiuspisteet, arvio jokaisesta tarkistuksesta ja havaintojen taustalla olevat tiedostot.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="Esimerkkiraportin tuotantovalmiuden yhteenveto: pisteet 33, arvosana E, 14 hylättyä, 20 varoitusta, 2 hyväksyttyä ja 3 ei sovellettavaa" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ennen aloittamista</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Maksullisen tilauksen Emergent-projekti. Maksuttomassa tilauksessa Emergent näyttää tiedostot mutta ei luovuta niitä.</li>
<li>GitHub-tili</li>
<li>Think4Ever-tili. <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rekisteröidy osoitteessa think4ever.com</a>. Maksuttomassa Think Free -tilauksessa ei ole alustamaksua, ja siihen kuuluu 500 krediittiä ja yksi projekti, jota käytetään omalla tekoälyavaimella.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Mitä siirtyy</h2>

<p class="mt-4">Vain koodi: React-verkko-osa ja Python-palvelin. MongoDB-tietokantaa ei tarvitse perustaa raportin saamiseksi.</p>
<p class="mt-4">Tietueet, ladatut tiedostot, Emergentin tekoälyavain ja Emergentin kirjautumissivu jäävät Emergentiin.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 1: Koodin vieminen pois Emergent-palvelusta</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Avaa projekti Emergentissä.</li>
<li>Paina <strong>+</strong>-painiketta viestikentän vasemmassa alakulmassa ja valitse <strong>Save to GitHub</strong>.</li>
<li>Salli Emergentin käyttää GitHub-tiliäsi, valitse tai luo repositorio ja paina <strong>Save</strong>. Merkitse haara muistiin, jos sitä kysytään.</li>
<li>Avaa repositorio GitHubissa. Jos se on <strong>julkinen</strong>, kopioi sen osoite. Jos se on <strong>yksityinen</strong>, valitse <strong>Code → Download ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Emergentin viestikentän plusvalikko, jossa Save to GitHub on korostettu" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub löytyy viestikentän +-valikosta.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 2: Koodin tuominen Think4Everiin</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Luo Think4Everissä uusi projekti. Etsi ensimmäiseltä näytöltä <strong>Production hardening</strong> ja valitse <strong>Harden a project</strong>.</li>
<li>Valitse, mistä koodi tulee:
<ul class="list-disc pl-6 mt-2 space-y-2">
<li><strong>Public GitHub URL</strong> julkiselle repositoriolle. Liitä osoite ja valitse haara, johon tallensit.</li>
<li><strong>Upload a ZIP</strong> yksityiselle repositoriolle. Valitse vaiheen 1 ZIP-tiedosto.</li>
</ul>
</li>
<li>Paina <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Think4Everin ensimmäinen näyttö, jossa Production hardening -kortti on korostettu" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Valitse Production hardening, älä Analyze existing code.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="Kovennettavan koodikannan valinta, Upload a ZIP ja Public GitHub URL korostettuina" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Valitse ZIP-tiedosto tai julkinen GitHub-osoite.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="Projektin lataus ZIP-tiedostona, tiedosto valittuna ja Import-painike korostettuna" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">ZIP-tiedostolla: valitse tiedosto ja sitten Import.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 3: Katselmuksen suorittaminen</h2>

<p class="mt-4">Katselmus käynnistyy itsestään tuonnin jälkeen. Think4Ever kartoittaa ensin sovelluksen: teknologian (React, Python ja MongoDB), liiketoimintavirrat, roolit, oikeudet ja tietokohteet.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="Viesti: konseptia rakennetaan koodikannasta, ja Production Hardening -katselmus alkaa heti sen jälkeen" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sitten yhdeksän tarkastaja-agenttia käy tarkistuslistan läpi, yksi kutakin aluetta kohden: tietoturva, määritykset ja ympäristö, luotettavuus ja virheenkäsittely, data ja tietokanta, havainnoitavuus, suorituskyky ja skaalautuvuus, koonti, käyttöönotto ja ylläpito, testaus ja laatu sekä tietosuoja ja vaatimustenmukaisuus.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="Katselmus käynnissä 44 prosentissa, valmiit alueet rastitettu ja tulokset näkyvät tarkistuslistalla" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Tarkistukset ilmestyvät sitä mukaa kuin alueet valmistuvat. Ikkunan voi sulkea, ja katselmus jatkuu.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>.env-arvot jäävät katselmuksen ulkopuolelle.</strong> Tarkastajat näkevät vain muuttujien nimet. Koko repositoriota ei koskaan lähetetä mallille.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 4: Raportin lukeminen</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Aloita ylhäällä olevasta yhteenvedosta. Siinä näkyvät pisteet ja arvosana, tarkistusten määrä tiloittain ja kiireellisimmät ongelmat.</li>
<li>Käytä listan yläpuolella olevia suodattimia. Avaa ensin <strong>Failed</strong>, sitten <strong>Warnings</strong>.</li>
<li>Avaa tarkistus nähdäksesi havainnon, siihen liittyvät tiedostot ja rivit sekä suositellun korjauksen.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="Raportin tarkistuslista suodattimilla hylätyt, varoitukset, hyväksytyt ja ei sovellettavat, näkyvissä tietoturvatarkistukset" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Toisen sovelluksen esimerkkiraportin tarkistuslista, suodattimet ylhäällä.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mitä tilat tarkoittavat</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed (hyväksytty)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Koodi osoittaa, että tarkistus täyttyy.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning (varoitus)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Täyttyy osittain, vakavuusaste merkitty.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed (hylätty)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Ei täyty, vakavuusaste merkitty.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable (ei sovellettava)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Ei koske sovellusta. Jätetään pois pisteistä.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mitä arvosanat tarkoittavat</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">Arvosana</th><th class="py-3 px-4 font-semibold text-gray-900">Pisteet</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">vähintään 90</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75–89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60–74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40–59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">alle 40</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Näin pisteet lasketaan</h3>

<p class="mt-4">Hyväksytty tarkistus on yksi piste, varoitus puoli ja hylätty nolla. Pisteet ovat tämä summa prosentteina kaikista arvioiduista tarkistuksista.</p>

<p class="mt-4">Esimerkkiraportissa on 2 hyväksyttyä, 20 varoitusta ja 14 hylättyä: (2 + 10) ÷ 36 = <strong>33</strong>. Vakavuusaste ei muuta pisteitä. Sen avulla päätetään, mitä korjataan ensin.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mihin Emergent-sovelluksessa kannattaa kiinnittää huomiota</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Tietokantayhteys:</strong> käsittele kiireellisinä havainnot siitä, miten koodi käsittelee MongoDB-yhteysmerkkijonoa tai salasanaa.</li>
<li><strong>Kirjautuminen:</strong> jos sovellus käyttää Emergentin kirjautumissivua, suunnittele oma. Tietoturvahavainnot kertovat, onko sivut ja data suojattu.</li>
<li><strong>Lataukset ja ajastetut työt:</strong> luotettavuus- ja datahavainnot tarkoittavat tässä yleensä tiedostotallennuksen lisäämistä tai työn siirtämistä muualle.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 5: Havaintojen korjaaminen</h2>

<p class="mt-4">Korjaa yksittäinen havainto <strong>Fix this check</strong> -painikkeella avatussa tarkistuksessa. Tai paina raportin lopussa <strong>Fix findings</strong> ja lähetä kaikki hylätyt sekä kriittiset ja korkeat varoitukset, enintään 12 kerralla.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="Avattu tarkistus: havainto, näyttö, suositus ja Fix this check -painike korostettuna" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Avattu tarkistus: havainto, näyttö, suositus ja Fix this check.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="Raportin alapalkki, jossa korjattavien havaintojen määrä ja Fix findings -painike korostettuna" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings lähettää tärkeimmät kerralla.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Valitse korjaaja</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Think4Ever-agentit (DEV-tila)</th><th class="py-3 px-4 font-semibold text-gray-900">Oma koodaustyökalu MCP:n kautta</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Oma tehtäväsi</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Lue suunnitellut muutokset ja paina <strong>Confirm &amp; Apply</strong> tai <strong>Reject</strong>.</td>
<td class="py-3 px-4 text-gray-800 align-top">Kopioi korjauspyyntö Claude Codeen, Cursoriin, Codexiin tai muuhun MCP-työkaluun.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Missä koodi muuttuu</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Think4Ever-työtilassa</td>
<td class="py-3 px-4 text-gray-800 align-top">Paikallisessa kopiossa</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Kustannus</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Think4Ever-krediitit</td>
<td class="py-3 px-4 text-gray-800 align-top">Oma tilauksesi, ei krediittejä</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Ennen seuraavaa katselmusta</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Ei toimia</td>
<td class="py-3 px-4 text-gray-800 align-top">Tuo muutettu koodi uudelleen, muuten katselmus arvioi vanhan koodin.</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="Miten haluat korjata: Claude Code, Cursor, Codex tai Think4Ever-agentit DEV-tilassa" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Valitse oma työkalu tai Think4Ever-agentit.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="Suunnitellut muutokset tiedostoittain, painikkeet Reject ja Confirm and Apply" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Suunnitelma näyttää jokaisen tiedoston. Mikään ei muutu ennen vahvistusta.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Korjaukset eivät ilmesty Emergentiin itsestään.</strong> Agentit eivät tee committia puolestasi. Tallenna korjaukset tekemällä commit ja push <strong>Version Control</strong> -ikkunasta. Jos jatkat kehitystä myös Emergentissä, hae siellä ensin uusin versio GitHubista ennen kuin käytät Save to GitHub -toimintoa uudelleen, jotta kopiot eivät joudu ristiriitaan.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 6: Uusi ajo ja raportin vienti</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Paina <strong>Run again</strong>. Uusi katselmus näyttää, toimivatko korjaukset.</li>
<li>Vertaa uusia pisteitä historian aiempiin ajoihin.</li>
<li>Toista vaiheet 5 ja 6, kunnes olet tyytyväinen tulokseen.</li>
<li>Paina <strong>PDF</strong> viedäksesi raportin ja jakaaksesi sen.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="Raportin yläosa, nuoli kohti Run again -painiketta ja PDF-painike korostettuna" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again ja PDF ovat raportin oikeassa yläkulmassa.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Vaihe 7: Julkaise sovellus</h2>

<p class="mt-4">Sovelluksesi ei ole vielä verkossa. Avaa <strong>Publish App</strong> (Dev Modessa se on <strong>Run</strong>-valikossa; Design Modessa kohdassa <strong>MCP &amp; Tools</strong>), valitse osoite ja paina <strong>Publish</strong>. Se kestää minuutin tai kaksi, ja sovellus toimii HTTPS-yhteydellä. Jos sovelluksesi käyttää Supabasea, yhdistä se samassa ikkunassa. Jokainen säilyttämäsi projekti käyttää 90 krediittiä kuukaudessa; Think Free sisältää yhden projektin ilman kustannuksia.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Hyvä tietää</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Katselmus lukee vain koodia.</strong> Se ei koosta, aja eikä testaa sovellusta eikä näe tietokannan asetuksia. Yli 400 KB:n tiedostoja ei lueta.</li>
<li><strong>Se ei ole SOC 2 -sertifiointi.</strong> Se on näyttö siitä, mitä on tarkistettu. SEC-03, SEC-09, PRIV-01 ja PRIV-02 kattavat kontrolleja, joita SOC 2- ja GDPR-arvioinneissa tarkastellaan.</li>
<li><strong>Se ei korvaa tietoturvaskannausta eikä tunkeutumistestausta.</strong> Käytä niitä raportin rinnalla.</li>
<li><strong>Sen voi automatisoida.</strong> Kutsu <code>POST /v1/projects/{id}/hardening/run</code> tokenilla, jolla on <code>agents:submit</code>-oikeus. Tulosten lukeminen vaatii oikeuden <code>projects:read</code>.</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Kysymyksiä</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kuinka kauan katselmus kestää?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Se riippuu koodista. Esimerkkiraportti kesti 3 minuuttia 45 sekuntia 86 tiedostolla.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kuinka usein se kannattaa ajaa?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Jokaisen korjauskierroksen jälkeen ja ennen jokaista julkaisua.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Onnistuuko tämä Emergentin maksuttomalla tilauksella?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ei. Save to GitHub vaatii maksullisen Emergent-tilauksen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Siirtyvätkö tietueeni ja ladatut tiedostot?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Eivät. Vain koodi tuodaan.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Onko Think4Everillä yhteys Emergent-yritykseen?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ei.</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Lue lisää</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Production Hardening -dokumentaatio</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">Kehittäjäkumppanien ja yhteistyökumppanien lisääminen projektiin</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Sovelluksen rakentaminen aikomuksen pohjalta Think4Everissä</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Vertaile Think4Everiä muihin tekoälysovellusten rakennustyökaluihin</a></li>
</ul>

</section>
