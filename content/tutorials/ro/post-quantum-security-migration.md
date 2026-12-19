---
title: "NSA recomandă tranziția imediată la criptografia post-cuantică pentru protejarea sistemelor de securitate națională"
seoTitle: "Migrarea post-cuantică: răspundeți recomandării NSA"
date: '2026-12-07'
description: "Găsiți în codul dumneavoastră criptografia pe care o sparge un calculator cuantic, vedeți ce trebuie schimbat și până când și primiți codul modificat alături de original."
seoDescription: "Găsiți în cod criptografia pe care o sparge un calculator cuantic, vedeți ce trebuie schimbat și până când și primiți codul modificat alături de original."
author: 'Sunil'
category: "Securitate"
readTime: "8 min de citit"
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Sursa: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Comunicatul de presă NSA: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — NSA recomandă proprietarilor, operatorilor și furnizorilor de sisteme de securitate națională (NSS) să accelereze imediat tranziția la criptografia post-cuantică (PQC). Amânarea modernizării expune informații sensibile, crește costurile și perturbă sisteme critice pentru misiune.</p>
<p class="mt-4">Companiile Frontier SI au colaborat cu guvernul SUA pentru a divulga în mod responsabil descoperiri recente care afectează securitatea unor sisteme criptografice utilizate în prezent. Această amenințare, alături de îngrijorările existente legate de calculul cuantic, reprezintă un pericol major pentru sistemele criptografice care protejează informațiile sensibile. NSS, infrastructura critică și aproape orice altă fațetă a tehnologiei moderne depind de criptografie pentru comunicații securizate și sisteme de încredere. Adversarii colectează deja informații criptate, pentru a le decripta când capacitățile vor deveni disponibile.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">Textul de mai sus este citat din comunicatul de presă al NSA. Think4Ever nu este afiliat și nici susținut de NSA.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Migrarea securității post-cuantice în Think4Ever</h2>

<p class="mt-4">Găsiți în codul dumneavoastră criptografia pe care o sparge un calculator cuantic, vedeți ce trebuie schimbat și până când și primiți codul modificat alături de original, cu motivul fiecărei modificări.</p>

<p class="mt-4">RSA, Diffie-Hellman și fiecare algoritm bazat pe curbe eliptice pot fi sparte de un calculator cuantic suficient de mare, indiferent de dimensiunea cheii. Traficul și fișierele înregistrate astăzi pot fi decriptate mai târziu, iar semnăturile pot fi falsificate mai târziu. Standardele care le înlocuiesc sunt publicate (ML-KEM pentru schimbul de chei, ML-DSA și SLH-DSA pentru semnături), iar NIST a stabilit datele: algoritmii clasici sunt declarați depășiți după 2030 și nu mai sunt permiși după 2035.</p>

<p class="mt-4">Migrarea citește o bază de cod și setările ei și răspunde la patru întrebări:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Unde se folosește criptografia, cu fișier și linie?</li>
<li>Care parte din ea este spartă de un calculator cuantic și care este slabă încă de azi?</li>
<li>Ce înlocuiește fiecare utilizare, în limbajul și biblioteca pe care le aveți?</li>
<li>Cum arată codul după modificare?</li>
</ul>

<p class="mt-4">Funcționează în trei pași. O scanare listează fiecare referință; același cod dă întotdeauna aceeași listă. Agenții revizori citesc apoi codul din jurul constatărilor și notează ceea ce o listă nu poate arăta: ce protejează fiecare cheie, cine se află de cealaltă parte, ce nu va mai încăpea. În final, la cererea dumneavoastră, agenții de conversie modifică codul. <strong>Spațiul dumneavoastră de lucru nu este atins până nu spuneți dumneavoastră.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 1: porniți-o</h2>

<p class="mt-4">Migrarea este o capacitate opțională și este oprită până o porniți. Deschideți lista de proiecte, mergeți la <strong>API Keys &amp; Usage</strong> și găsiți cardul <strong>Additional capabilities</strong>. Porniți <strong>Post-Quantum Security Migration</strong>. Setarea se salvează imediat și aparține contului dumneavoastră.</p>

<p class="mt-4">Din acest moment, migrarea apare în două locuri: ca o cale la crearea unui proiect și în interiorul fiecărui proiect, la <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Cardul Additional capabilities cu Post-Quantum Security Migration pornit" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 2: începeți cu un proiect nou</h2>

<p class="mt-4">Creați un proiect. Ecranul de start întreabă ce doriți să faceți; alegeți <strong>Migration assessment</strong>. Cardul numește migrările pe care le-ați pornit.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Ecranul de start al unui proiect nou, cu calea Migration assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">În continuare, spuneți de unde vine codul: un depozit GitHub, un fișier ZIP sau propriul control al versiunilor. Pentru GitHub, lipiți adresa și ramura și apăsați butonul.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Pasul sursei codului, cu o adresă GitHub și o ramură" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Nu mai este nevoie de nimic din partea dumneavoastră. Codul este importat, proiectul îl citește și își construiește blueprintul, apoi evaluarea migrării pornește singură, cu alegerile implicite. Fereastra se deschide când scanarea s-a terminat și se completează pe măsură ce lucrează revizorii.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Evaluarea migrării, pornită singură după import" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 3: sau începeți într-un proiect pe care îl aveți deja</h2>

<p class="mt-4">Într-un proiect care are deja cod, deschideți <strong>MCP &amp; Tools</strong> și alegeți <strong>Migration Assessment</strong> din grupul <strong>Quality</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment în grupul Quality din MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Înainte de prima rulare, fereastra pune două întrebări. <strong>Policy</strong> este setul de reguli față de care este verificat codul. Autoritățile nu sunt de acord între ele, așa că alegeți unul:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (implicit): ML-KEM-768 și ML-DSA-65, schimb hibrid de chei, AES-128 și SHA-256 rămân acceptabile.</li>
<li><strong>CNSA 2.0</strong>, pentru sistemele de securitate națională din Statele Unite: doar ML-KEM-1024 și ML-DSA-87, AES-256, SHA-384.</li>
<li><strong>Profilul european</strong>: un algoritm post-cuantic este folosit întotdeauna împreună cu unul clasic.</li>
</ul>

<p class="mt-4">A doua este <strong>cât timp trebuie să rămână secrete datele</strong>, lucru care nu poate fi citit din cod. Dacă datele sunt încă sensibile peste zece ani, traficul înregistrat astăzi este riscul principal, iar schimbul de chei are prioritate. Dacă nu știți, lăsați valoarea implicită.</p>

<p class="mt-4">Apăsați <strong>Start the assessment</strong>. Durează câteva minute și nu schimbă nimic în codul dumneavoastră.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Fereastra dinaintea primei rulări, cu cele două alegeri și butonul de pornire" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 4: citiți rezultatul</h2>

<p class="mt-4">Partea stângă este verdictul. Numărul este gradul de pregătire de la 0 la 100, iar litera este nota; lângă ele sunt efortul estimat și alegerile cu care a fost făcută rularea. Plăcile colorate sortează tot ce a fost găsit după cât de greu se mută, de la ușor la greu:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> algoritmi standard post-cuantici sau hibrizi, și medii de rulare care îi au deja.</li>
<li><strong>Not affected:</strong> cifruri simetrice și hash-uri. Sunt listate pentru ca inventarul să fie complet și nu contează în gradul de pregătire.</li>
<li><strong>Tests &amp; docs:</strong> teste, exemple și documentație. Păstrate separat de codul produsului.</li>
<li><strong>Waits:</strong> certificate web publice, protocoale fără standard finalizat, hardware, cod terț. Găsite și listate, nemodificate.</li>
<li><strong>Settings:</strong> o listă fixă de curbe, o limită a versiunii TLS. O linie se schimbă sau dispare.</li>
<li><strong>Upgrade:</strong> o versiune mai nouă a mediului de rulare sau a bibliotecii are deja suport post-cuantic.</li>
<li><strong>Replace:</strong> semnături și acord de chei cu un omolog standard.</li>
<li><strong>Weak today:</strong> versiuni vechi de protocol, hash-uri sparte, chei scurte, chei păstrate împreună cu codul. Acestea au prioritate, indiferent ce se întâmplă cu calculatoarele cuantice.</li>
<li><strong>Redesign:</strong> criptarea cu cheie publică și învelirea cheilor. Nu există un înlocuitor direct; designul se schimbă.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Evaluarea finalizată, cu verdictul în stânga și modulele în dreapta" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 5: trei vederi ale acelorași constatări</h2>

<p class="mt-4"><strong>Quantum status</strong> arată cât din ce a fost găsit sparge un calculator cuantic, cât este slab încă de azi și cât este deja sigur.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Cardul Quantum status" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> sortează aceleași constatări după scop: conexiuni, date stocate, semnături, token-uri, chei și certificate, biblioteci.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="Cardul What it protects" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> le pune pe calendarul politicii alese. Schimbul de chei și criptarea vin primele, pentru că ce este înregistrat astăzi poate fi decriptat mai târziu; urmează semnăturile; ce nu are încă standard este la sfârșit. Faceți clic pe orice linie din aceste carduri, iar lista din dreapta arată doar constatările corespunzătoare.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: constatările față de datele politicii alese" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 6: biblioteci, planul și dimensiuni</h2>

<p class="mt-4"><strong>Libraries and tools</strong> numește fiecare bibliotecă criptografică, mediu de rulare și server găsite și spune ce le oferă suport post-cuantic: adesea un număr de versiune.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Bibliotecile și instrumentele, fiecare cu ceea ce devine" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> pune munca în ordine: eliminați ce este slab azi, actualizați și eliberați setările, înlocuiți schimbul de chei și semnăturile, reproiectați criptarea cu cheie publică, aduceți odată cu ele testele și documentația. Ultimul pas, certificatele, hardware-ul și furnizorii, se decide în afara codului.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="Cardurile What it protects și What comes when" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Cheile și semnăturile post-cuantice sunt mult mai mari decât cele pe care le înlocuiesc. Tabelul <strong>How much larger keys and signatures become</strong> dă cifrele, astfel încât coloanele din baza de date, token-urile și buffer-ele să poată fi verificate în raport cu ele.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="Cardul What comes when, cu datele politicii" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 7: module și constatări</h2>

<p class="mt-4">Partea dreaptă listează modulele bazei de cod, cele mai grele primele. Deschideți unul pentru a citi notele revizorilor: ce face modulul cu criptografia, riscurile găsite în cod, cu fișier și linie, și ordinea lucrărilor.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="Un modul deschis: riscuri cu fișier și linie și ce este de făcut" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Fila <strong>What was found</strong> este inventarul complet. Fiecare intrare arată ce este, ce devine, cât de des apare și unde. Căutați după nume, filtrați după grup sau modul ori ajungeți aici dintr-una dintre cele trei vederi.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, filtrat pe o singură linie a calendarului" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 8: schimbați codul</h2>

<p class="mt-4">Sub verdict se află butonul <strong>Convert the code</strong>. Conversia stabilește mai întâi ce depinde de mai mult de un fișier, de exemplu noul format al cheii și ce fișier îl definește. Apoi câte un agent pe fișier face modificările, iar o ultimă trecere verifică dacă fișierele modificate se potrivesc în continuare între ele.</p>

<p class="mt-4">Fila <strong>Converted code</strong> arată rezultatul. În partea de sus sunt deciziile luate pentru întregul proiect. În stânga sunt fișierele; în dreapta, originalul și versiunea modificată, una lângă alta.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: deciziile pentru întregul proiect, fișierele și comparația" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Codul original și cel convertit, unul lângă altul" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Deasupra comparației, fiecare modificare este listată cu motivul ei, iar notele de revizuire spun ce a fost lăsat unei persoane și de ce.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Fiecare modificare cu motivul ei și notele de revizuire" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Spațiul dumneavoastră de lucru nu s-a schimbat până acum. Descărcați oricare dintre versiuni ca ZIP sau apăsați <strong>Use the converted code</strong> pentru a pune fișierele modificate în spațiul de lucru. <strong>Put the original back</strong> anulează acest lucru.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pasul 9: luați-l cu dumneavoastră</h2>

<p class="mt-4">Butonul <strong>PDF</strong> din antet oferă întreaga evaluare ca raport. Sub plan, <strong>Take the inventory with you</strong> oferă două fișiere: o listă de materiale criptografice în formatul CycloneDX, cu fișier și linie pentru fiecare intrare, și același inventar ca foaie de calcul.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Tabelul Libraries and tools, rândurile de token și de mediu de rulare" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pentru a verifica codul față de altă politică, alegeți-o la <strong>Assess again with other choices</strong> și apăsați <strong>Run again</strong>. Evaluările anterioare rămân în lista de la finalul paginii.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Tabelul Libraries and tools, primele rânduri" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ce acoperă și ce vă lasă dumneavoastră</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Citește codul sursă și setările din proiect. Nu vede în interiorul produselor terțe închise, al modulelor hardware sau al traficului de rețea în direct.</li>
<li>Certificatele web publice rămân deocamdată clasice: nicio autoritate publică de certificare nu emite certificate post-cuantice pentru servere web. Certificatele propriei autorități pot trece.</li>
<li>SAML, WebAuthn, DNSSEC și Kerberos nu au un standard post-cuantic finalizat. Sunt găsite și listate, nu modificate.</li>
<li>Acolo unde un limbaj sau o bibliotecă nu are suport post-cuantic lansat, rezultatul este o notă, nu o modificare.</li>
<li>Când cealaltă parte a unui schimb nu se află în proiect (un partener, altă echipă, un dispozitiv), codul rămâne, iar o notă spune cine trebuie să se mute primul.</li>
<li>Revizuiți codul modificat așa cum ați revizui orice modificare înainte de a intra în producție, începând cu notele de revizuire.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ce se verifică</h2>

<p class="mt-4">Șaizeci și patru de verificări în zece grupuri:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Algoritmi cu cheie publică din cod:</strong> RSA, Diffie-Hellman, curbe eliptice; curba și dimensiunea cheii; la ce servește fiecare utilizare.</li>
<li><strong>Cifruri simetrice, hash-uri, aleatoriu:</strong> cifruri și hash-uri slabe, moduri de operare, sursa aleatorie pentru chei.</li>
<li><strong>Cod post-cuantic deja existent:</strong> Kyber și Dilithium dinaintea standardului, seturi de parametri, cum sunt construite hibrizii.</li>
<li><strong>Protocoale și token-uri:</strong> versiuni și grupuri TLS, SSH, VPN, JWT, SAML, criptarea e-mailului și a fișierelor.</li>
<li><strong>Setări, infrastructură, dependențe:</strong> servere web, baze de date, servere de e-mail, chei din cloud, containere, versiuni de biblioteci.</li>
<li><strong>Chei și certificate din depozit:</strong> fișiere de chei, comenzi pentru chei, chei scrise în cod, învelirea cheilor.</li>
<li><strong>Expunere și prioritate:</strong> înregistrat-acum-decriptat-mai-târziu, falsificat-mai-târziu, datele politicii alese.</li>
<li><strong>Ce va strica modificarea:</strong> dimensiuni de câmpuri și buffer-e, token-uri în cookie-uri, date stocate, alte părți, hardware.</li>
<li><strong>Capacitatea de a schimba din nou:</strong> numele algoritmilor într-un singur loc, un marcaj de algoritm stocat împreună cu datele.</li>
<li><strong>Vechi slăbiciuni întâlnite pe parcurs:</strong> chei scurte, TLS vechi, SHA-1, token-uri fără semnătură.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Sunteți gata să vă verificați codul?</strong> Începeți gratuit la <a href="/ro/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, porniți <strong>Post-Quantum Security Migration</strong> și rulați prima evaluare.</p>
</section>
