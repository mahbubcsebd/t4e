---
title: 'Cum să vă mutați aplicația Rocket.new în Think4Ever'
seoTitle: "Rocket.new se închide: mutați-vă aplicația în Think4Ever"
date: '2026-12-03'
description: 'Rocket.new se închide pe 31 decembrie 2026. Exportați codul din Rocket.new, publicați-l în Think4Ever cu HTTPS, păstrați datele din Supabase, apoi modificați, testați și rulați aplicația.'
seoDescription: "Rocket.new se închide pe 31 decembrie 2026. Exportați codul, publicați-l în Think4Ever cu HTTPS, păstrați datele Supabase și dezvoltați mai departe."
author: 'Sunil'
category: "Migrare"
readTime: "10 min de citit"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Prezentare generală</h2>

<p class="mt-4">Rocket.new se închide pe 31 decembrie 2026. Rocket le-a cerut utilizatorilor să-și descarce codul și datele înainte de această dată și nu mai vinde planuri noi (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Nu contați pe faptul că aplicația dumneavoastră va rămâne online pe Rocket după 31 decembrie. Dacă ați construit o aplicație pe Rocket, ea are nevoie de o nouă casă înainte de această dată.</p>

<p class="mt-4">Think4Ever preia codul pe care îl aveți deja și îl pune din nou online, de obicei în unu-două minute. Nimic nu se regenerează de la zero: <strong>aduceți codul, apăsați Publish, iar aplicația rulează la noua adresă, cu HTTPS</strong>. Dacă aplicația își ține datele în Supabase, acestea rămân în propriul proiect Supabase și continuă să funcționeze cu aceleași date.</p>

<p class="mt-4">Odată ce aplicația este online, o construiți mai departe cerând în cuvinte simple. Agentul de programare modifică codul și actualizează aplicația live, agentul de testare o verifică așa cum ar face-o un vizitator, iar Think4Ever poate transforma codul într-un <strong>blueprint viu</strong>: o hartă a fiecărui ecran, flux de business, regulă și obiect de date din aplicație.</p>

<p class="mt-4">Acest ghid prezintă trei căi. Alegeți-o pe cea potrivită aplicației dumneavoastră:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Calea 1: aplicația Rocket nu are bază de date.</strong> Un site, un magazin sau o pagină de prezentare. Aduceți codul și apăsați Publish. Nu există niciun cont de conectat și nimic de introdus.</li>
<li><strong>Calea 2: aplicația Rocket folosește o bază de date Supabase.</strong> Aduceți codul, conectați contul Supabase cu un clic și apăsați Publish. Datele dumneavoastră nu se mută.</li>
<li><strong>Calea 3: nu aveți cod de adus sau doriți să începeți de la zero.</strong> Descrieți aplicația cu cuvintele dumneavoastră. Think4Ever o proiectează, o construiește pe Next.js și Supabase și o pune online.</li>
</ul>

<p class="mt-4">Toate cele trei căi se termină în același loc: o aplicație online pe care o puteți modifica, testa, opri și porni dintr-o singură fereastră. Această parte este descrisă o singură dată, după cele trei căi.</p>

<p class="mt-4"><strong>Nu așteptați ultima săptămână.</strong> Exportați-vă acum codul din Rocket, chiar dacă îl mutați mai târziu. Think4Ever nu este afiliat cu Rocket; am scris acest ghid pentru a-i ajuta pe constructorii din Rocket să-și păstreze aplicațiile în funcțiune.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Înainte de a începe: scoateți codul din Rocket</h2>

<p class="mt-4">Think4Ever importă codul aplicației în oricare dintre aceste două forme:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Un ZIP</strong> descărcat din proiectul dumneavoastră Rocket.</li>
<li><strong>Un depozit GitHub</strong>, dacă ați activat sincronizarea GitHub în Rocket. Funcționează atât un depozit public, cât și unul privat.</li>
</ul>

<p class="mt-4">Folosiți una dintre ele înainte de 31 decembrie. Dacă puteți, folosiți sincronizarea GitHub: un ZIP din Rocket poate omite o parte din configurarea bazei de date, iar fișierul încărcat trebuie să fie .zip. Dacă lipsește ceva, Think4Ever spune ce și, când se poate remedia, sugerează cum. În Rocket, descărcarea codului și sincronizarea GitHub sunt funcții ale planurilor plătite. Dacă ați fost în planul gratuit al Rocket și nu puteți exporta, urmați <strong>Calea 3</strong> și descrieți-vă aplicația.</p>

<p class="mt-4">Dacă aplicația folosește Supabase, nu exportați nimic din baza de date. Baza de date, utilizatorii și fișierele sunt deja în propriul proiect Supabase, iar aplicația se conectează din nou la ele din Think4Ever.</p>

<p class="mt-4">Apoi înscrieți-vă în Think4Ever la <a href="/ro/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Planul gratuit, Think Free, nu are taxă de platformă și include 500 de credite. Fiecare proiect pe care îl păstrezi folosește 90 de credite pe lună. Think Free include un proiect fără cost.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Calea 1: o aplicație Rocket fără bază de date</h2>

<p class="mt-4">Pentru o aplicație care nu păstrează date pe un server: un site, un magazin, o pagină de prezentare. Acest exemplu mută site-ul unei cofetării. De la import până la online durează câteva minute și nu există niciun cont de conectat.</p>

<p class="mt-4"><strong>Ce face Think4Ever singur:</strong> recunoaște exportul din Rocket, sugerează o adresă și verifică dacă este liberă, construiește aplicația, îi dă o adresă cu HTTPS și o pune online.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pasul 1: aduceți codul</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Alegeți Analyze existing code.</strong> Apăsați <strong>Create New Project</strong>. Pe primul ecran alegeți <strong>Analyze existing code</strong>.</li>
<li><strong>Alegeți sursa codului:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> sau <strong>Connect a repository</strong> pentru unul privat.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Alegeți sursa codului" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Lipiți adresa depozitului sau alegeți ZIP-ul și apăsați Import.</strong> Importul durează câteva secunde.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Importați depozitul sau ZIP-ul" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pasul 2: publicați</h3>

<p class="mt-4">Când codul este importat, fereastra <strong>Publish App</strong> se deschide singură. Ea știe deja ce a găsit: o aplicație Next.js, din Rocket. Un nume pentru adresă este deja completat; schimbați-l dacă doriți. Linia de sub câmp spune imediat dacă adresa este liberă.</p>

<p class="mt-4"><strong>Other settings</strong> servește pentru cheile serviciilor pe care aplicația le-ar putea folosi, de exemplu analitice. Lăsați un câmp gol dacă aplicația nu îl folosește. Apăsați <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Fereastra Publish App cu un nume pentru adresă" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Fereastra arată fiecare pas. Durează unu-două minute. Puteți închide fereastra; publicarea continuă.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Progresul publicării, pas cu pas" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pasul 3: aplicația este online</h3>

<p class="mt-4">Fereastra arată adresa. <strong>Open</strong> deschide aplicația, <strong>Copy</strong> copiază adresa.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="Aplicația este online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="Cofetăria la noua adresă" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Cofetăria, mutată din Rocket, la noua adresă.</figcaption>
</figure>

<p class="mt-4">Aplicația este mutată. Pentru a o modifica, a o testa sau a o opri și porni, mergeți la <strong>După mutare</strong>, mai jos. Dacă aplicația trebuie să salveze date mai târziu, de exemplu un formular de contact, cereți acest lucru agentului de programare: va oferi Supabase, iar de atunci aplicația funcționează ca în Calea 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Calea 2: o aplicație Rocket cu bază de date Supabase</h2>

<p class="mt-4">Pentru o aplicație construită cu Rocket, care își ține datele în Supabase. Continuă să funcționeze cu aceleași date, de la o adresă nouă. Acest exemplu mută un manager de sarcini.</p>

<p class="mt-4"><strong>Datele dumneavoastră nu se mută.</strong> Baza de date, utilizatorii și fișierele rămân în propriul proiect Supabase. Nimic din el nu este schimbat de mutare.</p>

<p class="mt-4"><strong>Ce face Think4Ever singur:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Recunoaște exportul din Rocket și ce are nevoie aplicația.</li>
<li>Completați adresa și cheia proiectului dumneavoastră Supabase. Nu aveți nimic de copiat și niciun SQL de rulat.</li>
<li>Lasă tabelele și datele existente așa cum sunt.</li>
<li>Construiește aplicația, îi dă o adresă cu HTTPS și o pune online.</li>
<li>Mai târziu, când o modificare necesită un tabel sau o coloană nouă, o adaugă în proiectul dumneavoastră Supabase în timpul actualizării.</li>
</ul>

<p class="mt-4"><strong>De ce aveți nevoie:</strong> codul aplicației (ZIP-ul din Rocket sau depozitul ei GitHub) și contul Supabase pe care aplicația îl folosește deja. Vă autentificați în Supabase o singură dată.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pasul 1: aduceți codul</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Apăsați <strong>Create New Project</strong>. Pe primul ecran alegeți <strong>Analyze existing code</strong>.</li>
<li>Alegeți sursa codului: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> sau <strong>Connect a repository</strong> pentru unul privat.</li>
<li>Alegeți fișierul și apăsați <strong>Import</strong>. Importul durează câteva secunde.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Importați codul aplicației" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pasul 2: conectați Supabase și publicați</h3>

<p class="mt-4">Când codul este importat, fereastra <strong>Publish App</strong> se deschide singură. Prima linie spune ce a găsit: o aplicație Next.js, din Rocket, cu Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Alegeți adresa.</strong> Un nume este deja completat; schimbați-l dacă doriți. Linia de sub câmp spune imediat dacă adresa este liberă.</li>
<li><strong>Apăsați Connect Supabase.</strong> Se deschide o fereastră Supabase. Autentificați-vă dacă vi se cere, alegeți organizația și apăsați <strong>Authorize</strong>. Fereastra se închide singură.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Conectați Supabase din fereastra Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Alegeți organizația care are proiectul aplicației dumneavoastră. Supabase oferă acces pentru o singură organizație odată. Dacă ați ales alta, fereastra spune acest lucru și oferă <strong>Connect again</strong>.</p>

<p class="mt-4">Fereastra arată acum proiectul dumneavoastră Supabase. Adresa și cheia lui sunt completate pentru dumneavoastră, iar tabelele aplicației sunt găsite la locul lor. Dacă organizația are mai multe proiecte Supabase, alegeți-l pe cel folosit de această aplicație.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Proiect Supabase conectat, tabele găsite" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> servește pentru cheile altor servicii pe care aplicația le-ar putea folosi. Lăsați un câmp gol dacă aplicația nu îl folosește.</li>
<li><strong>Apăsați Publish.</strong> Fereastra arată fiecare pas. Durează unu-două minute. Puteți închide fereastra; publicarea continuă.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Publicarea aplicației cu Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pasul 3: aplicația este online</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="Managerul de sarcini este online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Managerul de sarcini la noua adresă" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Managerul de sarcini la noua adresă, cu datele pe care le avea înainte.</figcaption>
</figure>

<p class="mt-4">Conectați Supabase o singură dată. Următoarea aplicație pe care o aduceți întreabă doar ce proiect Supabase folosește.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Calea 3: începeți de la zero, pornind de la o descriere</h2>

<p class="mt-4">Pentru constructorii din Rocket care nu au cod de exportat sau care preferă să-și refacă aplicația curat. Descrieți aplicația; Think4Ever o proiectează, o scrie pe Next.js și Supabase, îi pregătește baza de date și o pune online. Acest exemplu este o pagină de înscriere pentru o zi de workshop a unei companii.</p>

<p class="mt-4"><strong>De ce aveți nevoie:</strong> un cont Supabase cu un proiect în el. Unul gratuit este suficient. Vă autentificați o singură dată; nu aveți nimic de copiat din el și niciun SQL de rulat.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pasul 1: descrieți aplicația</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Apăsați <strong>Create New Project</strong>. Pe primul ecran alegeți <strong>Design from intent</strong>.</li>
<li>Scrieți ce ar trebui să facă aplicația, cu cuvintele dumneavoastră. Dacă vă refaceți aplicația Rocket, descrieți ce face: paginile ei, ce pot face vizitatorii și ce salvează.</li>
<li>La <strong>Where the app will run</strong> alegeți <strong>Next.js + Supabase</strong> și apăsați <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Descrieți aplicația și alegeți unde va rula" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Descrierea folosită în acest exemplu:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>O aplicație de înscriere pentru o zi de workshop a unei companii. Un vizitator deschide pagina, vede evenimentul (numele, data și locul) și se înscrie printr-un formular: nume, e-mail, la ce sesiune participă (dimineața, după-amiaza sau ambele) și o scurtă notă. Sub formular, toți văd lista înscrierilor, cele mai noi primele. A doua pagină, Summary, arată câte persoane participă la fiecare sesiune și numărul total de înscrieri. Nimeni nu se autentifică.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pasul 2: răspundeți la câteva întrebări</h3>

<p class="mt-4">Asistentul citește descrierea și întreabă despre ce a rămas deschis. Alegeți un răspuns, adăugați-l pe al dumneavoastră sau bifați <strong>Let AI decide</strong>. Apăsați <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Întrebările asistentului" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Apoi arată cerințele pe baza cărora va construi. Debifați ce nu doriți și apăsați <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pasul 3: blueprintul și designul ecranelor</h3>

<p class="mt-4">Think4Ever construiește blueprintul aplicației: ecranele, fluxurile de business, datele, rolurile și regulile ei. Îl puteți urmări cum se construiește; în acest exemplu a durat sub trei minute. Fiecare ecran este un card cu textele, câmpurile și butoanele lui.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="Blueprintul aplicației" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Deschideți fila <strong>UI Designs</strong> și apăsați <strong>Build UI screens</strong>.</li>
<li>Alegeți o temă și apăsați <strong>Create Design</strong>. Ecranele apar în filă pe măsură ce sunt terminate.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Designul ecranelor în fila UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> le deschide ca pe o singură aplicație prin care puteți naviga cu clicuri, pe desktop, tabletă sau telefon.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pasul 4: construiți aplicația</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Apăsați butonul <strong>Dev Mode</strong>.</li>
<li>În fereastra <strong>What's next?</strong> apăsați <strong>Develop the app</strong> și alegeți <strong>Think4Ever Agents</strong>. Puteți preda designul și lui Claude Code, Cursor sau Codex prin Think MCP Server.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Alegeți cum se construiește aplicația" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Apăsați <strong>Draft plan</strong>. Parcurgeți planul și apăsați <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Agenții scriu întreaga aplicație pornind de la blueprint și de la designuri, pas cu pas. În acest exemplu a durat opt minute.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pasul 5: publicați</h3>

<p class="mt-4">Când aplicația este construită, fereastra <strong>Publish App</strong> se deschide singură. Cere de la dumneavoastră două lucruri: adresa aplicației și proiectul dumneavoastră Supabase. Apăsați <strong>Connect Supabase</strong>, autentificați-vă, alegeți organizația și apăsați <strong>Authorize</strong>, ca în Calea 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Fereastra Publish App cu Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Apăsați <strong>Publish</strong>. Think4Ever creează tabelele aplicației în proiectul dumneavoastră Supabase, construiește aplicația și o pune online. Durează unu-două minute.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="Aplicația de înscriere la workshop, la adresa ei" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Aplicația de înscriere la workshop, la adresa ei. Ce trimit vizitatorii prin formular este salvat în proiectul dumneavoastră Supabase.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">După mutare: modificați, testați și rulați aplicația</h2>

<p class="mt-4">De aici înainte, fiecare aplicație funcționează la fel, indiferent de calea pe care a venit.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Modificați aplicația</h3>

<p class="mt-4">Apăsați butonul <strong>Dev Mode</strong>. Fișierele aplicației sunt în dreapta, chatul cu agentul de programare este în stânga, iar partea de sus a paginii arată unde este aplicația online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode cu chatul agentului de programare" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Cereți o modificare cu cuvintele dumneavoastră. Spuneți modificarea și faptul că o doriți online, într-un singur mesaj:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Adaugă un termen limită opțional la sarcini: un câmp de dată numit „Due date” în formularul pentru o sarcină nouă, salvat împreună cu sarcina și afișat lângă sarcină în listă. Apoi actualizează aplicația live.</p>
</blockquote>

<p class="mt-4">Agentul arată mai întâi ce urmează să facă. <strong>Nimic nu se schimbă până nu apăsați Confirm &amp; Apply.</strong> Apoi modifică codul și actualizează aplicația live. O modificare mică este de obicei online în aproximativ două minute.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="Agentul de programare arată modificarea înainte de a o aplica" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Când o modificare necesită o coloană nouă în baza de date, Think4Ever o adaugă în proiectul dumneavoastră Supabase în timpul actualizării. Nu rulați nimic manual. Tabelele și datele pe care aplicația le avea deja nu sunt atinse niciodată de o actualizare, iar o modificare care ar șterge date vă este arătată mai întâi și rulează doar după ce spuneți da.</p>

<p class="mt-4">Dacă cereți o modificare fără a cere și punerea ei online, agentul schimbă doar codul. Puneți-o online mai târziu cu <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Testați aplicația</h3>

<p class="mt-4">Cereți în același chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Testați aplicația live: adăugați o sarcină cu termen limită, verificați dacă apare în listă cu termenul ei și verificați în baza de date dacă a fost salvată.</p>
</blockquote>

<p class="mt-4">Agentul de testare deschide aplicația publicată într-un browser propriu, o folosește așa cum ar face-o o persoană, se uită în baza de date și raportează ce funcționează și ce nu. O problemă găsită este salvată ca un tichet pe care îl puteți da agentului de programare.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Raportul agentului de testare" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Agentul de testare lucrează pe aplicația care este online, deci publicați o modificare înainte de a cere testarea ei. Deschide doar aplicația dumneavoastră și poate citi baza de date, dar nu o poate modifica.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Porniți, opriți și actualizați</h3>

<p class="mt-4">Totul se află într-o singură fereastră, <strong>Publish App</strong>. În Dev Mode este în meniul <strong>Run</strong>; în Design Mode este la <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App în meniul Run" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">Apăsați <strong>Publish</strong>. Adresa este aceeași, iar Supabase este în continuare conectat; nu aveți nimic de introdus din nou</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Opriți o publicare în desfășurare</td>
<td class="py-3 px-4 text-gray-800">Apăsați <strong>Stop</strong> în vizualizarea progresului</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Vedeți dacă aplicația este online</td>
<td class="py-3 px-4 text-gray-800">Priviți partea de sus a Dev Mode sau întrebați agentul: „este aplicația mea online?”</td>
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
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, apoi <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> întreabă mai întâi. Adresa nu mai răspunde în aproximativ o jumătate de minut. Proiectul, codul și datele din Supabase nu sunt atinse. Pentru a porni aplicația din nou, apăsați <strong>Publish</strong>; adresa și proiectul Supabase sunt reținute.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Confirmarea Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Înțelegeți-vă aplicația</h3>

<p class="mt-4">Think4Ever poate citi codul adus și poate construi pe baza lui <strong>blueprintul viu</strong> al aplicației: ecranele, fluxurile de business, datele, rolurile și regulile ei. Deschideți proiectul și apăsați <strong>Analyze my codebase</strong>. Din blueprint puteți obține și designul fiecărui ecran: deschideți <strong>UI Designs</strong> și apăsați <strong>Build UI screens</strong>. Consultați <a href="/ro/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Cum să transformați codul existent într-un blueprint viu</a> pentru un ghid complet.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Sfaturi și întrebări frecvente</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Exportați acum.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket le-a cerut utilizatorilor să-și descarce codul și datele înainte de 31 decembrie. Scoateți-vă acum codul, chiar dacă îl mutați mai târziu.</p>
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
<p>Puneți modificarea și cererea de a o publica într-un singur mesaj, iar agentul face ambele lucruri.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Publicați înainte de a testa.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Agentul de testare lucrează întotdeauna pe aplicația care este online.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Este Think4Ever afiliat cu Rocket?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nu. Rocket a anunțat că se închide pe 31 decembrie 2026, iar noi am scris acest ghid pentru a-i ajuta pe constructorii ei să-și mute aplicațiile.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Se mută datele mele?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nu. Dacă aplicația folosește Supabase, baza de date, utilizatorii și fișierele rămân în propriul proiect Supabase. Think4Ever conectează aplicația la el și lasă tabelele și datele existente așa cum sunt.</p>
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
<p>Da. Alegeți <strong>Connect a repository</strong> sau încărcați ZIP-ul descărcat din Rocket.</p>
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
<p>Un nume la alegerea dumneavoastră pe thinkapp.ai, cu HTTPS, de exemplu <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Puteți conecta și propriul domeniu la <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ce fac dacă aplicația mea Rocket nu avea bază de date și vreau să adaug una mai târziu?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Cereți agentului de programare ce aveți nevoie, de exemplu un formular de contact care salvează mesajele. Va oferi Supabase, iar de atunci aplicația funcționează ca în Calea 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Am fost în planul gratuit Rocket și nu pot exporta codul. Mă pot muta totuși?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Da. Urmați Calea 3: descrieți ce face aplicația, iar Think4Ever o proiectează și o construiește din nou pe Next.js și Supabase.</p>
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
<p>Nu există taxă de platformă. Think Free costă 0 $ și include 500 de credite și un proiect, iar dumneavoastră aduceți propria cheie AI. Dacă mutați mai multe aplicații, pachetele de credite Think New încep de la 25 $ pentru 500 de credite, cu până la 10 proiecte, iar plătiți doar pentru ce folosiți. Fiecare proiect pe care îl păstrezi folosește 90 de credite pe lună.</p>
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

<p class="mt-8 text-gray-600"><strong>Sunteți gata să vă mutați aplicația?</strong> Începeți gratuit la <a href="/ro/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, alegeți <strong>Analyze existing code</strong> și aduceți aplicația Rocket înainte de 31 decembrie.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Întrebări frecvente</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Când se închide Rocket.new și ce mai pot face?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new se închide pe 31 decembrie 2026. Rocket le-a cerut utilizatorilor să-și descarce codul și datele înainte de această dată și nu mai vinde planuri noi. Până pe 31 decembrie vă puteți exporta în continuare codul, dar nu contați pe faptul că aplicația dumneavoastră va rămâne online pe Rocket după această dată.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Cum îmi scot codul din Rocket.new?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Descărcați un ZIP din proiectul Rocket sau folosiți sincronizarea GitHub și importați depozitul, public sau privat. Sincronizarea GitHub este alegerea mai sigură, deoarece un ZIP din Rocket poate omite o parte din configurarea bazei de date. În Rocket, descărcarea codului și sincronizarea GitHub sunt funcții ale planurilor plătite; în planul gratuit, descrieți în schimb aplicația (Calea 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Îmi pierd datele din Supabase când mă mut?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nu. Baza de date, utilizatorii și fișierele sunt deja în propriul proiect Supabase. Aplicația se conectează din nou la ele din Think4Ever, deci datele nu se mută și aplicația continuă să funcționeze cu aceleași date.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Cât durează mutarea și este aplicația reconstruită?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>De obicei unu-două minute. Nimic nu se regenerează de la zero: aduceți codul, apăsați Publish, iar aplicația rulează la noua adresă, cu HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Comparați Think4Ever cu alți constructori de aplicații AI</a></p>
</section>
