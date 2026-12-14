---
title: "Spec Drift: eșecul tăcut al programării agentice"
description: "Contextul nu înseamnă conformitate: de ce agenții de programare au nevoie de design drept harness și cum readuce Gap Analysis codul la ce ați intenționat."
date: "23 noiembrie 2026"
readTime: "6 min de citit"
category: "Produs"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Faptul că oferiți unui agent de programare un context detaliat, chiar și un design complet, nu înseamnă că el va construi aplicația pe care ați intenționat-o. Va construi ceva care rulează, abătându-se pe tăcute de la specificație. Numim aceasta spec drift, iar agentul nu este cel care vă va spune despre ea.</p>
<p class="mt-4">Am construit think4ever Gap Analysis, cea mai nouă funcție a noastră, pentru a o depista. Iată ce a găsit într-un proiect real.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ce am găsit</h2>
<p>Am conectat un proiect real al unui client la Claude Code prin serverul Think MCP. Designul complet era la dispoziția agentului: peste 100 de ecrane, 34 de fluxuri de business, 92 de reguli de business, 26 de roluri și 126 de obiecte de date. Claude Code l-a citit și a construit aplicația, fază cu fază.</p>
<p class="mt-4">Apoi am măsurat codul față de design. Prima analiză a unei faze a găsit 72% din design în cod. Prima analiză a fazei următoare a găsit 8%.</p>
<p class="mt-4">Nu a fost vorba de un prompt slab sau de o specificație lipsă. Agentul avea tot ce îi trebuia. Lacunele sunt de genul celor care par terminate și nu sunt:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ecrane și câmpuri lipsă, în timp ce ecranele principale funcționau.</li>
<li>Fluxuri care se opreau la calea fericită, cu excepții, aprobări și pași ulteriori niciodată construiți.</li>
<li>Reguli de business neaplicate, deși se aflau în designul pe care agentul îl citise.</li>
<li>Funcții cu nume corecte și corp gol, care par terminate într-un rezumat.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">De ce se întâmplă</h2>
<p>Nu este un defect al unui singur instrument. Așa funcționează agenții de programare de astăzi:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Optimizează pentru „rulează”.</strong> Compilatoarele, testele și browserul îi spun agentului că și codul funcționează. Nimic nu-i spune că este complet.</li>
<li><strong>Contextul derivă, așa că și codul derivă de la specificație.</strong> Un design real este mare. Pe parcursul unei sesiuni lungi, părți din el ies din memoria de lucru a agentului, iar presupuneri plauzibile umplu golurile. Deriva contextului este cauza; spec drift este rezultatul.</li>
<li><strong>„Gata” este autoraportat.</strong> Agentul decide când se oprește și își notează singur munca.</li>
</ul>
<p class="mt-4">Viteza și contextul nu înseamnă conformitate. Spec drift este tăcut: fără o verificare independentă față de design, decalajul dintre „rulează” și „este ceea ce am intenționat” rămâne invizibil până când îl descoperă utilizatorii.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Designul este harness-ul</h2>
<p>Acesta este cel mai puternic argument pentru a proiecta mai întâi. Fără un design, programarea agentică este ad-hoc: agentul inventează ecrane, date și fluxuri pe parcurs, iar nimeni nu poate spune ce lipsește, deoarece nimic nu definește ce ar trebui să existe.</p>
<p class="mt-4">Cu un design în think4ever, „gata” are o definiție. Dar a da designul agentului îi oferă doar context. Un harness are nevoie și de o buclă de feedback care măsoară codul față de design și trimite lacunele înapoi. Asta adaugă Gap Analysis.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vă prezentăm think4ever Gap Analysis</h2>
<p>Gap Analysis este cea mai nouă funcție think4ever. Arată ce este construit și ce lipsește încă: compară designul dumneavoastră think4ever cu codul din proiect și pune un procent pe fiecare parte a lui.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fiecare parte a designului primește un scor:</strong> ecrane până la fiecare câmp și buton, fluxuri de business pas cu pas, obiecte de date, reguli de business, endpoint-uri API, roluri și altele. Roșu înseamnă în mare parte lipsă, portocaliu înseamnă parțial construit, verde înseamnă construit.</li>
<li><strong>Fiecare scor are un motiv:</strong> ce s-a găsit, ce lipsește și codul însuși, cu lacuna marcată.</li>
<li><strong>Constatările devin sarcini:</strong> „Create tasks from the findings” pune fiecare lacună pe tabloul de sarcini, cu o subsarcină pentru fiecare punct lipsă.</li>
<li><strong>Funcționează din agentul dumneavoastră de programare:</strong> Claude Code, Cursor sau Codex pot porni o analiză, citi lacunele și le pot remedia prin MCP, de exemplu „Close the gaps of this task and check it again.”</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bucla închisă</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">Design &rarr; Construire &rarr; Readucerea codului &rarr; Gap Analysis &rarr; Sarcini &rarr; Remediere &rarr; Verificare din nou</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>Proiectați în think4ever:</strong> concept, fluxuri, date, reguli și ecrane UI.</li>
<li><strong>Construiți</strong> cu Claude Code prin MCP sau cu Cursor, Codex ori agenții think4ever.</li>
<li><strong>Aduceți codul înapoi</strong> în think4ever și rulați Gap Analysis față de design.</li>
<li><strong>Creați lista de sarcini</strong> pornind de la constatări.</li>
<li><strong>Predați sarcinile lui Claude Code</strong> pentru remediere, apoi aduceți înapoi codul corectat.</li>
<li><strong>Verificați din nou</strong> și repetați până când părțile care contează sunt verzi.</li>
</ol>
<p class="mt-4">Agentul de programare face munca. Designul decide când este terminată.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">În practică: un proiect real parcurgând ciclul</h2>
<p>Ecranele de mai jos provin dintr-un proiect real al unui client, un ERP de producție proiectat în think4ever și programat de Claude Code prin MCP, care parcurge acest ciclu. Detaliile de identificare sunt estompate.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Faza</th><th class="py-3 px-4 font-bold border-b border-gray-200">Prima analiză</th><th class="py-3 px-4 font-bold border-b border-gray-200">După închiderea lacunelor</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Faza 2</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">94% o zi mai târziu</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Faza 3</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%, apoi 95% două zile mai târziu</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Gap Analysis în think4ever: fiecare analiză păstrată pe dată și fază, cu scorul pentru fiecare parte a designului." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Fiecare analiză este păstrată pe dată și fază: Faza 3 a trecut de la 8% la 87% și apoi la 95%, iar Faza 2 de la 72% la 94%.</figcaption>
</figure>
<p class="mt-4">La 95%, fiecare dintre cele 90 de elemente ale fazei era construit. Totuși, analiza a găsit în continuare ce contează cel mai mult: regulile de business. Confirmarea unui plan de tăiere nu îl bloca așa cum fusese proiectat, iar regula „fără amestec de culori într-un strat” nu avea o cale de respingere în cod. Acestea sunt lacunele care trec de o demonstrație și eșuează în producție, iar propria noțiune de „gata” a agentului nu le-a semnalat.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="Rezultatul Gap Analysis de 95%: 90 de elemente verificate, cu lacunele rămase în reguli evidențiate în rezumat." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Analiza de 95%: 90 de elemente verificate față de peste 1.100 de fișiere, cu lacunele rămase în reguli evidențiate în rezumat.</figcaption>
</figure>
<p class="mt-4">Cele 65 de puncte deschise rămase au devenit 65 de sarcini cu 53 de subsarcini, fără a rula un agent și fără a consuma credite. Sarcinile sunt predate lui Claude Code pentru remediere, codul se întoarce, iar Gap Analysis îl verifică din nou.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="Dialogul Create tasks from the findings, care transformă 65 de puncte deschise în 65 de sarcini cu 53 de subsarcini." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Create tasks from the findings: fiecare lacună devine o sarcină pentru echipă sau pentru agentul de programare.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Concluzia</h2>
<p>Nu cereți unui agent de programare să judece dacă a construit ce ați intenționat. Dați-i un design, apoi măsurați de fiecare dată codul față de acel design.</p>
<p class="mt-4">Agenții de programare sunt rapizi și capabili, iar un design livrat prin MCP îi face mult mai buni. Dar chiar și cu context complet, ei nu produc în mod fiabil aplicația intenționată. Designul definește ce înseamnă „gata”. Gap Analysis măsoară acest lucru, transformă lacunele în sarcini și închide bucla până când codul se conformează designului.</p>
<p class="mt-4">Încercați think4ever Gap Analysis pe propriul proiect: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Aflați mai multe</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Documentația Gap Analysis</a>: cum rulați o analiză, citiți rezultatele și închideți lacunele</li>
<li><a href="/ro/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Tutorial: Proiectați în Think, programați în Claude</a>: conectați Claude Code la designul dumneavoastră think4ever prin MCP</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP cu Claude Code</a>: configurare și instrumente</li>
<li><a href="/ro/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">Carte albă: Think Design, redefinirea harness-ului de programare AI</a>: de ce este designul harness-ul</li>
<li><a href="/ro/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Dezvoltare agentică bazată pe arhitectură cu think4ever</a></li>
<li><a href="/ro/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">Puneți blueprintul la treabă</a>: folosirea artefactelor de design think4ever pe tot ciclul SDLC</li>
</ul>
</section>
</div>
