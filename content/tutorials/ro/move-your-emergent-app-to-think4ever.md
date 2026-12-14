---
unlisted: true
title: 'Cum să vă mutați aplicația Emergent în Think4Ever și să generați un raport Production Hardening'
seoTitle: "Mutați aplicația Emergent în Think4Ever: Production Hardening"
date: '2026-12-09'
description: "Aduceți în Think4Ever o aplicație construită cu Emergent. Conectați propria bază de date MongoDB, publicați cu HTTPS, apoi rulați o revizuire Production Hardening înainte să sosească utilizatorii reali."
author: 'Sunil'
category: "Migrare"
readTime: "11 min de citit"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Prezentare generală</h2>

<p class="mt-4">Acum puteți aduce în Think4Ever o aplicație construită cu Emergent. Este o aplicație web cu propriul server și o bază de date MongoDB. <strong>Aduceți codul, indicați adresa unei baze de date proprii și apăsați Publish.</strong> Aproximativ un minut mai târziu, aplicația este online la propria adresă, cu paginile și serverul împreună, iar de acum o modificați aici.</p>

<p class="mt-4">Acest ghid urmărește un singur exemplu, o tablă de sarcini pentru o echipă.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>De ce aveți nevoie:</strong> codul aplicației într-un depozit GitHub (Emergent îl salvează acolo) și o bază de date MongoDB proprie. Una gratuită la MongoDB Atlas este suficientă.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ce face Think4Ever singur</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Recunoaște că aplicația a fost făcută cu Emergent, cu partea ei web și partea ei de server.</li>
<li>Găsește ce pachete folosește cu adevărat partea de server și le instalează pe acelea.</li>
<li>Rulează partea de server la aceeași adresă cu paginile, așa cum rula în Emergent.</li>
<li>Alege numele bazei de date și generează secretul cu care aplicația semnează autentificarea.</li>
<li>Verifică adresa bazei dumneavoastră de date înainte de a construi ceva.</li>
<li>Construiește aplicația, îi dă o adresă cu HTTPS și o pune online.</li>
<li>Întreabă aplicația publicată dacă partea de server a pornit și dacă baza de date răspunde, apoi vă spune rezultatul.</li>
</ul>

<p class="mt-4">Înscrieți-vă în Think4Ever la <a href="/ro/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> înainte de a începe.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ce se mută și ce rămâne</h2>

<p class="mt-4">Unele părți ale aplicației se mută odată cu codul. Altele rămân în Emergent și le înlocuiți cu ceva propriu.</p>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Codul aplicației, partea web și partea de server</td>
<td class="py-3 px-4 text-gray-800">În proiectul dumneavoastră Think4Ever. De acum îl modificați aici.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Baza de date</td>
<td class="py-3 px-4 text-gray-800">O bază de date MongoDB proprie. Aplicația își pregătește singură acolo ce are nevoie.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Înregistrările și fișierele încărcate din Emergent</td>
<td class="py-3 px-4 text-gray-800">Rămân acolo: Emergent nu permite accesarea bazei sale de date din exterior. Noua bază de date pornește goală.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cheia AI a Emergent</td>
<td class="py-3 px-4 text-gray-800">Funcționează doar în Emergent. Introduceți o cheie proprie de la serviciul AI folosit de aplicație; fereastra spune care.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Autentificarea prin pagina proprie a Emergent</td>
<td class="py-3 px-4 text-gray-800">Pagina aparține Emergent și nu se mută. Cereți agentului de aici să adauge o autentificare proprie.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 1: scoateți codul din Emergent</h2>

<p class="mt-4">Emergent predă întregul proiect prin GitHub. Faceți acest lucru o singură dată.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>În Emergent, deschideți proiectul. Apăsați butonul <strong>+</strong> din stânga jos al casetei de mesaje și alegeți <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Meniul + din Emergent cu Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Permiteți Emergent să folosească contul dumneavoastră GitHub, alegeți sau creați un depozit și apăsați <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Depozitul se află acum în contul dumneavoastră GitHub. Aveți nevoie de adresa lui la pasul 3. Dacă preferați un fișier, deschideți depozitul pe GitHub și alegeți <strong>Code</strong>, apoi <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> face parte din planurile plătite ale Emergent. În planul gratuit, Emergent arată fișierele, dar nu le predă.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 2: procurați o bază de date</h2>

<p class="mt-4">În Emergent, baza de date a aplicației este ținută de Emergent. Aici aplicația folosește o bază de date MongoDB care vă aparține. Dacă aveți deja una, luați șirul ei de conexiune și treceți la pasul 3. Dacă nu, una gratuită durează câteva minute:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>La <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a>, creați un cont și un cluster și alegeți <strong>Free</strong>. MongoDB Atlas creează un utilizator de bază de date și arată o singură dată parola lui: păstrați-o.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Deschideți <strong>Network Access</strong>, apăsați <strong>Add IP Address</strong>, introduceți <code>0.0.0.0/0</code> și apăsați <strong>Confirm</strong>. Aplicația dumneavoastră rulează pe o gazdă fără adrese fixe, deci baza de date trebuie să accepte conexiuni de oriunde; numele de utilizator și parola o protejează.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Add IP Access List Entry în MongoDB Atlas cu 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Deschideți clusterul, apăsați <strong>Connect</strong>, alegeți <strong>Drivers</strong> și copiați șirul de conexiune. Puneți parola utilizatorului bazei de date în locul <code>&lt;db_password&gt;</code>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Conectarea la cluster cu șirul de conexiune Drivers" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 3: aduceți codul în Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>În Think4Ever, apăsați <strong>Create New Project</strong>. Pe primul ecran alegeți <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Alegeți Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Alegeți sursa codului: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> pentru unul privat sau <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Alegeți sursa codului" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Lipiți adresa depozitului sau alegeți ZIP-ul și apăsați <strong>Import</strong>. Importul durează câteva secunde.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Încărcați proiectul ca ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 4: publicați</h2>

<p class="mt-4">Când codul este importat, fereastra <strong>Publish App</strong> se deschide singură. Prima linie spune ce a găsit: o aplicație React cu un server Python, făcută cu Emergent, cu MongoDB. Sub ea, fereastra spune ce nu se mută odată cu aplicația. Cere un singur lucru.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Fereastra Publish App înainte de introducerea șirului de conexiune" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Alegeți adresa. Un nume este deja completat; schimbați-l dacă doriți. Linia de sub câmp spune imediat dacă adresa este liberă.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Lipiți șirul de conexiune de la pasul 2 în <strong>MongoDB connection string</strong>. Ajunge direct în locul unde rulează aplicația; Think4Ever nu îl păstrează.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Apăsați <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Fereastra Publish App cu șirul de conexiune introdus" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Șirul de conexiune este verificat înainte de a construi ceva. Dacă mai conține marcajul parolei sau este adresa pe care Emergent o folosea în propria mașină, fereastra spune imediat și nu se publică nimic.</p>

<p class="mt-4">Fereastra arată fiecare pas. Durează aproximativ un minut. Puteți închide fereastra; publicarea continuă.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Progresul publicării: pregătire, citire, trimitere, construire, online" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 5: aplicația este online</h2>

<p class="mt-4">Fereastra arată adresa. Sub ea, Think4Ever spune ce a aflat întrebând aplicația publicată: partea de server răspunde, iar baza ei de date la fel.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="Aplicația este online, iar serverul și baza de date răspund" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Dacă baza de date nu răspunde, același loc spune de ce și ce trebuie schimbat, cel mai des regula de la pasul 2 din <strong>Network Access</strong> sau parola din șirul de conexiune.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Tabla de sarcini la noua adresă" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Aplicația la noua adresă.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 6: modificați aplicația</h2>

<p class="mt-4">Apăsați butonul <strong>Dev Mode</strong>. Fișierele aplicației sunt în dreapta, chatul cu agentul de programare este în stânga, iar partea de sus a paginii arată unde este aplicația online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode cu chatul agentului de programare și fișierele aplicației" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Cereți o modificare cu cuvintele dumneavoastră, ca în Emergent. Spuneți modificarea și faptul că o doriți online, într-un singur mesaj:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Adaugă o prioritate la sarcini: Low, Normal sau High. Se alege la adăugarea unei sarcini (Normal implicit), se salvează împreună cu sarcina și se afișează lângă responsabil în listă. Apoi actualizează aplicația live.</p>
</blockquote>

<p class="mt-4">Agentul arată mai întâi ce urmează să facă. <strong>Nimic nu se schimbă până nu apăsați Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Planul agentului, cu Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Apoi modifică codul și actualizează aplicația live. Această modificare a atins ambele părți ale aplicației: partea de server păstrează acum prioritatea la fiecare sarcină, iar partea web o cere și o afișează. În acest exemplu a durat aproximativ două minute.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="Agentul raportează modificările din partea de server și din partea web" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Tabla de sarcini cu noul câmp de prioritate" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Aplicația la adresa ei, cu modificarea.</figcaption>
</figure>

<p class="mt-4">Dacă cereți o modificare fără a cere și punerea ei online, agentul schimbă doar codul. Puneți-o online mai târziu cu <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 7: testați aplicația</h2>

<p class="mt-4">Cereți în același chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Testează aplicația live: adaugă o sarcină cu titlul „Sună furnizorul”, responsabil „Anna”, orice termen limită și prioritatea High. Verifică dacă apare în listă cu prioritatea ei, apoi marchează-o ca finalizată și verifică dacă este numărată la Done.</p>
</blockquote>

<p class="mt-4">Agentul de testare deschide aplicația publicată într-un browser propriu, o parcurge cu clicuri așa cum ar face o persoană și raportează ce funcționează și ce nu. O problemă găsită este salvată ca un tichet pe care îl puteți da agentului de programare.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="Agentul de testare parcurge aplicația live și raportează rezultatul" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Agentul de testare lucrează pe aplicația care este online, deci publicați o modificare înainte de a cere testarea ei.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 8: porniți, opriți și actualizați</h2>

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
<td class="py-3 px-4 text-gray-800">Lipiți din nou șirul de conexiune și apăsați <strong>Publish</strong>. Adresa și numele bazei de date sunt reținute, deci înregistrările dumneavoastră sunt acolo</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Schimbați baza de date sau cheia altui serviciu</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, apoi <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> întreabă mai întâi. Adresa nu mai răspunde în aproximativ o jumătate de minut. Proiectul, codul și înregistrările din baza de date nu sunt atinse.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Confirmarea Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pentru a porni aplicația din nou, lipiți șirul de conexiune și apăsați <strong>Publish</strong>. Think4Ever nu păstrează șirul de conexiune, deci îl cere încă o dată; adresa este reținută.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App după ce aplicația a fost scoasă offline" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 9: ce funcționează diferit aici</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Partea de server a aplicației funcționează cât timp răspunde la o cerere. O sarcină rulată pe un temporizator propriu sau o conexiune live ținută deschisă nu rulează aici; fereastra spune acest lucru înainte de publicare dacă aplicația are una.</li>
<li>Fișierele pe care aplicația le salvează pe discul serverului sunt temporare aici. Încărcările care trebuie să rămână au nevoie de un serviciu de stocare; agentul poate adăuga unul.</li>
<li>O cheie pe care partea de server o citește la pornire apare în fereastră ca un câmp separat. Introduceți-o înainte de publicare: fără ea, partea de server poate să nu pornească, iar fereastra numește atunci cheia.</li>
</ul>

<p class="mt-4">O parte de server care poartă biblioteci foarte grele (învățare automată, un browser) poate fi prea mare pentru a rula aici. Fereastra spune acest lucru, împreună cu dimensiunea.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 10: securizați aplicația pentru producție</h2>

<p class="mt-4">Aplicația este online și ați testat-o. Înainte de a da adresa utilizatorilor reali, verificați dacă codul este pregătit pentru ei. Emergent v-a dat rapid o aplicație funcțională; Production Hardening vă spune ce ar fi nevoie pentru a o rula în siguranță și fiabil.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Ce face Production Hardening</h3>

<p class="mt-4">Revizuiește codul pe baza unei liste de verificare pentru pregătirea de producție, cu nouă piloni: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; și Privacy &amp; Compliance. Primiți înapoi trei lucruri:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Începeți o revizuire</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pe ecranul de început din Think4Ever, alegeți <strong>Production Hardening</strong>.</li>
<li>Importați același cod pe care l-ați mutat mai devreme: lipiți adresa GitHub publică (puteți alege o ramură) sau încărcați un ZIP. Dacă depozitul creat de Emergent pentru dumneavoastră este privat, descărcați-l ca ZIP de pe GitHub (<strong>Code → Download ZIP</strong>) și încărcați acel fișier. Depozitele private trebuie importate ca ZIP.</li>
<li>Think4Ever detectează stack-ul tehnic (pentru această aplicație, o parte web React cu un server Python și MongoDB) și analizează codul pentru a cartografia fluxurile de business, rolurile și permisiunile, precum și obiectele de date. Revizuirea începe odată ce această hartă este gata.</li>
<li>Câte un agent revizor pentru fiecare pilon parcurge verificările lui, iar progresul îl puteți urmări pilon cu pilon. Puteți închide fereastra; revizuirea continuă.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">La ce se uită revizorii</h3>

<p class="mt-4">Fiecare revizor primește rezumatul conceptului, profilul tehnologic, arborele de fișiere al spațiului de lucru și fișiere-cheie precum manifestele de dependențe, Dockerfile, configurația CI, README și punctele de intrare. Poate cere fișiere suplimentare, în până la trei runde de câte opt. Valorile din fișierele <code>.env</code> sunt înlocuite doar cu numele variabilelor, fișierele de peste 400 KB nu sunt citite niciodată, iar întregul depozit nu este trimis niciodată modelului.</p>

<p class="mt-4">Revizuirea lucrează doar pe copia codului din spațiul dumneavoastră de lucru Think4Ever. Nu se conectează niciodată la calculatorul dumneavoastră sau la depozitul original. Rezumatul rulării și fiecare verdict, cu dovezile și recomandarea lui, sunt stocate împreună cu proiectul.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Secretele dumneavoastră rămân în afara revizuirii.</strong> Șirul dumneavoastră de conexiune MongoDB nu este stocat niciodată de Think4Ever, iar cheile din fișierele <code>.env</code> sunt reduse la nume înainte ca ceva să fie trimis modelului.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Citiți raportul</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Remediați constatările</h3>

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

<p class="mt-4">Această opțiune consumă credite ale platformei. Agentul scrie direct în fișierele din spațiul dumneavoastră de lucru Think4Ever și rulează ulterior testele sau lint-ul existente ale proiectului, dacă există. Nu deschide un pull request și nu face commit pentru dumneavoastră; faceți commit și push din fereastra Version Control (GitHub, GitLab sau Bitbucket). Apoi apăsați <strong>Update the app</strong> în fereastra <strong>Publish App</strong> (sau cereți agentului să pună modificarea online), ca remedierile să ajungă la adresa dumneavoastră live.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opțiunea 2: propriul agent de programare (MCP)</h3>

<p class="mt-4">Copiați cererea de remediere în Claude Code, Cursor sau Codex. Conține constatările, dovezile, remedierile recomandate și apelurile thinkMCP pe care instrumentul le poate folosi pentru a prelua rezultatele complete și regulile de notare. Instrumentul modifică copia locală a codului, pe propriul abonament, deci nu se consumă credite Think4Ever.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Important:</strong> revizuirea auditează întotdeauna copia codului din spațiul dumneavoastră de lucru Think4Ever. Dacă remediați local, reimportați codul sau scrieți-l înapoi prin API-ul de fișiere înainte de a rula din nou revizuirea. Altfel, următoarea rulare va nota codul vechi.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Verificați și păstrați securizarea</h3>

<p class="mt-4">Nu există un pas separat de verificare: următoarea revizuire este verificarea. Apăsați <strong>Run again</strong> după fiecare rundă de remedieri și înainte de fiecare lansare. Astfel se prind regresiile, precum un secret care s-a strecurat înapoi în cod sau o verificare de autorizare care a fost eliminată. Rulările anterioare rămân în istoricul revizuirilor, ca să puteți compara scorurile în timp, iar <strong>PDF</strong> exportă orice raport pentru a-l partaja echipei sau unui client.</p>

<p class="mt-4">Production Hardening citește codul, dar nu construiește, nu rulează și nu testează aplicația. Două lucruri îl completează:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Agentul de testare (vezi Testați aplicația) exersează aplicația live după publicarea remedierilor.</li>
<li>Un test de penetrare înainte de o lansare majoră, deoarece un pen test atacă aplicația care rulează, lucru pe care o revizuire statică nu îl poate face.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">La ce să vă uitați atent într-o aplicație Emergent</h3>

<p class="mt-4">Unele părți ale acestei mutări merită atenție suplimentară când citiți raportul:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Baza de date.</strong> Regula de rețea MongoDB este deschisă către <code>0.0.0.0/0</code>, deci numele de utilizator și parola bazei de date sunt ce o protejează. Tratați ca urgentă orice constatare despre modul în care sunt gestionate șirul de conexiune sau credențialele.</li>
<li><strong>Autentificarea.</strong> Pagina de autentificare a Emergent nu s-a mutat odată cu aplicația. Dacă ați cerut agentului de programare să adauge una proprie, constatările Security vor arăta dacă rutele și datele sunt protejate efectiv de ea.</li>
<li><strong>Încărcările și munca în fundal.</strong> Fișierele salvate pe discul serverului sunt temporare, iar sarcinile pe temporizator nu rulează (Pasul 9). Constatările Reliability și Data din aceste zone înseamnă de obicei adăugarea unui serviciu de stocare sau mutarea lucrului.</li>
</ul>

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
<span>Pot muta aplicația Emergent în planul gratuit?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p><strong>Save to GitHub</strong> din Emergent face parte din planurile plătite. În planul gratuit, Emergent arată fișierele, dar nu le predă, deci nu puteți scoate codul prin GitHub.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Vor veni și înregistrările și fișierele încărcate?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nu. Emergent nu permite accesarea bazei sale de date din exterior, deci înregistrările și fișierele încărcate rămân acolo. Noua bază de date MongoDB pornește goală, iar aplicația pregătește singură în ea ce are nevoie.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>De ce acceptă baza de date conexiuni de la 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Aplicația dumneavoastră rulează pe o gazdă fără adrese fixe, deci baza de date trebuie să accepte conexiuni de oriunde. Numele de utilizator și parola bazei de date o protejează.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Păstrează Think4Ever șirul meu de conexiune?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nu. Ajunge direct în locul unde rulează aplicația. De aceea Think4Ever îl cere din nou când porniți aplicația după o oprire.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Autentificarea mea venea de la Emergent. Ce fac acum?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Pagina de autentificare a Emergent aparține Emergent și nu se mută. Cereți agentului de programare din Think4Ever să adauge o autentificare proprie.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Sunteți gata să vă aduceți aplicația?</strong> Începeți gratuit la <a href="/ro/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, alegeți <strong>Analyze existing code</strong> și aduceți proiectul Emergent.</p>
</section>
