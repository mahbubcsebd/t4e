---
title: 'La NSA raccomanda la transizione immediata alla crittografia post-quantistica per proteggere i sistemi di sicurezza nazionale'
seoTitle: 'Migrazione post-quantistica: agire sull''avviso NSA'
date: '2026-12-07'
description: 'Individui nel suo codice la crittografia che un computer quantistico può violare, scopra cosa cambiare e quando, e ottenga il codice modificato.'
author: 'Sunil'
category: 'Sicurezza'
readTime: '8 min di lettura'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Fonte: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Comunicato stampa della NSA: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — La NSA raccomanda ai proprietari, agli operatori e ai fornitori dei sistemi di sicurezza nazionale (National Security Systems, NSS) di accelerare immediatamente la transizione alla crittografia post-quantistica (PQC). Rinviare l'ammodernamento espone informazioni sensibili, aumenta i costi e compromette sistemi critici per le missioni.</p>
<p class="mt-4">Alcune aziende di Frontier SI hanno collaborato con il governo degli Stati Uniti per divulgare in modo responsabile recenti scoperte che incidono sulla sicurezza di alcuni sistemi crittografici attualmente in uso. Questa minaccia, insieme alle preoccupazioni già esistenti sul calcolo quantistico, rappresenta un rischio significativo per i sistemi crittografici che proteggono le informazioni sensibili. Gli NSS, le infrastrutture critiche e quasi ogni altro aspetto della tecnologia moderna dipendono dalla crittografia per le comunicazioni sicure e per i sistemi affidabili. Gli avversari stanno già raccogliendo informazioni cifrate per decifrarle non appena ne avranno la capacità.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">Il testo qui sopra è tratto dal comunicato stampa della NSA. Think4Ever non è affiliata alla NSA né da essa approvata.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Migrazione della sicurezza post-quantistica in Think4Ever</h2>

<p class="mt-4">Individui nel suo codice la crittografia che un computer quantistico può violare, scopra cosa deve cambiare e entro quando, e ottenga il codice modificato accanto all'originale, con la motivazione di ogni modifica.</p>

<p class="mt-4">RSA, Diffie-Hellman e ogni algoritmo a curve ellittiche possono essere violati da un computer quantistico di grandi dimensioni, a qualsiasi dimensione di chiave. Il traffico e i file registrati oggi possono essere decifrati in seguito, e le firme possono essere falsificate in seguito. Gli standard che li sostituiscono sono già pubblicati (ML-KEM per lo scambio di chiavi, ML-DSA e SLH-DSA per le firme) e il NIST ha fissato le scadenze: gli algoritmi classici sono deprecati dopo il 2030 e non più ammessi dopo il 2035.</p>

<p class="mt-4">La migrazione legge una codebase e le sue impostazioni e risponde a quattro domande:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Dove viene utilizzata la crittografia, con file e riga?</li>
<li>Quale parte viene violata da un computer quantistico e quale è già debole oggi?</li>
<li>Cosa sostituisce ciascun utilizzo nel linguaggio e nella libreria che ha a disposizione?</li>
<li>Che aspetto ha il codice dopo la modifica?</li>
</ul>

<p class="mt-4">Funziona in tre fasi. Una scansione elenca ogni riferimento; lo stesso codice produce sempre lo stesso elenco. Poi gli agenti revisori leggono il codice attorno ai risultati e annotano ciò che un elenco non può mostrare: cosa protegge ogni chiave, chi si trova dall'altra parte, cosa non sarà più compatibile. Infine, su sua richiesta, gli agenti di conversione modificano il codice. <strong>Il suo workspace non viene toccato finché non lo decide lei.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 1: attivarla</h2>

<p class="mt-4">La migrazione è una funzionalità facoltativa e resta disattivata finché non la attiva. Apra l'elenco dei progetti, vada su <strong>API Keys &amp; Usage</strong> e trovi la scheda <strong>Additional capabilities</strong>. Attivi <strong>Post-Quantum Security Migration</strong>. L'impostazione viene salvata subito e appartiene al suo account.</p>

<p class="mt-4">Da questo momento la migrazione compare in due punti: come percorso quando crea un progetto e all'interno di ogni progetto, in <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Scheda Additional capabilities con Post-Quantum Security Migration attivata" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 2: partire da un nuovo progetto</h2>

<p class="mt-4">Crei un progetto. La schermata iniziale chiede cosa desidera fare; scelga <strong>Migration assessment</strong>. La scheda riporta le migrazioni che ha attivato.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Schermata iniziale di un nuovo progetto con il percorso Migration assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Poi indichi da dove proviene il codice: un repository GitHub, un file ZIP oppure il suo sistema di controllo di versione. Per GitHub, incolli l'indirizzo e il branch e prema il pulsante.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Passaggio di origine del codice con un indirizzo GitHub e un branch" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Non le serve altro. Il codice viene importato, il progetto lo legge e costruisce il proprio blueprint, poi la valutazione della migrazione parte da sola con le scelte predefinite. La finestra si apre al termine della scansione e si completa man mano che i revisori lavorano.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Valutazione della migrazione avviata automaticamente dopo l'importazione" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 3: oppure partire da un progetto già esistente</h2>

<p class="mt-4">In un progetto che contiene già del codice, apra <strong>MCP &amp; Tools</strong> e scelga <strong>Migration Assessment</strong> nel gruppo <strong>Quality</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment nel gruppo Quality di MCP e Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Prima della prima esecuzione la finestra pone due domande. La <strong>Policy</strong> è l'insieme di regole rispetto al quale viene verificato il codice. Le autorità non concordano tra loro, quindi ne sceglie una:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (predefinita): ML-KEM-768 e ML-DSA-65, scambio di chiavi ibrido; AES-128 e SHA-256 restano accettabili.</li>
<li><strong>CNSA 2.0</strong>, per i sistemi di sicurezza nazionale degli Stati Uniti: solo ML-KEM-1024 e ML-DSA-87, AES-256, SHA-384.</li>
<li><strong>Profilo europeo</strong>: un algoritmo post-quantistico viene sempre utilizzato insieme a uno classico.</li>
</ul>

<p class="mt-4">La seconda è <strong>per quanto tempo i dati devono restare segreti</strong>, cosa che non si può dedurre dal codice. Se i dati sono ancora sensibili tra dieci anni, il rischio principale è il traffico registrato oggi e lo scambio di chiavi ha la precedenza. Se non lo sa, lasci il valore predefinito.</p>

<p class="mt-4">Prema <strong>Start the assessment</strong>. Richiede qualche minuto e non modifica nulla nel suo codice.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Finestra prima della prima esecuzione con le due scelte e il pulsante di avvio" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 4: leggere il risultato</h2>

<p class="mt-4">Il lato sinistro riporta il verdetto. Il numero è il livello di preparazione da 0 a 100 e la lettera è il voto; accanto trova l'impegno stimato e le scelte con cui è stata eseguita la valutazione. I riquadri colorati ordinano tutto ciò che è stato trovato in base alla difficoltà dell'intervento, dal più leggero al più impegnativo:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> algoritmi post-quantistici standard o ibridi, e runtime che li supportano già.</li>
<li><strong>Not affected:</strong> cifrari simmetrici e hash. Sono elencati per completare l'inventario e non incidono sul livello di preparazione.</li>
<li><strong>Tests &amp; docs:</strong> test, esempi e documentazione. Tenuti separati dal codice del prodotto.</li>
<li><strong>Waits:</strong> certificati web pubblici, protocolli senza uno standard definitivo, hardware, codice di terze parti. Individuati ed elencati, non modificati.</li>
<li><strong>Settings:</strong> un elenco fisso di curve, un limite alla versione di TLS. Basta cambiare o eliminare una riga.</li>
<li><strong>Upgrade:</strong> una versione più recente del runtime o della libreria supporta già la crittografia post-quantistica.</li>
<li><strong>Replace:</strong> firme e accordo di chiavi con un equivalente standard.</li>
<li><strong>Weak today:</strong> versioni di protocollo obsolete, hash violati, chiavi corte, chiavi conservate insieme al codice. Hanno la precedenza qualunque cosa accada con i computer quantistici.</li>
<li><strong>Redesign:</strong> cifratura a chiave pubblica e incapsulamento delle chiavi. Non esiste una sostituzione diretta; cambia l'impostazione progettuale.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Valutazione completata con il verdetto a sinistra e i moduli a destra" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 5: tre viste degli stessi risultati</h2>

<p class="mt-4"><strong>Quantum status</strong> mostra quanto di ciò che è stato trovato viene violato da un computer quantistico, quanto è debole oggi e quanto è già sicuro.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Scheda Quantum status" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> ordina gli stessi risultati in base allo scopo: connessioni, dati archiviati, firme, token, chiavi e certificati, librerie.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="Scheda What it protects" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> li colloca nel calendario della policy scelta. Lo scambio di chiavi e la cifratura vengono per primi, perché ciò che viene registrato oggi può essere decifrato in seguito; seguono le firme; ciò che non ha ancora uno standard è in fondo. Clicchi su una qualsiasi riga di queste schede e l'elenco a destra mostra solo i risultati corrispondenti.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: i risultati rispetto alle scadenze della policy scelta" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 6: librerie, piano e dimensioni</h2>

<p class="mt-4"><strong>Libraries and tools</strong> indica ogni libreria crittografica, runtime e server individuati e specifica cosa offre loro il supporto post-quantistico: spesso un numero di versione.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Librerie e strumenti, ciascuno con ciò che diventa" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> mette il lavoro in ordine: eliminare ciò che è debole oggi, aggiornare e liberare le impostazioni, sostituire scambio di chiavi e firme, riprogettare la cifratura a chiave pubblica, portare avanti test e documentazione. L'ultimo passaggio, certificati, hardware e fornitori, si decide al di fuori del codice.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="Schede What it protects e What comes when" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Le chiavi e le firme post-quantistiche sono molto più grandi di quelle che sostituiscono. La tabella <strong>How much larger keys and signatures become</strong> riporta i numeri, così da poter verificare di conseguenza colonne dei database, token e buffer.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="Scheda What comes when con le scadenze della policy" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 7: moduli e risultati</h2>

<p class="mt-4">Il lato destro elenca i moduli della codebase, dal più difficile al più semplice. Ne apra uno per leggere le note dei revisori: cosa fa il modulo con la crittografia, i rischi individuati nel codice con file e riga, e l'ordine di lavoro.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="Un modulo aperto: rischi con file e riga, e cosa fare" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La scheda <strong>What was found</strong> è l'inventario completo. Ogni voce mostra cos'è, cosa diventa, quanto spesso ricorre e dove. Cerchi per nome, filtri per gruppo o modulo, oppure vi acceda da una delle tre viste.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, filtrato su una riga del calendario" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 8: modificare il codice</h2>

<p class="mt-4">Sotto il verdetto si trova il pulsante <strong>Convert the code</strong>. La conversione stabilisce innanzitutto ciò da cui dipende più di un file, ad esempio il nuovo formato delle chiavi e quale file lo definisce. Poi un agente per ogni file apporta le modifiche e un ultimo controllo verifica che i file modificati siano ancora coerenti tra loro.</p>

<p class="mt-4">La scheda <strong>Converted code</strong> mostra il risultato. In alto trova le decisioni prese per l'intero progetto. A sinistra ci sono i file; a destra la versione originale e quella modificata affiancate.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Codice convertito: decisioni per l'intero progetto, file e confronto" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Codice originale e convertito affiancati" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sopra il confronto, ogni modifica è elencata con la sua motivazione, e le note di revisione indicano cosa è stato lasciato a una persona e perché.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Ogni modifica con la sua motivazione e le note di revisione" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Finora il suo workspace non è cambiato. Scarichi una delle due versioni come ZIP, oppure prema <strong>Use the converted code</strong> per inserire i file modificati nel workspace. <strong>Put the original back</strong> annulla l'operazione.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 9: portare con sé i risultati</h2>

<p class="mt-4">Il pulsante <strong>PDF</strong> nell'intestazione fornisce l'intera valutazione come report. Sotto il piano, <strong>Take the inventory with you</strong> offre due file: una distinta dei materiali crittografici (cryptography bill of materials) in formato CycloneDX, con file e riga per ogni voce, e lo stesso inventario come foglio di calcolo.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Tabella di librerie e strumenti, righe di token e runtime" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Per verificare il codice rispetto a un'altra policy, la scelga in <strong>Assess again with other choices</strong> e prema <strong>Run again</strong>. Le valutazioni precedenti restano nell'elenco in fondo.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Tabella di librerie e strumenti, prime righe" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Cosa copre e cosa lascia a lei</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Legge il codice sorgente e le impostazioni del progetto. Non vede all'interno di prodotti di terze parti chiusi, moduli hardware né traffico di rete in tempo reale.</li>
<li>I certificati web pubblici per ora restano classici: nessuna autorità di certificazione pubblica emette certificati post-quantistici per i server web. I certificati della sua autorità possono invece migrare.</li>
<li>SAML, WebAuthn, DNSSEC e Kerberos non dispongono di uno standard post-quantistico definitivo. Vengono individuati ed elencati, non modificati.</li>
<li>Dove un linguaggio o una libreria non ha un supporto post-quantistico rilasciato, il risultato è una nota, non una modifica.</li>
<li>Quando l'altra parte di uno scambio non fa parte del progetto (un partner, un altro team, un dispositivo), il codice resta invariato e una nota indica chi deve muoversi per primo.</li>
<li>Riveda il codice modificato come rivedrebbe qualsiasi modifica prima della messa in produzione, partendo dalle note di revisione.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Cosa viene verificato</h2>

<p class="mt-4">Sessantaquattro verifiche in dieci gruppi:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Algoritmi a chiave pubblica nel codice:</strong> RSA, Diffie-Hellman, curve ellittiche; curva e dimensione della chiave; a cosa serve ogni utilizzo.</li>
<li><strong>Cifrari simmetrici, hash, casualità:</strong> cifrari e hash deboli, modalità, sorgente casuale per le chiavi.</li>
<li><strong>Codice post-quantistico già presente:</strong> Kyber e Dilithium pre-standard, insiemi di parametri, come sono costruiti gli ibridi.</li>
<li><strong>Protocolli e token:</strong> versioni e gruppi di TLS, SSH, VPN, JWT, SAML, cifratura di email e file.</li>
<li><strong>Impostazioni, infrastruttura, dipendenze:</strong> server web, database, server di posta, chiavi cloud, container, versioni delle librerie.</li>
<li><strong>Chiavi e certificati nel repository:</strong> file di chiavi, comandi sulle chiavi, chiavi scritte nel codice, incapsulamento delle chiavi.</li>
<li><strong>Esposizione e priorità:</strong> registrato oggi e decifrato in seguito, falsificato in seguito, scadenze della policy scelta.</li>
<li><strong>Cosa romperà la modifica:</strong> dimensioni di campi e buffer, token nei cookie, dati archiviati, altre parti coinvolte, hardware.</li>
<li><strong>Capacità di cambiare di nuovo:</strong> nomi degli algoritmi in un unico punto, un indicatore dell'algoritmo conservato insieme ai dati.</li>
<li><strong>Vecchie debolezze incontrate lungo il percorso:</strong> chiavi corte, TLS obsoleto, SHA-1, token senza firma.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Pronto a verificare il suo codice?</strong> Inizi gratuitamente su <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, attivi <strong>Post-Quantum Security Migration</strong> ed esegua la sua prima valutazione.</p>
</section>
