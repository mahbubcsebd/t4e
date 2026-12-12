---
title: "Elävä blueprint käytännössä"
description: "Miten Think4Everin suunnitteluartefakteja käytetään vaiheittain ja rooleittain: vaatimukset, työnkulut, säännöt, tiedot, arkkitehtuuri ja valmiusraportit."
category: "Suunnittelu ja rakentaminen"
readTime: "8 min lukuaika"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Yleiskatsaus</h2>
<p>Jokainen Think4Ever-projekti tuottaa elävän blueprintin: vaatimukset, työnkulut, säännöt, tiedot, arkkitehtuurin ja näkymät, kaikki yhdistettyinä ja tarkasteltavina. <strong>Tämä opas kertoo, mitä näillä artefakteilla tehdään sen jälkeen, kun ne on tuotettu</strong>: mitkä niistä ovat tärkeitä kussakin toimitusvaiheessa, kenen kannattaa avata mikäkin niistä ja mitä ne säästävät tiimiltä.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Toimituspolku:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Liiketoimintatavoite</span>
<span class="text-gray-400">tai</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Olemassa oleva koodi</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Elävä blueprint</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Rakentaminen millä tahansa agentilla</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Todennus ja koventaminen</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Turvallinen muuttaminen</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tekoäly teki koodista halpaa. Blueprint pitää sen oikeana.</h2>

<p>Koodausagentit toimivat sen pohjalta, mitä niiden istunnossa sattuu olemaan. Ihmiset näkevät kukin oman siivunsa järjestelmästä. Think4Everin suunnitteluartefaktit ovat yhteinen tietolähde, jota molemmat lukevat, jotta vaatimuskatselmuksessa tehty päätös on täsmälleen sama, jota vasten agentti rakentaa kolme viikkoa myöhemmin.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Selkeys</h3>
<p class="text-sm text-gray-600">Kaikki näkevät saman järjestelmän omaan rooliinsa sopivassa näkymässä: työnkulun analyytikolle, ERD-kaavion kehittäjälle, valmiuspisteet johdolle.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Johdonmukaisuus</h3>
<p class="text-sm text-gray-600">Jokainen agentti ja jokainen kehittäjä rakentaa saman katselmoidun määrittelyn pohjalta, joka tuodaan MCP:n kautta Claude Codeen, Cursoriin, Codexiin tai Think4Everin omiin agentteihin.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Hallinta</h3>
<p class="text-sm text-gray-600">Muutokset tarkistetaan ensin hyväksyttyjä sääntöjä ja työnkulkuja vasten, jotta ristiriita näkyy katselmuksessa eikä tuotannossa.</p>
</div>
</div>

<p class="mt-4">Samat artefaktit syntyvät riippumatta siitä, aloitetaanko yhdellä lauseella liiketoimintatavoitetta (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Suunnittele tavoitteesta</a>) vai koodivarastosta (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analysoi olemassa oleva koodi</a>). Juuri tämä tekee niistä hyödyllisiä koko elinkaaren ajan: uudet toteutukset ja perityt järjestelmät kuvataan samalla tavalla.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Mitä blueprint sisältää ja mihin kysymykseen kukin osa vastaa</h2>

<p>Kolmetoista artefaktia viidessä ryhmässä. Jokainen kortti kertoo kysymyksen, jonka se ratkaisee, miten sitä käytetään ja kuka siitä hyötyy eniten.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Tavoite <span class="text-sm font-normal text-gray-500 ml-2">Mitä olemme rakentamassa ja kenelle?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Vaatimukset</h4>
<span class="text-xs text-gray-500">välilehti &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Sovimmeko tavoitteesta ennen kuin kukaan kirjoitti koodia?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sisältää</strong> Tavoitteet, käyttäjäroolit, eepokset, ominaisuudet ja käyttäjätarinat, jotka ThinkBrain tuottaa tavoitteen ja vastausten pohjalta hyväksyttäviksi.</div>
<div><strong class="text-gray-900 block font-semibold">Käytä tähän</strong> Poista valinta laajuudesta, jota ei haluta, lukitse MVP ja anna jokaiselle myöhemmälle artefaktille yksi lähde, josta se johdetaan.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Kohderyhmä:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Liiketoimintavastaava</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Johto</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Konseptikartta</h4>
<span class="text-xs text-gray-500">välilehti &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Mitkä ovat suuret kokonaisuudet ja miten ne kytkeytyvät toisiinsa?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sisältää</strong> Konseptilohkot jokaiselle näkymälle ja rakennuspalikalle moduuleittain ryhmiteltyinä; jokaisessa on selkokielinen tiivistelmä, kentät, toiminnot, yhteydet ja tiekarttavaihe.</div>
<div><strong class="text-gray-900 block font-semibold">Käytä tähän</strong> Tarkista, että suunnitelma on toiminnallisesti kattava, kartoita riippuvuudet ja perehdytä uusi jäsen lukematta koodia.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Kohderyhmä:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arkkitehti</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kehittäjä</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Liiketoimintavastaava</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Toiminnallinen arkkitehtuuri</h4>
<span class="text-xs text-gray-500">välilehti &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Mitä tämä sovellus todella tekee alusta loppuun?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sisältää</strong> Kaikki näkymät ja työnkulut kuvattuina päästä päähän yhtenä sovelluskonseptina.</div>
<div><strong class="text-gray-900 block font-semibold">Käytä tähän</strong> Esittele koko tuote sidosryhmille yhdessä näkymässä tai ymmärrä peritty sovellus avaamatta koodia.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Kohderyhmä:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Liiketoimintavastaava</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkkitehti</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kumppani</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Toiminta <span class="text-sm font-normal text-gray-500 ml-2">Miten sen tulee toimia, ja minkä on aina pidettävä paikkansa?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Liiketoimintaprosessit</h4>
<span class="text-xs text-gray-500">välilehti &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Mitä tapahtuu vaihe vaiheelta, kun käyttäjä tekee näin?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sisältää</strong> Kukin prosessi käynnistimestä lopputulokseen: toimijat, numeroidut vaiheet, päätökset, onnistumis- ja virhepolut sekä käsiteltävät tiedot.</div>
<div><strong class="text-gray-900 block font-semibold">Käytä tähän</strong> Havaitse käyttökokemuspuutteet ennen rakentamista ja johda testiskenaariot suoraan onnistumis- ja virhepoluista.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Kohderyhmä:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Liiketoimintavastaava</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kehittäjä</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Liiketoimintasäännöt</h4>
<span class="text-xs text-gray-500">välilehti &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Mikä logiikka ohjaa liiketoimintaa koodista riippumatta?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sisältää</strong> Selkokielinen kuvaus ja lyhyt lauseke, sääntötyyppi, vakavuus, tiekarttavaihe, linkitetyt objektit ja työnkulut sekä toiminta rikkomustilanteessa.</div>
<div><strong class="text-gray-900 block font-semibold">Käytä tähän</strong> Käy läpi liiketoiminnan omistajan kanssa, tunnista kirjoittamaton logiikka ja tarkista ehdotetut muutokset hyväksyttyä tavoitetta vasten.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Kohderyhmä:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Liiketoimintavastaava</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Tietoturva</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kehittäjä</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Roolit ja käyttöoikeudet</h4>
<span class="text-xs text-gray-500">välilehti &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Kuka näkee ja saa tehdä mitäkin?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sisältää</strong> Käyttäjätyypit ja sallitut toiminnot, jotka muodostavat pääsynhallintaluettelon käyttöliittymälle ja rajapinnoille.</div>
<div><strong class="text-gray-900 block font-semibold">Käytä tähän</strong> Lukitse käyttöoikeudet ennen koodin olemassaoloa ja testaa sekä auditoi niitä vasten.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Kohderyhmä:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Tietoturva</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkkitehti</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Rakenne <span class="text-sm font-normal text-gray-500 ml-2">Mistä se koostuu ja minne tiedot kulkevat?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Tieto-objektit</h4>
<span class="text-xs text-gray-500">välilehti &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Mitkä ovat tämän järjestelmän entiteetit?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sisältää</strong> Entiteetit kenttineen, tyyppeineen ja avaimineen sekä relaatiot (esimerkiksi lemmikki kuuluu kategoriaan; tilaukset lemmikkiä kohden).</div>
<div><strong class="text-gray-900 block font-semibold">Käytä tähän</strong> Anna jokaiselle agentille todellinen tietomalli, jotta yksikään niistä ei keksi omaansa.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Kohderyhmä:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Kehittäjä</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkkitehti</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Integraatiokartat ja API:t</h4>
<span class="text-xs text-gray-500">välilehti &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Minkä kanssa keskustelemme järjestelmän ulkopuolella?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sisältää</strong> Ulkoiset järjestelmät (maksut, tekoälymallit, identiteetinhallinta), tiedonvaihtopisteet, API-päätepisteet, elinkaaritapahtumat ja asetukset.</div>
<div><strong class="text-gray-900 block font-semibold">Käytä tähän</strong> Tunnista kolmansien osapuolten riskit ja rajapintamuutokset ajoissa sekä suunnittele ympäristöt.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Kohderyhmä:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arkkitehti</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Tietoturva</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kehittäjä</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Tekninen arkkitehtuuri ja kaaviot</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Miten se on rakennettu ja miten tieto liikkuu?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sisältää</strong> Lähdetiedostoihin linkitetyt komponentit kerroksittain sekä kaaviot (ERD, DFD, tietoturva, infra, sekvenssi, teknologiastack).</div>
<div><strong class="text-gray-900 block font-semibold">Käytä tähän</strong> Katselmoi suunnittelupäätökset, perehdytä auditoijat ja pidä kaaviot pysyvästi koodin tasalla.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Kohderyhmä:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arkkitehti</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Tietoturva</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Johto</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Kokemus <span class="text-sm font-normal text-gray-500 ml-2">Mitä käyttäjät näkevät?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Käyttöliittymäsuunnitelmat</h4>
<span class="text-xs text-gray-500">välilehti &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Onko tämä se tuote, jonka hyväksyimme, ennen kuin maksamme sen rakentamisesta?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sisältää</strong> Yksi näkymä konseptilohkoa kohden, kaikkien näkymien interaktiivinen esikatselu, työpöytä-, tabletti- ja mobiilinäkymät sekä suora muokkaus osoittamalla.</div>
<div><strong class="text-gray-900 block font-semibold">Käytä tähän</strong> Hanki hyväksyntä ulkoasulle ja työnkululle ajoissa; koodausagentit rakentavat näkymä kerrallaan suunnitellun käyttöliittymän mukaan.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Kohderyhmä:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Liiketoimintavastaava</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kehittäjä</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Johto</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Toimitus ja varmistus <span class="text-sm font-normal text-gray-500 ml-2">Mitä julkaistaan, missä järjestyksessä ja onko se valmista?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Vaatimusdokumentit</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Mitä lähetetään sidosryhmälle, joka ei kirjaudu sisään?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sisältää</strong> Konseptitiivistelmän, toiminnallisen määrittelyn, teknisen määrittelyn ja tietokantasuunnitelman, jotka muodostetaan uudelleen elävästä blueprintistä.</div>
<div><strong class="text-gray-900 block font-semibold">Käytä tähän</strong> Toimita rahoittajille, asiakkaille ja auditoijille viralliset määrittelyt, jotka vastaavat todellista toteutusta.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Kohderyhmä:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Johto</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kumppani</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Liiketoimintavastaava</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Tiekarttavaiheet ja toteutussuunnitelma</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Mitä rakennetaan ensin ja kuka sen rakentaa?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sisältää</strong> Suunnittelusta johdetut vaiheet ja katselmoitavan suunnitelman, jonka jokaisessa vaiheessa nimetään sivut, API:t, agentti ja kohdenäkymä.</div>
<div><strong class="text-gray-900 block font-semibold">Käytä tähän</strong> Julkaise osissa, hyväksy suunnitelma ennen ajon käynnistämistä ja seuraa etenemistä vaihe vaiheelta.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Kohderyhmä:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Liiketoimintavastaava</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkkitehti</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Johto</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Tuotantovalmiusraportti</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Onko tämä turvallista antaa oikeiden käyttäjien käsiin?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Sisältää</strong> 39 tarkistusta 9 pilarissa, löydökset, valmiuspisteet ja arvosanan A&ndash;E sekä Fix findings -luovutuksen MCP:n kautta.</div>
<div><strong class="text-gray-900 block font-semibold">Käytä tähän</strong> Aseta julkaisuportti, priorisoi korjaukset vakavuuden mukaan ja säilytä todisteet siitä, mitä on auditoitu.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Kohderyhmä:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Tietoturva</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Johto</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkkitehti</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Mikä artefakti ansaitsee paikkansa missäkin vaiheessa</h2>

<p>Blueprint ei ole suunnitteluvaiheen dokumentti, joka laitetaan hyllylle. Useimmat artefaktit jatkavat työskentelyä rakentamisen, testauksen ja muutosten läpi.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Selite:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Ensisijainen:</strong> artefakti ohjaa päätöksiä tässä vaiheessa
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Tukeva:</strong> tarkistetaan tai käytetään vertailukohtana
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Artefakti</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Kartoitus ja määrittely</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Suunnittelu</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Rakentaminen</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Testaus ja todennus</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Julkaisu ja koventaminen</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Ylläpito ja muutokset</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Vaatimukset</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Konseptikartta</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Toiminnallinen arkkitehtuuri</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Liiketoimintaprosessit</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Liiketoimintasäännöt</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Roolit ja käyttöoikeudet</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Tieto-objektit</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Integraatiokartat ja API:t</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Tekninen arkkitehtuuri ja kaaviot</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Käyttöliittymäsuunnitelmat</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Vaatimusdokumentit</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Tiekartta ja toteutussuunnitelma</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Tuotantovalmiusraportti</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Tukeva"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Ensisijainen"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kuusi hetkeä, jolloin blueprint maksaa itsensä takaisin</h2>

<p>Kussakin vaiheessa kuvataan käsillä oleva tilanne, avattavat artefaktit, niille tehtävät toimenpiteet ja tiimille palautuva hyöty. Kuvakaappaukset ovat aidoista Think4Ever-projekteista; klikkaamalla kuvaa se avautuu suurempana.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Vaihe 1 &middot; Kartoitus ja määrittely</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Muutetaan liiketoimintatavoite laajuudeksi, jonka kaikki allekirjoittavat</h3>
<p class="text-sm italic text-gray-600 mb-4">Käytössä on idea, briiffi tai Jira-backlog sekä huoneellinen ihmisiä, joilla jokaisella on hieman erilainen mielikuva lopputuloksesta.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Kirjoittakaa tavoite tuloksena.</strong> &ldquo;Asiakkaat voivat pyytää hyvityksiä, esihenkilöt käsittelevät poikkeukset ja jokainen päätös pysyy asiakkaalle näkyvissä.&rdquo; Liittäkää mukaan määrittelyt tai tuokaa ne Jirasta, jos sellaiset on.</li>
<li><strong>Vastatkaa ThinkBrainin kysymyksiin</strong> vaatimusten analyysissä (Requirements Analysis). Käyttäkää kohtaa <em>Let AI decide</em> epävarmoissa kohdissa ja tarkistakaa tekoälyn valinta myöhemmin.</li>
<li><strong>Käykää tuotetut vaatimukset läpi</strong> yhdessä: tavoitteet, roolit, eepokset ja käyttäjätarinat. Poistakaa valinta laajuuden ulkopuolelle jäävistä kohdista ja valitkaa Approve &amp; Build.</li>
<li><strong>Lukekaa liiketoimintasäännöt ääneen</strong> liiketoiminnan omistajan kanssa. Ne ovat päätöksiä, jotka jäävät useimmiten sanomatta ääneen.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Mitä tästä saadaan</span>
Hyväksytty, selkokielinen määrittely tuotteesta, josta jokainen myöhempi artefakti ja jokainen agentti johdetaan. Näkemyserot nousevat esiin katselmuksessa, eivät sprinttidemossa.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Sovelluksen suunnittelunäkymä, jossa kysytään mitä sovelluksen tulee saavuttaa, liiketoimintatavoitekenttä ja valmiit ratkaisumallit" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Aloitus lopputuloksesta.</strong> Tavoitekenttä sekä 299 valmista ratkaisusuunnitelmaa lähtökohdaksi.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Vaatimusten katselmusnäkymä, jossa on lueteltu tuotetut käyttäjätarinat valintaruutuineen sekä Approve and Build -painike" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Hyväksyntä ennen rakentamista.</strong> Roolit, eepokset ja käyttäjätarinat, joista jokaisen voi valita mukaan tai jättää pois.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Vaihe 2 &middot; Suunnittelu</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Koko järjestelmä näkyviin ennen kuin rakentamisesta maksetaan</h3>
<p class="text-sm italic text-gray-600 mb-4">Vaatimukset on hyväksytty. Nyt ratkaistaan, onko suunnitelma kattava, johdonmukainen ja rakennettavissa.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Avatkaa Concept Ready -yhteenveto.</strong> Se laskee yhteen luodut osat: konseptilohkot, tieto-objektit, työnkulut, säännöt, integraatiot ja roolit.</li>
<li><strong>Käykää läpi liiketoimintaprosessit</strong> pääpolkujen osalta. Varmistakaa, että jokaisella päätöksellä on sekä onnistumis- että virhepolku ja että jokainen vaihe käsittelee oikeita tietoja.</li>
<li><strong>Tuottakaa käyttöliittymänäkymät</strong>, yksi kutakin konseptilohkoa kohden, ja valitkaa Preview Designs klikataksenne tuotteen läpi prototyyppinä.</li>
<li><strong>Katselmoikaa arkkitehtuuri ja tieto-objektit</strong> teknisen johtajan kanssa. Korjatkaa puutteet tässä vaiheessa keskustelulla tai suoralla muokkauksella, kun se on vielä edullista.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Mitä tästä saadaan</span>
360 asteen näkymä sovellukseen ennen kehitystyötä: liiketoimintatavoite, tekninen määrittely, ulkoasu ja toiminnalliset työnkulut kytkettyinä niin, että muutos yhdessä näkyy muissa.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Concept Ready -valintaikkuna konseptikartan päällä, jossa luetellaan konseptilohkojen, tieto-objektien, työnkulkujen, sääntöjen, integraatioiden ja roolien määrät" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> Eläkesuunnitteluesimerkissä 75 blueprint-kohdetta yhdestä tavoitekappaleesta.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Business flows -kaavio, joka esittää prosessin vaiheet ja haarat" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Liiketoimintaprosessit</strong> päätöksineen ja tietoineen vaiheittain.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="UI Designs -välilehti, jossa on ruudukko tuotettuja näkymiä" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Käyttöliittymäsuunnitelmat,</strong> yksi näkymä konseptilohkoa kohden.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Vaihe 3 &middot; Rakentaminen</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Annetaan jokaiselle koodausagentille sama katselmoitu määrittely</h3>
<p class="text-sm italic text-gray-600 mb-4">Koodin kirjoittaminen alkaa, mahdollisesti useiden ihmisten ja useiden agenttien toimesta samanaikaisesti.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Valitkaa tekijä.</strong> Think4Ever-agentit alustalla tai Claude Code, Cursor, Codex ja muut MCP-työkalut omalla tilauksella. Blueprint on koneluettava määrittely kummallakin tavalla.</li>
<li><strong>Yhdistäkää agentti kerran</strong> MCP &amp; Tools -näkymän kautta. Sen jälkeen agentti lukee konseptit, työnkulut, säännöt, tieto-objektit ja näkymät arvailun sijaan.</li>
<li><strong>Suunnitelkaa tiekarttavaiheittain.</strong> Valitkaa vain nyt rakennettavat vaiheet, klikatkaa Draft plan ja tarkistakaa jokaisen vaiheen sivut, API:t, tiedot, agentti ja kohdenäkymä ennen valintaa Confirm and run.</li>
<li><strong>Rakentakaa näkymä kerrallaan</strong> suunnitellun käyttöliittymän mukaisesti. Tiimit, jotka ohittavat käyttöliittymäsuunnittelun, antavat koodaustyökalun keksiä näkymät itse, ja lopputulos näkyy.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Mitä tästä saadaan</span>
Agentit toteuttavat määritellyn järjestelmän sen sijaan, että ne keksisivät sen. Eräässä Claude Code -istunnossa agentti haki Think4Everistä 23 entiteetin ERD-kaavion ja nimetyt säännöt ja koodasi niitä vasten ilman uudelleenselittämistä.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Toteutussuunnitelman tarkistusnäkymä, jossa luetellaan rakennusvaiheet sivuineen, API-rajapintoineen ja agentteineen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Suunnitelman tarkistus.</strong> Jokainen vaihe kertoo, mitä se rakentaa ja mikä agentti sen tekee. Mitään ei suoriteta ennen vahvistusta.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Toteutustavan valintaikkuna, jossa vaihtoehtoina Claude Code, Cursor, Codex ja Think4Ever Agents" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Oma agentti, yhteinen blueprint.</strong> Ulkoiset työkalut eivät kuluta Think4Ever-krediittejä.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Think MCP Server yhdistettynä Claude Codeen, Codexiin, Cursoriin, VS Codeen, Gemini CLI:hin ja Deviniin" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> tarjoilee blueprintin mille tahansa MCP-asiakasohjelmalle.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Vaihe 4 &middot; Testaus ja todennus</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Testataan hyväksyttyä suunnitelmaa vasten, ei koodattua toteutusta</h3>
<p class="text-sm italic text-gray-600 mb-4">Sovellus toimii. Toimiva sovellus on rakentamisen tulos, ei todiste siitä, että kaikki vaatimukset täyttyvät.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Muuntakaa työnkulut testiskenaarioiksi.</strong> Jokaisen työnkulun käynnistin, toimijat, vaiheet ja virhepolut muodostavat valmiin testirungon.</li>
<li><strong>Testatkaa jokaisen säännön rikkomuspolku.</strong> Säännöt määräävät täsmälleen, mitä rikkomuksesta seuraa (hylätään tilakoodilla 400, todennetaan uudelleen, muotoillaan uudelleen), joten odotettu tulos on jo kirjoitettu valmiiksi.</li>
<li><strong>Tarkistakaa pääsyoikeudet rooleja ja käyttöoikeuksia vasten,</strong> yksi rooli kerrallaan.</li>
<li><strong>Verratkaa rakennettuja näkymiä käyttöliittymäsuunnitelmiin</strong> ja kirjatkaa poikkeamat tehtäviksi blueprintin konteksti liitettynä.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Mitä tästä saadaan</span>
Jäljitettävä yhteys hyväksytystä säännöstä testitulokseen. Think4Everin oman sivuston esimerkki: 24 tunniksi hyväksytty mutta 48 tunniksi toteutettu hyvitysaika nousee esiin ennen julkaisua, ei asiakasvalituksen jälkeen.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Liiketoimintasääntöjen luettelo, jossa näkyvät säännön tyyppi, vakavuus, vaihe, lauseke, linkitetyt objektit ja työnkulut sekä toiminta rikkomustilanteessa" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Liiketoimintasäännöt, Petstore.</strong> &ldquo;Username is the unique business key&rdquo;: lauseke <code>!exists(user, user.username)</code>, linkitetty rekisteröintiin ja profiiliin, hylätään tilakoodilla 400 rikkomustilanteessa.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Liiketoimintaprosessin tietopaneeli, jossa ovat käynnistin, toimijat ja numeroidut vaiheet" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Prosessin tiedot.</strong> Pet Search &amp; Discovery: validoi tila, suorita haku, palauta lista tai 400. Siinä on valmis testitapaus.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Vaihe 5 &middot; Julkaisu ja koventaminen</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Päätetään julkaisusta näytön perusteella</h3>
<p class="text-sm italic text-gray-600 mb-4">Jonkun on hyväksyttävä julkaisu. Nykyisin päätös tehdään usein näppituntumalla koodista, jota kukaan ei ole katselmoinut kokonaan.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Ajetaan Production Hardening.</strong> Yksi tarkastusagentti pilaria kohden lukee konseptin, tiedostopuun ja koodin ja pisteyttää 39 tarkistusta.</li>
<li><strong>Luetaan tiivistelmä ensin.</strong> Se nimeää kiireellisimmän korjauksen selkokielellä ennen tarkistuslistaa.</li>
<li><strong>Klikataan Fix findings</strong>, jolloin epäonnistuneet tarkistukset välitetään Think4Ever-agenteille tai omalle agentille MCP:n kautta, ja ajetaan tarkistus uudelleen.</li>
<li><strong>Rakennetaan vaatimusdokumentit uudelleen</strong>, jotta rahoittajalle, asiakkaalle tai auditoijalle toimitettavat määrittelyt vastaavat julkaisua.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Mitä tästä saadaan</span>
Valmiuspisteet, arvosana ja löydösluettelo, jonka voi viedä talteen kokoushuoneessa annetun vakuuttelun sijaan.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Natterin tuotantovalmiusraportti, jossa pisteet 57, arvosana D, 2 hylättyä, 15 varoitusta, 5 läpäistyä ja tietoturvan tarkistuslista" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Natter-valmiusraportti.</strong> 86 tiedostoa tarkastettu alle kuudessa minuutissa: pisteet 57, arvosana D. Tärkein löydös, SEC-03, on puuttuva palvelinpuolen valtuutus: kuka tahansa kirjautunut käyttäjä saattoi esiintyä kenä tahansa.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Requirements Documents -sivu, jossa kortit Concept Summary, Functional Specification, Technical Specification ja Database Design" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Vaatimusdokumentit,</strong> joissa jokaisessa on Open ja Rebuild -toiminnot nykyisestä blueprintistä uudelleen luomista varten.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Vaihe 6 &middot; Ylläpito ja muutokset</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Muutetaan olemassa olevaa järjestelmää rikkomatta sitä</h3>
<p class="text-sm italic text-gray-600 mb-4">Sovellus on tuotannossa tai peritty muualta, ja sen kirjoittaneet ihmiset ovat ehkä jo lähteneet. Jokainen muutos on riski.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Kartoitetaan koodi.</strong> Valitaan Analyze existing code sekä koodivarasto ja haara. Lähdekoodivarastoa ei muuteta.</li>
<li><strong>Perehdytetään tiivistelmien avulla.</strong> Uudet tiimin jäsenet lukevat ensin näkymätiivistelmät ja liiketoimintaprosessit, sen jälkeen arkkitehtuurin. Se on huomattavasti nopeampaa kuin koodin lukeminen.</li>
<li><strong>Suunnitellaan muutos blueprintissä.</strong> Muokataan lohkoa, sen kohteita, yhteyksiä tai vaihetta ja tarkistetaan sitten, mihin työnkulkuihin, sääntöihin ja objekteihin se vaikuttaa.</li>
<li><strong>Skannataan uudelleen ulkoisten muutosten jälkeen.</strong> Jos koodi on muuttunut Think4Everin ulkopuolella, uusi skannaus tuo blueprintin takaisin ajan tasalle.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Mitä tästä saadaan</span>
Palautettu dokumentaatio järjestelmille, joilla ei sellaista ollut, nopeampi perehdytys sekä muutokset, joiden vaikutukset tarkistetaan ennen vientiä tuotantoon.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="OpenAPI Petstoren näkymä- ja lohkoarkkitehtuuri ryhmiteltynä moduuleihin asiakaspolun kanssa" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore kartoitettuna koodista.</strong> Neljä moduulia ja asiakaspolku: valtuuta, selaa, tarkastele lemmikkiä, tee tilaus ja hallinnoi sitä.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Sovelluksen tekninen arkkitehtuuri, jossa komponentit on ryhmitelty kerroksittain" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Tekninen arkkitehtuuri</strong> kerroksittain, jokainen lohko linkitettynä tiedostoihinsa.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Edit Block -valintaikkuna vaiheineen, kohteineen ja yhteyksineen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Lohkon muokkaus</strong>: vaihe, kohteet ja yhteydet.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Sama blueprint, eri ensimmäinen klikkaus</h2>

<p>Rooliprofiilit noudattavat projektin arvolupaus- ja erottautumisluonnosta. Jokainen kortti kertoo, mitä henkilö todella kysyy, mitkä artefaktit avataan ensin, lyhyen työrutiinin ja mitä hän voi sen jälkeen todentaa.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Yritysjohto &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Saammeko hallinnan ja tuoton sille, mitä käytämme tekoälykehitykseen?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Avataan ensin:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Tuotantovalmiusraportti</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Vaatimusdokumentit</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Tiekarttavaiheet</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Tarkistakaa jokaisen julkaisuehdokkaan valmiuspisteet ja arvosana.</li>
<li>Lukekaa sponsoroimienne hankkeiden konseptitiivistelmä.</li>
<li>Pyytäkää tiekarttavaiheet ennen budjettipäätöstä, älkää sen jälkeen.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Lopputulos:</strong> Yksi hallinnoitu tietue tiimien, toimittajien ja agenttien välillä; osaaminen, joka pysyy yrityksessä; valmis näyttö auditoijien tai asiakkaiden kysyessä.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Skaalatkaa tekoälykehitystä menettämättä hallintaa siitä, mitä rakennetaan.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Liiketoimintavastaava &middot; Tuoteomistaja, BA, toimitusjohtaja</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Vastaako julkaistava versio sitä, minkä hyväksyimme?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Avataan ensin:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Vaatimukset</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Liiketoimintaprosessit</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Liiketoimintasäännöt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Käyttöliittymäsuunnitelmat</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Hyväksykää vaatimukset ja poistakaa valinta laajuuden ulkopuolelle jäävistä kohdista.</li>
<li>Käykää päätyönkulut läpi ja klikkailkaa käyttöliittymän esikatselu sidosryhmien kanssa.</li>
<li>Tarkistakaa kunkin säännön vakavuus ja rikkomustoiminta, hyväksykää sitten toteutussuunnitelma vaiheittain.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Lopputulos:</strong> Julkaistava versio vastaa hyväksyttyä, myöhäisiä yllätyksiä tulee vähemmän ja säännöstä koodiin kulkee jäljitettävä linja.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Hyväksykää tavoite. Varmistukaa, että se rakennettiin.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Arkkitehti &middot; Tekninen johtaja</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Miten pidän suunnitelman ehjänä, kun kymmenen agenttia kirjoittaa koodia?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Avataan ensin:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Tekninen arkkitehtuuri</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Tieto-objektit</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Integraatiokartat</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Konseptikartta</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Katselmoikaa arkkitehtuuri kerroksittain ja ERD-kaavio ennen rakentamisen alkua.</li>
<li>Yhdistäkää tiimin agentit MCP:n kautta, jotta ne lukevat samoja rajapintasopimuksia.</li>
<li>Tarkistakaa vaikutukset blueprintissä ennen muutoksen hyväksymistä; ajakaa koventaminen ennen jokaista julkaisua.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Lopputulos:</strong> Arkkitehtuuri, jota noudatetaan dokumentoinnin lisäksi käytännössä, sekä turvallinen refaktorointi ja perittyjen järjestelmien modernisointi.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Arkkitehtuurinne jalkautettuna jokaiselle agentille.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Kehittäjä</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Miksi tätä tuotetta täytyy selittää uudelleen jokaiselle agentille?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Avataan ensin:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Konseptikartta ja tiivistelmät</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Tieto-objektit</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Liiketoimintasäännöt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Käyttöliittymäsuunnitelmat</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Yhdistäkää Claude Code, Cursor tai Codex projektiin kerran.</li>
<li>Pyytäkää agenttia hakemaan konsepti, tietomalli ja säännöt ennen koodin kirjoittamista.</li>
<li>Perityssä koodivarastossa kannattaa lukea lohkojen tiivistelmät ja työnkulut ensin.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Lopputulos:</strong> Vähemmän toistuvia kehotteita ja korjaustyötä, agentit lopettavat tietomallien keksimisen ja vieraaseen koodiin perehdytään lukematta sitä rivi riviltä.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Lopettakaa tuotteen selittäminen uudelleen jokaiselle agentille.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Tietoturva &middot; Riskit ja vaatimustenmukaisuus</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Mitä tämän oli tarkoitus tehdä, ja pystynkö todistamaan, että se tekee niin?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Avataan ensin:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Liiketoimintaprosessit</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Liiketoimintasäännöt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Roolit ja käyttöoikeudet</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Valmiusraportti</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Johtakaa testitapaukset työnkulkujen virhepoluista ja sääntörikkomuksista.</li>
<li>Testatkaa pääsyoikeudet yksi rooli kerrallaan käyttöoikeusmatriisia vasten.</li>
<li>Käyttäkää DFD-kaavioita, tietoturvakaavioita ja koventamisraporttia katselmusnäyttönä.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Lopputulos:</strong> Dokumentaatio, tietovirrat ja linkitetyt säännöt koodille, jota tiimi ei itse kirjoittanut, sekä vakavuuden mukaan järjestetyt löydökset.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Katselmoikaa koko järjestelmä, älkää vain muutosta.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Konsultointi- ja toimituskumppani</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Miten toimitan hallinnoidun lopputuloksen ja luovutan sen siististi eteenpäin?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Avataan ensin:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Toiminnallinen arkkitehtuuri</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Vaatimusdokumentit</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Toteutussuunnitelma</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Kartoittakaa asiakkaan olemassa oleva järjestelmä ensimmäisellä viikolla.</li>
<li>Sopikaa laajuudesta ja vaiheista blueprintin pohjalta, ei kalvoissa.</li>
<li>Luovuttakaa blueprint ja uudelleen muodostetut määrittelyt koodin mukana.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Lopputulos:</strong> Toistettava toimitusmalli, jota voidaan myydä lopputuloksena ja jossa osaaminen siirtyy siististi asiakkaalle.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Ymmärrä, koodaa määrittelyksi, rakenna, hallinnoi.&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kolme projektia alusta loppuun</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Tavoitteesta</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Tekoälypohjainen eläkesuunnittelija</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Yksi kappale tekstiä: henkilökohtainen eläkesuunnittelusovellus, joka neuvoo kuin ammattimainen sijoituspankkiiri. Kattavan kartoituksen ja yhden hyväksynnän jälkeen ThinkBrain tuotti alla olevan blueprintin.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">lohkoa</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">tieto-objektia</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">työnkulkua</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">sääntöä</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">integraatiota</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">roolia</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 näkymää kirjautumisesta skenaariomallinnukseen ja hallintakonsoliin kolmessa tiekarttavaiheessa. Agentit veivät 22-vaiheisen suunnitelman julkaisuun asti.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">Olemassa olevasta koodista</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Julkinen Spring Boot -API lemmikeille, tilauksille ja käyttäjille, tuotu GitHubista (26 tiedostoa). Kukaan ei ollut kirjoittanut suunnitteludokumenttia; Think4Ever palautti sen koodista.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">näkymää</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">työnkulkua</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">sääntöä</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">objektia</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">roolia</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">moduulia</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Säännöt kuten &ldquo;Username is unique&rdquo; ja &ldquo;Session token expires after 1h&rdquo; palautettiin suoraan selkokielisiksi vahvistettavaksi.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Tuotannon koventaminen</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Natter-viestisovellus</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Lovablella rakennettu React-viestikäyttöliittymä. Se näytti valmiilta. Valmiustarkistus kertoi toista.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">valmius</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">arvosana</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">tiedostoa</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">hylätty</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">varoitusta</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">läpäisty</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Identiteetti tuli kokonaan asiakassovellukselta, joten kuka tahansa saattoi esiintyä kenä tahansa. Välitettiin suoraan agentille Fix findings -toiminnolla.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Projektin rakennekartta täyttymässä osa-alueittain koodianalyysin aikana" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Rakennekartta</strong> täyttymässä osa-alueittain Petstorea analysoitaessa.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Selkokielinen tiivistelmä näkymästä: mihin se sijoittuu ja kuka sitä käyttää" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Lohkon tiivistelmä</strong>: mitä tässä voi tehdä, kuka sitä käyttää ja mitä on hyvä tietää.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Tieto-objektit Pet, User, Order, Category ja Tag relaatioineen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Tieto-objektit</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Technical Diagrams -galleria, jossa pino-, tietoturva-, infrastruktuuri-, ERD-, DFD- ja muut kaaviokortit" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Tekniset kaaviot</strong> -galleria (Dev-tila).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Mikä muuttuu, kun suunnitteluartefaktit ovat eläviä</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Vaihe</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Ilman elävää blueprintiä</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Think4Everin artefaktien kanssa</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Aloitus</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Vaatimukset kalvoilla ja tiketeissä, kunkin tiimin tulkitsemana eri tavalla</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Hyväksytyt tavoitteet, roolit, eepokset ja tarinat, joista jokainen myöhempi artefakti johdetaan</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Suunnittelukatselmus</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Kerran piirretty kaavio, joka on vanhentunut jo seuraavassa sprintissä</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Konsepti, työnkulut, tiedot ja näkymät tuotetaan yhdessä ja pidetään yhdistettyinä</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Agentti-istunto</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Jokaisen istunnon alku kuluu tietomallin ja sääntöjen selittämiseen uudelleen</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Agentti hakee tietomallin, säännöt ja näkymät MCP:n kautta ja rakentaa niitä vasten</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Testaus</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Testitapaukset takaisinmallinnetaan kirjoitetusta koodista</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Testitapaukset otetaan hyväksytyistä työnkuluista ja sääntöjen rikkomuspoluista</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Julkaisu</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Julkaisupäätös luottamuksen varassa</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Valmiuspisteet, arvosana ja priorisoidut löydökset sekä agenteille välitetyt korjaukset</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Muutokset ja perehdytys</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Luetaan koodia ja kysytään siltä, kuka on yhä tavoitettavissa</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Luetaan tiivistelmät ja työnkulut, tarkistetaan vaikutukset blueprintissä ja skannataan uudelleen tahdissa pysymiseksi</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Lähteet ja huomautukset</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Artefaktikuvaukset:</strong> think4ever.com-dokumentaatio (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Luo uusi projekti</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Designerin esittely</a>), Think4Everin käyttöopas v1.1 sekä oppaat <a href="/fi/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Rakenna sovellus tavoitteesta Think4Everissä</a>, <a href="/fi/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Muuta olemassa oleva koodi eläväksi blueprintiksi</a> ja <a href="/fi/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Suunnittele Thinkissä, koodaa Claudessa</a>.</li>
<li><strong>Esimerkit ja lukumäärät:</strong> Otettu kyseisistä oppaista, Production Hardening -white paperista (Natter) ja <em>Yksi määrittely, jokainen agentti</em> -white paperista (Claude Code -istunto). 24 vastaan 48 tunnin hyvitysesimerkki on think4ever.comin Miten se toimii -sivulta.</li>
<li><strong>Rooliprofiilit, lopputulokset ja viestit:</strong> Perustuvat projektin arvolupaus- ja erottautumisluonnokseen. Roolikohtaiset rutiinit ja vaihekartta ovat tätä opasta varten laadittuja suosituksia, eivät automatisoitua tuotetoiminnallisuutta.</li>
<li><strong>Kuvakaappaukset:</strong> Teknisten kaavioiden ja vaatimusdokumenttien kuvakaappaukset ovat peräisin käyttöoppaasta ja esittävät aiempaa Dev-tilan käyttöliittymää.</li>
</ul>
</section>

</div>
