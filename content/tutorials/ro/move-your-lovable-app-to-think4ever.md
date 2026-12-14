---
unlisted: true
title: 'Cum să vă mutați aplicația Lovable în Think4Ever și să generați un raport Production Hardening'
seoTitle: "Mutați aplicația Lovable în Think4Ever: Production Hardening"
date: '2026-12-04'
description: 'Aduceți aplicația Lovable în Think4Ever. Publicați-o cu HTTPS, cu sau fără bază de date, funcții de server și AI, apoi continuați să o modificați aici.'
author: 'Sunil'
category: "Migrare"
readTime: "13 min de citit"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Prezentare generală</h2>

<p class="mt-4">Acum puteți aduce în Think4Ever un proiect construit cu Lovable, iar Think4Ever îl găzduiește. <strong>Aduceți codul și apăsați Publish. Think4Ever pregătește totul și rulează aplicația de partea noastră</strong>, la propria adresă, cu HTTPS. De acum continuați să lucrați la ea în Think4Ever: cereți modificări cu cuvintele dumneavoastră, ca în Lovable, iar agenții modifică codul și actualizează aplicația live.</p>

<p class="mt-4">Există două moduri de a muta o aplicație Lovable. Care este al dumneavoastră depinde de ce face aplicația:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Calea A</span>
<p class="mt-3 text-lg font-bold text-gray-900">O aplicație fără bază de date</p>
<p class="mt-2 text-sm text-gray-600">Nu păstrează date pe un server: un calculator, o unealtă, un site, o pagină de prezentare.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Aveți nevoie de:</strong> doar codul. Nu există niciun cont de conectat și nimic de introdus.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online în:</strong> aproximativ un minut.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Calea B</span>
<p class="mt-3 text-lg font-bold text-gray-900">O aplicație cu bază de date, funcții de server sau AI</p>
<p class="mt-2 text-sm text-gray-600">Păstrează date, autentifică utilizatori, rulează funcții de server sau folosește AI-ul Lovable.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Aveți nevoie de:</strong> codul și un proiect Supabase propriu, conectat cu un clic.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online în:</strong> aproximativ un minut. Tabelele și funcțiile sunt pregătite pentru dumneavoastră.</p>
</div>
</div>

<p class="mt-6">Ambele căi încep la fel: scoateți codul din Lovable și îl aduceți în Think4Ever. Această parte este descrisă o singură dată. Apoi urmați calea potrivită aplicației dumneavoastră. Amândouă se termină în același loc: o aplicație online pe care o puteți modifica, testa, opri și porni dintr-o singură fereastră.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ce face Think4Ever singur</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Recunoaște că aplicația a fost făcută cu Lovable, ce fel de proiect Lovable este și de ce are nevoie.</li>
<li>O instalează și o construiește la fel ca Lovable.</li>
<li>Sugerează o adresă și verifică dacă este liberă.</li>
<li><strong>Doar Calea B:</strong> completează adresa și cheia proiectului dumneavoastră Supabase, creează acolo tabelele aplicației și pune la locul lor funcțiile ei de server. Găsește ce chei citesc funcțiile și vă cere doar pe acelea.</li>
<li><strong>Doar Calea B:</strong> face ca cererile pe care funcțiile le trimit către AI-ul Lovable să fie preluate de Claude.</li>
<li>Construiește aplicația, îi dă o adresă cu HTTPS și o pune online.</li>
</ul>

<p class="mt-4">Înscrieți-vă în Think4Ever la <a href="/ro/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> înainte de a începe. Planul gratuit, Think Free, nu are taxă de platformă și include 500 de credite.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 1: scoateți codul din Lovable</h2>

<p class="mt-4">Lovable predă întregul proiect prin Git. Faceți acest lucru o singură dată, pentru ambele căi.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>În Lovable, deschideți proiectul. Deschideți meniul cu numele proiectului și alegeți <strong>Settings</strong>.</li>
<li>Deschideți <strong>Developer</strong>, apoi <strong>Git</strong>, și alegeți <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Setările Lovable: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Apăsați <strong>Add connection</strong> și permiteți Lovable să folosească contul dumneavoastră GitHub. Lovable creează un depozit cu codul proiectului.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Add connection către GitHub în Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Depozitul se află acum în contul dumneavoastră GitHub. Aveți nevoie de adresa lui la pasul următor. Dacă preferați un fișier, deschideți depozitul pe GitHub și alegeți <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 2: aduceți codul în Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>În Think4Ever, apăsați <strong>Create New Project</strong>. Pe primul ecran alegeți <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Alegeți Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Alegeți sursa codului: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> pentru unul privat sau <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Alegeți sursa codului" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Lipiți adresa depozitului sau alegeți ZIP-ul și apăsați <strong>Import</strong>. Importul durează câteva secunde.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Încărcați proiectul ca ZIP și importați-l" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Când codul este importat, fereastra <strong>Publish App</strong> se deschide singură. Ce cere în continuare depinde de aplicația dumneavoastră: continuați cu <strong>Calea A</strong> dacă aplicația nu păstrează date sau cu <strong>Calea B</strong> dacă are bază de date, funcții de server sau AI.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Calea A: o aplicație Lovable fără bază de date</h2>

<p class="mt-4">Acest exemplu mută un calculator de nutriție.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publicați</h3>

<p class="mt-4">Prima linie a ferestrei <strong>Publish App</strong> spune ce a găsit: o aplicație React, făcută cu Lovable. Un nume pentru adresă este deja completat; schimbați-l dacă doriți. Linia de sub câmp spune imediat dacă adresa este liberă. Apăsați <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Fereastra Publish App cu un nume pentru adresă" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Fereastra arată fiecare pas. Durează aproximativ un minut. Puteți închide fereastra; publicarea continuă.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Progresul publicării, pas cu pas" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Aplicația este online</h3>

<p class="mt-4">Fereastra arată adresa. <strong>Open</strong> deschide aplicația, <strong>Copy</strong> copiază adresa.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="Aplicația este online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="Calculatorul de nutriție la noua adresă" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Calculatorul de nutriție, mutat din Lovable, la noua adresă.</figcaption>
</figure>

<p class="mt-4">Aplicația este mutată. Pentru a o modifica, a o testa sau a o opri și porni, mergeți la <strong>După mutare</strong>, mai jos.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Calea B: o aplicație Lovable cu bază de date, funcții de server și AI</h2>

<p class="mt-4">Acest exemplu mută un site care listează evenimente pentru dezvoltatori. Are patru tabele, patru funcții de server, autentificare, iar trei dintre funcții folosesc AI-ul Lovable.</p>

<p class="mt-4"><strong>De ce aveți nevoie:</strong> un cont Supabase cu un proiect nou, gol. Unul gratuit este suficient. Vă autentificați o singură dată. Nu aveți nimic de copiat din el și niciun SQL de rulat.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ce se mută și ce rămâne</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Parte a aplicației</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>După mutare</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Codul aplicației</td>
<td class="py-3 px-4 text-gray-800">În proiectul dumneavoastră Think4Ever. De acum îl modificați aici.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tabelele, regulile și autentificarea</td>
<td class="py-3 px-4 text-gray-800">Create în propriul proiect Supabase, la fel ca înainte.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Funcțiile de server</td>
<td class="py-3 px-4 text-gray-800">Rulează în propriul proiect Supabase.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">AI-ul Lovable</td>
<td class="py-3 px-4 text-gray-800">Răspunde doar în Lovable. Aceleași cereri sunt preluate de Claude, cu propria cheie Anthropic.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Rândurile și conturile de utilizator din baza de date Lovable</td>
<td class="py-3 px-4 text-gray-800">Rămân acolo; noua bază de date pornește goală. Oamenii se înregistrează din nou în aplicația mutată.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Conectați proiectul Supabase</h3>

<p class="mt-4">Prima linie a ferestrei <strong>Publish App</strong> spune ce a găsit: o aplicație React, făcută cu Lovable, cu Supabase. Fereastra listează și funcțiile de server ale aplicației și cheile pe care le citesc.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Alegeți adresa.</strong> Un nume este deja completat; schimbați-l dacă doriți. Linia de sub câmp spune imediat dacă adresa este liberă.</li>
<li><strong>Apăsați Connect Supabase.</strong> Se deschide o fereastră Supabase. Autentificați-vă dacă vi se cere, alegeți organizația și apăsați <strong>Authorize</strong>. Fereastra se închide singură.</li>
<li><strong>Alegeți proiectul Supabase pentru această aplicație:</strong> cel nou, gol. Fereastra listează proiectele acelei organizații.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Alegeți proiectul Supabase al aplicației" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Alegeți organizația care are proiectul dumneavoastră. Supabase oferă acces pentru o singură organizație odată. Dacă ați ales alta, apăsați <strong>Connect again</strong> și alegeți acolo organizația potrivită. Conectați Supabase o singură dată: următoarea aplicație întreabă doar ce proiect Supabase folosește.</p>

<p class="mt-4">Fereastra arată acum proiectul dumneavoastră Supabase. Adresa și cheia lui sunt completate pentru dumneavoastră. Tabelele și funcțiile de server sunt pregătite la publicare.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Proiect Supabase conectat, funcții de server listate" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Introduceți cheile funcțiilor</h3>

<p class="mt-4">Funcțiile de server citesc adesea chei ale altor servicii. Think4Ever găsește numele cheilor pe care le citesc funcțiile dumneavoastră, deci vi le cere doar pe acelea. Apăsați <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Cheile funcțiilor dumneavoastră" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>O cheie pe care o introduceți ajunge direct în proiectul dumneavoastră Supabase.</strong> Think4Ever nu o păstrează.</li>
<li><strong>Cheia dumneavoastră Anthropic</strong> este cerută când o funcție folosește AI-ul Lovable. AI-ul Lovable răspunde doar în Lovable; cu cheia dumneavoastră, aceleași cereri sunt preluate de Claude. Funcțiile nu sunt rescrise.</li>
<li><strong>Celelalte chei</strong> sunt cele pe care aplicația le avea deja în Lovable. În acest exemplu este cheia unui serviciu care citește pagini web. Introduceți-le pe cele folosite de aplicație; o funcție căreia îi lipsește cheia nu funcționează până o introduceți.</li>
</ul>

<p class="mt-4">Puteți publica mai întâi și introduce cheile mai târziu: fereastra păstrează lista și spune ce chei nu sunt încă introduse.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publicați</h3>

<p class="mt-4">Apăsați <strong>Publish</strong>. Think4Ever creează tabelele în proiectul dumneavoastră Supabase, pune funcțiile la locul lor, construiește aplicația și o pune online. În acest exemplu a durat sub un minut. Puteți închide fereastra; publicarea continuă.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Publicare: tabele și funcții în proiectul Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Aplicația este online</h3>

<p class="mt-4">Fereastra arată adresa, proiectul Supabase și faptul că toate funcțiile sunt la locul lor.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="Aplicația este online, cu proiectul Supabase și funcțiile ei" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Oamenii se autentifică în aplicație? Spuneți-i lui Supabase noua adresă.</strong> Fereastra arată ce să introduceți la <strong>Left for you to do</strong>: în Supabase, deschideți <strong>Authentication → URL Configuration</strong> și setați acolo cele două adrese. Fără aceasta, autentificarea trimite oamenii la adresa veche.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Site-ul de evenimente la noua adresă" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Site-ul de evenimente, mutat din Lovable, la noua adresă.</figcaption>
</figure>

<p class="mt-4">În proiectul dumneavoastră Supabase puteți vedea ce a fost pregătit. Tabelele aplicației:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Tabelele aplicației în Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Și funcțiile ei de server:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Funcțiile de server ale aplicației în Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">După mutare: modificați, testați și rulați aplicația</h2>

<p class="mt-4">De aici înainte, fiecare aplicație funcționează la fel, indiferent de calea pe care a venit.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Modificați aplicația</h3>

<p class="mt-4">Apăsați butonul <strong>Dev Mode</strong>. Fișierele aplicației sunt în dreapta, chatul cu agentul de programare este în stânga, iar partea de sus a paginii arată unde este aplicația online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode cu chatul agentului de programare" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Cereți o modificare cu cuvintele dumneavoastră, ca în Lovable. Spuneți modificarea și faptul că o doriți online, într-un singur mesaj. Pentru calculatorul de nutriție din Calea A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Adaugă o linie scurtă sub titlu, în antet: „Free for everyone. No sign-up needed.” Apoi actualizează aplicația live.</p>
</blockquote>

<p class="mt-4">Agentul arată mai întâi ce urmează să facă. <strong>Nimic nu se schimbă până nu apăsați Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="Agentul de programare arată modificarea înainte de a o aplica" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Apoi modifică codul și actualizează aplicația live. În acest exemplu a durat aproximativ două minute.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="Agentul raportează că modificarea este online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="Calculatorul cu noua linie sub titlu" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Aplicația la adresa ei, cu modificarea.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Când o modificare necesită baza de date</h3>

<p class="mt-4">Pentru o aplicație din Calea B funcționează la fel. Pentru site-ul de evenimente:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Adaugă un text opțional „Organizer” la evenimente: salvează-l împreună cu evenimentul și afișează-l pe cardul evenimentului când este completat. Apoi actualizează aplicația live.</p>
</blockquote>

<p class="mt-4">Această modificare necesită o coloană nouă în baza de date, deci planul are un fișier pentru ea. Nimic nu se schimbă până nu apăsați <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="Planul include o modificare a bazei de date" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Apoi modifică codul și actualizează aplicația live. În acest exemplu a durat puțin peste un minut.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="Modificarea este terminată și publicată" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever a adăugat coloana în proiectul dumneavoastră Supabase în timpul actualizării: tabelul de evenimente are o coloană în plus. <strong>Nu rulați nimic manual.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="Tabelul de evenimente are o coloană în plus" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Când o modificare atinge o funcție de server, acea funcție este pusă din nou la locul ei în timpul actualizării. Celelalte rămân cum sunt. O modificare care ar șterge date vă este arătată mai întâi și rulează doar după ce spuneți da.</p>

<p class="mt-4">Dacă cereți o modificare fără a cere și punerea ei online, agentul schimbă doar codul. Puneți-o online mai târziu cu <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Testați aplicația</h3>

<p class="mt-4">Cereți în același chat și spuneți ce să verifice:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Testează aplicația live: verifică dacă linia „Free for everyone. No sign-up needed.” apare sub titlu, apoi introdu vârsta 35, înălțimea 70 și greutatea 180 și verifică dacă rezultatele sunt calculate.</p>
</blockquote>

<p class="mt-4">Agentul de testare deschide aplicația publicată într-un browser propriu, o parcurge cu clicuri așa cum ar face o persoană și raportează ce funcționează și ce nu. O problemă găsită este salvată ca un tichet pe care îl puteți da agentului de programare.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Raportul agentului de testare" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Agentul de testare lucrează pe aplicația care este online, deci publicați o modificare înainte de a cere testarea ei. Pentru o aplicație cu bază de date, poate citi baza de date, dar nu o poate modifica.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Porniți, opriți și actualizați</h3>

<p class="mt-4">Totul se află într-o singură fereastră, <strong>Publish App</strong>. În Dev Mode este în meniul <strong>Run</strong>; în Design Mode este la <strong>MCP &amp; Tools</strong>.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Doriți să</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Faceți așa</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Porniți aplicația (o puneți online)</td>
<td class="py-3 px-4 text-gray-800">Apăsați <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Puneți online o modificare a codului</td>
<td class="py-3 px-4 text-gray-800">Apăsați <strong>Update the app</strong> sau cereți agentului: „actualizează aplicația live”</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Opriți aplicația</td>
<td class="py-3 px-4 text-gray-800">Apăsați <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">O reporniți după o oprire</td>
<td class="py-3 px-4 text-gray-800">Apăsați <strong>Publish</strong>. Adresa este aceeași, iar în Calea B Supabase este în continuare conectat; nu aveți nimic de introdus din nou</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Reveniți la o stare anterioară a fișierelor</td>
<td class="py-3 px-4 text-gray-800">Apăsați <strong>Versions</strong> și alegeți versiunea dorită</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Vedeți de ce o actualizare nu s-a încheiat</td>
<td class="py-3 px-4 text-gray-800">Fereastra arată motivul. <strong>Show the build log</strong> deschide jurnalul complet</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Folosiți propriul domeniu</td>
<td class="py-3 px-4 text-gray-800">Scrieți-l la <strong>Your own domain</strong> și apăsați <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Schimbați cheia altui serviciu</td>
<td class="py-3 px-4 text-gray-800">Cheile funcțiilor de server: <strong>Enter the keys</strong>. Alte chei: <strong>Settings</strong>, apoi <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> întreabă mai întâi. Adresa nu mai răspunde în aproximativ o jumătate de minut. Proiectul și codul nu sunt atinse, iar în Calea B nici tabelele, funcțiile și datele din Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Confirmarea Take offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pentru a porni aplicația din nou, apăsați <strong>Publish</strong>. Adresa este reținută, la fel și proiectul Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Publicați din nou la aceeași adresă" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Înțelegeți-vă aplicația</h3>

<p class="mt-4">Think4Ever poate citi codul adus și poate construi pe baza lui <strong>blueprintul viu</strong> al aplicației: ecranele, fluxurile de business, datele, rolurile și regulile ei. Deschideți proiectul și apăsați <strong>Analyze my codebase</strong>. Consultați <a href="/ro/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Cum să transformați codul existent într-un blueprint viu</a> pentru un ghid complet.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Generați un raport Production Hardening</h2>

<p class="mt-4">Aplicația Lovable este acum live în Think4Ever și o puteți modifica și testa dintr-o singură fereastră. Ultimul pas înainte de a invita utilizatori reali este să aflați dacă codul este gata de producție. Pentru asta există raportul Production Hardening.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ce face Production Hardening</h3>

<p class="mt-4">Revizuiește codul pe baza unei liste de verificare pentru pregătirea de producție, cu nouă piloni: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; și Privacy &amp; Compliance. Funcționează pe cod din orice sursă: platforme de vibe coding precum Lovable, agenți de programare sau echipe convenționale. Primiți înapoi trei lucruri:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>un Production Readiness Score și o notă,</li>
<li>un verdict pentru fiecare verificare, cu dovezile găsite în cod,</li>
<li>cereri de remediere pe care le puteți da agentului de programare al Think4Ever sau propriului agent de programare.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Raportul Production Hardening: scorul de pregătire, tehnologia detectată și primele verificări ale pilonului Security" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Citiți mai multe despre raport, piloni și verificări în <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">documentația Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Începeți o revizuire</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pe ecranul de început din Think4Ever, alegeți <strong>Production Hardening</strong>.</li>
<li>Importați același cod pe care l-ați mutat mai devreme: lipiți adresa GitHub publică (puteți alege o ramură) sau încărcați un ZIP. Folosiți depozitul creat de Lovable la Pasul 1. Dacă este privat, descărcați-l de pe GitHub ca ZIP (<strong>Code → Download ZIP</strong>) și încărcați acel fișier. Depozitele private trebuie importate ca ZIP.</li>
<li>Think4Ever detectează stack-ul tehnic (de exemplu o aplicație React, plus Supabase pentru o aplicație din Calea B) și analizează codul pentru a cartografia fluxurile de business, rolurile și permisiunile, precum și obiectele de date. Revizuirea începe odată ce această hartă este gata.</li>
<li>Câte un agent revizor pentru fiecare pilon parcurge verificările lui, iar progresul îl puteți urmări pilon cu pilon. Puteți închide fereastra; revizuirea continuă.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">La ce se uită revizorii</h3>

<p class="mt-4">Fiecare revizor primește rezumatul conceptului, profilul tehnologic, arborele de fișiere al spațiului de lucru și fișiere-cheie precum manifestele de dependențe, Dockerfile, configurația CI, README și punctele de intrare. Poate cere fișiere suplimentare, în până la trei runde de câte opt. Valorile din fișierele <code>.env</code> sunt înlocuite doar cu numele variabilelor, fișierele de peste 400 KB nu sunt citite niciodată, iar întregul depozit nu este trimis niciodată modelului.</p>

<p class="mt-4">Revizuirea lucrează doar pe copia codului din spațiul dumneavoastră de lucru Think4Ever. Nu se conectează niciodată la calculatorul dumneavoastră sau la depozitul original. Rezumatul rulării și fiecare verdict, cu dovezile și recomandarea lui, sunt stocate împreună cu proiectul.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Cheile dumneavoastră rămân în afara revizuirii.</strong> Cheile introduse pentru funcțiile de server au mers direct în proiectul dumneavoastră Supabase și nu sunt stocate de Think4Ever, iar valorile din fișierele <code>.env</code> sunt reduse la nume înainte ca ceva să fie trimis modelului.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Citiți raportul</h3>

<p class="mt-4">Fiecare verificare se încheie cu unul dintre patru statusuri:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Status</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Ce înseamnă</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Revizorul a găsit dovezi că verificarea este îndeplinită.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Îndeplinită parțial. Are o severitate care arată cât de curând trebuie rezolvată.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Neîndeplinită. Are o severitate (o valoare implicită a verificării, pe care revizorul o poate ajusta pentru constatarea concretă).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Verificarea nu se poate aplica stack-ului detectat, deci este sărită înainte de rularea oricărui revizor. O verificare care se încheie fără verdict este înregistrată ca eroare și este listată tot aici.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Fiecare rezultat explică raționamentul și citează fișierele și intervalele de linii exacte pe care se bazează, ca să puteți deschide codul și să vedeți singuri problema. Folosiți filtrele de deasupra listei pentru a afișa doar verificările failed, warning, passed sau not-applicable. Începeți cu <strong>Failed</strong>.</p>

<p class="mt-4">Antetul raportului rezumă rularea: scorul și nota, numărul pe fiecare status, un rezumat în limbaj simplu al celor mai urgente probleme, când a început rularea și cât a durat, stack-ul detectat, numărul de fișiere scanate, precum și modelul și numărul de apeluri către model folosite.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cum se calculează scorul</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Score = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Rezultatul este rotunjit la un număr întreg. Verificările not-applicable și cele fără verdict sunt excluse, deci o aplicație mică nu este penalizată pentru funcții pe care nu le are. Severitatea nu schimbă scorul; decide doar ordinea în care remediați lucrurile. De exemplu, 25 passed, 6 warnings și 4 failed dau 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Remediați constatările</h3>

<p class="mt-4">Puteți remedia totul deodată sau câte o constatare pe rând:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> predă toate verificările failed, plus avertismentele de severitate critical și high, până la 12 deodată.</li>
<li><strong>Fix this check</strong>, lângă orice rezultat, predă doar acea constatare.</li>
</ul>

<p class="mt-4">În ambele cazuri, alegeți apoi cine face remedierea.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opțiunea 1: agentul de programare al Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Agentul citește fișierele citate ca dovadă.</li>
<li>Înainte de a schimba ceva, arată un plan: fiecare fișier pe care îl va crea, actualiza sau șterge, ce face fiecare modificare și ce verificări abordează modificarea.</li>
<li>Apăsați <strong>Confirm &amp; Apply</strong> pentru a continua sau <strong>Reject</strong> pentru a renunța la plan. Nimic nu se schimbă până nu confirmați.</li>
</ol>

<p class="mt-4">Această opțiune consumă credite ale platformei. Agentul scrie direct în fișierele din spațiul dumneavoastră de lucru Think4Ever și rulează ulterior testele sau lint-ul existente ale proiectului, dacă există. Nu deschide un pull request și nu face commit pentru dumneavoastră; faceți commit și push din fereastra Version Control (GitHub, GitLab sau Bitbucket). Apoi apăsați <strong>Update the app</strong> (sau cereți agentului să pună modificarea online), ca remedierile să ajungă la adresa dumneavoastră live. Pentru o aplicație din Calea B, orice modificare a bazei de date din plan este aplicată în timpul actualizării, iar tot ce ar șterge date vă este arătat mai întâi.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opțiunea 2: propriul agent de programare (MCP)</h3>

<p class="mt-4">Copiați cererea de remediere în Claude Code, Cursor sau Codex. Conține constatările, dovezile, remedierile recomandate și apelurile thinkMCP pe care instrumentul le poate folosi pentru a prelua rezultatele complete și regulile de notare. Instrumentul modifică copia locală a codului, pe propriul abonament, deci nu se consumă credite Think4Ever.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Important:</strong> revizuirea auditează întotdeauna copia codului din spațiul dumneavoastră de lucru Think4Ever. Dacă remediați local, reimportați codul sau scrieți-l înapoi prin API-ul de fișiere înainte de a rula din nou revizuirea. Altfel, următoarea rulare va nota codul vechi.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Verificați și păstrați securizarea</h3>

<p class="mt-4">Nu există un pas separat de verificare: următoarea revizuire este verificarea. Apăsați <strong>Run again</strong> după fiecare rundă de remedieri și înainte de fiecare lansare. Astfel se prind regresiile, precum un secret care s-a strecurat înapoi în cod sau o verificare de autorizare care a fost eliminată. Rulările anterioare rămân în istoricul revizuirilor, ca să puteți compara scorurile în timp, iar <strong>PDF</strong> exportă orice raport pentru a-l partaja echipei sau unui client.</p>

<p class="mt-4">Production Hardening citește codul, dar nu construiește, nu rulează și nu testează aplicația. Două lucruri îl completează:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Agentul de testare (vezi Testați aplicația) exersează aplicația live după publicarea remedierilor.</li>
<li>Un test de penetrare înainte de o lansare majoră, deoarece un pen test atacă aplicația care rulează, lucru pe care o revizuire statică nu îl poate face.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">La ce să vă așteptați pentru fiecare cale</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Calea</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Pe ce se concentrează de obicei raportul</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Calea A</strong>: fără bază de date</td>
<td class="py-3 px-4 text-gray-800">Verificările care necesită o bază de date sau un server, precum Row Level Security, sunt marcate Not applicable și excluse din scor. Așteptați-vă ca accentul să cadă pe configurare, build și deploy, performanță și securitatea front-end-ului.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Calea B</strong>: Supabase, funcții, AI</td>
<td class="py-3 px-4 text-gray-800">Întreaga listă de verificare este în joc. Aplicația vorbește cu Supabase din browser, deci se aplică verificările despre baza de date expusă clientului, precum Row Level Security. Citiți mai întâi constatările Security și Data &amp; Database și priviți atent cum protejează autentificarea fiecare tabel și fiecare funcție de server.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Sfat:</strong> după ce remediați constatările legate de autentificare, confirmați că ați făcut și pasul manual de la <strong>Left for you to do</strong>: setarea celor două adrese în Supabase, la <strong>Authentication → URL Configuration</strong>. Revizuirea citește codul, nu setările dumneavoastră Supabase.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bine de știut</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Nu înlocuiește scanarea de securitate proprie a platformei. Continuați să o folosiți; Production Hardening adaugă ceilalți opt piloni și funcționează pe cod din orice sursă.</li>
<li>Raportul nu este o certificare SOC 2. Este o dovadă a ceea ce a fost verificat și a ceea ce s-a găsit. SOC 2 este o atestare din partea unui auditor independent. Verificările SEC-03, SEC-09, PRIV-01 și PRIV-02 acoperă controale pe care le examinează revizuirile SOC 2 și GDPR.</li>
<li>Automatizați-l. Porniți o rulare cu <code>POST /v1/projects/{id}/hardening/run</code>, folosind un token de acces cu scope-ul <code>agents:submit</code> (citirea unei revizuiri necesită <code>projects:read</code>). Tokenurile pot fi limitate la proiecte anume. <code>get_hardening_checklist</code> cu <code>include_instructions</code> returnează lista de verificare și regulile de notare prin API sau MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Sfaturi și întrebări frecvente</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Care cale este a mea?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nu trebuie să decideți dinainte. După import, fereastra Publish App spune ce a găsit. Dacă menționează Supabase sau listează funcții de server, urmați Calea B; altfel, Calea A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Se mută și datele din aplicația mea Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nu. Tabelele, regulile și autentificarea sunt create din nou în propriul proiect Supabase, dar rândurile și conturile de utilizator din baza de date Lovable rămân acolo. Noua bază de date pornește goală, iar oamenii se înregistrează din nou în aplicația mutată.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>De ce am nevoie de o cheie Anthropic?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Doar dacă funcțiile aplicației folosesc AI-ul Lovable. Acel AI răspunde doar în Lovable. Cu propria cheie Anthropic, aceleași cereri sunt preluate de Claude, iar funcțiile nu sunt rescrise.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Păstrează Think4Ever cheile mele?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nu. O cheie pe care o introduceți pentru funcții ajunge direct în proiectul dumneavoastră Supabase. Think4Ever nu o păstrează.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Spuneți „actualizează aplicația live”.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Puneți modificarea și cererea de a o publica într-un singur mesaj, iar agentul face ambele lucruri. Publicați înainte de a cere un test: agentul de testare lucrează întotdeauna pe aplicația care este online.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Pot importa un depozit privat?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Da. Alegeți <strong>Connect a repository</strong> sau descărcați depozitul ca ZIP și alegeți <strong>Upload a ZIP</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ce adresă primește aplicația mea?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Un nume la alegerea dumneavoastră pe thinkapp.ai, cu HTTPS, de exemplu <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Puteți conecta și propriul domeniu la <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Este Think4Ever afiliat cu Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nu. Am scris acest ghid pentru a-i ajuta pe constructorii din Lovable să-și aducă aplicațiile în Think4Ever și să lucreze în continuare la ele aici.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Cât costă?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nu există taxă de platformă. Think Free costă 0 $ și include 500 de credite și un proiect, iar dumneavoastră aduceți propria cheie AI. Dacă mutați mai multe aplicații, pachetele de credite Think New încep de la 25 $ pentru 500 de credite, cu proiecte nelimitate, iar plătiți doar pentru ce folosiți.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Pot continua să construiesc cu Claude Code sau Cursor?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Da. Conectați-le la proiect prin Think MCP Server. Instrumentele externe rulează pe propriul abonament și nu consumă credite Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Sunteți gata să vă mutați aplicația?</strong> Începeți gratuit la <a href="/ro/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, alegeți <strong>Analyze existing code</strong> și aduceți proiectul Lovable.</p>
</section>
