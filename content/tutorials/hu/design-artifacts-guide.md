---
title: "A terv munkába állítása"
description: "Hogyan használja a Think4Ever által generált tervezési műtermékeket SDLC-fázis és szerepkör szerint: követelmények, folyamatok, szabályok, adatok, architektúra, felületek."
seoDescription: "A Think4Ever tervezési műtermékeinek használata fázis és szerepkör szerint: követelmények, folyamatok, szabályok, adatok, architektúra, felületek."
category: "Tervezés és építés"
readTime: "8 perc olvasás"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Áttekintés</h2>
<p>Minden Think4Ever-projekt egy Living Blueprintet állít elő: követelményeket, folyamatokat, szabályokat, adatokat, architektúrát és képernyőket, mind összekapcsolva és mind átnézhetően. <strong>Ez az útmutató arról szól, mit kezdjen ezekkel a műtermékekkel, ha már megvannak</strong>: melyek számítanak a szállítás egyes fázisaiban, ki melyiket nyissa meg, és mennyit takarít meg a csapatnak.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Szállítási út:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Üzleti szándék</span>
<span class="text-gray-400">vagy</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Meglévő kód</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Living Blueprint</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Építés bármely ügynökkel</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Ellenőrzés és megerősítés</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Biztonságos módosítás</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Az MI olcsóvá tette a kódot. A terv helyessé teszi.</h2>

<p>A kódolóügynökök abból dolgoznak, ami a munkamenetükben van. Az emberek mind a rendszer egy-egy szeletét látják. A Think4Ever tervezési műtermékei a közös nyilvántartás, amelyből mindkettő olvas, így az a döntés, amelyet egy követelmény-átvizsgálás során hoztak, ugyanaz, amelyhez egy ügynök három héttel később épít.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Átláthatóság</h3>
<p class="text-sm text-gray-600">Mindenki ugyanazt a rendszert látja, a szerepköréhez illő nézetben: folyamatot az elemző, ERD-t a mérnök, készenléti pontszámot a vezető.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Koherencia</h3>
<p class="text-sm text-gray-600">Minden ügynök és minden fejlesztő ugyanabból az átnézett specifikációból épít, amelyet MCP-n át húznak le a Claude Code-ba, a Cursorba, a Codexbe vagy a Think4Ever saját ügynökeibe.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Kontroll</h3>
<p class="text-sm text-gray-600">A változtatásokat először a jóváhagyott szabályokhoz és folyamatokhoz mérik, így az ütközés az átvizsgálásban derül ki, nem az éles üzemben.</p>
</div>
</div>

<p class="mt-4">Ugyanezek a műtermékek jönnek létre, akár egyetlen mondatnyi üzleti szándékból indul (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Tervezés szándékból</a>), akár tárházból (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Meglévő kód elemzése</a>). Ettől használhatók a teljes életciklus alatt: az új építések és az örökölt rendszerek ugyanúgy lesznek leírva.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Mi van a tervben, és melyik mire válaszol</h2>

<p>Tizenhárom műtermék öt családban. Minden kártya megnevezi a kérdést, amelyet eldönt, hogyan használja, és kinek hasznos a legtöbbet.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Szándék <span class="text-sm font-normal text-gray-500 ml-2">Mit építünk, és kinek?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Követelmények</h4>
<span class="text-xs text-gray-500">fül &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Megegyeztünk a célban, mielőtt bárki kódot írt?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Tartalma</strong> Célok, felhasználói szerepkörök, epikek, funkciók és felhasználói történetek, a ThinkBrain által generálva az Ön célkitűzéséből és válaszaiból, majd Ön által jóváhagyva.</div>
<div><strong class="text-gray-900 block font-semibold">Mire jó</strong> A nem kívánt hatókör kijelölésének megszüntetése, az MVP rögzítése, és egyetlen forrás adása minden későbbi műterméknek, amelyből származik.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Célközönség:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Üzleti menedzser</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Vezető</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Koncepciótérkép</h4>
<span class="text-xs text-gray-500">fül &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Melyek a nagy darabok, és hogyan kapcsolódnak?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Tartalma</strong> Koncepcióblokkok minden képernyőhöz és építőelemhez, modulok szerint csoportosítva, mindegyik közérthető összefoglalóval, mezőkkel, műveletekkel, kapcsolatokkal és ütemterv-fázissal.</div>
<div><strong class="text-gray-900 block font-semibold">Mire jó</strong> Annak ellenőrzése, hogy a terv funkcionálisan teljes-e, a függőségek feltérképezése, és valaki beilleszkedése kód olvasása nélkül.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Célközönség:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Építész</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Fejlesztő</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Üzleti menedzser</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Funkcionális architektúra</h4>
<span class="text-xs text-gray-500">fül &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Mit csinál valójában ez az alkalmazás, az elejétől a végéig?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Tartalma</strong> Minden képernyő és folyamat az elejétől a végéig feltérképezve, egyetlen alkalmazáskoncepcióként.</div>
<div><strong class="text-gray-900 block font-semibold">Mire jó</strong> Az érdekelt felek végigvezetése a teljes terméken egyetlen nézetben, vagy egy örökölt alkalmazás megértése a kód megnyitása nélkül.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Célközönség:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Üzleti menedzser</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Építész</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partner</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Viselkedés <span class="text-sm font-normal text-gray-500 ml-2">Hogyan kell működnie, és minek kell mindig igaznak lennie?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Üzleti folyamatok</h4>
<span class="text-xs text-gray-500">fül &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Mi történik lépésről lépésre, amikor egy felhasználó ezt teszi?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Tartalma</strong> Minden folyamat az indítótól az eredményig: szereplők, számozott lépések, döntések, sikeres és sikertelen ágak, és az érintett adatok.</div>
<div><strong class="text-gray-900 block font-semibold">Mire jó</strong> UX-hiányosságok megtalálása az építés előtt, és tesztforgatókönyvek közvetlen levezetése a sikeres és sikertelen ágakból.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Célközönség:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Üzleti menedzser</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Fejlesztő</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Üzleti szabályok</h4>
<span class="text-xs text-gray-500">fül &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Milyen logika irányítja az üzletet, a kódtól függetlenül?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Tartalma</strong> Közérthető nyelv és rövid kifejezés, szabálytípus, súlyosság, ütemterv-fázis, kapcsolódó objektumok/folyamatok és a megsértés esetén követendő viselkedés.</div>
<div><strong class="text-gray-900 block font-semibold">Mire jó</strong> Átnézés az üzleti tulajdonossal, a senki által le nem írt logika elkapása, és a javasolt módosítások ellenőrzése a jóváhagyott szándékhoz.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Célközönség:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Üzleti menedzser</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Biztonság</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Fejlesztő</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Szerepkörök és jogosultságok</h4>
<span class="text-xs text-gray-500">fül &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Ki mit láthat és tehet?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Tartalma</strong> Felhasználótípusok és engedélyezett műveletek, amelyek a frontend és az API-k hozzáférés-vezérlési listáját alkotják.</div>
<div><strong class="text-gray-900 block font-semibold">Mire jó</strong> A hozzáférés eldöntése a kód létezése előtt, majd ahhoz mérve tesztelés és audit.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Célközönség:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Biztonság</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Építész</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Szerkezet <span class="text-sm font-normal text-gray-500 ml-2">Miből áll, és merre mennek az adatok?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Adatobjektumok</h4>
<span class="text-xs text-gray-500">fül &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Melyek a rendszer főnevei?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Tartalma</strong> Entitások mezőkkel, típusokkal és kulcsokkal, és kapcsolatok (pl. egy háziállat egy kategóriához tartozik; rendelések háziállatonként).</div>
<div><strong class="text-gray-900 block font-semibold">Mire jó</strong> Minden ügynöknek a valódi séma megadása, hogy egyik se találjon ki újat.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Célközönség:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Fejlesztő</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Építész</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Integrációs térképek és API-k</h4>
<span class="text-xs text-gray-500">fül &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Mivel beszélünk a rendszeren kívül?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Tartalma</strong> Külső rendszerek (fizetés, MI-modellek, identitás), adatcsere-pontok, API-végpontok, életciklus-események és konfiguráció.</div>
<div><strong class="text-gray-900 block font-semibold">Mire jó</strong> A harmadik felek kockázatának és a szerződésváltozásoknak a korai észrevétele, és a környezetek tervezése.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Célközönség:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Építész</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Biztonság</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Fejlesztő</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Műszaki architektúra és diagramok</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Hogyan épül fel, és hogyan mozognak az adatok?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Tartalma</strong> Rétegek szerinti összetevők a forrásfájlokhoz kapcsolva, plusz diagramok (ERD, DFD, biztonsági, infrastruktúra-, szekvencia-, verem-).</div>
<div><strong class="text-gray-900 block font-semibold">Mire jó</strong> Tervezési döntések átnézése, auditorok tájékoztatása, és a diagramok tartós szinkronban tartása a kóddal.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Célközönség:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Építész</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Biztonság</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Vezető</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Élmény <span class="text-sm font-normal text-gray-500 ml-2">Mit fognak látni az emberek?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Felhasználói felületek tervei</h4>
<span class="text-xs text-gray-500">fül &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Ez az a termék, amelyet jóváhagytunk, mielőtt kifizetjük az építését?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Tartalma</strong> Egy képernyő koncepcióblokkonként, az összes képernyő interaktív előnézete, asztali/tablet/mobil nézetek, rámutatással kérhető szerkesztések.</div>
<div><strong class="text-gray-900 block font-semibold">Mire jó</strong> A megjelenés és a folyamat korai jóváhagyatása; a kódolóügynökök képernyőről képernyőre építenek a tervezett felülethez.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Célközönség:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Üzleti menedzser</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Fejlesztő</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Vezető</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Szállítás és biztosítás <span class="text-sm font-normal text-gray-500 ml-2">Mit szállítunk, milyen sorrendben, és készen áll?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Követelménydokumentumok</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Mit küldjek az érdekeltnek, aki nem fog bejelentkezni?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Tartalma</strong> Concept Summary, Functional Spec, Technical Spec és Database Design, az élő tervből újragenerálva.</div>
<div><strong class="text-gray-900 block font-semibold">Mire jó</strong> Formális specifikációk átadása szponzoroknak, ügyfeleknek és auditoroknak, amelyek megegyeznek azzal, ami valójában megépült.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Célközönség:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Vezető</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partner</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Üzleti menedzser</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Ütemtervi fázisok és építési terv</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Mit építünk először, és ki építi?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Tartalma</strong> A tervből származtatott fázisok és átnézhető terv, amelyben minden lépés megnevezi az oldalakat, API-kat, ügynököt és a célképernyőt.</div>
<div><strong class="text-gray-900 block font-semibold">Mire jó</strong> Kiadás szeletekben, a terv jóváhagyása bármi futása előtt, és a haladás követése lépésről lépésre.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Célközönség:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Üzleti menedzser</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Építész</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Vezető</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Éles üzemi készenléti jelentés</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&bdquo;Biztonságos ezt valódi felhasználók elé tenni?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Tartalma</strong> 39 ellenőrzés 9 pillér mentén, megállapításokkal, készenléti pontszámmal és A&ndash;E osztályzattal, a Fix findings átadással MCP-n át.</div>
<div><strong class="text-gray-900 block font-semibold">Mire jó</strong> Egy kiadás kapuzása, a javítások súlyosság szerinti rangsorolása, és annak bizonyítékának megőrzése, mit auditáltak.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Célközönség:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Biztonság</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Vezető</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Építész</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Melyik műtermék melyik fázisban hozza meg az árát</h2>

<p>A terv nem olyan tervezési fázisbeli leszállítandó, amely a fiókban végzi. A legtöbb műtermék az építés, a tesztelés és a változtatások során is dolgozik.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Jelmagyarázat:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Elsődleges:</strong> a műtermék itt vezérli a döntéseket
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Támogató:</strong> konzultálnak vele, vagy ahhoz ellenőrzik
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Műtermék</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Felderítés és meghatározás</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Tervezés</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Építés</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Tesztelés és ellenőrzés</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Kiadás és megerősítés</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Üzemeltetés és változtatás</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Követelmények</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Koncepciótérkép</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Funkcionális architektúra</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Üzleti folyamatok</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Üzleti szabályok</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Szerepkörök és jogosultságok</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Adatobjektumok</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Integrációs térképek és API-k</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Műszaki architektúra és diagramok</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Felhasználói felületek tervei</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Követelménydokumentumok</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Ütemterv és építési terv</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Éles üzemi készenléti jelentés</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hat pillanat, amikor a terv megtérül</h2>

<p>Minden fázisra: a pillanat, amelyben tart, a megnyitandó műtermékek, mit tegyen velük, és mit kap vissza a csapat. A képernyők valódi Think4Ever-projektekből származnak; kattintson bármelyikre a nagyításhoz.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">1. fázis &middot; Felderítés és meghatározás</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Alakítsa az üzleti célt mindenki által aláírt hatókörré</h3>
<p class="text-sm italic text-gray-600 mb-4">Van egy ötlete, egy tájékoztatója vagy egy Jira-backlogja, és egy szobányi embere, akik mind mást képzelnek el.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Fogalmazza meg a célt eredményként.</strong> &bdquo;Az ügyfelek visszatérítést kérhetnek, a vezetők átnézik a kivételeket, és minden döntés látható marad az ügyfél számára.&rdquo; Csatoljon specifikációkat, vagy importáljon a Jira-ból, ha van.</li>
<li><strong>Válaszoljon a ThinkBrain kérdéseire</strong> a Requirements Analysisben. Használja a <em>Let AI decide</em> lehetőséget, ha bizonytalan, és később nézze át a választását.</li>
<li><strong>Nézzék át közösen a generált követelményeket</strong>: célok, szerepkörök, epikek, felhasználói történetek. Szüntesse meg a hatókörön kívüli elemek kijelölését, majd Approve &amp; Build.</li>
<li><strong>Olvassa fel az üzleti szabályokat</strong> az üzleti tulajdonosnak. Ezek azok a döntések, amelyek a leggyakrabban maradnak kimondatlanul.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Mit kap</span>
A termék jóváhagyott, közérthető meghatározását, amelyből minden későbbi műtermék és minden ügynök származik. A nézeteltérések átvizsgálásban derülnek ki, nem a sprintdemón.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Alkalmazás-tervezési képernyő, amely azt kérdezi, mit kell elérnie az alkalmazásnak, üzleti célkitűzés-mezővel és kész megoldástervekkel" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Induljon az eredményből.</strong> A célkitűzés-mező, plusz 299 kész megoldásterv a kiinduláshoz.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Követelmény-átvizsgálás a generált felhasználói történetek listájával, jelölőnégyzetekkel és Approve and Build gombbal" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Hagyja jóvá, mielőtt bármi megépülne.</strong> Szerepkörök, epikek és felhasználói történetek, mindegyik kijelölhető.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">2. fázis &middot; Tervezés</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Lássa az egész rendszert, mielőtt kifizeti az építését</h3>
<p class="text-sm italic text-gray-600 mb-4">A követelmények jóvá vannak hagyva. Most az a kérdés, hogy a terv teljes, következetes és megépíthető-e.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Nyissa meg a Concept Ready összefoglalót.</strong> Megszámolja, mi jött létre: koncepcióblokkok, adatobjektumok, folyamatok, szabályok, integrációk és szerepkörök.</li>
<li><strong>Járja végig az üzleti folyamatokat</strong> a fő útvonalakra. Ellenőrizze, hogy minden döntésnek van sikeres és sikertelen ága is, és hogy minden lépés a megfelelő adatokat érinti.</li>
<li><strong>Generálja a felületképernyőket</strong>, koncepcióblokkonként egyet, és a Preview Designs gombbal kattintson végig a terméken látványtervként.</li>
<li><strong>Nézze át az architektúrát és az adatobjektumokat</strong> a műszaki vezetővel. Javítson itt mindent, csevegéssel vagy közvetlen szerkesztéssel, amíg még olcsó.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Mit kap</span>
360 fokos képet az alkalmazásról a fejlesztés előtt: üzleti szándék, műszaki specifikáció, megjelenés és működési munkafolyamatok, összekapcsolva, így az egyikben történt változás megjelenik a többiben.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Concept Ready párbeszédablak a koncepciótérkép felett, a koncepcióblokkok, adatobjektumok, folyamatok, szabályok, integrációk és szerepkörök számával" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> A nyugdíjtervezési példában 75 tervelem egyetlen bekezdésnyi szándékból.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Üzleti folyamatok vászna a folyamatlépésekkel és elágazásokkal" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Üzleti folyamatok</strong> döntésekkel és lépésenkénti adatokkal.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="UI Designs fül a generált képernyők rácsával" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Felületi tervek,</strong> koncepcióblokkonként egy képernyő.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">3. fázis &middot; Építés</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Adja minden kódolóügynöknek ugyanazt az átnézett specifikációt</h3>
<p class="text-sm italic text-gray-600 mb-4">Hamarosan kód íródik, esetleg több ember és több ügynök által egyszerre.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Válassza ki, ki építsen.</strong> A platformon a Think4Ever-ügynökök, vagy a Claude Code, a Cursor, a Codex és más MCP-eszközök az Ön saját előfizetésén. A terv mindkét esetben géppel olvasható specifikáció.</li>
<li><strong>Csatlakoztassa egyszer az ügynökét</strong> az MCP &amp; Tools menüben. Ezután koncepciókat, folyamatokat, szabályokat, adatobjektumokat és képernyőket olvas, ahelyett, hogy találgatna.</li>
<li><strong>Tervezzen ütemtervi fázisonként.</strong> Csak a most építendő fázisokat jelölje be, kattintson a Draft plan gombra, és a Confirm and run előtt nézze át minden lépés oldalait, API-it, adatait, ügynökét és célképernyőjét.</li>
<li><strong>Építsen képernyőről képernyőre</strong> a tervezett felülethez. Azok a csapatok, amelyek kihagyják a felülettervezést, a kódolóeszközre bízzák a képernyők kitalálását, és ez meg is látszik.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Mit kap</span>
Az ügynökök egy specifikált rendszert valósítanak meg, nem generálnak egyet. Egy Claude Code-munkamenetben az ügynök lehúzott a Think4Ever-ből egy 23 entitásos ERD-t és elnevezett szabályokat, és ezekhez kódolt, újramagyarázás nélkül.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Review plan párbeszédablak az építési lépések, oldalak, API-k és ügynökök listájával" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Nézze át a tervet.</strong> Minden lépés megnevezi, mit épít, és melyik ügynök végzi. Semmi nem fut, amíg nem erősíti meg.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="How do you want to build it párbeszédablak a Claude Code, a Cursor, a Codex és a Think4Ever Agents lehetőségekkel" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Az Ön ügynöke, a mi tervünk.</strong> A külső eszközök nem használnak Think4Ever-krediteket.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="A Think MCP Server csatlakozik a Claude Code-hoz, a Codexhez, a Cursorhoz, a VS Code-hoz, a Gemini CLI-hez és a Devinhez" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">A <strong>Think MCP</strong> bármely MCP-kliensnek kiszolgálja a tervet.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">4. fázis &middot; Tesztelés és ellenőrzés</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Azt tesztelje, amit jóváhagytak, ne azt, amit megkódoltak</h3>
<p class="text-sm italic text-gray-600 mb-4">Az alkalmazás fut. A futó alkalmazás az építés eredménye, nem bizonyíték arra, hogy minden követelmény teljesül.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Alakítsa a folyamatokat tesztforgatókönyvekké.</strong> Minden folyamat indítója, szereplői, lépései és hibaágai kész tesztvázlat.</li>
<li><strong>Tesztelje minden szabály megsértési ágát.</strong> A szabályok pontosan megmondják, mi történjen megsértésükkor (elutasítás 400-assal, újrahitelesítés, újraformázás), így az elvárt eredmény már le van írva.</li>
<li><strong>Ellenőrizze a hozzáférést a Roles &amp; permissions ellen,</strong> egyszerre egy szerepkört.</li>
<li><strong>Hasonlítsa össze az elkészült képernyőket a felületi tervekkel,</strong> és az eltéréseket vegye fel feladatként, a terv kontextusával csatolva.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Mit kap</span>
Nyomon követhető vonalat a jóváhagyott szabálytól a tesztelési eredményig. A Think4Ever oldal saját példája: a 24 órára jóváhagyott, de 48 órára megvalósított visszatérítési időablakot a kiadás előtt jelzik, nem egy ügyfélpanasz után.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Üzleti szabályok listája a szabálytípussal, súlyossággal, fázissal, kifejezéssel, kapcsolódó objektumokkal és folyamatokkal, és a megsértés esetén követendő viselkedéssel" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Üzleti szabályok, Petstore.</strong> &bdquo;A felhasználónév az egyedi üzleti kulcs&rdquo;: kifejezés <code>!exists(user, user.username)</code>, a regisztrációhoz és a profilhoz kapcsolva, megsértés esetén 400-assal elutasítva.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Üzleti folyamat részletpanelje az indítóval, szereplőkkel és számozott lépésekkel" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Folyamat részletei.</strong> Pet Search &amp; Discovery: állapot validálása, lekérdezés, a lista vagy egy 400-as hiba visszaadása. Ez egy teszteset.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">5. fázis &middot; Kiadás és megerősítés</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Döntsön a go vagy no-go kérdésben bizonyíték alapján</h3>
<p class="text-sm italic text-gray-600 mb-4">Valakinek jóvá kell hagynia. Ma ez gyakran megérzésen alapuló döntés egy olyan kódról, amelyet senki nem vizsgált át teljesen.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Futtassa a Production Hardeninget.</strong> Pillérenként egy felülvizsgáló ügynök elolvassa a koncepciót, a fájlfát és a kódot, majd 39 ellenőrzést pontoz.</li>
<li><strong>Előbb az összefoglalót olvassa.</strong> Közérthetően megnevezi a legsürgősebb javítást, az ellenőrzőlista előtt.</li>
<li><strong>Kattintson a Fix findings gombra,</strong> hogy a sikertelen ellenőrzéseket átadja a Think4Ever-ügynököknek vagy a saját ügynökének MCP-n át, majd futtassa újra.</li>
<li><strong>Építse újra a követelménydokumentumokat,</strong> hogy a szponzornak, ügyfélnek vagy auditornak átadott specifikációk megfeleljenek a kiadásnak.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Mit kap</span>
Készenléti pontszámot, osztályzatot és megállapításlistát, amelyet exportálhat és megtarthat, egy megbeszélésen elhangzó megnyugtatás helyett.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="A Natter éles üzemi készenléti jelentése 57 ponttal, D osztályzattal, 2 sikertelen, 15 figyelmeztetéses és 5 sikeres ellenőrzéssel, és biztonsági ellenőrzőlistával" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>A Natter készenléti jelentése.</strong> 86 fájl átvizsgálva hat percnél rövidebb idő alatt: 57 pont, D osztályzat. A legfontosabb megállapítás, a SEC-03, a hiányzó szerveroldali jogosultságkezelés: bármely bejelentkezett felhasználó bárkinek kiadhatta magát.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Requirements Documents oldal a Concept Summary, Functional Specification, Technical Specification és Database Design kártyákkal" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Követelménydokumentumok</strong>, mindegyik Open és Rebuild gombbal, az aktuális tervből újragenerálva.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">6. fázis &middot; Üzemeltetés és változtatás</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Módosítson egy meglévő rendszert anélkül, hogy elrontaná</h3>
<p class="text-sm italic text-gray-600 mb-4">Az alkalmazás él, vagy örökölt, és akik írták, talán már nincsenek. Minden változtatás kockázat.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Térképezze fel a kódot.</strong> Válassza az Analyze existing code lehetőséget, és mutasson a tárházra és az ágra. A forrástárház nem változik.</li>
<li><strong>Beilleszkedés összefoglalókkal.</strong> Az új csapattagok először a képernyőösszefoglalókat és az üzleti folyamatokat olvassák, aztán az architektúrát. Ez sokkal gyorsabb, mint a kód olvasása.</li>
<li><strong>Tervezze meg a változtatást a terven.</strong> Szerkessze a blokkot, az elemeit, a kapcsolatait vagy a fázisát, majd ellenőrizze, mely folyamatokat, szabályokat és objektumokat érinti.</li>
<li><strong>Ellenőrizze újra külső változtatások után.</strong> Ha a kód a Think4Ever-en kívül változott, egy új ellenőrzés visszahozza a tervet a kóddal egy ütembe.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Mit kap</span>
Dokumentáció visszanyerését azoknál a rendszereknél, amelyeknek nem volt, gyorsabb beilleszkedést, és a hatásukra ellenőrzött változtatásokat, mielőtt élesedésre kerülnek.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="Az OpenAPI Petstore képernyő- és blokkarchitektúrája modulokba csoportosítva, az ügyfélúttal" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>A Petstore, a kódból feltérképezve.</strong> Négy modul és az ügyfélút: bejelentkezés, böngészés, háziállat megtekintése, rendelés leadása és kezelése.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Az alkalmazás műszaki architektúrája rétegek szerint csoportosított összetevőkkel" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Műszaki architektúra</strong> rétegenként, minden blokk a fájljaihoz kapcsolva.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Edit Block párbeszédablak a fázissal, elemekkel és kapcsolatokkal" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Blokk szerkesztése</strong>: fázis, elemek és kapcsolatok.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ugyanaz a terv, más az első kattintás</h2>

<p>A szerepkörök a projekt Érték és Megkülönböztetés vázlatát követik. Minden panel megmondja, mit kérdez valójában az illető, mely műtermékeket nyissa meg először, egy rövid rutint, és hogy utána mit állíthat.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Üzleti vezető &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Kontrollt és megtérülést kapunk abból, amit az MI-fejlesztésre költünk?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Először ezeket nyitja meg:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Éles üzemi készenléti jelentés</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Követelménydokumentumok</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ütemterv-fázisok</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Ellenőrizze a készenléti pontszámot és az osztályzatot minden kiadásjelöltnél.</li>
<li>Olvassa el a Concept Summaryt az Ön által szponzorált programokhoz.</li>
<li>Az ütemterv fázisait a költségvetés előtt kérje, ne utána.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Eredmény:</strong> Egyetlen irányított nyilvántartás csapatokon, beszállítókon és ügynökökön át; tudás, amely a vállalatnál marad; bizonyíték készen, amikor az auditorok vagy az ügyfelek kérik.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Skálázza az MI-fejlesztést az épülő dolgok feletti kontroll elvesztése nélkül.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Üzleti menedzser &middot; Product owner, BA, szállítási vezető</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Az fog élesedni, amit jóváhagytunk?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Először ezeket nyitja meg:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Követelmények</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Üzleti folyamatok</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Üzleti szabályok</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Felhasználói felületek tervei</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Hagyja jóvá a követelményeket, és szüntesse meg a hatókörön kívüli elemek kijelölését.</li>
<li>Járja végig a fő folyamatokat, és kattintson végig a felületi előnézeten az érdekeltekkel.</li>
<li>Nézze át minden szabály súlyosságát és a megsértés esetén követendő viselkedését, majd hagyja jóvá az építési tervet fázisonként.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Eredmény:</strong> Ami élesedik, megfelel a jóváhagyottnak, kevesebb késői meglepetéssel és a szabálytól a kódig nyomon követhető vonallal.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Hagyja jóvá a szándékot. Tudja, hogy megépült.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Építész &middot; Műszaki vezető</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Hogyan tartsam épen a tervet, amikor tíz ügynök ír kódot?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Először ezeket nyitja meg:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Műszaki architektúra</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Adatobjektumok</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Integrációs térképek</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Koncepciótérkép</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Nézze át az architektúrát rétegenként és az ERD-t az építés megkezdése előtt.</li>
<li>Csatlakoztassa a csapat ügynökeit MCP-n át, hogy ugyanazokat a szerződéseket olvassák.</li>
<li>Ellenőrizze a hatást a terven egy módosítás jóváhagyása előtt; futtasson megerősítést minden kiadás előtt.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Eredmény:</strong> Betartatott, nem csak dokumentált architektúra, valamint biztonságos refaktorálás és az örökölt rendszerek korszerűsítése.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Az Ön architektúrája, minden ügynökkel betartatva.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Fejlesztő</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Miért magyarázom el újra ezt a terméket minden ügynöknek?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Először ezeket nyitja meg:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Koncepciótérkép és összefoglalók</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Adatobjektumok</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Üzleti szabályok</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Felhasználói felületek tervei</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Csatlakoztassa egyszer a Claude Code-ot, a Cursort vagy a Codexet a projekthez.</li>
<li>Kérje meg az ügynököt, hogy kód írása előtt húzza le a koncepciót, a sémát és a szabályokat.</li>
<li>Örökölt tárházon előbb a blokkösszefoglalókat és a folyamatokat olvassa.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Eredmény:</strong> Kevesebb újrapromptolás és újramunka, olyan ügynökök, amelyek nem találnak ki sémákat, és beilleszkedés ismeretlen kódba, sorról sorra olvasás nélkül.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Ne magyarázza el újra a termékét minden ügynöknek.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Biztonság &middot; Kockázat és megfelelőség</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Minek kellett volna ez lennie, és be tudom bizonyítani, hogy az?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Először ezeket nyitja meg:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Üzleti folyamatok</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Üzleti szabályok</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Szerepkörök és jogosultságok</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Készenléti jelentés</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Vezessen le teszteseteket a folyamatok hibaágaiból és a szabálysértésekből.</li>
<li>Tesztelje a hozzáférést egyszerre egy szerepkörrel, a jogosultsági mátrix alapján.</li>
<li>Használja a DFD-ket, a biztonsági diagramokat és a megerősítési jelentést átvizsgálási bizonyítékként.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Eredmény:</strong> Dokumentáció, adatfolyamok és kapcsolt szabályok a nem általuk írt kódhoz, és súlyosság szerint rangsorolt megállapítások.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;A rendszert vizsgálja felül, ne csak a diffet.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Tanácsadó és szállítási partner</div>
<p class="italic text-sm text-gray-600 mb-4">&bdquo;Hogyan szállítsak irányított eredményt, és adjam át tisztán?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Először ezeket nyitja meg:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Funkcionális architektúra</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Követelménydokumentumok</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Építési terv</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Térképezze fel az ügyfél meglévő rendszerét az első héten.</li>
<li>A hatókörben és a fázisokban a terven állapodjon meg, ne diákon.</li>
<li>Adja át a tervet és az újraépített specifikációkat a kóddal együtt.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Eredmény:</strong> Megismételhető szállítási módszer, amelyet eredményként értékesíthetnek, a tudás pedig tisztán átkerül az ügyfélhez.</p>
<p class="text-xs italic text-gray-500 mt-2">&bdquo;Megérteni, kódolni, építeni, irányítani.&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Három projekt, az elejétől a végéig</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Szándékból</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">MI-s nyugdíjtervező</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Egyetlen bekezdés: egy személyes nyugdíjtervező alkalmazás, amely úgy ad tanácsot, mint egy professzionális befektetési bankár. Teljes felderítés és egyetlen jóváhagyás után a ThinkBrain előállította az alábbi tervet.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">blokk</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">adatobjektum</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">folyamat</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">szabály</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">integráció</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">szerepkör</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 képernyő, a Login-tól a Scenario Modelingig és az Admin Console-ig, három ütemtervi fázisban. Az ügynökök egy 22 lépéses tervet teljesítettek az indulásig.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">Meglévő kódból</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Egy nyilvános Spring Boot API háziállatokhoz, rendelésekhez és felhasználókhoz, GitHubról importálva (26 fájl). Senki nem írt tervezési dokumentumot; a Think4Ever visszanyert egyet.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">képernyő</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">folyamat</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">szabály</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">objektum</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">szerepkör</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">modul</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Az olyan szabályok, mint a &bdquo;A felhasználónév egyedi&rdquo; és a &bdquo;A munkamenet-token 1 óra után lejár&rdquo;, közvetlenül közérthető nyelven kerültek elő megerősítésre.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Production hardening</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Natter üzenetküldő alkalmazás</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Egy Lovable-lel épített React üzenetküldő frontend. Késznek látszott. A készenléti átvizsgálás mást mondott.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">készenlét</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">osztályzat</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">fájl</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">sikertelen</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">figyelmeztetés</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">sikeres</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Az identitást teljes egészében a kliens adta meg, így bárki bárkinek kiadhatta magát. A Fix findings útján azonnal átadva egy ügynöknek.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="A Project Structure Map tartományonként kitöltődik a kódelemzés közben" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Szerkezeti térkép</strong>, amely tartományonként kitöltődik, miközben a Petstore-t elemzi.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Egy képernyő közérthető összefoglalója: hová illeszkedik, és ki használja" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Blokkösszefoglaló</strong>: mit tehet itt, ki használja, és mit érdemes tudni.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="A Pet, User, Order, Category és Tag adatobjektumok kapcsolatokkal" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Adatobjektumok</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Technical Diagrams galéria a verem-, biztonsági, infrastruktúra-, ERD-, DFD- és más diagramkártyákkal" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Műszaki diagramok</strong> galéria (Dev mode).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Mi változik, amikor a tervezési műtermékek élnek</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Pillanat</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Élő terv nélkül</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>A Think4Ever műtermékeivel</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Indítás</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Követelmények diákban és jegyekben, amelyeket minden csapat másképp értelmez</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Jóváhagyott célok, szerepkörök, epikek és történetek, amelyekből minden későbbi műtermék származik</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Tervezési átvizsgálás</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Egyszer megrajzolt diagram, amely a következő sprintre elavul</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Koncepció, folyamatok, adatok és képernyők együtt generálva és összekapcsolva tartva</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Ügynökmunkamenet</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Minden munkamenet első része az adatmodell és a szabályok újraleírásával telik</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Az ügynök MCP-n át húzza le a sémát, a szabályokat és a képernyőket, és ezekhez építi a kódot</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Tesztelés</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">A megírt kódból visszafejtett tesztesetek</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">A jóváhagyott folyamatokból és a szabálysértési ágakból átvett tesztesetek</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Kiadás</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Go/no-go megérzés alapján</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Készenléti pontszám, osztályzat és rangsorolt megállapítások, a javításokat az ügynököknek átadva</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Változás és beilleszkedés</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Olvassa a kódot, kérdezze, aki még megmaradt</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Olvassa az összefoglalókat és folyamatokat, ellenőrizze a hatást a terven, újraellenőrzéssel maradjon szinkronban</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Források és megjegyzések</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Műtermékleírások:</strong> a think4ever.com dokumentáció (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Új projekt létrehozása</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Designer bevezető</a>), a Think4Ever felhasználói kézikönyv v1.1, valamint az útmutatók: <a href="/hu/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Alkalmazás építése szándékból</a>, <a href="/hu/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Meglévő kód átalakítása Living Blueprinttá</a> és <a href="/hu/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Tervezés Thinkben, kódolás Claude-dal</a>.</li>
<li><strong>Példák és számok:</strong> Ezekből az útmutatókból, a Production Hardening fehér könyvből (Natter) és a <em>One Spec, Every Agent</em> fehér könyvből (Claude Code-munkamenet) származnak. A 24 órás és 48 órás visszatérítési példa a think4ever.com How it works oldaláról való.</li>
<li><strong>Szerepkörök, eredmények és üzenetek:</strong> A projekt Érték és Megkülönböztetés vázlatából származnak. A szerepkörök rutinjai és a fázistérkép ehhez az útmutatóhoz írt ajánlások, nem automatizált termékviselkedés.</li>
<li><strong>Képernyőképek:</strong> A műszaki diagram és a követelménydokumentumok képernyőképei a felhasználói kézikönyvből származnak, és a korábbi Dev-mode felületet mutatják.</li>
</ul>
</section>

</div>
