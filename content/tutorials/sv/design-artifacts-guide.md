---
title: "Sätt blueprinten i arbete"
description: "Så använder du designartefakterna Think4Ever genererar per SDLC-fas och roll: krav, flöden, regler, data, arkitektur, UI-designer och beredskapsrapporter."
category: "Design & bygge"
readTime: "8 min lästid"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Översikt</h2>
<p>Varje Think4Ever-projekt producerar en levande blueprint: krav, flöden, regler, data, arkitektur och vyer, allt sammankopplat och granskningsbart. <strong>Den här guiden handlar om vad du gör med de artefakterna när du har dem</strong>: vilka som spelar roll i varje leveransfas, vem som bör öppna vilken och vad det sparar åt teamet.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Leveransväg:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Affärsintention</span>
<span class="text-gray-400">eller</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Befintlig kod</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Levande blueprint</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Bygg med valfri agent</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Verifiera &amp; härda</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Ändra säkert</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">AI gjorde kod billig. Blueprinten håller den rätt.</h2>

<p>Kodningsagenter arbetar utifrån det som finns i deras session. Människor ser varsin egen del av systemet. Think4Evers designartefakter är den gemensamma sanningskällan som båda läser från, så det beslut som fattas i en kravgranskning är detsamma som en agent bygger mot tre veckor senare.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Tydlighet</h3>
<p class="text-sm text-gray-600">Alla ser samma system i den vy som passar deras roll: ett flöde för analytikern, ett ERD för utvecklaren, en beredskapspoäng för ledaren.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Koherens</h3>
<p class="text-sm text-gray-600">Varje agent och varje utvecklare bygger utifrån samma granskade specifikation, hämtad via MCP till Claude Code, Cursor, Codex eller Think4Evers egna agenter.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Kontroll</h3>
<p class="text-sm text-gray-600">Ändringar kontrolleras först mot godkända regler och flöden, så en konflikt visar sig i granskningen i stället för i produktion.</p>
</div>
</div>

<p class="mt-4">Samma artefakter kommer ut oavsett om du startar från en mening om affärsintention (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) eller från ett kodarkiv (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>). Det är det som gör dem användbara genom hela livscykeln: nybyggen och ärvda system beskrivs till slut på samma sätt.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vad som ingår i blueprinten, och vilken fråga varje del besvarar</h2>

<p>Tretton artefakter i fem familjer. Varje kort anger vilken fråga artefakten avgör, hur du använder den och vem som har störst nytta av den.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Intention <span class="text-sm font-normal text-gray-500 ml-2">Vad bygger vi, och för vem?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Krav</h4>
<span class="text-xs text-gray-500">flik &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Enades vi om målet innan någon skrev kod?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Innehåller</strong> Mål, användarroller, epics, funktioner och user stories, genererade av ThinkBrain utifrån ditt mål och dina svar, och därefter godkända av dig.</div>
<div><strong class="text-gray-900 block font-semibold">Använd den för att</strong> Avmarkera omfattning du inte vill ha, låsa MVP:n och ge varje senare artefakt en enda källa att utgå från.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgrupp:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Verksamhetsansvarig</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ledare</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Konceptkarta</h4>
<span class="text-xs text-gray-500">flik &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Vilka är de stora delarna, och hur hänger de ihop?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Innehåller</strong> Konceptblock för varje vy och byggblock, grupperade i moduler, vart och ett med begriplig sammanfattning, fält, åtgärder, kopplingar och färdplansfas.</div>
<div><strong class="text-gray-900 block font-semibold">Använd den för att</strong> Kontrollera att designen är funktionellt komplett, kartlägga beroenden och introducera nya medarbetare utan att läsa kod.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgrupp:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arkitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Utvecklare</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Verksamhetsansvarig</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Funktionell arkitektur</h4>
<span class="text-xs text-gray-500">flik &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Vad gör egentligen den här applikationen, från början till slut?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Innehåller</strong> Alla vyer och flöden kartlagda från start till mål som ett enda applikationskoncept.</div>
<div><strong class="text-gray-900 block font-semibold">Använd den för att</strong> Gå igenom hela produkten med intressenter i en vy, eller förstå en ärvd app utan att öppna koden.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgrupp:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Verksamhetsansvarig</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partner</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Beteende <span class="text-sm font-normal text-gray-500 ml-2">Hur ska det fungera, och vad måste alltid gälla?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Affärsflöden</h4>
<span class="text-xs text-gray-500">flik &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Vad händer, steg för steg, när en användare gör detta?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Innehåller</strong> Varje process från utlösare till resultat: aktörer, numrerade steg, beslut, lyckade och misslyckade vägar samt berörd data.</div>
<div><strong class="text-gray-900 block font-semibold">Använd den för att</strong> Hitta UX-luckor före bygget och härleda testscenarier direkt från lyckade och misslyckade vägar.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgrupp:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Verksamhetsansvarig</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Utvecklare</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Affärsregler</h4>
<span class="text-xs text-gray-500">flik &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Vilken logik styr verksamheten, oberoende av koden?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Innehåller</strong> Klarspråk och kort uttryck, regeltyp, allvarlighetsgrad, färdplansfas, kopplade objekt/flöden och beteende vid överträdelse.</div>
<div><strong class="text-gray-900 block font-semibold">Använd den för att</strong> Granska med verksamhetsägaren, fånga logik som ingen skrev ner och kontrollera föreslagna ändringar mot godkänd intention.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgrupp:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Verksamhetsansvarig</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Säkerhet</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Utvecklare</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Roller &amp; behörigheter</h4>
<span class="text-xs text-gray-500">flik &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Vem kan se och göra vad?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Innehåller</strong> Användartyper och tillåtna åtgärder, som utgör åtkomstkontrollistan för frontend och API:er.</div>
<div><strong class="text-gray-900 block font-semibold">Använd den för att</strong> Bestämma åtkomst innan kod finns, och sedan testa och granska mot den.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgrupp:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Säkerhet</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Struktur <span class="text-sm font-normal text-gray-500 ml-2">Vad består det av, och vart tar datan vägen?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Dataobjekt</h4>
<span class="text-xs text-gray-500">flik &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Vilka är systemets substantiv?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Innehåller</strong> Entiteter med fält, typer och nycklar samt relationer (t.ex. att ett husdjur tillhör en kategori; ordrar per husdjur).</div>
<div><strong class="text-gray-900 block font-semibold">Använd den för att</strong> Ge varje agent det riktiga schemat så att ingen hittar på ett eget.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgrupp:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Utvecklare</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkitekt</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Integrationskartor &amp; API:er</h4>
<span class="text-xs text-gray-500">flik &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Vad kommunicerar vi med utanför systemet?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Innehåller</strong> Externa system (betalningar, AI-modeller, identitet), punkter för datautbyte, API-endpoints, livscykelhändelser och konfiguration.</div>
<div><strong class="text-gray-900 block font-semibold">Använd den för att</strong> Upptäcka tredjepartsrisker och kontraktsändringar tidigt samt planera miljöer.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgrupp:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arkitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Säkerhet</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Utvecklare</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Teknisk arkitektur &amp; diagram</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Hur är det byggt, och hur rör sig datan?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Innehåller</strong> Komponenter per lager länkade till källfiler, plus diagram (ERD, DFD, säkerhet, infrastruktur, sekvens, stack).</div>
<div><strong class="text-gray-900 block font-semibold">Använd den för att</strong> Granska designbeslut, briefa revisorer och hålla diagrammen ständigt synkade med koden.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgrupp:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arkitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Säkerhet</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ledare</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Upplevelse <span class="text-sm font-normal text-gray-500 ml-2">Vad kommer användarna att se?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">UI-designer</h4>
<span class="text-xs text-gray-500">flik &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Är det här produkten vi godkände, innan vi betalar för att bygga den?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Innehåller</strong> En vy per konceptblock, interaktiv förhandsvisning av alla vyer, dator-/surfplatte-/mobilvyer, peka-och-be-redigering.</div>
<div><strong class="text-gray-900 block font-semibold">Använd den för att</strong> Få godkännande av utseende och flöde tidigt; kodningsagenter bygger vy för vy utifrån det planerade gränssnittet.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgrupp:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Verksamhetsansvarig</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Utvecklare</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ledare</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Leverans &amp; kvalitetssäkring <span class="text-sm font-normal text-gray-500 ml-2">Vad levererar vi, i vilken ordning, och är det klart?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Kravdokument</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Vad skickar jag till intressenten som inte vill logga in?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Innehåller</strong> Concept Summary, Functional Spec, Technical Spec och Database Design, återskapade utifrån den levande blueprinten.</div>
<div><strong class="text-gray-900 block font-semibold">Använd den för att</strong> Lämna formella specifikationer till sponsorer, kunder och revisorer som stämmer med det som faktiskt byggs.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgrupp:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Ledare</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partner</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Verksamhetsansvarig</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Färdplansfaser &amp; byggplan</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Vad bygger vi först, och vem bygger det?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Innehåller</strong> Faser härledda från designen och en granskningsbar plan där varje steg anger sidor, API:er, agent och målvy.</div>
<div><strong class="text-gray-900 block font-semibold">Använd den för att</strong> Lansera i etapper, godkänna planen innan något körs och följa förloppet steg för steg.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgrupp:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Verksamhetsansvarig</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkitekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ledare</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Beredskapsrapport för produktion</h4>
<span class="text-xs text-gray-500">Produktionshärdning</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Är det säkert att släppa in riktiga användare?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Innehåller</strong> 39 kontroller i 9 pelare med fynd, beredskapspoäng och betyg A&ndash;E, med överlämning via Fix findings över MCP.</div>
<div><strong class="text-gray-900 block font-semibold">Använd den för att</strong> Kvalitetssäkra en lansering, prioritera rättelser efter allvarlighetsgrad och spara belägg för vad som granskats.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Målgrupp:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Säkerhet</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ledare</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkitekt</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vilken artefakt gör störst nytta i vilken fas</h2>

<p>Blueprinten är inte en leverabel från designfasen som läggs på hyllan. De flesta artefakterna fortsätter att arbeta genom bygge, testning och förändring.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Teckenförklaring:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Primär:</strong> artefakten styr besluten här
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Stödjande:</strong> konsulteras eller stäms av mot
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Artefakt</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Utforska &amp; definiera</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Designa</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Bygg</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Testa &amp; verifiera</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Lansera &amp; härda</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Drifta &amp; ändra</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Krav</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Konceptkarta</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Funktionell arkitektur</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Affärsflöden</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Affärsregler</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Roller &amp; behörigheter</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Dataobjekt</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Integrationskartor &amp; API:er</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Teknisk arkitektur &amp; diagram</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">UI-designer</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Kravdokument</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Färdplan &amp; byggplan</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Beredskapsrapport för produktion</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Stödjande"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primär"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Sex tillfällen då blueprinten betalar sig</h2>

<p>För varje fas: läget du befinner dig i, artefakterna att öppna, vad du gör med dem och vad teamet får tillbaka. Skärmbilderna kommer från verkliga Think4Ever-projekt; klicka på valfri bild för att förstora.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fas 1 &middot; Utforska &amp; definiera</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Förvandla ett affärsmål till en omfattning som alla skriver under på</h3>
<p class="text-sm italic text-gray-600 mb-4">Du har en idé, en brief eller en Jira-backlog, och ett rum fullt av personer som ser olika bilder framför sig.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Skriv målet som ett resultat.</strong> &ldquo;Kunder kan begära återbetalning, chefer granskar undantag, varje beslut förblir synligt för kunden.&rdquo; Bifoga specifikationer eller importera från Jira om du har dem.</li>
<li><strong>Besvara ThinkBrains frågor</strong> i Requirements Analysis. Använd <em>Let AI decide</em> där du är osäker och granska dess val efteråt.</li>
<li><strong>Granska de genererade kraven</strong> tillsammans: mål, roller, epics, user stories. Avmarkera det som ligger utanför omfattningen och klicka på Approve &amp; Build.</li>
<li><strong>Läs affärsreglerna högt</strong> tillsammans med verksamhetsägaren. De är de beslut som oftast förblir outtalade.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Vad du får</span>
En godkänd definition av produkten på klarspråk som varje senare artefakt och varje agent härleds ur. Oenigheter kommer fram i en granskning, inte under en sprintdemo.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Skärmen Design an application som frågar vad applikationen ska uppnå, med ruta för affärsmål och färdiga lösningsdesigner" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Börja från resultatet.</strong> Målrutan plus 299 färdiga lösningsdesigner att utgå från.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Kravgranskning som listar genererade user stories med kryssrutor och knappen Approve and Build" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Godkänn innan något byggs.</strong> Roller, epics och user stories, var och en med kryssruta.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fas 2 &middot; Designa</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Se hela systemet innan du betalar för att bygga det</h3>
<p class="text-sm italic text-gray-600 mb-4">Kraven är godkända. Nu är frågan om designen är komplett, konsekvent och möjlig att bygga.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Öppna sammanfattningen Concept Ready.</strong> Den räknar upp vad som skapades: konceptblock, dataobjekt, flöden, regler, integrationer och roller.</li>
<li><strong>Gå igenom affärsflödena</strong> för huvudresorna. Kontrollera att varje beslut har både en lyckad och en misslyckad väg, och att varje steg berör rätt data.</li>
<li><strong>Generera UI-vyer</strong>, en per konceptblock, och klicka på Preview Designs för att klicka dig igenom produkten som en prototyp.</li>
<li><strong>Granska arkitektur och dataobjekt</strong> med tech lead. Rätta allt här, via chatt eller direkt redigering, medan det fortfarande är billigt.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Vad du får</span>
En 360-gradersvy av applikationen före utveckling: affärsintention, teknisk specifikation, utseende och känsla samt operativa arbetsflöden, sammankopplade så att en ändring i en del syns i de andra.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Dialogrutan Concept Ready över konceptkartan som listar antal konceptblock, dataobjekt, flöden, regler, integrationer och roller" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> För pensionsplaneringsexemplet: 75 blueprintobjekt utifrån ett enda stycke intention.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Canvas för affärsflöden som visar processteg och förgreningar" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Affärsflöden</strong> med beslut och data per steg.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="Fliken UI Designs med ett rutnät av genererade vyer" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>UI-designer,</strong> en vy per konceptblock.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fas 3 &middot; Bygg</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Ge varje kodningsagent samma granskade specifikation</h3>
<p class="text-sm italic text-gray-600 mb-4">Kod ska just börja skrivas, kanske av flera personer och flera agenter samtidigt.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Välj vem som bygger.</strong> Think4Ever-agenter på plattformen, eller Claude Code, Cursor, Codex och andra MCP-verktyg på din egen prenumeration. Blueprinten är en maskinläsbar specifikation i båda fallen.</li>
<li><strong>Koppla din agent en gång</strong> via MCP &amp; Tools. Den läser sedan koncept, flöden, regler, dataobjekt och vyer i stället för att gissa sig till dem.</li>
<li><strong>Planera efter färdplansfas.</strong> Kryssa bara i de faser som ska byggas nu, klicka på Draft plan och granska varje stegs sidor, API:er, data, agent och målvy före Confirm and run.</li>
<li><strong>Bygg vy för vy</strong> mot det planerade gränssnittet. Team som hoppar över UI-design låter kodningsverktyget hitta på vyerna, och det märks.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Vad du får</span>
Agenter implementerar ett specificerat system i stället för att generera ett. I en Claude Code-session hämtade agenten ett ERD med 23 entiteter och namngivna regler från Think4Ever och kodade mot dem utan att något behövde förklaras om.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Dialogrutan Review plan som listar byggsteg med sidor, API:er och agenter" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Granska planen.</strong> Varje steg anger vad det bygger och vilken agent som gör det. Inget körs förrän du bekräftar.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Dialogrutan How do you want to build it med Claude Code, Cursor, Codex och Think4Ever Agents" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Din agent, vår blueprint.</strong> Externa verktyg förbrukar inga Think4Ever-krediter.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Think MCP Server kopplad till Claude Code, Codex, Cursor, VS Code, Gemini CLI och Devin" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> levererar blueprinten till valfri MCP-klient.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fas 4 &middot; Testa &amp; verifiera</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Testa mot det som godkändes, inte mot det som råkade kodas</h3>
<p class="text-sm italic text-gray-600 mb-4">Appen körs. En körande app är byggresultatet, inte bevis på att varje krav är uppfyllt.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Omvandla flöden till testscenarier.</strong> Varje flödes utlösare, aktörer, steg och misslyckade vägar är ett färdigt testupplägg.</li>
<li><strong>Testa varje regels överträdelseväg.</strong> Reglerna anger exakt vad som ska hända när de bryts (avvisa med 400, autentisera om, formatera om), så det förväntade resultatet finns redan nedskrivet.</li>
<li><strong>Kontrollera åtkomst mot Roller &amp; behörigheter,</strong> en roll i taget.</li>
<li><strong>Jämför byggda vyer med UI-designerna</strong> och registrera avvikelser som uppgifter med blueprintkontexten bifogad.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Vad du får</span>
En spårbar linje från godkänd regel till testresultat. Think4Ever-webbplatsens eget exempel: ett återbetalningsfönster godkänt för 24 timmar men implementerat med 48 timmar flaggas före lansering, inte efter ett kundklagomål.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Lista över affärsregler med regeltyp, allvarlighetsgrad, fas, uttryck, kopplade objekt och flöden samt beteende vid överträdelse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Affärsregler, Petstore.</strong> &ldquo;Username is the unique business key&rdquo;: uttryck <code>!exists(user, user.username)</code>, kopplad till registrering och profil, avvisas med 400 vid överträdelse.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Detaljpanel för affärsflöde med utlösare, aktörer och numrerade steg" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Flödesdetalj.</strong> Pet Search &amp; Discovery: validera status, ställ fråga, returnera listan eller 400. Det är ett testfall.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fas 5 &middot; Lansera &amp; härda</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Besluta om go eller no-go utifrån belägg</h3>
<p class="text-sm italic text-gray-600 mb-4">Någon måste ge klartecken. I dag är det ofta ett magkänslebeslut kring kod som ingen granskat fullt ut.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Kör Produktionshärdning.</strong> En granskningsagent per pelare läser konceptet, filträdet och koden och poängsätter sedan 39 kontroller.</li>
<li><strong>Läs sammanfattningen först.</strong> Den anger den mest akuta åtgärden på klarspråk, före checklistan.</li>
<li><strong>Klicka på Fix findings</strong> för att lämna över underkända kontroller till Think4Ever-agenter eller din egen agent via MCP, och kör sedan igen.</li>
<li><strong>Bygg om kravdokumenten</strong> så att specifikationerna du lämnar till sponsor, kund eller revisor stämmer med lanseringen.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Vad du får</span>
En beredskapspoäng, ett betyg och en fyndlista du kan exportera och spara, i stället för en försäkran på ett möte.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Beredskapsrapport för produktion för Natter med poäng 57, betyg D, 2 underkända, 15 varningar, 5 godkända och en säkerhetschecklista" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Beredskapsrapport för Natter.</strong> 86 filer granskade på under sex minuter: poäng 57, betyg D. Det främsta fyndet, SEC-03, är avsaknad av auktorisering på serversidan: vilken ansluten användare som helst kunde utge sig för att vara vem som helst.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Sidan Requirements Documents med korten Concept Summary, Functional Specification, Technical Specification och Database Design" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Kravdokument</strong>, vart och ett med Open och Rebuild, återskapade utifrån den aktuella blueprinten.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fas 6 &middot; Drifta &amp; ändra</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Ändra ett befintligt system utan att ha sönder det</h3>
<p class="text-sm italic text-gray-600 mb-4">Appen är i drift, eller ärvd, och de som skrev den kan ha slutat. Varje ändring är en risk.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Kartlägg koden.</strong> Välj Analyze existing code och peka på kodarkivet och grenen. Källkodarkivet ändras inte.</li>
<li><strong>Introducera med sammanfattningar.</strong> Nya teammedlemmar läser vysammanfattningarna och affärsflödena först, sedan arkitekturen. Det går mycket snabbare än att läsa kod.</li>
<li><strong>Planera ändringen i blueprinten.</strong> Redigera blocket, dess objekt, kopplingar eller fas, och kontrollera sedan vilka flöden, regler och objekt det berör.</li>
<li><strong>Skanna om efter externa ändringar.</strong> Om kod har ändrats utanför Think4Ever för en ny skanning tillbaka blueprinten i takt med koden.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Vad du får</span>
Dokumentation återskapad för system som saknade någon, snabbare introduktion och ändringar vars påverkan kontrolleras innan de landar.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="Vyer och blockarkitektur för OpenAPI Petstore grupperade i moduler med kundresan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore, kartlagd från kod.</strong> Fyra moduler och kundresan: auktorisera, bläddra, visa ett husdjur, lägga och hantera en order.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Applikationens tekniska arkitektur med komponenter grupperade per lager" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Teknisk arkitektur</strong> per lager, med varje block länkat till sina filer.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Dialogrutan Edit Block med fas, objekt och kopplingar" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Redigera ett block</strong>: fas, objekt och kopplingar.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Samma blueprint, olika första klick</h2>

<p>Personorna följer projektets utkast till värde och differentiering. Varje kort visar vad personen egentligen frågar efter, vilka artefakter som bör öppnas först, en kort rutin och vad som kan hävdas efteråt.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Affärsledare &middot; VD, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Får vi kontroll och avkastning på det vi lägger på AI-utveckling?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Öppna först:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Beredskapsrapport för produktion</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kravdokument</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Färdplansfaser</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Kontrollera beredskapspoängen och betyget för varje lanseringskandidat.</li>
<li>Läs Concept Summary för satsningar du sponsrar.</li>
<li>Be om färdplansfaser före budget, inte efteråt.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Utfall:</strong> En styrd journal över team, leverantörer och agenter; kunskap som stannar i företaget; belägg redo när revisorer eller kunder frågar.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Skala upp AI-utveckling utan att tappa kontrollen över det som byggs.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Verksamhetsansvarig &middot; Produktägare, BA, leveransansvarig</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Stämmer det som levereras med det vi godkände?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Öppna först:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Krav</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Affärsflöden</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Affärsregler</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI-designer</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Godkänn krav och avmarkera det som ligger utanför omfattningen.</li>
<li>Gå igenom huvudflödena och klicka genom UI-förhandsvisningen med intressenter.</li>
<li>Granska varje regels allvarlighetsgrad och beteende vid överträdelse, och godkänn sedan byggplanen fas för fas.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Utfall:</strong> Det som levereras stämmer med det som godkänts, med färre sena överraskningar och en spårbar linje från regel till kod.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Godkänn intentionen. Vet att den byggdes.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Arkitekt &middot; Tech lead</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Hur håller jag designen intakt när tio agenter skriver kod?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Öppna först:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Teknisk arkitektur</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Dataobjekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Integrationskartor</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Konceptkarta</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Granska arkitekturen lager för lager och ERD innan bygget startar.</li>
<li>Koppla teamets agenter via MCP så att de läser samma kontrakt.</li>
<li>Kontrollera påverkan i blueprinten innan en ändring godkänns; kör härdning före varje lansering.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Utfall:</strong> Arkitektur som efterlevs, inte bara dokumenteras, samt säker refaktorering och modernisering av äldre system.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Din arkitektur, efterlevd av varje agent.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Utvecklare</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Varför förklarar jag den här produkten om och om igen för varje agent?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Öppna först:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Konceptkarta &amp; sammanfattningar</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Dataobjekt</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Affärsregler</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI-designer</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Koppla Claude Code, Cursor eller Codex till projektet en gång.</li>
<li>Be agenten hämta koncept, schema och regler innan den skriver kod.</li>
<li>I ett ärvt kodarkiv läser du blocksammanfattningar och flöden först.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Utfall:</strong> Mindre om-promptning och omarbete, agenter som slutar uppfinna egna scheman och introduktion till obekant kod utan att läsa den rad för rad.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Sluta förklara om din produkt för varje agent.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Säkerhet &middot; Risk &amp; regelefterlevnad</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Vad var det meningen att det här skulle göra, och kan jag bevisa att det gör det?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Öppna först:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Affärsflöden</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Affärsregler</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Roller &amp; behörigheter</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Beredskapsrapport</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Härled testfall från flödenas misslyckade vägar och regelöverträdelser.</li>
<li>Testa åtkomst en roll i taget mot behörighetsmatrisen.</li>
<li>Använd DFD:er, säkerhetsdiagram och härdningsrapporten som granskningsbelägg.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Utfall:</strong> Dokumentation, dataflöden och länkade regler för kod de inte skrev, samt fynd rangordnade efter allvarlighetsgrad.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Granska systemet, inte bara diffen.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Konsult- &amp; leveranspartner</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Hur levererar jag ett styrt resultat och lämnar över det prydligt?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Öppna först:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Funktionell arkitektur</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kravdokument</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Byggplan</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Kartlägg kundens befintliga system under första veckan.</li>
<li>Kom överens om omfattning och faser utifrån blueprinten, inte i bildspel.</li>
<li>Lämna över blueprinten och återskapade specifikationer tillsammans med koden.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Utfall:</strong> En repeterbar leveransmetod de kan sälja som ett resultat, med kunskapsöverföring som förs över rent till kunden.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Förstå, koda in, bygg, styr.&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tre projekt, från start till mål</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Från intention</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">AI-pensionsplanerare</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Ett stycke: en personlig app för pensionsplanering som ger råd som en professionell investeringsbankir. Efter full genomlysning och ett godkännande tog ThinkBrain fram blueprinten nedan.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">block</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">dataobjekt</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">flöden</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">regler</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">integrationer</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">roller</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 vyer, från Login till Scenario Modeling och Admin Console över tre färdplansfaser. Agenter genomförde en plan i 22 steg fram till lansering.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">Från befintlig kod</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Ett publikt Spring Boot-API för husdjur, ordrar och användare, importerat från GitHub (26 filer). Ingen hade skrivit något designdokument; Think4Ever återskapade ett.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">vyer</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">flöden</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">regler</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">objekt</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">roller</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">moduler</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Regler som &ldquo;Username is unique&rdquo; och &ldquo;Session token expires after 1h&rdquo; återskapades direkt på klarspråk för bekräftelse.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Produktionshärdning</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Meddelandeappen Natter</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">En React-meddelandefrontend byggd i Lovable. Den såg färdig ut. Beredskapsgranskningen visade motsatsen.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">beredskap</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">betyg</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">filer</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">underkända</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">varningar</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">godkända</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Identiteten kom helt från klienten, så vem som helst kunde utge sig för att vara vem som helst. Skickades direkt till en agent via Fix findings.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Project Structure Map som fylls i efter domän under kodanalysen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Strukturkarta</strong> som fylls i per domän medan Petstore analyseras.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Begriplig sammanfattning av en vy: var den passar in och vem som använder den" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Blocksammanfattning</strong>: vad du kan göra här, vem som använder den, saker att veta.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Dataobjekten Pet, User, Order, Category och Tag med relationer" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Dataobjekt</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Galleriet Technical Diagrams med kort för stack, säkerhet, infrastruktur, ERD, DFD och andra diagram" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Galleriet <strong>Technical diagrams</strong> (Dev-läge).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vad som förändras när designartefakterna lever</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Ögonblick</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Utan en levande blueprint</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Med Think4Evers artefakter</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Uppstart</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Krav i bildspel och ärenden, tolkade olika av varje team</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Godkända mål, roller, epics och stories som varje senare artefakt härleds ur</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Designgranskning</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Ett diagram ritat en gång, inaktuellt till nästa sprint</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Koncept, flöden, data och vyer genererade tillsammans och hållna samman</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Agentsession</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Första delen av varje session går åt till att beskriva datamodell och regler på nytt</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Agenten hämtar schema, regler och vyer via MCP och bygger mot dem</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Testning</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Testfall återskapade i efterhand utifrån koden som skrevs</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Testfall hämtade från godkända flöden och regelöverträdelsevägar</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Lansering</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Go/no-go på magkänsla</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Beredskapspoäng, betyg och rangordnade fynd med rättelser överlämnade till agenter</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Ändring &amp; introduktion</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Läs koden, fråga den som finns kvar</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Läs sammanfattningar och flöden, kontrollera påverkan i blueprinten, skanna om för att hålla jämna steg</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Källor och anteckningar</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Artefaktbeskrivningar:</strong> dokumentation på think4ever.com (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Create a New Project</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Designer introduction</a>), användarhandboken Think4Ever User Manual v1.1 samt guiderna <a href="/sv/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Bygg en applikation från intention</a>, <a href="/sv/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Omvandla befintlig kod till en levande blueprint</a> och <a href="/sv/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Designa i Think, koda i Claude</a>.</li>
<li><strong>Exempel och antal:</strong> hämtade från dessa guider, white papperet om Produktionshärdning (Natter) och white papperet <em>One Spec, Every Agent</em> (Claude Code-session). Exemplet med 24 jämfört med 48 timmars återbetalning kommer från sidan Så fungerar det på think4ever.com.</li>
<li><strong>Personor, utfall och budskap:</strong> kommer från projektets utkast till värde och differentiering. Personarutinerna och faskartan är rekommendationer skrivna för den här guiden, inte automatiserat produktbeteende.</li>
<li><strong>Skärmbilder:</strong> skärmbilder av tekniska diagram och kravdokument kommer från användarhandboken och visar det tidigare gränssnittet för Dev-läge.</li>
</ul>
</section>

</div>