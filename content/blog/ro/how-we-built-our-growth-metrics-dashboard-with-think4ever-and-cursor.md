---
title: "Cum am construit panoul nostru de indicatori de creștere cu think4ever și Cursor"
seoTitle: "Panoul nostru de creștere, creat cu Think4Ever și Cursor"
description: "Proiectați sistemul în think4ever, predați un brief de construire lui Cursor și verificați rezultatul față de design. Iată cum ne-am construit în două zile panoul intern de indicatori de creștere."
seoDescription: "Proiectați în Think4Ever, predați un brief lui Cursor și verificați rezultatul față de design. Așa ne-am construit panoul intern în două zile."
date: "17 noiembrie 2026"
readTime: "8 min de citit"
category: "Produs"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Fiecare instrument intern de la think4ever începe ca un design în think4ever și se termină ca un cod scris de un agent de programare AI. Proiectăm sistemul în think4ever, apoi predăm un brief de construire agentului potrivit pentru sarcină: Codex, Claude sau, în această postare, Cursor.</p>
<p class="mt-4">Iată un exemplu real: panoul pe care îl folosește echipa noastră de conducere pentru a vedea cum crește think4ever. Urmează același tipar ca tutorialul nostru <a href="/ro/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Proiectați în Think, programați în Codex</a>, cu Cursor scriind codul.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Panoul finalizat: toate sursele de date într-un singur loc." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Panoul finalizat: toate sursele de date într-un singur loc.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Problema: cifrele noastre erau în opt locuri</h2>
<p>Datele noastre de creștere erau împrăștiate în opt instrumente, fiecare măsurând o altă parte a pâlniei, cu cifre suprapuse și fără o cale ușoară de a elimina duplicatele. Conducerea voia o singură vedere asupra felului în care mergeau achiziția și conversia și asupra locului unde era cea mai mare fricțiune, din momentul în care cineva vede o reclamă până în momentul în care creează un proiect.</p>
<p class="mt-4">Așa că ne-am propus să construim un singur panou care:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Urmărește conturile noi din fiecare lună și întreaga pâlnie, de la afișarea reclamei până la crearea proiectului</li>
<li>Arată cheltuielile de publicitate pe platformă și vizitele pe pagina de destinație pe canal</li>
<li>Preia date din HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn și Google Ads</li>
<li>Permite autentificarea doar echipei noastre, cu single sign-on al companiei</li>
</ul>
<p class="mt-4">În interior, fiecare persoană are unul dintre trei roluri:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Rol</th><th class="py-3 px-4 font-bold border-b border-gray-200">Cine</th><th class="py-3 px-4 font-bold border-b border-gray-200">Ce poate face</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">Echipa care construiește panoul</td><td class="py-3 px-4">Tot: conectează și sincronizează sursele de date, editează datele și pregătește indicatorii pentru conducere</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">Conducerea și oricine are nevoie de cifre</td><td class="py-3 px-4">Vizualizează toți indicatorii</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">Echipa de marketing</td><td class="py-3 px-4">Tot ce poate face un cititor, plus ad loader-ul: încarcă o reclamă o singură dată și o publică în Meta, LinkedIn și Google Ads</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pasul 1: proiectați în think4ever</h2>
<p>Nu am început într-un editor de cod. Am început în think4ever, cu Design from intent.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Descrieți obiectivul.</strong> Am scris indicatorii pe care îi voiam, cum să-i împărțim în secțiuni, cine va folosi panoul și cum arată „gata”.</li>
<li><strong>Stabiliți mai întâi deciziile mari.</strong> think4ever a ridicat de la început întrebările deschise: cât de des se reîmprospătează datele, ce bază de date să folosim, cum definim un utilizator activ și cum conectăm fiecare sursă de date.</li>
<li><strong>Răspundeți la întrebările despre cerințe.</strong> În trei runde am fixat definițiile indicatorilor, intervalele de date și regulile de acces. I-am lăsat AI-ului decizia doar acolo unde alegerea nu conta.</li>
<li><strong>Aprobați blueprintul.</strong> Am revizuit obiectivele, rolurile, regulile, fluxurile de lucru și deciziile tehnice, apoi am făcut clic pe Approve &amp; Build.</li>
<li><strong>Revizuiți ecranele.</strong> think4ever a generat toate cele nouă ecrane, de la autentificare până la notele din cronologie. Le-am verificat în Preview Designs și am corectat lacunele înainte să existe vreun cod.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Cerințe: obiective, roluri și funcții, stabilite înainte de orice cod." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cerințe: obiective, roluri și funcții, stabilite înainte de orice cod.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Blueprintul în think4ever: fiecare ecran și bloc al panoului." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Blueprintul în think4ever: fiecare ecran și bloc al panoului.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="Cele nouă ecrane generate, gata de revizuire." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cele nouă ecrane generate, gata de revizuire.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Ecranul Data Sources, așa cum a fost proiectat în think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Ecranul Data Sources, așa cum a fost proiectat în think4ever.</figcaption>
</figure>
<p class="mt-4">Rezultatul a fost o singură sursă de adevăr: fiecare indicator definit și fiecare ecran agreat. Asta a făcut pasul următor rapid.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pasul 2: predați designul lui Cursor</h2>
<p>Cu designul aprobat, l-am lăsat pe Cursor să scrie codul. Cursor citește designul direct din think4ever prin MCP, așa că nu se pierde nimic într-o specificație copiată și lipită. <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Documentația Think MCP</a> explică cum se conectează Claude, Codex și Cursor.</p>
<p class="mt-4"><strong>Conectați Cursor o singură dată.</strong> În proiect, deschideți MCP &amp; Tools și creați un token de acces. Adăugați serverul think4ever în setările MCP ale Cursor, reporniți Cursor și verificați că instrumentele think4ever se încarcă. Pașii sunt aceiași ca în tutorialul nostru <a href="/ro/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Proiectați în Think, programați în Codex</a>.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="think4ever vă oferă fragmentul de configurare pentru Cursor. Token-ul dumneavoastră este afișat o singură dată." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever vă oferă fragmentul de configurare pentru Cursor. Token-ul dumneavoastră este afișat o singură dată.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="think4ever conectat în Cursor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever conectat în Cursor.</figcaption>
</figure>
<p class="mt-4"><strong>Copiați brief-ul de construire.</strong> În UI Designs, faceți clic pe Build UI și copiați brief-ul. Acesta îi spune agentului să încarce conceptul, cerințele tehnice și designurile ecranelor înainte de a scrie vreun cod.</p>
<p class="mt-4"><strong>Începeți într-un folder gol.</strong> Am deschis un folder nou în Cursor, am lipit brief-ul și l-am lăsat pe Cursor să preia designul.</p>
<p class="mt-4">De acolo, Cursor a construit o aplicație Node.js și Express cu o bază de date MySQL și un frontend în JavaScript simplu. A conectat sursele de date și a construit fiecare ecran pe baza designurilor aprobate. Construirea rulează în Cursor, deci nu consumă credite think4ever.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor construind panoul pornind de la designul think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor construind panoul pornind de la designul think4ever.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Readucerea codului</h3>
<p>Pentru a ține designul și codul în pas, am conectat proiectul la GitHub prin controlul versiunilor din think4ever. Un push din Cursor și un pull în think4ever, iar think4ever a citit codul și a cartografiat ce construise Cursor.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Codul panoului pe GitHub." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Codul panoului pe GitHub.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="think4ever citește codul înapoi și îl asociază cu designul." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever citește codul înapoi și îl asociază cu designul.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Cum se potrivesc piesele: fiecare sursă ajunge într-o singură bază de date înainte ca panoul să o citească." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cum se potrivesc piesele: fiecare sursă ajunge într-o singură bază de date înainte ca panoul să o citească.</figcaption>
</figure>
<p class="mt-4">think4ever a verificat codul și față de propriile noastre reguli de construire. A semnalat că toate rutele API se află într-un singur fișier de server, în loc de foldere separate. Pentru un instrument intern, deocamdată este în regulă, iar revizuirea noastră de securizare pentru producție ne va spune dacă trebuie să-l împărțim înainte să crească.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pasul 3: verificați față de design</h2>
<p>Deoarece designul se află în think4ever, „e gata?” are un răspuns clar. I-am cerut lui Cursor să-și verifice munca față de blueprint:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Fiecare ecran din designuri are o pagină</li>
<li>Definițiile indicatorilor din cod corespund celor agreate</li>
<li>Rolurile sunt impuse: cititorii nu pot edita datele sau sincroniza sursele</li>
<li>Fiecare grafic are stări goale, de încărcare și de eroare</li>
<li>Testele și build-ul trec dintr-un checkout curat</li>
</ul>
<p class="mt-4">Când codul se abătea, nu ne certam cu agentul. Îi spuneam să reîncarce ecranele și regulile relevante din think4ever și să corecteze lacuna. Când voiam o modificare, o făceam mai întâi în design, apoi îl puneam pe Cursor să reconstruiască pornind de la brief-ul actualizat.</p>
<p class="mt-4">De la primul prompt până la un panou pe care echipa îl folosește în fiecare zi au trecut două zile, inclusiv modificările făcute în paralel de membrii echipei.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Un singur design, mai mulți agenți de programare</h2>
<p>Panoul nu este un caz izolat. Fiecare instrument intern pe care îl construim urmează aceeași buclă: proiectăm în think4ever, construim cu agentul de programare AI potrivit pentru sarcină și verificăm rezultatul față de design.</p>
<p class="mt-4">Asta ne permite să alegem agentul pentru fiecare proiect fără a ne schimba modul de lucru: Cursor când vrem să rămânem în editor, Codex pentru rulări autonome lungi și Claude pentru a revizui un instrument și a găsi lacune în logica lui. Pentru a folosi Claude Code drept constructor, consultați tutorialul nostru <a href="/ro/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Proiectați în Think, programați în Claude</a>. Designul, regulile și lista de verificare rămân aceleași.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Un singur design în think4ever alimentează fiecare agent de programare." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Un singur design în think4ever alimentează fiecare agent de programare.</figcaption>
</figure>
<p class="mt-4">Alte instrumente pe care le-am construit astfel includ unul pentru programul nostru de early builders și Research Hub, care urmărește ce am făcut și ce mai lipsește.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ce am învățat</h2>
<p><strong>Definiți indicatorii înainte de cod.</strong> Majoritatea bug-urilor dintr-un panou sunt bug-uri de definiție. Stabilirea, în etapa de cerințe, a ceea ce se consideră utilizator activ ne-a scutit de refaceri.</p>
<p class="mt-4"><strong>Schimbați designul, nu promptul.</strong> Când ceva trebuie schimbat, actualizați în think4ever și reconstruiți. Designul rămâne sursa de adevăr.</p>
<p class="mt-4"><strong>Păstrați brief-ul actualizat.</strong> Copiați-l din nou ori de câte ori schimbați designul sau treceți la alt proiect, altfel agentul lucrează cu o versiune veche.</p>
<p class="mt-4"><strong>Tratați token-urile ca pe niște parole.</strong> Țineți-le departe de cod și de capturi de ecran și revocați-le pe cele scurse.</p>
<p class="mt-4"><strong>Folosiți fiecare instrument pentru ce face mai bine.</strong> Există mai mulți agenți AI ca niciodată. Munca este să știți care se potrivește fiecărei sarcini și să-i conectați. think4ever face această conectare ușoară și împiedică pierderea contextului.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Încercați singuri</h2>
<p>Alegeți un instrument intern pe care îl tot amânați. Proiectați-l în think4ever, conectați agentul de programare preferat și lăsați-l să construiască pornind de la brief. Puteți <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">începe gratuit</a>, cu 500 de credite.</p>
<p class="mt-4">Doriți configurarea pas cu pas? Consultați tutorialul nostru, <a href="/ro/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Proiectați în Think, programați în Codex</a>. Aceiași pași funcționează și pentru Cursor.</p>
</section>
</div>
